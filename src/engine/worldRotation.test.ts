import test from 'node:test';
import assert from 'node:assert/strict';
import { getEligibleWorlds, selectNextWorld } from './worldRotation';
import { WorldRotationSettings } from '../types/lea';
import { ALL_WORLD_IDS, BOY_WORLDS, GIRL_WORLDS } from '../data/worlds';

const baseSettings: WorldRotationSettings = {
  preference: 'nina',
  autoRotate: true,
  fixedWorldId: null,
  favorites: [],
  excluded: [],
  customSelected: [],
  history: [],
};

test('exposes 32 original worlds (14 girl + 18 boy) including Jardín de las Hadas and respects preference pools', () => {
  assert.equal(GIRL_WORLDS.length, 14);
  assert.equal(BOY_WORLDS.length, 18);
  assert.equal(ALL_WORLD_IDS.length, 32);
  assert.ok(GIRL_WORLDS.includes('hadas'), 'Jardín de las Hadas must be in girl worlds');
  assert.deepEqual(getEligibleWorlds({ ...baseSettings, preference: 'nina' }), GIRL_WORLDS);
  assert.deepEqual(getEligibleWorlds({ ...baseSettings, preference: 'nino' }), BOY_WORLDS);
  assert.deepEqual(getEligibleWorlds({ ...baseSettings, preference: 'todas' }), ALL_WORLD_IDS);
  assert.deepEqual(
    getEligibleWorlds({ ...baseSettings, preference: 'personalizado', customSelected: ['sirenas', 'robots'] }),
    ['sirenas', 'robots'],
  );
});

test('avoids immediate repeats across consecutive activities when alternatives exist', () => {
  let settings = { ...baseSettings, preference: 'todas' as const };
  let current = selectNextWorld(settings, undefined, () => 0.2);
  settings = { ...settings, history: current.updatedHistory };

  for (let i = 0; i < 16; i++) {
    const next = selectNextWorld(settings, current.nextWorldId, () => (i * 0.17) % 1);
    assert.notEqual(next.nextWorldId, current.nextWorldId, 'must rotate away from current world');
    current = next;
    settings = { ...settings, history: next.updatedHistory };
  }
});

test('handles single remaining world gracefully and respects fixed mode', () => {
  const onlyOne: WorldRotationSettings = {
    ...baseSettings,
    preference: 'personalizado',
    customSelected: ['hielo'],
  };
  const res = selectNextWorld(onlyOne, 'hielo');
  assert.equal(res.nextWorldId, 'hielo');

  const fixed: WorldRotationSettings = {
    ...baseSettings,
    autoRotate: false,
    fixedWorldId: 'bosque',
  };
  const resFixed = selectNextWorld(fixed, 'bosque');
  assert.equal(resFixed.nextWorldId, 'bosque');
});
