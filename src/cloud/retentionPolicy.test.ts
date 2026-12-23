import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  ARCHIVE_MAX_AGE_MS,
  MAX_ARCHIVE_COPIES,
  MAX_TOTAL_COPIES,
  MIN_ARCHIVE_KEEP,
  STALE_DEVICE_MAX_AGE_MS,
  classifyCloudCopy,
  makeArchiveCopyId,
  planRetentionCleanup,
} from './retentionPolicy';

const DAY = 24 * 60 * 60 * 1000;
const NOW = 1_800_000_000_000;
const CURRENT_DEV = 'device-current-11111111';

test('makeArchiveCopyId strictly matches Firestore document ID rule', () => {
  const re = /^[a-zA-Z0-9-]{16,64}$/;
  for (let i = 0; i < 20; i++) {
    const id = makeArchiveCopyId();
    assert.ok(re.test(id), id);
    assert.ok(id.startsWith('archive-'));
  }
});

test('classifyCloudCopy separates all 4 copy classes', () => {
  assert.equal(classifyCloudCopy('shared-progress-v1', CURRENT_DEV), 'shared');
  assert.equal(classifyCloudCopy(CURRENT_DEV, CURRENT_DEV), 'current_device');
  assert.equal(classifyCloudCopy('archive-123456789012345678901234', CURRENT_DEV), 'archive');
  assert.equal(classifyCloudCopy('other-device-22222222', CURRENT_DEV), 'other_device');
});

test('planRetentionCleanup never deletes shared copy, current device, or sole copy', () => {
  const sole = [{ id: 'archive-000000000000000000000001', savedAt: NOW - 200 * DAY }];
  assert.equal(planRetentionCleanup(sole, { currentInstallationId: CURRENT_DEV, now: NOW }).toDelete.length, 0);

  const copies = [
    { id: 'shared-progress-v1', savedAt: NOW - 365 * DAY },
    { id: CURRENT_DEV, savedAt: NOW - 365 * DAY },
    ...Array.from({ length: 10 }, (_, i) => ({
      id: `archive-${String(i).padStart(24, '0')}`,
      savedAt: NOW - i * 2 * DAY,
    })),
  ];
  const { keep, toDelete } = planRetentionCleanup(copies, { currentInstallationId: CURRENT_DEV, now: NOW });
  assert.ok(keep.some((c) => c.id === 'shared-progress-v1'));
  assert.ok(keep.some((c) => c.id === CURRENT_DEV));
  assert.equal(keep.filter((c) => c.id.startsWith('archive-')).length, MAX_ARCHIVE_COPIES);
  assert.equal(toDelete.length, 4);
});

test('planRetentionCleanup retains MIN_ARCHIVE_KEEP even when older than 30 days and prunes stale archives/devices', () => {
  const copies = [
    { id: 'shared-progress-v1', savedAt: NOW },
    { id: CURRENT_DEV, savedAt: NOW },
    // 4 old archives (> 30 days): keep newest 2, delete oldest 2
    ...Array.from({ length: 4 }, (_, i) => ({
      id: `archive-old-${String(i).padStart(20, '0')}`,
      savedAt: NOW - (ARCHIVE_MAX_AGE_MS + (i + 1) * DAY),
    })),
    // 6 other devices (> 60 days for oldest 2): keep newest 4, delete oldest 2
    ...Array.from({ length: 6 }, (_, i) => ({
      id: `other-dev-${String(i).padStart(20, '0')}`,
      savedAt: NOW - (STALE_DEVICE_MAX_AGE_MS + (i + 1) * DAY),
    })),
  ];
  const { keep, toDelete } = planRetentionCleanup(copies, { currentInstallationId: CURRENT_DEV, now: NOW });
  assert.equal(keep.filter((c) => c.id.startsWith('archive-')).length, MIN_ARCHIVE_KEEP);
  assert.equal(keep.filter((c) => c.id.startsWith('other-dev-')).length, 4);
  assert.equal(toDelete.length, 4);
  assert.ok(keep.length + toDelete.length === copies.length);
  assert.ok(keep.length <= MAX_TOTAL_COPIES);
});
