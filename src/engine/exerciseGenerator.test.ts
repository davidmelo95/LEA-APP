import test from 'node:test';
import assert from 'node:assert/strict';
import {
  generateAdaptiveSyllableRound,
  generateCountRound,
  generateLogicRound,
  generateMathOpRound,
  generateMemoryDeck,
  generatePhonologicalRound,
  generatePhraseRound,
  generateWordRound,
} from './exerciseGenerator';
import { createInitialItemMastery, recordAttemptOnItem } from './adaptive';
import { evaluateTraceCoverage, TRACE_GUIDES, sampleTraceStroke, advanceTraceCheckpoint } from '../data/strokes';
import { getWordsForFamilies } from '../data/curriculum';
import { ADVENTURE_LEVELS, getNextRecommendedLevel, isLevelUnlocked } from '../data/levels';
import { MOTIVATIONAL_PHRASES } from '../data/phrases';
import { audioEngine } from '../audio/audioEngine';
import { buildFullAudioCatalog, getAudioCoverageSummary } from '../audio/audioCatalog';
import { createDefaultProfile } from '../storage/storage';
import { ConcreteDifficulty, ItemMastery, WorldObjectKind } from '../types/lea';

function makeSeededRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (1664525 * s + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

const SAMPLE_OBJECTS: WorldObjectKind[] = ['perla', 'concha', 'coral', 'pez', 'estrellaMar'];

test('ADAPTIVE PROOF: confusing MI with ME generates significantly more MI exercises and includes ME as contrast distractor', () => {
  const now = 500_000;
  const itemMastery: Record<string, ItemMastery> = {};

  // Master ma, me, mo, mu with future nextReviewAt
  for (const syl of ['ma', 'me', 'mo', 'mu']) {
    let rec = createInitialItemMastery(syl, 'syllable', 'mono', 'read_mono', now - 10_000);
    for (let i = 0; i < 4; i++) {
      rec = recordAttemptOnItem(rec, { correct: true, firstTry: true, assisted: false, timestamp: now - 5000 + i * 100 });
    }
    itemMastery[syl] = rec;
  }

  // Child repeatedly confuses 'mi' with 'me'
  let miRec = createInitialItemMastery('mi', 'syllable', 'mono', 'read_mono', now - 10_000);
  for (let i = 0; i < 3; i++) {
    miRec = recordAttemptOnItem(miRec, {
      correct: false,
      firstTry: true,
      assisted: false,
      confusedWith: 'me',
      timestamp: now - 3000 + i * 100,
    });
  }
  itemMastery['mi'] = miRec;

  const rng = makeSeededRng(42);
  let miChosen = 0;
  let meIncludedWhenMiTarget = 0;
  const trials = 200;

  for (let i = 0; i < trials; i++) {
    const round = generateAdaptiveSyllableRound(
      1,
      { type: 'family', value: 'M' },
      rng,
      { itemMastery, now },
    );
    if (round.target.syllable === 'mi') {
      miChosen++;
      if (round.options.some((o) => o.syllable === 'me')) {
        meIncludedWhenMiTarget++;
      }
    }
  }

  // Uniform baseline across 5 syllables is 20% (~40/200). Adaptive engine must strongly target 'mi'.
  assert.ok(
    miChosen >= 110,
    `Expected confused syllable 'mi' to appear heavily (>= 110/200), got ${miChosen}/200`,
  );
  assert.equal(
    meIncludedWhenMiTarget,
    miChosen,
    'Whenever confused syllable mi is targeted, confused distractor me must be included for contrast',
  );
});

test('ADAPTIVE PROOF: spaced-review overdue items are prioritized over future-scheduled mastered items', () => {
  const now = 1_000_000;
  const itemMastery: Record<string, ItemMastery> = {};
  for (const syl of ['sa', 'se', 'si', 'so', 'su']) {
    itemMastery[syl] = {
      ...createInitialItemMastery(syl, 'syllable', 'mono', 'read_mono', now - 100_000),
      attempts: 5,
      correct: 5,
      firstTryCorrect: 5,
      recentAutonomous: [true, true, true, true, true],
      recentMastery: 100,
      historicalMastery: 90,
      mastery: 95,
      nextReviewAt: syl === 'sa' ? now - 10_000 : now + 500_000,
    };
  }

  const rng = makeSeededRng(101);
  let saCount = 0;
  for (let i = 0; i < 200; i++) {
    const round = generateAdaptiveSyllableRound(
      1,
      { type: 'family', value: 'S' },
      rng,
      { itemMastery, now },
    );
    if (round.target.syllable === 'sa') saCount++;
  }

  // Uniform is ~40/200; overdue spaced review should boost 'sa' clearly above uniform
  assert.ok(saCount >= 75, `Expected overdue item 'sa' to be prioritized (>= 75/200), got ${saCount}/200`);
});

test('strict family gating prevents unlearned syllable combinations from appearing in early word rounds', () => {
  const mOnlyWords = getWordsForFamilies(['M']);
  assert.ok(mOnlyWords.length >= 2, 'M-only words (e.g. mamá, mimo) must exist');
  for (const w of mOnlyWords) {
    assert.ok(
      w.requiredFamilies.every((f) => f === 'M'),
      `Word "${w.word}" requires unlearned families: ${w.requiredFamilies.join(',')}`,
    );
  }

  const rng = makeSeededRng(7);
  for (let i = 0; i < 30; i++) {
    const round = generateWordRound(1, rng, {
      levelParams: { allowedFamilies: ['M', 'P'], targetItemIds: [] },
    });
    assert.ok(
      round.word.requiredFamilies.every((f) => f === 'M' || f === 'P'),
      `Generated word "${round.word.word}" leaked unlearned family`,
    );
  }
});

test('ADVENTURE_LEVELS provides 165 distinct progressive stages with valid prerequisites and unlocking', () => {
  assert.equal(ADVENTURE_LEVELS.length, 165);
  const ids = new Set(ADVENTURE_LEVELS.map((l) => l.id));
  assert.equal(ids.size, 165, 'all 165 level IDs must be unique');

  for (const lv of ADVENTURE_LEVELS) {
    assert.ok(lv.title.length >= 3);
    assert.ok(lv.objective.length >= 8);
    for (const req of lv.prerequisites) {
      assert.ok(ids.has(req), `Invalid prerequisite ${req} on ${lv.id}`);
    }
  }

  const first = ADVENTURE_LEVELS[0];
  const second = ADVENTURE_LEVELS[1];
  assert.equal(isLevelUnlocked(first, []), true);
  assert.equal(isLevelUnlocked(second, []), false);
  assert.equal(isLevelUnlocked(second, [first.id]), true);

  const profile = createDefaultProfile();
  const rec0 = getNextRecommendedLevel(profile);
  assert.equal(isLevelUnlocked(rec0, []), true);
  profile.completedLevels = [rec0.id];
  const rec1 = getNextRecommendedLevel(profile);
  assert.notEqual(rec1.id, rec0.id);
});

test('MOTIVATIONAL_PHRASES reaches >= 250 unique phrases with zero mismatched shared clip files', () => {
  assert.ok(MOTIVATIONAL_PHRASES.length >= 250, `Expected >= 250 phrases, got ${MOTIVATIONAL_PHRASES.length}`);
  const ids = new Set<string>();
  const texts = new Set<string>();
  const clipToText = new Map<string, string>();

  for (const p of MOTIVATIONAL_PHRASES) {
    assert.equal(ids.has(p.id), false, `Duplicate phrase id: ${p.id}`);
    ids.add(p.id);
    assert.equal(texts.has(p.text), false, `Duplicate phrase text: ${p.text}`);
    texts.add(p.text);
    if (p.clipFile) {
      const existing = clipToText.get(p.clipFile);
      assert.equal(
        existing,
        undefined,
        `Clip file ${p.clipFile} is wrongly shared between "${existing}" and "${p.text}"`,
      );
      clipToText.set(p.clipFile, p.text);
    }
  }
});

test('Spanish speech normalizer and audio catalog cover math symbols and full educational corpus', () => {
  assert.equal(audioEngine.normalizeSpanishForSpeech('3 + 2 = 5'), '3 más 2 igual a 5');
  assert.equal(audioEngine.normalizeSpanishForSpeech('7 − 4'), '7 menos 4');
  const catalog = buildFullAudioCatalog();
  assert.ok(catalog.length >= 400);
  const summary = getAudioCoverageSummary();
  assert.equal(summary.totalCatalogClips, catalog.length);
  assert.ok(summary.recordedToAuditCount > 0);
  const pending = catalog.filter(c=>c.status==='pendiente');
  assert.equal(summary.pendingCount,pending.length);
  const expectedPendingFase8 = ['extra_37117591.mp3', 'extra_8817d11a.mp3'];
  assert.deepEqual(
    pending.map((c) => c.fileName).sort(),
    expectedPendingFase8,
    'Solo se permiten los 2 pendientes temporales §40 registrados para Fase 8',
  );
  for (const p of pending) {
    const expanded = audioEngine.expandRecordedSpeech({ text: p.spokenText });
    assert.ok(
      expanded.length > 0 && expanded.every((part) => Boolean(audioEngine.resolveRecordedClip(part))),
      `Pendiente temporal §40 sin respaldo grabado válido: ${p.fileName} (${p.spokenText})`,
    );
  }
  assert.ok(pending.every(c=>c.status==='pendiente'));
});

test('generateCountRound, generateMathOpRound, phonological and phrase rounds stay valid across difficulties', () => {
  const rng = makeSeededRng(99);
  for (const lv of [1, 2, 3, 4, 5] as ConcreteDifficulty[]) {
    for (let i = 0; i < 10; i++) {
      const round = generateCountRound(lv, SAMPLE_OBJECTS, rng);
      assert.ok(round.options.includes(round.target));
      assert.equal(new Set(round.options).size, round.options.length);
      assert.ok(round.target >= 1);

      const add = generateMathOpRound('add', lv, SAMPLE_OBJECTS, rng);
      assert.equal(add.answer, add.a + add.b);
      assert.ok(add.options.includes(add.answer));

      const sub = generateMathOpRound('sub', lv, SAMPLE_OBJECTS, rng);
      assert.equal(sub.answer, sub.a - sub.b);
      assert.ok(sub.answer >= 0);
      assert.ok(sub.options.includes(sub.answer));
    }
  }

  const phono = generatePhonologicalRound(1, rng);
  assert.ok(phono.options.some((o) => o.id === phono.correctId));

  const phrase = generatePhraseRound(2, rng);
  assert.equal(phrase.options.filter((o) => o.correct).length, 1);
});

test('generateMemoryDeck creates exact pairs and generateLogicRound produces valid rounds', () => {
  const sumDeck = generateMemoryDeck('sumas', 6, SAMPLE_OBJECTS);
  assert.equal(sumDeck.length, 12);
  const pairCounts: Record<string, number> = {};
  for (const c of sumDeck) pairCounts[c.pairId] = (pairCounts[c.pairId] || 0) + 1;
  assert.equal(Object.keys(pairCounts).length, 6);
  for (const count of Object.values(pairCounts)) assert.equal(count, 2);

  const objs: WorldObjectKind[] = ['manzana', 'florMagica', 'mariposa', 'bellota', 'hongoBosque'];
  const cmp = generateLogicRound(2, objs, 'compare');
  const groups = [cmp.leftGroup!, cmp.middleGroup!, cmp.rightGroup!];
  assert.equal(new Set(groups.map(g=>g.count)).size,3);
  assert.equal(cmp.correctSide,(['left','middle','right'] as const)[groups.findIndex(g=>g.count===Math.max(...groups.map(h=>h.count)))]);

  const pat = generateLogicRound(2, objs, 'pattern');
  assert.ok(pat.patternOptions?.includes(pat.correctObject!));

  const odd = generateLogicRound(2, objs, 'oddOne');
  assert.equal(odd.oddItems?.filter((x) => x.isOdd).length, 1);
});

test('evaluateTraceCoverage tolerates slight child hand deviation while rejecting empty strokes', () => {
  const line = TRACE_GUIDES[0];
  assert.equal(evaluateTraceCoverage(line, []).passed, false);
  const drawn = line.strokes[0].map((p) => ({ x: p.x + 4, y: p.y - 5 }));
  const res = evaluateTraceCoverage(line, drawn);
  assert.equal(res.passed, true);
  assert.ok(res.coverage >= 0.72);
});


test('ordered trace requires the complete path, rejects endpoint skips and accepts sampled movement',()=>{
  const guide=TRACE_GUIDES.find(t=>t.id==='num_1')!;
  const points=sampleTraceStroke(guide.strokes[0]);
  assert.ok(points.length>10);
  assert.equal(advanceTraceCheckpoint(points,0,points[points.length-1]),0);
  let index=0;
  for(const p of points.slice(0,Math.floor(points.length*.7))) index=advanceTraceCheckpoint(points,index,p);
  assert.ok(index<points.length);
  for(const p of points.slice(index)) index=advanceTraceCheckpoint(points,index,p);
  assert.equal(index,points.length);
});
test('32 worlds have unique extended musical arrangements', async()=>{
  const {buildWorldMusicPattern}=await import('../audio/musicEngine');
  const {WORLDS}=await import('../data/worlds');
  const arrangements=Object.values(WORLDS).map(w=>JSON.stringify(buildWorldMusicPattern(w.musicTheme ?? 'fairy',w.id)));
  assert.equal(new Set(arrangements).size,32);
});

 test('recorded audio resolves numbers, original clips and reports the real missing prompts',async()=>{const {findRecordedText,supplementalClipFile}=await import('../audio/audioCatalog');const {numberClip}=await import('../data/curriculum');const {buildStarRewardAnnouncement}=await import('../audio/audioEngine');const {getWorldRewards}=await import('../data/rewardsCatalog');assert.equal(numberClip(100),'num_100.mp3');assert.equal(findRecordedText('¡Hola! Elige un juego para aprender y divertirte.'),'hello.mp3');assert.equal(audioEngine.resolveRecordedClip({text:'veintidós',contentType:'number'}),'num_22.mp3');assert.equal(supplementalClipFile('¡Ganaste tres estrellas!'),supplementalClipFile('ganaste tres estrellas'));const items=buildStarRewardAnnouncement(3,getWorldRewards('hadas')[0],true).items;assert.equal(items[2].text,'¡Conseguiste una nueva flor encantada!');assert.ok(buildFullAudioCatalog().some(e=>e.spokenText===items[2].text));});

test('Respaldo español distingue el nombre de letra de la palabra y evita locuciones incorrectas en memorama',()=>{
 assert.equal(audioEngine.normalizeSpanishForSpeech('Y','letter'),'ye');
 assert.equal(audioEngine.normalizeSpanishForSpeech('Y','word'),'y');
 assert.equal(audioEngine.normalizeSpanishForSpeech('M minúscula','letter'),'eme minúscula');
 assert.equal(audioEngine.normalizeSpanishForSpeech('M de Mono','letter'),'eme de Mono');
 for(const card of generateMemoryDeck('mayus_minus',4,['perla'],()=>.5))assert.equal(card.clipFile,undefined,card.uid);
 for(const card of generateMemoryDeck('letra_dibujo',4,['perla'],()=>.5).filter(c=>c.kind==='letterArt'))assert.equal(card.clipFile,undefined,card.uid);
});

test('Muse cubre el catálogo completo y las operaciones dinámicas hasta cien con MP3',async()=>{
 const {numberToSpanish,numberClip}=await import('../data/curriculum');
 const {MUSE_RECORDED_FILES}=await import('../audio/recordedFiles');
 assert.equal(MUSE_RECORDED_FILES.size,4097);
 const missing:string[]=[];
 const check=(text:string,contentType?:import('../audio/audioEngine').SpeechContentType,clipFile?:string)=>{
  const parts=audioEngine.expandRecordedSpeech({text,contentType,clipFile});
  if(!parts.length||parts.some(p=>!audioEngine.resolveRecordedClip(p)))missing.push(text);
 };
 for(let a=0;a<=100;a++){
  check(numberToSpanish(a),'number',numberClip(a));
  for(let b=0;b<=100;b++){
   if(a+b<=100)check('¿Cuánto es '+numberToSpanish(a)+' más '+numberToSpanish(b)+'?','math');
   if(b<=a){
    check('¿Cuánto es '+numberToSpanish(a)+' menos '+numberToSpanish(b)+'?','math');
    if(b>0)check('Tienes '+numberToSpanish(a)+' y quitas '+numberToSpanish(b)+'. Toca '+numberToSpanish(b)+' para ver cuántos quedan.','math');
   }
  }
 }
 for(const e of buildFullAudioCatalog())check(e.spokenText,undefined,e.fileName);
 assert.deepEqual(missing.slice(0,20),[]);
});
test('La reproducción nunca invoca la síntesis de voz del sistema',async()=>{
 const {audioEngine:engine}=await import('../audio/audioEngine');
 const old=Object.getOwnPropertyDescriptor(globalThis,'window');
 let calls=0;
 Object.defineProperty(globalThis,'window',{configurable:true,value:{speechSynthesis:{speak:()=>calls++,cancel:()=>{}}}});
 try{
  await engine.playSequence([{text:'Locución de prueba inexistente ZZXXQQ'}]);
  assert.equal(calls,0);
  assert.ok(engine.getMissingSpeech().some(e=>e.text==='Locución de prueba inexistente ZZXXQQ'));
 }finally{if(old)Object.defineProperty(globalThis,'window',old);else Reflect.deleteProperty(globalThis,'window');}
});


test('minimo tres opciones de respuesta desde dificultad inicial',()=>{
 const rng=makeSeededRng(931);
 for(let i=0;i<50;i++){
  const syl=generateAdaptiveSyllableRound(1,{type:'family',value:'M'},rng,{});
  assert.ok(syl.options.length>=3);
  const cmp=generateLogicRound(1,SAMPLE_OBJECTS,'compare');
  assert.equal(new Set([cmp.leftGroup?.count,cmp.middleGroup?.count,cmp.rightGroup?.count]).size,3);
 }
});
