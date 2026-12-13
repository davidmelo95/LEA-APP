import test from 'node:test';
import assert from 'node:assert/strict';
import {PETS,canEquipOutfit,getOutfitReward,getOutfitCount,normalizePet} from './pets';
import {createDefaultProfile,normalizeProfile} from '../storage/storage';
import {ALL_WORLD_IDS} from './worlds';
test('exactly four pets per group and eight stable ids; old avatars migrate safely',()=>{
 assert.equal(PETS.length,8);assert.equal(new Set(PETS.map(p=>p.id)).size,8);
 assert.equal(PETS.filter(p=>p.group==='nina').length,4);assert.equal(PETS.filter(p=>p.group==='nino').length,4);
 assert.equal(normalizePet('coral','nina'),'conejitaLuna');assert.equal(normalizePet('superRayo','nino'),'dino');
 for(const pet of PETS){const p=createDefaultProfile({companionId:pet.id});assert.equal(normalizeProfile(p).companionId,pet.id)}
});
test('outfits unlock only after earning the required treasure, and survive profile migration',()=>{
 const p=createDefaultProfile();assert.equal(getOutfitCount(p),0);assert.equal(canEquipOutfit(p,'auto'),true);
 for(const id of ALL_WORLD_IDS){const reward=getOutfitReward(id);assert.ok(reward);assert.equal(canEquipOutfit(p,id),false);const owned={...p,unlockedRewardIds:[reward.id],outfitId:id};assert.ok(canEquipOutfit(owned,id));assert.equal(normalizeProfile(owned).outfitId,id)}
 assert.equal(normalizeProfile({...p,outfitId:'hielo'}).outfitId,'auto');
});
