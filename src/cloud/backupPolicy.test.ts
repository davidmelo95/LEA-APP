import { test } from 'node:test';
import assert from 'node:assert/strict';
import { backupDecision, encodeCloudBackup, MAX_BACKUP_BYTES } from './backupPolicy';
import type { LeaDatabase } from '../types/lea';
const snapshot = (localRevision: number, payload: string) => ({localRevision,payload});
test('first device backup and newer revisions can be written', () => {
  assert.equal(backupDecision(undefined,snapshot(1,'a')),'write');
  assert.equal(backupDecision(snapshot(1,'a'),snapshot(2,'b')),'write');
});
test('unchanged snapshots do not consume writes; old or equal conflicting revisions cannot overwrite', () => {
  assert.equal(backupDecision(snapshot(2,'a'),snapshot(2,'a')),'unchanged');
  assert.equal(backupDecision(snapshot(2,'a'),snapshot(1,'b')),'conflict');
  assert.equal(backupDecision(snapshot(2,'a'),snapshot(2,'b')),'conflict');
});
test('backup size uses UTF-8 bytes and fails instead of truncating progress', () => {
  assert.throws(()=>encodeCloudBackup({updatedAt:1,profiles:[{name:'ñ'.repeat(MAX_BACKUP_BYTES)}]} as unknown as LeaDatabase),/límite/);
  assert.throws(()=>encodeCloudBackup({} as LeaDatabase),/revisión/);
  assert.equal(encodeCloudBackup({updatedAt:1} as LeaDatabase).localRevision,1);
});

test('a tab must possess the last acknowledged revision before replacing a copy', () => {
  assert.equal(backupDecision(snapshot(2,'a'),snapshot(10,'b'),1),'conflict');
  assert.equal(backupDecision(snapshot(2,'a'),snapshot(10,'b'),null),'conflict');
  assert.equal(backupDecision(snapshot(2,'a'),snapshot(10,'b'),2),'write');
  assert.equal(backupDecision(undefined,snapshot(10,'b'),2),'conflict');
});
