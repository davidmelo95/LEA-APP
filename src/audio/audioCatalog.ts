import { PRACTICE_WORDS, PROMOTED_ES_MX_PRACTICE_WORDS } from '../data/practiceVocabulary';
import { TRACE_GUIDES } from '../data/strokes';
import { ALL_AREAS } from '../data/levels';
import { ALL_REWARDS } from '../data/rewardsCatalog';
import { MUSE_RECORDED_FILES } from './recordedFiles';
import {
  ALPHABET,
  DECODABLE_PHRASES,
  numberToSpanish,
  PHONOLOGICAL_EXERCISES,
  SYLLABLE_FAMILIES,
  WORDS,
} from '../data/curriculum';
import { MOTIVATIONAL_PHRASES } from '../data/phrases';
import { INTERACTIVE_STORIES } from '../data/stories';

export type AudioClipStatus = 'grabado_por_auditar' | 'pendiente';

export interface AudioCatalogEntry {
  id: string;
  fileName: string;
  voiceId: 'femenina-natural';
  contentType:
    | 'instrucciones'
    | 'letras'
    | 'silabas'
    | 'palabras'
    | 'fonologia'
    | 'frases_lectura'
    | 'numeros'
    | 'operaciones'
    | 'motivacion'
    | 'cuentos';
  category:
    | 'instrucciones'
    | 'letras'
    | 'silabas'
    | 'palabras'
    | 'fonologia'
    | 'frases_lectura'
    | 'numeros'
    | 'operaciones'
    | 'motivacion'
    | 'cuentos';
  visibleText: string;
  spokenText: string;
  expectedPronunciation: string;
  phoneticGuide: string;
  status: AudioClipStatus;
}

function statusFor(fileName: string): AudioClipStatus {
  return MUSE_RECORDED_FILES.has(fileName) ? 'grabado_por_auditar' : 'pendiente';
}

/**
 * Complete auditable audio catalog separating:
 * - visibleText (shown on screen)
 * - spokenText (normalized natural Spanish es-MX text)
 * - expectedPronunciation (explicit phonetic guide for isolated vowels, consonants, syllables)
 * - voiceId / contentType / fileName
 * - status ('grabado_por_auditar' for the 138 legacy MP3s vs 'pendiente' for new content)
 */
