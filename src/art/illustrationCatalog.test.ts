import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ILLUSTRATION_CATALOG } from './illustrationCatalog';
import { RENDERED_ILLUSTRATION_KEYS } from './EduIllustration';
import {
  ALPHABET,
  DECODABLE_PHRASES,
  PHONOLOGICAL_EXERCISES,
  SYLLABLE_FAMILIES,
  WORDS,
} from '../data/curriculum';
import { INTERACTIVE_STORIES } from '../data/stories';
import { ALL_AREAS } from '../data/levels';
import { ALL_WORLD_IDS, BOY_WORLDS, GIRL_WORLDS, WORLDS, WORLD_LIST } from '../data/worlds';
import { ACCESSORIES, COMPANIONS } from './CompanionArt';

describe('Illustration catalog & exact word-image semantic integrity (§4)', () => {
  it('every artKey across curriculum, stories, and areas is registered and explicitly rendered (no silent star fallback)', () => {
    const usedKeys = new Set<string>();

    for (const a of ALPHABET) usedKeys.add(a.artKey);
    for (const entries of Object.values(SYLLABLE_FAMILIES)) {
      for (const s of entries) {
        if (s.artKey) usedKeys.add(s.artKey);
      }
    }
    for (const w of WORDS) usedKeys.add(w.artKey);
    for (const p of DECODABLE_PHRASES) {
      usedKeys.add(p.correctArt);
      for (const d of p.distractors) usedKeys.add(d.artKey);
    }
    for (const a of ALL_AREAS) usedKeys.add(a.artKey);
    for (const ph of PHONOLOGICAL_EXERCISES) {
      if (ph.promptArt) usedKeys.add(ph.promptArt);
      for (const opt of ph.options) {
        if (opt.artKey) usedKeys.add(opt.artKey);
      }
    }
    for (const st of INTERACTIVE_STORIES) {
      usedKeys.add(st.coverArt);
      for (const page of st.pages) {
        for (const k of page.artKeys) usedKeys.add(k);
      }
    }

    const missingInCatalog: string[] = [];
    const missingInRenderer: string[] = [];

    for (const key of usedKeys) {
      if (!(key in ILLUSTRATION_CATALOG)) missingInCatalog.push(key);
      if (!RENDERED_ILLUSTRATION_KEYS.has(key)) missingInRenderer.push(key);
    }

    assert.deepEqual(missingInCatalog, [], `Missing in ILLUSTRATION_CATALOG: ${missingInCatalog.join(', ')}`);
    assert.deepEqual(missingInRenderer, [], `Missing in EduIllustration renderer: ${missingInRenderer.join(', ')}`);
    assert.ok(Object.keys(ILLUSTRATION_CATALOG).length >= 110, 'Expected rich validated catalog');
  });

  it('previously mismatched words and syllable examples now map to their exact dedicated illustration', () => {
    const muEntry = SYLLABLE_FAMILIES.M.find((s) => s.syllable === 'mu');
    assert.ok(muEntry, 'Syllable mu must exist');
    assert.equal(muEntry.artKey, 'muneca', 'mu (muñeca) must map to muneca');
    assert.ok(RENDERED_ILLUSTRATION_KEYS.has('muneca'));

    const expectedExact: Record<string, string> = {
      MASA: 'masa',
      PELO: 'pelo',
      GUSANO: 'gusano',
      PUMA: 'puma',
      PIPA: 'pipa',
      POMO: 'pomo',
      LOMA: 'loma',
      SALA: 'sala',
      PESO: 'peso',
      TUNA: 'tuna',
      LANA: 'lana',
      NUDO: 'nudo',
      MONEDA: 'moneda',
      LATA: 'lata',
      TELA: 'tela',
      MOTO: 'moto',
      TAPA: 'tapa',
      VELA: 'vela',
      ELOTE: 'elote',
      MESA: 'mesa',
      SAPO: 'sapo',
      MAPA: 'mapa',
      LUNA: 'luna',
      SOPA: 'sopa',
    };

    const allWordEntries = [
      ...WORDS.map((w) => ({ word: w.word.toUpperCase(), artKey: w.artKey })),
      ...Object.values(SYLLABLE_FAMILIES)
        .flat()
        .map((s) => ({ word: s.word.toUpperCase(), artKey: s.artKey })),
      ...ALPHABET.map((a) => ({ word: a.word.toUpperCase(), artKey: a.artKey })),
    ];

    for (const [word, expectedKey] of Object.entries(expectedExact)) {
      const matches = allWordEntries.filter((w) => w.word === word);
      assert.ok(matches.length > 0, `Word ${word} must exist in curriculum`);
      for (const m of matches) {
        assert.equal(m.artKey, expectedKey, `Word ${word} should map to ${expectedKey}, got ${m.artKey}`);
      }
      assert.ok(RENDERED_ILLUSTRATION_KEYS.has(expectedKey), `Renderer must explicitly draw ${expectedKey}`);
    }
  });
});

describe('32 Living Worlds (incl. Bosque de las Hadas) & 30 Animated Avatars (§8, §12)', () => {
  it('provides 32 distinct worlds including mandatory Bosque de las Hadas', () => {
    assert.equal(ALL_WORLD_IDS.length, 32);
    assert.equal(WORLD_LIST.length, 32);
    assert.equal(GIRL_WORLDS.length, 15);
    assert.equal(BOY_WORLDS.length, 17);
    assert.ok(WORLDS.hadas, 'Mandatory Bosque de las Hadas world must exist');
    assert.equal(WORLDS.hadas.name, 'Bosque de las Hadas');
    assert.equal(WORLDS.hadas.sceneFamily, 'fairy');
  });

  it('provides 30 distinct companions and 10 unlockable accessories', () => {
    assert.equal(COMPANIONS.length, 30);
    const ids = new Set(COMPANIONS.map((c) => c.id));
    assert.equal(ids.size, 30, 'All 30 companion IDs must be unique');

    const unlockable = ACCESSORIES.filter((a) => a.id !== 'none');
    assert.equal(unlockable.length, 10, 'Must have exactly 10 unlockable accessories');
  });
});
