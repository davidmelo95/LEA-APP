import { MUSE_RECORDED_FILES } from '../audio/recordedFiles';
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { VOICE_PACK_LIST, normalizeVoiceId } from '../audio/voiceCatalog';
import { SpeechQueueController } from '../audio/audioEngine';
import { pickNewestDatabase, parseBackupJson, createDefaultProfile, createInitialDatabase } from '../storage/storage';
import {
  ADVENTURE_LEVELS,
  ALL_AREAS,
  didMasterLevel,
  getLevelStatus,
  getLevelsForArea,
  isLevelUnlocked,
  LEVEL_MASTERY_THRESHOLD,
} from '../data/levels';
import { DECODABLE_PHRASES } from '../data/curriculum';
import { INTERACTIVE_STORIES } from '../data/stories';
import { TRACE_GUIDES } from '../data/strokes';
import { planSessionRoundMechanics, getPostSessionContinuation } from './sessionPlanner';
import {
  ALL_LOGIC_KINDS,
  generateLogicRound,
  generateMemoryDeck,
  generatePuzzlePieces,
} from './exerciseGenerator';
import { buildPhraseSpokenSequence } from '../games/LiteracyGames';
import { MemoryVariant, WorldObjectKind } from '../types/lea';

const SAMPLE_OBJECTS: WorldObjectKind[] = ['perla', 'concha', 'coral', 'pez', 'estrellaMar'];

test('AUDIO INTEGRITY: 630 + 630 Muse MP3 files remain completely intact on disk', () => {
  const femDir = path.resolve(process.cwd(), 'public/audio/femenina-natural');
  const mascDir = path.resolve(process.cwd(), 'public/audio/masculina');
  const femFiles = fs.readdirSync(femDir).filter((f) => f.endsWith('.mp3'));
  const mascFiles = fs.readdirSync(mascDir).filter((f) => f.endsWith('.mp3'));
  assert.ok(femFiles.length>=630);assert.deepEqual([...femFiles].sort(),[...MUSE_RECORDED_FILES].sort());
  assert.ok(mascFiles.length>=630);
  assert.deepEqual([...femFiles].sort(), [...mascFiles].sort(), 'Both voice packs must have matching filenames');
});

test('2-VOICE REQUIREMENT: only femenina-natural and masculina exist, and legacy child voices migrate cleanly', () => {
  assert.equal(VOICE_PACK_LIST.length, 2);
  assert.deepEqual(
    VOICE_PACK_LIST.map((v) => v.id),
    ['femenina-natural', 'masculina'],
  );
  assert.equal(normalizeVoiceId('infantil-femenina'), 'femenina-natural');
  assert.equal(normalizeVoiceId('infantil-masculina'), 'masculina');
  assert.equal(normalizeVoiceId('masculina'), 'masculina');
  assert.equal(normalizeVoiceId('unknown'), 'femenina-natural');

  // Verify parseBackupJson migrates a legacy backup with infantil-masculina
  const legacyDb = createInitialDatabase(null);
  (legacyDb.profiles[0].audio as { voiceId: string }).voiceId = 'infantil-masculina';
  const parsed = parseBackupJson(JSON.stringify(legacyDb));
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.data.profiles[0].audio.voiceId, 'masculina');
  }
});

test('SPEECH QUEUE: FIFO counting plays in order and interrupted promises ALWAYS resolve cleanly', async () => {
  const played: string[] = [];
  const queue = new SpeechQueueController(async (item) => {
    await new Promise((r) => setTimeout(r, 15));
    played.push(item.text);
  });

  // Enqueue 1, 2, 3 without interrupting
  const p1 = queue.enqueue({ text: 'uno' });
  const p2 = queue.enqueue({ text: 'dos' });
  const p3 = queue.enqueue({ text: 'tres' });
  await Promise.all([p1, p2, p3]);
  assert.deepEqual(played, ['uno', 'dos', 'tres']);

  // Now interrupt mid-sequence and confirm old promise resolves (never hangs!)
  played.length = 0;
  const slowQueue = new SpeechQueueController(async (item, _token, _rate, registerCancel) => {
    await new Promise<void>((resolve) => {
      let cancelled = false;
      const t = setTimeout(() => {
        if (!cancelled) played.push(item.text);
        resolve();
      }, 40);
      registerCancel(() => {
        cancelled = true;
        clearTimeout(t);
        resolve();
      });
    });
  });

  const interrupted = slowQueue.playPrioritySequence([{ text: 'viejo_1' }, { text: 'viejo_2' }]);
  const replacement = slowQueue.playPrioritySequence([{ text: 'nuevo' }]);
  await Promise.all([interrupted, replacement]);
  assert.deepEqual(played, ['nuevo']);
});

