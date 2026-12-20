import {writeFileSync,mkdirSync} from 'node:fs';
import {WORDS,DECODABLE_WORDS,ACTIVE_WORDS,ACTIVE_DECODABLE_WORDS,DECODABLE_PHRASES,PHONOLOGICAL_EXERCISES,SYLLABLE_FAMILIES,getWordsForFamilies,getControlledPhrasePool} from '../src/data/curriculum';
import {getSyllableCoverage} from '../src/engine/syllablePractice';
import {getLevelsForArea,ALL_AREAS} from '../src/data/levels';
import { TRACE_GUIDES } from '../src/data/strokes';
import { INTERACTIVE_STORIES } from '../src/data/stories';
import { UNIQUE_IMAGE_GALLERY,EXPANDED_CLASSIFY_GROUPS } from '../src/engine/exerciseGenerator';
import {PRACTICE_WORDS,PRACTICE_DECODABLE_WORDS,ACTIVE_PRACTICE_WORDS,ACTIVE_PRACTICE_DECODABLE_WORDS} from '../src/data/practiceVocabulary';
import {EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS,PENDING_ES_MX_REPLACEMENTS} from '../src/data/vocabularyPolicy';
const counts=getSyllableCoverage();
const report={
  vocabulary:{decodable:DECODABLE_WORDS.length,legacyOralOnly:WORDS.filter(w=>!DECODABLE_WORDS.includes(w)).map(w=>w.id),contextual: new Set([...WORDS,...PRACTICE_WORDS].map(w=>w.word.toLowerCase())).size,addedDecodable:PRACTICE_DECODABLE_WORDS.length},
  activeEsMx:{words:ACTIVE_WORDS.length,decodable:ACTIVE_DECODABLE_WORDS.length,contextual:new Set([...ACTIVE_WORDS,...ACTIVE_PRACTICE_WORDS].map(w=>w.word.toLowerCase())).size,practiceWords:ACTIVE_PRACTICE_WORDS.length,practiceDecodable:ACTIVE_PRACTICE_DECODABLE_WORDS.length,excludedFromActiveChildDeck:EXCLUDED_FROM_ACTIVE_CHILD_DECK_IDS.size,pendingMuseReplacements:PENDING_ES_MX_REPLACEMENTS.length},
  syllables:Object.fromEntries(Object.entries(SYLLABLE_FAMILIES).map(([family,entries])=>[family,Object.fromEntries(entries.map(e=>[e.syllable,counts[e.syllable]]))])),
  decodingBySyllable:Object.fromEntries(Object.values(SYLLABLE_FAMILIES).flat().map(s=>[s.syllable,ACTIVE_DECODABLE_WORDS.filter(w=>w.syllables.some(v=>v.toLowerCase().replace(/[áéíóú]/g,c=>c.normalize('NFD')[0])===s.syllable)).length])),
  gaps:Object.entries(counts).filter(([,n])=>n<3).map(([syllable,examples])=>({syllable,examples})),
  phonological:Object.fromEntries(['rhyme','initialSound','syllableCount'].map(k=>[k,PHONOLOGICAL_EXERCISES.filter(e=>e.kind===k).length])),
  sentences:DECODABLE_PHRASES.length,
  writing:Object.fromEntries(['trazos','figuras','vocales','numeros','letras','silabas','palabras'].map(k=>[k,TRACE_GUIDES.filter(g=>g.category===k).length])),
  cognitive:{gallery:UNIQUE_IMAGE_GALLERY.length,classifyGroups:EXPANDED_CLASSIFY_GROUPS.length,puzzleCompositionsPerWorld:4},
  stories:{total:INTERACTIVE_STORIES.length,pages:INTERACTIVE_STORIES.flatMap(s=>s.pages).length,questions:INTERACTIVE_STORIES.flatMap(s=>s.pages).filter(p=>p.question).length},
  allAreas:ALL_AREAS.map(a=>({area:a.id,levels:getLevelsForArea(a.id).length,mechanics:[...new Set(getLevelsForArea(a.id).map(l=>l.mechanic))]})),
  readingLevels:getLevelsForArea('silabas').map(l=>({id:l.id,title:l.title,pool:l.mechanic==='phraseRead'?getControlledPhrasePool(l.params.allowedFamilies??[],l.difficulty).length:getWordsForFamilies(l.params.allowedFamilies??[]).filter(w=>w.tier<=(l.params.wordMaxTier??l.difficulty)).length})),
  math:[3,5,10,20,30,50,100].map(max=>({max,orderedPositiveSums:max*(max-1)/2,positiveSubtractions:max*(max-1)/2})),
};
mkdirSync('ui-audit',{recursive:true});
writeFileSync('ui-audit/cobertura-pedagogica.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
