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