test('STORAGE CONFLICT RESOLUTION: pickNewestDatabase chooses freshest copy and preserves independent totalStarsEarned', () => {
  const older = createInitialDatabase(null);
  older.updatedAt = 1000;
  older.profiles[0].updatedAt = 1000;
  older.profiles[0].totalStarsEarned = 12;

  const newer = createInitialDatabase(null);
  newer.updatedAt = 5000;
  newer.profiles[0].updatedAt = 5000;
  newer.profiles[0].totalStarsEarned = 95;

  const winner = pickNewestDatabase(older, newer);
  assert.equal(winner?.profiles[0].totalStarsEarned, 95);
  assert.equal(pickNewestDatabase(newer, older)?.profiles[0].totalStarsEarned, 95);
});

test('MASTERY-GATED LEVELS: requires >= 70% accuracy, supports all 6 LevelStatus states, and respects parentUnlockAllLevels', () => {
  assert.equal(didMasterLevel(LEVEL_MASTERY_THRESHOLD - 1), false);
  assert.equal(didMasterLevel(LEVEL_MASTERY_THRESHOLD), true);

  const profile = createDefaultProfile();
  const areaLevels = getLevelsForArea('numeros');
  const lv1 = areaLevels[0];
  const lv2 = areaLevels[1];

  assert.equal(getLevelStatus(lv1, profile), 'available');
  assert.equal(getLevelStatus(lv2, profile), 'locked');

  // Practiced at 50% (not mastered) -> practiced or in_progress, lv2 still locked
  profile.practicedLevels = [lv1.id];
  profile.levelBestAccuracy = { [lv1.id]: 50 };
  const status50 = getLevelStatus(lv1, profile);
  assert.ok(status50 === 'in_progress' || status50 === 'practiced', `Unexpected status ${status50}`);
  assert.equal(isLevelUnlocked(lv2, profile.completedLevels, profile), false);

  // Mastered at 85% -> mastered & unlocks lv2
  profile.completedLevels = [lv1.id];
  profile.levelBestAccuracy = { [lv1.id]: 85 };
  assert.equal(getLevelStatus(lv1, profile), 'mastered');
  assert.equal(isLevelUnlocked(lv2, profile.completedLevels, profile), true);

  // Overdue target items -> needs_review
  const now = 2_000_000;
  const targetId = lv1.params.targetItemIds[0];
  if (targetId) {
    profile.itemMastery[targetId] = {
      itemId: targetId,
      category: 'number',
      area: 'numeros',
      skillId: lv1.skillId,
      attempts: 4,
      correct: 2,
      firstTryCorrect: 2,
      assistedCorrect: 0,
      recentAutonomous: [false, true, false, false],
      recentMastery: 25,
      historicalMastery: 50,
      mastery: 35,
      nextReviewAt: now - 1000,
      confusions: {},
      lastPracticedAt: now - 10_000,
    };
    assert.equal(getLevelStatus(lv1, profile, now), 'needs_review');
  }

  // Parent unlock all override
  const lockedProfile = createDefaultProfile();
  lockedProfile.parentUnlockAllLevels = true;
  assert.equal(isLevelUnlocked(areaLevels[14], [], lockedProfile), true);
});

