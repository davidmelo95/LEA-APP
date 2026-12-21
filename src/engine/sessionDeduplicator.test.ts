import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { createSessionHistory, pickUniqueSessionItem } from './sessionDeduplicator';
import { normalizeSpanishForSpeech, selectStrictSpanishVoice } from '../audio/audioEngine';

describe('Session deduplicator (§13: zero accidental repeats per session)', () => {
  it('never repeats an item across 50 simulated 8-round sessions when pool >= sessionLength', () => {
    const pool = ['MA', 'ME', 'MI', 'MO', 'MU', 'PA', 'PE', 'PI', 'PO', 'PU', 'SA', 'SE'];

    for (let s = 0; s < 50; s++) {
      const history = createSessionHistory();
      const picked: string[] = [];

      for (let round = 1; round <= 8; round++) {
        const res = pickUniqueSessionItem(history, pool, (x) => x);
        picked.push(res.item);
        assert.equal(res.repeated, false);
      }

      assert.equal(
        new Set(picked).size,
        8,
        `Session ${s} repeated an item: ${picked.join(', ')}`,
      );
    }
  });

  it('gracefully cycles with non-consecutive repeats when pool is smaller than sessionLength', () => {
    const narrowPool = ['MA', 'ME', 'MI'];
    const history = createSessionHistory();
    const picked: string[] = [];

    for (let round = 1; round <= 6; round++) {
      const res = pickUniqueSessionItem(history, narrowPool, (x) => x, () => 10);
      picked.push(res.item);
    }

    // First 3 rounds must cover all 3 distinct items before cycling
    assert.equal(new Set(picked.slice(0, 3)).size, 3);
    // Must not immediately repeat the previous item on cycle boundary
    for (let i = 1; i < picked.length; i++) {
      assert.notEqual(picked[i], picked[i - 1], `Consecutive repeat at index ${i}`);
    }
  });
});

describe('Strict Spanish audio engine (§14: no English fallback & natural normalization)', () => {
  it('normalizes isolated syllables, letters, and math operators for natural Spanish speech', () => {
    assert.equal(normalizeSpanishForSpeech('MA', 'syllable'), 'ma');
    assert.equal(normalizeSpanishForSpeech('Ñ', 'letter'), 'eñe');
    assert.equal(normalizeSpanishForSpeech('M', 'letter'), 'eme');
    assert.equal(normalizeSpanishForSpeech('3 + 2', 'math'), '3 más 2');
    assert.equal(normalizeSpanishForSpeech('7 - 4 = 3', 'math'), '7 menos 4 igual a 3');
  });

  it('never falls back to an English voice when no Spanish voices are installed', () => {
    const englishOnlyVoices = [
      { lang: 'en-US', name: 'Google US English' },
      { lang: 'en-GB', name: 'Google UK English Female' },
      { lang: 'fr-FR', name: 'Thomas' },
    ];

    const picked = selectStrictSpanishVoice(englishOnlyVoices, 'femenina-natural');
    assert.equal(picked, null, 'Must return null instead of selecting an English voice');
  });

  it('prefers es-MX natural female voice over generic Spanish voices', () => {
    const mixedVoices = [
      { lang: 'en-US', name: 'Samantha' },
      { lang: 'es-ES', name: 'Monica' },
      { lang: 'es-MX', name: 'Google español de México Paulina' },
    ];

    const picked = selectStrictSpanishVoice(mixedVoices, 'femenina-natural');
    assert.ok(picked, 'Must select a Spanish voice');
    assert.equal(picked.lang, 'es-MX');
  });
});

import {
  getDistinctSignatureCount,
  hasConsecutiveRepeat,
} from './sessionDeduplicator';
import {
  isObjectiveScopedPlan,
  planSessionRoundMechanics,
} from './sessionPlanner';

