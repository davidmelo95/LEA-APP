import test from 'node:test';
import assert from 'node:assert/strict';
import {SpeechQueueController} from './audioEngine';

test('feedback remains queued until each recording ends naturally',async()=>{
 const starts:string[]=[],ends:string[]=[],releases:Array<()=>void>=[];
 const queue=new SpeechQueueController((item,_token,_rate,registerCancel)=>new Promise<void>(resolve=>{
  starts.push(item.text);
  const finish=()=>{ends.push(item.text);resolve()};
  releases.push(finish);registerCancel(finish);
 }));
 const intro=queue.playPrioritySequence([{text:'Instrucción completa'}]);
 const praise=queue.enqueue({text:'¡Muy bien!'},undefined,true);
 assert.deepEqual(starts,['Instrucción completa']);assert.deepEqual(ends,[]);
 releases.shift()!();await intro;
 assert.deepEqual(starts,['Instrucción completa','¡Muy bien!']);
 assert.deepEqual(ends,['Instrucción completa']);
 releases.shift()!();await praise;
 assert.deepEqual(ends,['Instrucción completa','¡Muy bien!']);
});

test('navigation cancels current and queued recordings without unresolved promises',async()=>{
 const starts:string[]=[];
 const queue=new SpeechQueueController((item,_token,_rate,cancel)=>new Promise<void>(resolve=>{starts.push(item.text);cancel(resolve)}));
 const first=queue.playPrioritySequence([{text:'Instrucción'}]);
 const second=queue.enqueue({text:'Elogio'},undefined,true);
 queue.stopAll();await Promise.all([first,second]);
 assert.deepEqual(starts,['Instrucción']);
});