test('SESSION PLANNER: alternates compatible mechanics, respects fixedMechanicMode, and guarantees post-session continuation everywhere', () => {
  const varied = planSessionRoundMechanics('numeros', 'count', 6, { fixedMechanicMode: false });
  assert.equal(varied.length, 6);
  assert.ok(new Set(varied.map((r) => r.mechanic)).size >= 2, 'Expected varied mechanics across rounds');

  const fixed = planSessionRoundMechanics('numeros', 'count', 6, { fixedMechanicMode: true });
  assert.equal(new Set(fixed.map((r) => r.mechanic)).size, 1);

  const profile = createDefaultProfile();
  for (const area of ALL_AREAS) {
    const firstLevel = getLevelsForArea(area.id)[0];
    const nextAction = getPostSessionContinuation(
      { area: area.id, mechanic: firstLevel.mechanic, levelId: firstLevel.id, difficulty: 1 },
      profile,
      { autonomousAccuracy: 90, stars: 3 },
    );
    assert.ok(nextAction.label.length > 0);
    assert.ok(nextAction.mechanic.length > 0);

    // Also test free-practice (no levelId)
    const freeAction = getPostSessionContinuation(
      { area: area.id, mechanic: firstLevel.mechanic, difficulty: 2 },
      profile,
      { autonomousAccuracy: 60, stars: 1 },
    );
    assert.ok(freeAction.label.length > 0);
  }
});

test('MEMORAMA: all 12 variants generate valid decks up to 24 cards with ZERO duplicate visuals across distinct pairs', () => {
  const allVariants: MemoryVariant[] = [
    'imagen_imagen',
    'letra_letra',
    'mayus_minus',
    'letra_dibujo',
    'silaba_silaba',
    'silaba_imagen',
    'numero_cantidad',
    'palabra_imagen',
    'suma_resultado',
    'resta_resultado',
    'sonido_imagen',
    'sonido_letra',
  ];

  for (const variant of allVariants) {
    const requestedPairs = variant === 'numero_cantidad' ? 10 : 12;
    const deck = generateMemoryDeck(variant, requestedPairs, SAMPLE_OBJECTS);
    assert.equal(deck.length, requestedPairs * 2, `Variant ${variant} card count mismatch`);

    const byPair = new Map<string, typeof deck>();
    for (const card of deck) {
      const list = byPair.get(card.pairId) ?? [];
      list.push(card);
      byPair.set(card.pairId, list);
    }
    assert.equal(byPair.size, requestedPairs, `Variant ${variant} pair count mismatch`);

    // Ensure no two distinct pairs share identical visualKey (prevents ambiguous matches!)
    const seenVisualPairs = new Map<string, string>();
    for (const [pairId, cards] of byPair.entries()) {
      assert.equal(cards.length, 2);
      for (const c of cards) {
        const owner = seenVisualPairs.get(c.visualKey);
        assert.ok(
          !owner || owner === pairId,
          `Variant ${variant}: visualKey "${c.visualKey}" collides between pairs ${owner} and ${pairId}`,
        );
        seenVisualPairs.set(c.visualKey, pairId);
      }
    }
  }
});

test('ROMPECABEZAS: split-image grids cover 2, 4, 6, 9, 12, 16, 25, 36 pieces cleanly covering 600x400 artwork', () => {
  const sizes = [2, 4, 6, 9, 12, 16, 25, 36] as const;
  for (const count of sizes) {
    const spec = generatePuzzlePieces(count);
    assert.equal(spec.total, count);
    assert.equal(spec.cols * spec.rows, count);
    assert.equal(spec.ordered.length, count);
    assert.equal(spec.shuffledIndices.length, count);
    const totalArea = spec.ordered.reduce((acc, p) => acc + p.vw * p.vh, 0);
    assert.ok(Math.abs(totalArea - 600 * 400) < 0.01, `Puzzle ${count} area mismatch`);
    assert.equal(
      spec.shuffledIndices.every((v, i) => v === i),
      false,
      `Puzzle ${count} must never start already solved`,
    );
  }
});

test('LOGIC (11 mechanics), PHRASES (28 + spoken questionPrompt), WRITING (65 guides), STORIES (16 stories)', () => {
  assert.equal(ALL_LOGIC_KINDS.length, 11);
  for (const kind of ALL_LOGIC_KINDS) {
    const round = generateLogicRound(2, SAMPLE_OBJECTS, kind);
    assert.equal(round.kind, kind);
    assert.ok(round.promptText.length >= 10);
  }

  assert.ok(DECODABLE_PHRASES.length >= 28, `Expected >= 28 phrases, got ${DECODABLE_PHRASES.length}`);
  for (const entry of DECODABLE_PHRASES) {
    const spoken = buildPhraseSpokenSequence(entry, 'listen_comprehend');
    assert.equal(spoken.length, 2);
    assert.equal(spoken[0].text, entry.phrase);
    assert.equal(spoken[1].text, entry.questionPrompt);
  }

  assert.ok(TRACE_GUIDES.length >= 65, `Expected >= 65 writing trace guides, got ${TRACE_GUIDES.length}`);
  assert.equal(INTERACTIVE_STORIES.length, 16);
  const storyIds = new Set(INTERACTIVE_STORIES.map((s) => s.id));
  for (const lv of ADVENTURE_LEVELS.filter((l) => l.area === 'cuentos' && l.mechanic === 'story')) {
    assert.ok(lv.params.storyId && storyIds.has(lv.params.storyId), `Missing story ${lv.params.storyId}`);
  }
});