export function buildFullAudioCatalog(): AudioCatalogEntry[] {
  const entries: Omit<AudioCatalogEntry, 'voiceId' | 'contentType' | 'expectedPronunciation'>[] = [];

  // 1. Core spoken instructions
  const instructions: { file: string; visible: string; spoken: string; guide: string }[] = [
    { file: 'hello.mp3', visible: '¡Hola! Elige un juego para aprender y divertirte.', spoken: '¡Hola! Elige un juego para aprender y divertirte.', guide: 'Tono cálido, amigable, velocidad pausada (0.94x).' },
    { file: 'inst_count.mp3', visible: 'Toca cada dibujo uno por uno y cuenta conmigo.', spoken: 'Toca cada dibujo uno por uno y cuenta en voz alta conmigo.', guide: 'Pausa clara entre cláusulas.' },
    { file: 'count_q.mp3', visible: '¿Cuántos contaste en total?', spoken: '¿Cuántos contaste en total? Toca el número correcto.', guide: 'Entonación ascendente amable en la pregunta.' },
    { file: 'inst_find_num.mp3', visible: 'Busca el número que escuchas.', spoken: 'Busca el número que vas a escuchar.', guide: 'Clara y pausada.' },
    { file: 'inst_catch.mp3', visible: 'Atrapa solo el que te pido.', spoken: 'Toca solamente el que te pido.', guide: 'Enérgica pero suave.' },
    { file: 'inst_mono_listen.mp3', visible: 'Toca la sílaba que suena.', spoken: 'Escucha bien y toca la sílaba que suena.', guide: 'Clara y pausada.' },
    { file: 'inst_mono_choose.mp3', visible: 'Elige una familia de sílabas.', spoken: 'Elige la familia de sílabas que quieres practicar.', guide: 'Cálida.' },
    { file: 'inst_mono_complete.mp3', visible: '¿Qué sílaba falta?', spoken: 'Mira el dibujo. ¿Qué sílaba falta para completar la palabra?', guide: 'Pausa breve después de "dibujo".' },
    { file: 'inst_word_build.mp3', visible: 'Toca las sílabas en orden.', spoken: 'Escucha la palabra y toca sus sílabas en orden.', guide: 'Clara y natural.' },
    { file: 'inst_abc_explore.mp3', visible: 'Explora las 27 letras.', spoken: 'Toca cualquier letra para escuchar su nombre y su palabra.', guide: 'Invitación amable.' },
    { file: 'inst_abc_picture.mp3', visible: 'Toca el dibujo que empieza con la letra.', spoken: 'Escucha la letra y toca el dibujo que va con ella.', guide: 'Clara.' },
    { file: 'inst_phonological.mp3', visible: 'Escucha los sonidos con atención.', spoken: 'Escucha con atención los sonidos de las palabras y elige el dibujo.', guide: 'Ritmo lento para conciencia fonológica.' },
    { file: 'inst_phrase_read.mp3', visible: 'Lee o toca cada palabra.', spoken: 'Lee o toca cada palabra para escucharla y elige el dibujo correcto.', guide: 'Pausada.' },
    { file: 'inst_writing.mp3', visible: 'Sigue el camino azul con tu dedo.', spoken: 'Sigue el camino azul con tu dedo empezando en el número uno.', guide: 'Muy tranquila.' },
    { file: 'inst_memory.mp3', visible: 'Encuentra todas las parejas.', spoken: 'Voltea dos tarjetas y encuentra todas las parejas.', guide: 'Alegre.' },
    { file: 'inst_puzzle.mp3', visible: 'Arma el rompecabezas.', spoken: 'Toca una pieza y luego toca su lugar en el tablero para armar el rompecabezas.', guide: 'Pausada.' },
  ];

  for (const ins of instructions) {
    entries.push({
      id: ins.file.replace('.mp3', ''),
      fileName: ins.file,
      category: 'instrucciones',
      visibleText: ins.visible,
      spokenText: ins.spoken,
      phoneticGuide: ins.guide,
      status: statusFor(ins.file),
    });
  }

  // 2. Alphabet (27 letters: abc_x + sel_x + isolated phoneme)
  for (const entry of ALPHABET) {
    entries.push({
      id: `abc_${entry.key}`,
      fileName: entry.clipAbc,
      category: 'letras',
      visibleText: `${entry.letter} de ${entry.word}`,
      spokenText: `${entry.letter}, de ${entry.word}.`,
      phoneticGuide: entry.phonemeHint,
      status: statusFor(entry.clipAbc),
    });
    entries.push({
      id: `sel_${entry.key}`,
      fileName: entry.clipSelect,
      category: 'letras',
      visibleText: `Selecciona la ${entry.letter} de ${entry.word}`,
      spokenText: `Selecciona la ${entry.letter} de ${entry.word}.`,
      phoneticGuide: `Pronunciación natural mexicana de la letra ${entry.letter} (${entry.phonemeHint}).`,
      status: statusFor(entry.clipSelect),
    });
    entries.push({
      id: `letter_name_${entry.key}`,
      fileName: `letter_name_${entry.key}.mp3`,
      category: 'letras',
      visibleText: entry.officialName,
      spokenText: entry.officialName,
      phoneticGuide: `Nombre oficial aislado de la letra ${entry.letter}: "${entry.officialName}" (${entry.phonemeHint}).`,
      status: statusFor(`letter_name_${entry.key}.mp3`),
    });
  }

  // 3. Syllables across all 20 families
  for (const [famKey, list] of Object.entries(SYLLABLE_FAMILIES)) {
    for (const s of list) {
      const clean = s.syllable.toLowerCase().replace(/ñ/g, 'nn').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const fileName = s.clipFile ?? `sil_${clean}.mp3`;
      entries.push({
        id: `sil_${clean}`,
        fileName,
        category: 'silabas',
        visibleText: s.syllable,
        spokenText: s.syllable,
        phoneticGuide: `Sílaba aislada "${s.syllable}" (familia ${famKey}, como en "${s.word}"). Pronunciar limpia, abierta y sin deletrear letra por letra.`,
        status: statusFor(fileName),
      });
    }
  }

  // 4. All 61 decodable words
  for (const w of WORDS) {
    const fileName = w.clipFile ?? `word_${w.id}.mp3`;
    entries.push({
      id: `word_${w.id}`,
      fileName,
      category: 'palabras',
      visibleText: w.word,
      spokenText: w.word.toLowerCase(),
      phoneticGuide: `Palabra completa "${w.word.toLowerCase()}" (${w.syllables.join('-')}), dicción clara es-MX.`,
      status: statusFor(fileName),
    });
  }

  // 5. Phonological awareness prompts
  for (const ph of PHONOLOGICAL_EXERCISES) {
    const fileName = ph.clipFile ?? (ph.kind === 'initialSound' && !ph.id.startsWith('practice_') ? `phono_${ph.id}_letra.mp3` : `phono_${ph.id}.mp3`);
    entries.push({
      id: `phono_${ph.id}`,
      fileName,
      category: 'fonologia',
      visibleText: ph.promptSpoken,
      spokenText: ph.promptSpoken,
      phoneticGuide: `Conciencia fonológica (${ph.kind}, palabra "${ph.promptWord}"), marcar claramente la rima o el sonido inicial.`,
      status: statusFor(fileName),
    });
  }

  // 6. Decodable reading phrases
  for (const pr of DECODABLE_PHRASES) {
    const fileName = `${pr.id}.mp3`;
    entries.push({
      id: pr.id,
      fileName,
      category: 'frases_lectura',
      visibleText: pr.phrase,
      spokenText: pr.phrase,
      phoneticGuide: 'Lectura pausada de oración infantil decodificable.',
      status: statusFor(fileName),
    });
  }

  // 7. Numbers 1..100
  for (let n = 0; n <= 100; n++) {
    const fileName = `num_${n}.mp3`;
    const spanish = numberToSpanish(n);
    entries.push({
      id: `num_${n}`,
      fileName,
      category: 'numeros',
      visibleText: String(n),
      spokenText: spanish,
      phoneticGuide: `Número "${spanish}" en español mexicano (sin seseo forzado ni acento extranjero).`,
      status: statusFor(fileName),
    });
  }

  // 8. Core math operations (sums & subtractions up to 10)
  const coreSums: [number, number][] = [
    [1, 1], [1, 2], [1, 4], [2, 2], [2, 3], [2, 5],
    [3, 3], [3, 4], [4, 3], [4, 5], [5, 3], [5, 5],
  ];
  for (const [a, b] of coreSums) {
    const fileName = `sum_${a}_${b}.mp3`;
    entries.push({
      id: `sum_${a}_${b}`,
      fileName,
      category: 'operaciones',
      visibleText: `${a} + ${b}`,
      spokenText: `¿Cuánto es ${numberToSpanish(a)} más ${numberToSpanish(b)}?`,
      phoneticGuide: 'Usar siempre "más" (nunca símbolo + sin normalizar).',
      status: statusFor(fileName),
    });
  }

  // 9. All 255 motivational phrases (1-to-1 unique file per phrase)
  for (const p of MOTIVATIONAL_PHRASES) {
    const fileName = p.clipFile ?? p.audioId;
    entries.push({
      id: p.id,
      fileName,
      category: 'motivacion',
      visibleText: p.text,
      spokenText: p.text,
      phoneticGuide: `Contexto "${p.context}". Voz cálida, alegre y cero punitiva.`,
      status: statusFor(fileName),
    });
  }

  // 10. All 5 interactive stories (page narrations)
  for (const st of INTERACTIVE_STORIES) {
    st.pages.forEach((pg, idx) => {
      const fileName = pg.clipFile ?? `story_${st.id}_p${idx + 1}.mp3`;
      entries.push({
        id: `story_${st.id}_p${idx + 1}`,
        fileName,
        category: 'cuentos',
        visibleText: pg.fullText,
        spokenText: pg.fullText,
        phoneticGuide: `Narración infantil expresiva del cuento "${st.title}" (página ${idx + 1}).`,
        status: statusFor(fileName),
      });
    });
  }

  // Additional finite game vocabulary. Unique stable filenames; never overwrite Muse's original clips.
  // Exclude isolated letter names so word clips "a" (extra_e40c292c.mp3) and "Ese" (extra_6799a9e4.mp3) stay in 'palabras'.
  const known = new Set(entries.filter(e=>!e.id.startsWith('letter_name_')).map(e=>normalizeClipText(e.spokenText)));
  const add=(text:string,category:AudioCatalogEntry['category']='instrucciones',file?:string)=>{
    const key=normalizeClipText(text);
    if(!key||known.has(key))return;
    known.add(key);
    const fileName=file??supplementalClipFile(text);
    entries.push({id:fileName.replace('.mp3',''),fileName,category,visibleText:text,spokenText:text,phoneticGuide:'Español mexicano natural, cálido y claro. Leer el texto exacto.',status:statusFor(fileName)});
  };
  for(const text of ["Lectura. Elige tu aventura de letras, sílabas o cuentos.","Escritura. Elige qué quieres trazar hoy.","Matemáticas. Elige números, sumas o restas.","Juegos. Elige memorama, rompecabezas o lógica.","Mi aventura. Elige tu siguiente nivel.","Tus tesoros, estrellas y amigos.","¿Quieres salir del juego o seguimos jugando?","¡Hola! Bienvenida a LEA. Vamos a preparar tu aventura mágica.","Elige los mundos mágicos que más te gusten para jugar.","Conoce a Luna y elige la voz que te guiará.","Ajusta el ritmo de aprendizaje. Todo puede cambiarse después en el Panel de Padres.","Ahora toca las palabras en orden para armar la frase.","¡Buen intento! Vamos al siguiente trazo para seguir practicando.","Mira con calma la opción que brilla de color dorado.","¿En qué caja hay MÁS dibujos? Toca la que tiene más.","¿En qué caja hay MENOS dibujos? Toca la que tiene menos.","Observa el orden. ¿Qué dibujo sigue en el patrón?","Mira bien todos los dibujos y toca el que es DIFERENTE.","Toca los grupos del más pequeño al más grande.","Mira con atención: una tarjeta tiene un detalle diferente. ¡Tócala!","¿De qué dibujo es esta sombra mágica? Tócalo.","¡Encuentra su pareja!","¿Cuánto es?","más","menos","Tienes","Quita","¿Cuántos quedan?","Escucha el orden.","Toca la tarjeta con ese mismo orden.","¡Felicidades!","¡Ganaste una estrella!","¡Ganaste dos estrellas!","¡Ganaste tres estrellas!","Voltea dos tarjetas y encuentra los dibujos iguales.","Encuentra las parejas de letras iguales.","Une cada letra MAYÚSCULA con su minúscula.","Une cada letra con el dibujo que empieza con ella.","Encuentra las parejas de sílabas iguales.","Une cada sílaba con su dibujo.","Une cada número con la cantidad exacta de dibujos.","Lee la palabra y únela con su dibujo.","Une cada suma con su resultado correcto.","Une cada resta con su resultado correcto.","Escucha el sonido y únelo con su dibujo.","Escucha la letra y únela con su tarjeta.","Toca el punto verde y sigue el camino.","Recorre el laberinto hasta llegar al tesoro.","Crea tu propia oración. Elige quién, qué hace y con qué objeto.","Elige quién hace algo.","Elige qué hace.","Elige el objeto.","Escucha y escribe la palabra.","Completa los espacios de la oración.","Escucha y escribe toda la oración."])add(text);
  for(const text of ["¿Qué palabra empieza con estas letras?","¿Cuál empieza con el mismo sonido?"])add(text,'fonologia');
  for(const area of ALL_AREAS)add(area.spokenIntro);
  // Two-digit guides speak the number with its existing num_N MP3; no obsolete yellow-circle instruction.
  for(const t of TRACE_GUIDES.filter(t=>t.category!=='numeros'||t.label.length===1)){add(t.spokenText);add(`Empieza en el círculo amarillo número uno para trazar ${t.label}.`);}
  for(const p of DECODABLE_PHRASES){add(p.questionPrompt,'frases_lectura');for(const word of p.phrase.split(/\s+/))add(word.replace(/[.,¡!¿?]/g,''),'palabras');}
  for(const s of INTERACTIVE_STORIES)for(const page of s.pages){
    if(page.question)add(page.question.prompt,'cuentos');
    if(page.choice){add(page.choice.prompt,'cuentos');for(const opt of page.choice.options)add(opt.spokenFeedback,'cuentos');}
    for(const word of page.words)add(word.replace(/[.,¡!¿?]/g,''),'palabras');
  }
  for(const a of ALPHABET){add(a.word,'palabras');add(`${a.letter} mayúscula`,'letras');add(`${a.letter} minúscula`,'letras');add(`Encuentra la minúscula de ${a.letter} de ${a.word}`,'letras');}
  for(const list of Object.values(SYLLABLE_FAMILIES))for(const s of list)add(s.word,'palabras');
  for(const w of PRACTICE_WORDS)add(w.word,'palabras');
  for(const w of PROMOTED_ES_MX_PRACTICE_WORDS)add(w.word,'palabras',w.id==='ocho_vocab'?'num_8.mp3':`word_${w.id}.mp3`);
  for(const reward of ALL_REWARDS)add(`¡Conseguiste ${reward.article} ${reward.name.charAt(0).toLowerCase()+reward.name.slice(1)}!`,'motivacion');
  for(const label of ['círculo','cuadrado','triángulo','estrella','rombo','hexágono'])add(`Toca la figura que es ${label==='estrella'?'una':'un'} ${label}.`);
  for(const label of ['Animales','Frutas y comida','Vehículos','Naturaleza y cielo','Lugares'])add(`¿Cuál de estos pertenece al grupo de ${label}?`);
  return entries.map((e) => ({
    ...e,
    voiceId: 'femenina-natural' as const,
    contentType: e.category,
    expectedPronunciation: e.phoneticGuide,
  }));
}

