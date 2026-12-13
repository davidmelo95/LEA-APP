import {writeFileSync,mkdirSync} from 'node:fs';
import {WORDS,DECODABLE_PHRASES,PHONOLOGICAL_EXERCISES,SYLLABLE_FAMILIES,getWordsForFamilies,getControlledPhrasePool} from '../src/data/curriculum';
import {getSyllableCoverage} from '../src/engine/syllablePractice';
import {getLevelsForArea,ALL_AREAS} from '../src/data/levels';
import {PRACTICE_WORDS,PRACTICE_DECODABLE_WORDS} from '../src/data/practiceVocabulary';
const counts=getSyllableCoverage();
const report={
  vocabulary:{decodable:WORDS.length,contextual: new Set([...WORDS,...PRACTICE_WORDS].map(w=>w.word.toLowerCase())).size,addedDecodable:PRACTICE_DECODABLE_WORDS.length},
  syllables:Object.fromEntries(Object.entries(SYLLABLE_FAMILIES).map(([family,entries])=>[family,Object.fromEntries(entries.map(e=>[e.syllable,counts[e.syllable]]))])),
  gaps:Object.entries(counts).filter(([,n])=>n<3).map(([syllable,examples])=>({syllable,examples})),
  phonological:Object.fromEntries(['rhyme','initialSound','syllableCount'].map(k=>[k,PHONOLOGICAL_EXERCISES.filter(e=>e.kind===k).length])),
  sentences:DECODABLE_PHRASES.length,
  allAreas:ALL_AREAS.map(a=>({area:a.id,levels:getLevelsForArea(a.id).length,mechanics:[...new Set(getLevelsForArea(a.id).map(l=>l.mechanic))]})),
  readingLevels:getLevelsForArea('silabas').map(l=>({id:l.id,title:l.title,pool:l.mechanic==='phraseRead'?getControlledPhrasePool(l.params.allowedFamilies??[],l.difficulty).length:getWordsForFamilies(l.params.allowedFamilies??[]).filter(w=>w.tier<=(l.params.wordMaxTier??l.difficulty)).length})),
  math:[3,5,10,20,30,50,100].map(max=>({max,orderedPositiveSums:max*(max-1)/2,positiveSubtractions:max*(max-1)/2})),
};
mkdirSync('ui-audit',{recursive:true});
writeFileSync('ui-audit/cobertura-pedagogica.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