test('FANTASÍA CONTEMPORÁNEA WORLDS: all 32 worlds have pastel tokens, 10 distinct objects, and music themes', async () => {
  const { ALL_WORLD_IDS, WORLDS, pickWorldObjectForRound } = await import('../data/worlds');
  assert.equal(ALL_WORLD_IDS.length, 32);

  for (const wid of ALL_WORLD_IDS) {
    const w = WORLDS[wid];
    assert.ok(w, `Missing world ${wid}`);
    assert.ok(w.palette.ink.startsWith('#'), `${wid} missing ink`);
    assert.ok(w.palette.accent.startsWith('#'), `${wid} missing accent`);
    assert.ok(w.palette.soft.startsWith('#'), `${wid} missing soft`);
    assert.ok(w.palette.sky.startsWith('#'), `${wid} missing sky`);
    assert.equal(w.palette.hills.length, 3, `${wid} must define 3 pastel hills`);
    assert.ok(w.palette.land.startsWith('#'), `${wid} missing land`);
    assert.ok(w.palette.edge.startsWith('#'), `${wid} missing edge`);
    assert.ok(w.palette.cloth.startsWith('#'), `${wid} missing cloth`);
    assert.ok((w.musicTheme ?? '').length > 0, `${wid} missing musicTheme`);
    assert.equal(w.objects.length, 10, `${wid} must have 10 objects`);
    assert.equal(new Set(w.objects).size, 10, `${wid} objects must be distinct`);
    const roundObjects = new Set([1, 2, 3, 4, 5, 6].map((r) => pickWorldObjectForRound(wid, r)));
    assert.equal(roundObjects.size, 6, `${wid} should vary objects across 6 rounds`);
  }
});

test('320 COLLECTIBLES CATALOG: 10 unique rewards per world × 32 worlds with deterministic progression', async () => {
  const { ALL_WORLD_IDS } = await import('../data/worlds');
  const { ALL_REWARDS, TOTAL_CATALOG_REWARDS, getWorldRewards, pickNextWorldReward } = await import(
    '../data/rewardsCatalog'
  );

  assert.equal(ALL_REWARDS.length, 320);
  assert.equal(TOTAL_CATALOG_REWARDS, 320);
  assert.equal(new Set(ALL_REWARDS.map((r) => r.id)).size, 320);

  for (const wid of ALL_WORLD_IDS) {
    const list = getWorldRewards(wid);
    assert.equal(list.length, 10, `Expected 10 rewards in ${wid}`);
    for (const item of list) {
      assert.ok(item.name.length > 2);
      assert.ok(['un nuevo', 'una nueva', 'unos nuevos', 'unas nuevas'].includes(item.article));
    }
  }

  // Deterministic progression through Hadas rewards without repeating until all 10 unlocked
  const unlocked: string[] = [];
  for (let i = 0; i < 10; i++) {
    const pick = pickNextWorldReward('hadas', unlocked);
    assert.equal(pick.isNew, true);
    assert.equal(unlocked.includes(pick.reward.id), false);
    unlocked.push(pick.reward.id);
  }
  const eleventh = pickNextWorldReward('hadas', unlocked);
  assert.equal(eleventh.isNew, false);
});