export function getAudioCoverageSummary() {
  const catalog = buildFullAudioCatalog();
  const recordedToAudit = catalog.filter((c) => c.status === 'grabado_por_auditar');
  const pending = catalog.filter((c) => c.status === 'pendiente');

  const byCategory: Record<string, { total: number; recorded: number; pending: number }> = {};
  for (const item of catalog) {
    if (!byCategory[item.category]) {
      byCategory[item.category] = { total: 0, recorded: 0, pending: 0 };
    }
    byCategory[item.category].total += 1;
    if (item.status === 'grabado_por_auditar') byCategory[item.category].recorded += 1;
    else byCategory[item.category].pending += 1;
  }

  return {
    totalCatalogClips: catalog.length,
    recordedToAuditCount: recordedToAudit.length,
    pendingCount: pending.length,
    coveragePct: Math.round((recordedToAudit.length / Math.max(1, catalog.length)) * 100),
    byCategory,
  };
}

/**
 * Archivos grabados disponibles en los paquetes completos Mujer y Hombre
 * (mismo catálogo, distinta carpeta por voz). Derivado del catálogo para
 * que nunca se desincronice de él.
 */
export const RECORDED_CLIP_FILES: ReadonlySet<string> = MUSE_RECORDED_FILES;

/**
 * spokenText exacto -> clip, solo cuando el match es inequívoco:
 * si el mismo texto apunta a archivos distintos, se omite (no adivinar).
 */
