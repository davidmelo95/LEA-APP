import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateCountRound,
  generateLogicRound,
  generateMathOpRound,
  generateMemoryDeck,
} from './exerciseGenerator';
import { evaluateTraceCoverage, TRACE_GUIDES } from '../data/strokes';
import { ConcreteDifficulty } from '../types/lea';

test('generateCountRound produces valid unique options including target across all levels', () => {
  for (const lv of [1, 2, 3, 4, 5] as ConcreteDifficulty[]) {
    for (let i = 0; i < 15; i++) {
      const round = generateCountRound(lv);
      assert.ok(round.options.includes(round.target));
      assert.equal(new Set(round.options).size, round.options.length, 'options must be unique');
      assert.ok(round.target >= 1);
    }
  }
});

test('generateMathOpRound never generates negative subtraction answers and keeps unique options', () => {
  for (const lv of [1, 2, 3, 4, 5] as ConcreteDifficulty[]) {
    for (let i = 0; i < 20; i++) {
      const add = generateMathOpRound('add', lv);
      assert.equal(add.answer, add.a + add.b);
      assert.ok(add.options.includes(add.answer));
      assert.equal(new Set(add.options).size, add.options.length);

      const sub = generateMathOpRound('sub', lv);
      assert.equal(sub.answer, sub.a - sub.b);
      assert.ok(sub.answer >= 0, 'subtraction answer must be non-negative');
      assert.ok(sub.options.includes(sub.answer));
      assert.equal(new Set(sub.options).size, sub.options.length);
    }
  }
});

test('generateMemoryDeck creates exact pairs with unambiguous sum results', () => {
  const sumDeck = generateMemoryDeck('sumas', 6, ['perla', 'concha', 'coral', 'pez', 'estrellaMar']);
  assert.equal(sumDeck.length, 12);
  const pairCounts: Record<string, number> = {};
  for (const c of sumDeck) pairCounts[c.pairId] = (pairCounts[c.pairId] || 0) + 1;
  assert.equal(Object.keys(pairCounts).length, 6);
  for (const count of Object.values(pairCounts)) assert.equal(count, 2);

  const numDeck = generateMemoryDeck('numero_cantidad', 4, ['cristal', 'copo', 'gemaAzul', 'pinguino', 'coronaHielo']);
  assert.equal(numDeck.length, 8);
});

test('generateLogicRound creates valid compare, pattern, and oddOne rounds', () => {
  const objs = ['manzana', 'florMagica', 'mariposa', 'bellota', 'hongoBosque'] as const;
  const cmp = generateLogicRound(2, [...objs], 'compare');
  assert.notEqual(cmp.leftCount, cmp.rightCount);
  assert.equal(cmp.correctSide, (cmp.leftCount ?? 0) > (cmp.rightCount ?? 0) ? 'left' : 'right');

  const pat = generateLogicRound(2, [...objs], 'pattern');
  assert.ok(pat.patternOptions?.includes(pat.correctObj!));

  const odd = generateLogicRound(2, [...objs], 'oddOne');
  assert.equal(odd.oddItems?.filter((x) => x.isOdd).length, 1);
});

test('evaluateTraceCoverage tolerates slight child hand deviation while rejecting empty strokes', () => {
  const line = TRACE_GUIDES[0];
  assert.equal(evaluateTraceCoverage(line, []).passed, false);
  // Slightly offset points along the horizontal line
  const drawn = line.strokes[0].map((p) => ({ x: p.x + 4, y: p.y - 5 }));
  const res = evaluateTraceCoverage(line, drawn);
  assert.equal(res.passed, true);
  assert.ok(res.coverage >= 0.72);
});