test('STAR & REWARD SPANISH NARRATION: natural singular/plural agreement and exact reward phrasing', async () => {
  const { formatSpanishStarsCount, buildStarRewardAnnouncement } = await import('../audio/audioEngine');
  const { getWorldRewards } = await import('../data/rewardsCatalog');

  assert.equal(formatSpanishStarsCount(1), 'una estrella');
  assert.equal(formatSpanishStarsCount(2), 'dos estrellas');
  assert.equal(formatSpanishStarsCount(3), 'tres estrellas');

  const hadasFlower = getWorldRewards('hadas')[0]; // Flor encantada (una nueva)
  const ann3 = buildStarRewardAnnouncement(3, hadasFlower, true);
  assert.equal(ann3.starHeadline, '¡Ganaste tres estrellas!');
  assert.ok(
    ann3.fullSpokenText.toLowerCase().includes('ganaste tres estrellas y conseguiste una nueva flor encantada'),
    `Unexpected announcement: ${ann3.fullSpokenText}`,
  );

  const ann1 = buildStarRewardAnnouncement(1, hadasFlower, true);
  assert.equal(ann1.starHeadline, '¡Ganaste una estrella!');
  assert.ok(ann1.fullSpokenText.toLowerCase().includes('ganaste una estrella'));
});

test('AMBIENT MUSIC ENGINE: 10 local patterns and automatic voice ducking / mute / hidden gain math', async () => {
  const { MUSIC_PATTERNS, computeEffectiveMusicGain } = await import('../audio/musicEngine');
  assert.equal(Object.keys(MUSIC_PATTERNS).length, 10);

  const normal = computeEffectiveMusicGain(0.4, false, false);
  const ducked = computeEffectiveMusicGain(0.4, true, false);
  const muted = computeEffectiveMusicGain(0, false, false);
  const hidden = computeEffectiveMusicGain(0.4, false, true);

  assert.ok(normal > 0);
  assert.ok(ducked > 0 && ducked < normal * 0.5, 'Ducking must meaningfully lower ambient gain');
  assert.equal(muted, 0);
  assert.equal(hidden, 0);
});

test('PWA ICONS: smiling-book-only SVGs (no lea. text) and all 5 PNG assets present on disk', () => {
  const pubDir = path.resolve(process.cwd(), 'public');
  const requiredFiles = [
    'icon.svg',
    'icon-maskable.svg',
    'icon-monochrome.svg',
    'pwa-192x192.png',
    'pwa-512x512.png',
    'pwa-maskable-512x512.png',
    'pwa-monochrome-512x512.png',
    'apple-touch-icon.png',
  ];
  for (const file of requiredFiles) {
    const full = path.join(pubDir, file);
    assert.ok(fs.existsSync(full), `Missing PWA asset: ${file}`);
    assert.ok(fs.statSync(full).size > 200, `PWA asset appears empty: ${file}`);
  }
  for (const svgFile of ['icon.svg', 'icon-maskable.svg', 'icon-monochrome.svg']) {
    const content = fs.readFileSync(path.join(pubDir, svgFile), 'utf8');
    assert.equal(/<text/i.test(content), false, `${svgFile} must NOT contain <text> / "lea." wordmark`);
  }
});


 test('Un fallo al reproducir una locución no bloquea la cola siguiente',async()=>{const spoken:string[]=[];const q=new SpeechQueueController(async item=>{if(item.text==='fallo')throw new Error('clip');spoken.push(item.text);});await q.playPrioritySequence([{text:'fallo'},{text:'siguiente'}]);assert.deepEqual(spoken,['siguiente']);});

test('Locuciones largas y conteo rápido conservan el orden y todos los elementos',async()=>{
 const spoken:string[]=[];const rates:(number|undefined)[]=[];
 const q=new SpeechQueueController(async(item,_token,rate)=>{spoken.push(item.text);rates.push(rate);});
 const items=Array.from({length:35},(_,i)=>({text:String(i+1),...(i===5?{rateOverride:.8}:{})}));
 await q.playPrioritySequence(items,1);
 assert.deepEqual(spoken,items.map(i=>i.text));assert.equal(rates[5],.8);
 spoken.length=0;
 await Promise.all(Array.from({length:100},(_,i)=>q.enqueue({text:String(i+1)})));
 assert.deepEqual(spoken,Array.from({length:100},(_,i)=>String(i+1)));
});

