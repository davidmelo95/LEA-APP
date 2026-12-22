import {
  EXCLUDED_ACTIVE_PHRASE_IDS,
  EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS,
} from '../data/vocabularyPolicy';
import type { AttemptRecord, ItemMastery, Profile } from '../types/lea';

export const PEDAGOGICAL_MIGRATION_VERSION = 1;

const LEGACY_PREFIXES = [
  'practice_initial_',
  'practice_rhyme_',
  'practice_count_',
  'write_sentence_',
  'write_blank_',
  'write_word_',
  'listen_',
  'order_',
  'story_',
  'trace_',
  'memory_',
] as const;

const AMBIGUOUS_INITIAL_RE = /^(b|v|s|z|k|qu|c[eiaouáéíóú]|g[eiéí]|j|ll|y|h)/i;

function stripKnownPrefixes(itemId: string): string {
  let current = itemId;
  let stripped = true;
  while (stripped) {
    stripped = false;
    for (const prefix of LEGACY_PREFIXES) {
      if (current.startsWith(prefix)) {
        current = current.slice(prefix.length);
        stripped = true;
        break;
      }
    }
  }
  return current;
}

/**
 * Clasifica un identificador de ítem histórico sin borrar ni penalizar datos del niño.
 */
export function classifyLegacyItemEvidence(itemId: string): {
  kind: 'retired' | 'ambiguous_initial' | 'clean';
  reason?: string;
} {
  const base = stripKnownPrefixes(itemId);
  if (
    EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.has(itemId) ||
    EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.has(base) ||
    EXCLUDED_ACTIVE_PHRASE_IDS.has(itemId) ||
    EXCLUDED_ACTIVE_PHRASE_IDS.has(base)
  ) {
    return {
      kind: 'retired',
      reason: 'retired_or_substituted_es_mx_fase2_5',
    };
  }

  if (itemId.startsWith('practice_initial_')) {
    const rawBase = itemId.slice('practice_initial_'.length);
    const stem = rawBase.startsWith('oral_') ? rawBase.slice('oral_'.length) : rawBase;
    if (
      rawBase === 'oral_zapato' ||
      rawBase === 'oral_koala' ||
      AMBIGUOUS_INITIAL_RE.test(stem)
    ) {
      return {
        kind: 'ambiguous_initial',
        reason: 'ambiguous_initial_sound_pre_fase3',
      };
    }
  }

  return { kind: 'clean' };
}

/**
 * Migración pedagógica versionada e idempotente (v0 -> v1).
 * Nunca borra perfiles, intentos, estrellas, niveles, recompensas, compras ni sesiones,
 * y nunca modifica `updatedAt`.
 */
export function migrateProfilePedagogicalEvidence(profile: Profile): Profile {
  if ((profile.pedagogicalMigrationVersion ?? 0) >= PEDAGOGICAL_MIGRATION_VERSION) {
    return profile;
  }

  const nextItemMastery: Record<string, ItemMastery> = {};
  for (const [key, item] of Object.entries(profile.itemMastery ?? {})) {
    const itemId = item?.itemId ?? key;
    let updated: ItemMastery = item;

    if (
      (itemId.startsWith('practice_initial_') ||
        itemId.startsWith('practice_rhyme_') ||
        itemId.startsWith('practice_count_')) &&
      item.category === 'letter'
    ) {
      updated = { ...updated, category: 'phoneme' };
    }

    const cls = classifyLegacyItemEvidence(itemId);
    if (cls.kind === 'retired') {
      updated = {
        ...updated,
        evidenceQuality: updated.evidenceQuality ?? 'historical_retired',
        evidenceQualityReason: updated.evidenceQualityReason ?? cls.reason,
      };
    } else if (
      cls.kind === 'ambiguous_initial' &&
      (Object.keys(updated.confusions ?? {}).length > 0 || updated.recentMastery < 70)
    ) {
      updated = {
        ...updated,
        evidenceQuality: updated.evidenceQuality ?? 'inconclusive_legacy',
        evidenceQualityReason: updated.evidenceQualityReason ?? cls.reason,
      };
    }

    nextItemMastery[key] = updated;
  }

  const nextAttempts: AttemptRecord[] = (profile.recentAttempts ?? []).map((att) => {
    if (att.evidenceQuality) return att;
    const cls = classifyLegacyItemEvidence(att.itemId);
    if (cls.kind === 'retired' || cls.kind === 'ambiguous_initial') {
      return {
        ...att,
        evidenceQuality: 'inconclusive_legacy',
      };
    }
    return att;
  });

  return {
    ...profile,
    itemMastery: nextItemMastery,
    recentAttempts: nextAttempts,
    pedagogicalMigrationVersion: PEDAGOGICAL_MIGRATION_VERSION,
  };
}