export const CLIP_BY_EXACT_SPOKEN_TEXT: ReadonlyMap<string, string> = (() => {
  const byText = new Map<string, { fileName: string; category: AudioCatalogEntry['category'] } | null>();
  for (const e of buildFullAudioCatalog()) {
    if (e.status !== 'grabado_por_auditar') continue;
    const prev = byText.get(e.spokenText);
    if (prev === undefined) {
      byText.set(e.spokenText, { fileName: e.fileName, category: e.category });
    } else if (prev !== null && prev.fileName !== e.fileName && prev.category !== e.category) {
      byText.set(e.spokenText, null);
    }
  }
  const out = new Map<string, string>();
  for (const [text, entry] of byText) if (entry) out.set(text, entry.fileName);
  return out;
})();


// Tolerate differences in case, punctuation and spacing, but never guess between ambiguous cross-category clips.
export function supplementalClipFile(text:string):string {
  const key=normalizeClipText(text);
  let hash=2166136261;
  for(const c of key){hash=Math.imul(hash^c.charCodeAt(0),16777619)>>>0;}
  return 'extra_'+hash.toString(16).padStart(8,'0')+'.mp3';
}
export function normalizeClipText(text:string):string {
  return text.normalize('NFC').toLocaleLowerCase('es-MX').replace(/[¿?¡!.,;:"“”]/g,' ').replace(/\s+/g,' ').trim();
}
export const CLIP_BY_NORMALIZED_TEXT: ReadonlyMap<string,string> = (() => {
  const map = new Map<string,{ fileName: string; category: AudioCatalogEntry['category'] }|null>();
  for (const e of buildFullAudioCatalog()) {
    if (e.status !== 'grabado_por_auditar') continue;
    const key = normalizeClipText(e.spokenText);
    const old = map.get(key);
    if (old === undefined) {
      map.set(key, { fileName: e.fileName, category: e.category });
    } else if (old !== null && old.fileName !== e.fileName && old.category !== e.category) {
      map.set(key, null);
    }
  }
  const out = new Map<string, string>();
  for (const [k, entry] of map) if (entry) out.set(k, entry.fileName);
  return out;
})();

/** Prefer the correct category when a word is also an isolated syllable (e.g. "la"). */
export function findRecordedText(text:string,category?:AudioCatalogEntry['category']):string|undefined {
 const key=normalizeClipText(text);
 if(category){
  const matches=typedRecorded.get(category+'|'+key);
  if(matches?.size)return [...matches][0]; // Same normalized speech and same category; stable catalog order.
  // A letter name, isolated syllable, or word is not interchangeable just because its spelling matches.
  if(['letras','silabas','palabras','numeros'].includes(category))return undefined;
 }
 return CLIP_BY_EXACT_SPOKEN_TEXT.get(text)??CLIP_BY_NORMALIZED_TEXT.get(key);
}
const typedRecorded=new Map<string,Set<string>>();
for(const e of buildFullAudioCatalog())if(e.status==='grabado_por_auditar'){const key=e.category+'|'+normalizeClipText(e.spokenText);const set=typedRecorded.get(key)??new Set<string>();set.add(e.fileName);typedRecorded.set(key,set);}