test('El respaldo reintenta las voces después de un catálogo vacío o exclusivamente inglés',async()=>{
 const {audioEngine,selectStrictSpanishVoice}=await import('../audio/audioEngine');
 const old=Object.getOwnPropertyDescriptor(globalThis,'window');
 let voices=[{name:'English',lang:'en-US'}];
 const listeners=new Set<()=>void>();
 const fakeWindow={setTimeout,clearTimeout,speechSynthesis:{
  getVoices:()=>voices,
  addEventListener:(_name:string,fn:()=>void)=>listeners.add(fn),
  removeEventListener:(_name:string,fn:()=>void)=>listeners.delete(fn),
 }};
 Object.defineProperty(globalThis,'window',{configurable:true,value:fakeWindow});
 try{
  const first=await audioEngine.waitForVoices(5);
  assert.equal(selectStrictSpanishVoice(first,'femenina-natural'),null);
  assert.equal(listeners.size,0);
  const retry=audioEngine.waitForVoices(100);
  voices=[...voices,{name:'Español mexicano',lang:'es-MX'}];
  for(const listener of [...listeners])listener();
  const found=await retry;
  assert.equal(selectStrictSpanishVoice(found,'femenina-natural')?.lang,'es-MX');
  assert.equal(listeners.size,0);
 }finally{
  if(old)Object.defineProperty(globalThis,'window',old);
  else Reflect.deleteProperty(globalThis,'window');
 }
});
test('Una palabra no toma prestada una grabación aislada de otra categoría',async()=>{
 const {findRecordedText}=await import('../audio/audioCatalog');
 assert.equal(findRecordedText('la','silabas'),'sil_la.mp3');
 assert.notEqual(findRecordedText('la','palabras'),'sil_la.mp3');
 assert.equal(findRecordedText('veintidós','numeros'),'num_22.mp3');
 assert.equal(findRecordedText('M de Mono','letras'),'abc_m.mp3');
});

test('Guardado local inmediato, orden temporal y fallo explícito si el almacenamiento está bloqueado',async()=>{
 const {saveDatabase,loadDatabase,STORAGE_KEY}=await import('../storage/storage');
 const oldLocal=Object.getOwnPropertyDescriptor(globalThis,'localStorage');
 const oldIdb=Object.getOwnPropertyDescriptor(globalThis,'indexedDB');
 const items=new Map<string,string>();
 let blocked=false;
 const mockStorage={
  getItem:(key:string)=>{if(blocked)throw new Error('blocked');return items.get(key)??null;},
  setItem:(key:string,value:string)=>{if(blocked)throw new Error('blocked');items.set(key,value);}
 };
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:mockStorage});
 Object.defineProperty(globalThis,'indexedDB',{configurable:true,value:undefined});
 try{
  const db=createInitialDatabase(null);
  const first={...db,profiles:db.profiles.map(p=>({...p,totalStarsEarned:3}))};
  const second={...db,profiles:db.profiles.map(p=>({...p,totalStarsEarned:8}))};
  const p1=saveDatabase(first);
  const storedFirst=JSON.parse(items.get(STORAGE_KEY)!);
  const p2=saveDatabase(second);
  const storedSecond=JSON.parse(items.get(STORAGE_KEY)!);
  assert.equal(storedSecond.profiles[0].totalStarsEarned,8);
  assert.ok(storedSecond.updatedAt>storedFirst.updatedAt);
  assert.equal((await p1).ok,true);
  assert.equal((await p2).ok,true);
  assert.equal((await loadDatabase()).profiles[0].totalStarsEarned,8);
  blocked=true;
  const failure=await saveDatabase(second);
  assert.equal(failure.ok,false);assert.ok(failure.error);
  assert.ok((await loadDatabase()).profiles.length>0);
 }finally{
  if(oldLocal)Object.defineProperty(globalThis,'localStorage',oldLocal);else Reflect.deleteProperty(globalThis,'localStorage');
  if(oldIdb)Object.defineProperty(globalThis,'indexedDB',oldIdb);else Reflect.deleteProperty(globalThis,'indexedDB');
 }
});