describe('Fase 7.2: variedad pedagógica equilibrada y alcance del objetivo', () => {
  it('usa rng determinista y alterna categorías evitando rachas monótonas', () => {
    const history = createSessionHistory();
    const candidates = [
      { id: 'a1', cat: 'listen' },
      { id: 'a2', cat: 'listen' },
      { id: 'b1', cat: 'visual' },
      { id: 'b2', cat: 'visual' },
      { id: 'c1', cat: 'build' },
      { id: 'c2', cat: 'build' },
    ];
    const picked: typeof candidates = [];
    for (let i = 0; i < 6; i++) {
      const res = pickUniqueSessionItem(
        history,
        candidates,
        (x) => x.id,
        undefined,
        { rng: () => 0, getCategory: (x) => x.cat },
      );
      picked.push(res.item);
    }
    assert.equal(getDistinctSignatureCount(history), 6);
    assert.equal(hasConsecutiveRepeat(history), false);
    for (let i = 1; i < picked.length; i++) {
      assert.notEqual(picked[i].cat, picked[i - 1].cat, `Categoría repetida consecutivamente en ${i}`);
    }
  });

  it('planSessionRoundMechanics evita repeticiones consecutivas en sumas/restas y rota entre sesiones sin salir del objetivo', () => {
    const sumPlan0 = planSessionRoundMechanics('sumas', 'sumVisual', 6, { sessionIndex: 0 });
    const sumPlan1 = planSessionRoundMechanics('sumas', 'sumVisual', 6, { sessionIndex: 1 });
    assert.equal(isObjectiveScopedPlan('sumas', 'sumVisual', sumPlan0), true);
    assert.equal(isObjectiveScopedPlan('sumas', 'sumVisual', sumPlan1), true);
    assert.equal(sumPlan0[0].mechanic, 'sumVisual');
    assert.equal(sumPlan1[0].mechanic, 'sumVisual');

    const monoComplete0 = planSessionRoundMechanics('mono', 'monoComplete', 6, { sessionIndex: 0 });
    const monoComplete1 = planSessionRoundMechanics('mono', 'monoComplete', 6, { sessionIndex: 1 });
    const monoComplete2 = planSessionRoundMechanics('mono', 'monoComplete', 6, { sessionIndex: 2 });
    assert.equal(monoComplete0[0].mechanic, 'monoComplete');
    assert.equal(monoComplete1[0].mechanic, 'monoComplete');
    assert.equal(monoComplete2[0].mechanic, 'monoComplete');
    assert.notEqual(monoComplete0[1].mechanic, monoComplete1[1].mechanic);
    assert.equal(isObjectiveScopedPlan('mono', 'monoComplete', monoComplete0), true);
    assert.equal(isObjectiveScopedPlan('mono', 'monoComplete', monoComplete1), true);
    assert.equal(isObjectiveScopedPlan('mono', 'monoComplete', monoComplete2), true);

    const logic0 = planSessionRoundMechanics('logica', 'classify', 6, { difficulty: 2, sessionIndex: 0 });
    const logic1 = planSessionRoundMechanics('logica', 'classify', 6, { difficulty: 2, sessionIndex: 1 });
    assert.equal(logic0[0].mechanic, 'classify');
    assert.equal(logic1[0].mechanic, 'classify');
    assert.notEqual(logic0[1].mechanic, logic1[1].mechanic);

    const subPlan = planSessionRoundMechanics('restas', 'subStars', 6, { sessionIndex: 0 });
    assert.equal(isObjectiveScopedPlan('restas', 'subStars', subPlan), true);

    const monoPlan = planSessionRoundMechanics('mono', 'monoListen', 6, { sessionIndex: 1 });
    assert.equal(isObjectiveScopedPlan('mono', 'monoListen', monoPlan), true);

    const numBig = planSessionRoundMechanics('numeros', 'findNum', 6, { numericMax: 20 });
    assert.equal(isObjectiveScopedPlan('numeros', 'findNum', numBig, { numericMax: 20 }), true);

    const concrete = planSessionRoundMechanics('sumas', 'sumVisual', 6, { concreteMathOnly: true });
    assert.equal(isObjectiveScopedPlan('sumas', 'sumVisual', concrete, { concreteMathOnly: true }), true);

    const buildWord = planSessionRoundMechanics('silabas', 'buildWord', 6, { sessionIndex: 2 });
    assert.equal(isObjectiveScopedPlan('silabas', 'buildWord', buildWord), true);

    const phono = planSessionRoundMechanics('abc', 'phonological', 6, { sessionIndex: 2 });
    assert.equal(isObjectiveScopedPlan('abc', 'phonological', phono), true);

    const fixed = planSessionRoundMechanics('mono', 'monoListen', 6, { fixedMechanicMode: true, sessionIndex: 3 });
    assert.equal(isObjectiveScopedPlan('mono', 'monoListen', fixed, { fixedMechanicMode: true }), true);

    // Verifica que isObjectiveScopedPlan rechace contaminación fuera de objetivo
    assert.equal(
      isObjectiveScopedPlan('silabas', 'buildWord', [{ roundIndex: 0, mechanic: 'phraseRead', label: 'Leer frase' }]),
      false,
    );
  });
});

