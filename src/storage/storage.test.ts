import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialDatabase,
  migrateLegacyProgress,
  parseBackupJson,
  createDefaultProfile,
} from './storage';

test('migrates legacy leah_progress_v2 stars idempotently and preserves backup', () => {
  const profile = createDefaultProfile();
  const legacyJson = JSON.stringify({ count: 3, sumVisual: 2, mono: 3, abcFind: 2 });
  const mig = migrateLegacyProgress(profile, legacyJson);

  assert.equal(mig.migrated, true);
  assert.equal(mig.profile.areaStars.numeros, 3);
  assert.equal(mig.profile.areaStars.sumas, 2);
  assert.equal(mig.profile.areaStars.mono, 3);
  assert.equal(mig.profile.areaStars.abc, 2);
  assert.deepEqual(mig.backup, { count: 3, sumVisual: 2, mono: 3, abcFind: 2 });
});

test('parseBackupJson validates valid exports and rejects corrupted data safely', () => {
  const db = createInitialDatabase(null);
  const raw = JSON.stringify(db);
  const parsed = parseBackupJson(raw);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.data.profiles[0].name, 'Leah');
  }

  const badJson = parseBackupJson('{broken');
  assert.equal(badJson.ok, false);

  const emptyProfiles = parseBackupJson(JSON.stringify({ version: 2, profiles: [] }));
  assert.equal(emptyProfiles.ok, false);
});