test('Respaldo completo conserva todos los perfiles y configuraciones en un ciclo exportar-restaurar',async()=>{
 const {normalizeProfile,serializeBackupJson,DB_VERSION}=await import('../storage/storage');
 const {createInitialItemMastery,createInitialSkillProgress,recordAttemptOnItem}=await import('./adaptive');
 const {SHOP_WEARABLES,SHOP_FURNITURE,WARDROBE,normalizeRewardProgress}=await import('../data/motivation');
 const {getWorldRewards}=await import('../data/rewardsCatalog');
 const now=1700000000000;
 const db=createInitialDatabase(null);
 const p=createDefaultProfile({id:'backup_a',name:'Perfil A',age:5,onboardingCompleted:true});
 p.priorityAreas=['mono','numeros'];
 p.fixedMechanicMode=true;p.parentUnlockAllLevels=true;
 p.difficultyMode='intermedio';p.areaDifficulty={mono:'facil',numeros:'avanzado'};
 p.sessionLength=8;p.learningAids={...p.learningAids,mono:{audio:'guided',visual:'onDemand'},numeros:{audio:'independent',visual:'minimal'}};
 p.audio={voiceId:'masculina',voiceVolume:.57,musicVolume:.19,sfxVolume:.33,speechRate:.83};
 p.accessibility={reducedMotion:true,vibrationEnabled:false,showCompanion:false,quietAmbient:true};
 p.worldRotation={...p.worldRotation,preference:'todas',autoRotate:false,fixedWorldId:'sirenas',favorites:['sirenas','oceano'],excluded:['robots'],customSelected:['sirenas','oceano','baile'],history:['baile','sirenas']};
 p.totalStarsEarned=52;p.areaStars={mono:3};p.levelStars={mono_lv_1:3};p.completedLevels=['mono_lv_1'];p.practicedLevels=['mono_lv_1','mono_lv_2'];p.levelBestAccuracy={mono_lv_1:95};
 p.advancedMathSuccesses={sumas_20:4};p.collectibles.sirenas=2;p.unlockedRewardIds=getWorldRewards('sirenas').slice(0,2).map(r=>r.id);
 const attempt={id:'backup_attempt',timestamp:now,area:'mono' as const,skillId:'read_syllables',itemId:'syl_ma',correct:true,firstTry:true,assisted:false,responseMs:1500};
 p.recentAttempts=[attempt];p.itemMastery={syl_ma:recordAttemptOnItem(createInitialItemMastery('syl_ma','syllable','mono','read_syllables',now),attempt)};
 p.skills={read_syllables:{...createInitialSkillProgress('read_syllables','mono',now),attempts:1,correct:1,firstTryCorrect:1,recentAutonomous:[true],sessionsCompleted:1}};
 p.sessions=[{id:'backup_session',timestamp:now,area:'mono',gameType:'monoComplete',monoMode:{type:'single',value:'ma'},levelId:'mono_lv_1',worldId:'sirenas',stars:3,autonomousAccuracy:95,totalItems:8,durationSec:74,practiceExampleIds:['mano'],assessment:true}];
 const wearable=SHOP_WEARABLES[0],furniture=SHOP_FURNITURE[0];
 const goal=WARDROBE.find(a=>a.rule.kind==='stars'&&a.rule.target>52);
 p.rewardProgress={sessionsByArea:{mono:9},storyIds:[INTERACTIVE_STORIES[0].id],earnedIds:[wearable.id,furniture.id],wardrobe:{[wearable.slot]:{id:wearable.id,color:2}},room:{[furniture.slot]:furniture.id},customWardrobe:true,spentStars:6,goalId:goal?.id};
 p.rewardProgress=normalizeRewardProgress(p);
 const b=createDefaultProfile({id:'backup_b',name:'Perfil B',age:7,onboardingCompleted:true});b.audio.voiceVolume=.45;
 const source={...db,activeProfileId:b.id,profiles:[normalizeProfile(p),normalizeProfile(b)],legacyBackup:{old_stars:3},updatedAt:now};
 const json=serializeBackupJson(source);
 assert.deepEqual(JSON.parse(json),JSON.parse(JSON.stringify(source)));
 const restored=parseBackupJson(json);assert.ok(restored.ok);
 if(restored.ok){
  assert.deepEqual(JSON.parse(JSON.stringify(restored.data)),JSON.parse(JSON.stringify(source)));
  assert.equal(restored.data.profiles[0].rewardProgress?.spentStars,6);
  assert.equal(restored.data.profiles[0].rewardProgress?.wardrobe[wearable.slot]?.color,2);
  assert.equal(restored.data.profiles[0].rewardProgress?.room[furniture.slot],furniture.id);
  assert.equal(restored.data.profiles[0].advancedMathSuccesses?.sumas_20,4);
 }
 assert.equal(parseBackupJson(JSON.stringify({...source,version:DB_VERSION+1})).ok,false);
 assert.equal(parseBackupJson(JSON.stringify({...source,profiles:[p,p]})).ok,false);
});
