import {test} from 'node:test';
import assert from 'node:assert/strict';
import {fitWritingPaper} from './compactWritingLayout';
test('six letters fit together on short phone paper',()=>{
 const layout=fitWritingPaper(['MI','MAMÁ'],[0,1],540,188);
 assert.equal(layout.pages.length,1);assert.ok(layout.cell>=46&&layout.cell<=84);
});
test('long dictation paginates by whole words without losing any',()=>{
 const words=['MI','MAMÁ','ME','AMA','Y','MI','PAPÁ','ME','MIMA'];
 const layout=fitWritingPaper(words,words.map((_,i)=>i),310,125);
 assert.ok(layout.pages.length>1);assert.deepEqual(layout.pages.flat(),words.map((_,i)=>i));
});
test('greater space never needs smaller cells for the same phrase',()=>{
 const words=['MI','MAMÁ'];const ids=[0,1];
 assert.ok(fitWritingPaper(words,ids,700,220).cell>=fitWritingPaper(words,ids,380,120).cell);
});
