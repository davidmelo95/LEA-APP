import { readFileSync } from 'node:fs';
import { test, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { initializeTestEnvironment, assertSucceeds, assertFails } from '@firebase/rules-unit-testing';
import { collection, doc, getDoc, getDocs, setDoc, writeBatch, serverTimestamp, deleteDoc } from 'firebase/firestore';

const projectId='demo-lea-rules';
if(!process.env.FIRESTORE_EMULATOR_HOST)throw new Error('Solo se permiten pruebas en el emulador, nunca en producción.');
let env;
const id='shared-progress-v1';
const hash='a'.repeat(64), otherHash='b'.repeat(64);
const google=(uid)=>env.authenticatedContext(uid,{firebase:{sign_in_provider:'google.com',identities:{}}}).firestore();
const path=(db,uid='adult-a')=>doc(db,'leaAccounts',uid,'deviceBackups',id);
const part=(ref,i=0)=>doc(ref,'parts',String(i));
const manifest=(revision=1,digest=hash,partCount=1)=>({digest,partCount,localRevision:revision,savedAt:serverTimestamp()});
const chunk=(index=0,digest=hash,payload='{"profiles":[]}')=>({index,digest,payload});
function batch(db,ref,revision=1,digest=hash,count=1){
 const b=writeBatch(db);b.set(ref,manifest(revision,digest,count));
 for(let i=0;i<count;i++)b.set(part(ref,i),chunk(i,digest));
 return b;
}
before(async()=>{env=await initializeTestEnvironment({projectId,firestore:{rules:readFileSync('firestore.rules','utf8')}});});
after(async()=>{await env?.cleanup();});
beforeEach(async()=>{await env.clearFirestore();});
test('propietario Google: escritura atómica y lectura de 12 partes',async()=>{
 const db=google('adult-a'),ref=path(db);
 await assertSucceeds(batch(db,ref,1,hash,12).commit());
 assert.equal((await getDoc(ref)).data().partCount,12);
 assert.equal((await getDocs(collection(ref,'parts'))).size,12);
 await assertSucceeds(batch(db,ref,2,otherHash,12).commit());
});
test('dos cuentas, usuario anónimo y proveedor distinto: aislamiento de datos',async()=>{
 const a=google('adult-a'),ref=path(a);
 await assertSucceeds(batch(a,ref).commit());
 for(const db of [google('adult-b'),env.unauthenticatedContext().firestore(),env.authenticatedContext('adult-a',{firebase:{sign_in_provider:'password',identities:{}}}).firestore()]){
  const forbidden=path(db);
  await assertFails(getDoc(forbidden));
  await assertFails(getDoc(part(forbidden)));
  await assertFails(getDocs(collection(db,'leaAccounts','adult-a','deviceBackups')));
  await assertFails(batch(db,forbidden,2,otherHash).commit());
  await assertFails(deleteDoc(forbidden));
  await assertFails(deleteDoc(part(forbidden)));
 }
 const b=google('adult-b');await assertSucceeds(batch(b,path(b,'adult-b')).commit());
});
test('rechaza revisiones anteriores, campos extra, marcas temporales falsas y fragmentos inválidos',async()=>{
 const db=google('adult-a'),ref=path(db);
 await assertSucceeds(batch(db,ref,2).commit());
 await assertFails(batch(db,ref,1,otherHash).commit());
 await assertFails(batch(db,ref,2,otherHash).commit());
 await assertFails(setDoc(ref,{...manifest(3),unexpected:true}));
 await assertFails(setDoc(ref,{...manifest(3),savedAt:new Date(0)}));
 await assertFails(setDoc(ref,manifest(3,hash,13)));
 await assertFails(setDoc(ref,manifest(3,'invalid')));
 await assertFails(setDoc(part(ref),chunk(0,otherHash)));
 await assertFails(setDoc(part(ref,12),chunk(12)));
 await assertFails(setDoc(part(ref),chunk(0,hash,'x'.repeat(540001))));
 assert.equal((await getDoc(ref)).data().localRevision,2);
});
test('copia nueva y fragmento se autorizan juntos, actualización elimina partes sobrantes',async()=>{
 const db=google('adult-a'),ref=path(db);
 await assertFails(setDoc(part(ref),chunk()));
 await assertSucceeds(batch(db,ref,1,hash,3).commit());
 const b=batch(db,ref,2,otherHash,1);b.delete(part(ref,1));b.delete(part(ref,2));
 await assertSucceeds(b.commit());
 assert.equal((await getDocs(collection(ref,'parts'))).size,1);
});
test('rutas ajenas al respaldo están cerradas por defecto',async()=>{
 const db=google('adult-a');
 await assertFails(setDoc(doc(db,'leaAccounts','adult-a'),{name:'demo'}));
 await assertFails(setDoc(doc(db,'other','demo'),{value:1}));
});
test('propietario Google puede eliminar atómicamente un archivo de conflicto y sus partes; terceros no',async()=>{
 const a=google('adult-a'),b=google('adult-b'),anon=env.unauthenticatedContext().firestore();
 const archiveId='archive-123456789012345678901234';
 const refA=doc(a,'leaAccounts','adult-a','deviceBackups',archiveId);
 await assertSucceeds(batch(a,refA,1,hash,3).commit());
 for(const other of [b,anon]){
  const forbidden=doc(other,'leaAccounts','adult-a','deviceBackups',archiveId);
  const badDel=writeBatch(other);badDel.delete(part(forbidden,0));badDel.delete(forbidden);
  await assertFails(badDel.commit());
 }
 const del=writeBatch(a);
 for(let i=0;i<3;i++)del.delete(part(refA,i));
 del.delete(refA);
 await assertSucceeds(del.commit());
 assert.equal((await getDoc(refA)).exists(),false);
 assert.equal((await getDocs(collection(refA,'parts'))).size,0);
});
