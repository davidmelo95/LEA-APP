import { AudioSettings, VoiceId, WorldRewardItem } from '../types/lea';
import {
  getVoiceCacheName,
  LEGACY_VOICE_CACHE_NAMES,
  normalizeVoiceId,
  VOICE_PACKS,
} from './voiceCatalog';
import { buildFullAudioCatalog, findRecordedText, normalizeClipText, supplementalClipFile, RECORDED_CLIP_FILES } from './audioCatalog';
import { BLOCKED_CONTRADICTORY_CLIP_FILES } from './audioGovernance';
import { musicEngine } from './musicEngine';
import { numberToSpanish } from '../data/curriculum';

const RECORDED_VOICE_IDS: ReadonlySet<VoiceId> = new Set(['femenina-natural', 'masculina']);

export type SpeechContentType =
  | 'instruction'
  | 'letter'
  | 'syllable'
  | 'word'
  | 'number'
  | 'math'
  | 'phrase'
  | 'story'
  | 'phonological';

export interface SpeechItem {
  clipFile?: string;
  text: string;
  contentType?: SpeechContentType;
  /** Optional explicit rate override (e.g. slow reading mode in stories). Recorded MP3s stay at 1.0 unless overridden. */
  rateOverride?: number;
}

export type SfxKind =
  | 'pop'
  | 'bubblePop'
  | 'count'
  | 'ding'
  | 'reward'
  | 'wrong'
  | 'flip'
  | 'snap'
  | 'sparkle'
  | 'traceDone'
  | 'fanfare';

export interface AudioNotice {
  hasSpanishTtsVoice: boolean;
  message: string | null;
}

export interface OfflineDownloadResult {
  cached: number;
  total: number;
  failed: number;
  quotaExceeded: boolean;
  aborted: boolean;
}

type NoticeListener = (notice: AudioNotice) => void;

const SPANISH_LETTER_NAMES: Record<string, string> = {
  a: 'a', b: 'be', c: 'ce', d: 'de', e: 'e', f: 'efe', g: 'ge', h: 'hache',
  i: 'i', j: 'jota', k: 'ka', l: 'ele', m: 'eme', n: 'ene', ñ: 'eñe', o: 'o',
  p: 'pe', q: 'cu', r: 'erre', s: 'ese', t: 'te', u: 'u', v: 'uve', w: 'doble u',
  x: 'equis', y: 'ye', z: 'zeta',
};

const CLIP_SAFETY_TIMEOUT_MS = 12000;
const RECORDED_NUMBER_NAMES=Array.from({length:101},(_,n)=>numberToSpanish(n));

// Semantically equivalent, existing Muse instructions (verified in BOTH voice folders) for wording variants outside the finite catalog.
const RECORDED_INSTRUCTION_ALIASES:Record<string,SpeechItem>=Object.fromEntries([
 ['Cuenta los objetos y elige cuántos hay.',{text:'¿Cuántos contaste en total? Toca el número correcto.',clipFile:'count_q.mp3'}],
 ['Escucha otra vez el orden de la frase.',{text:'Ahora toca las palabras en orden para armar la frase.',clipFile:'extra_aa78cbdf.mp3'}],
 ['Observa los bordes y los colores de la pieza.',{text:'Toca una pieza y luego toca su lugar en el tablero para armar el rompecabezas.',clipFile:'inst_puzzle.mp3'}],
 ['Crea tu propia oración. Elige quién, qué hace y con qué objeto.',{text:'Ahora toca las palabras en orden para armar la frase.',clipFile:'extra_aa78cbdf.mp3'}],
 ['Elige quién hace algo.',{text:'Ahora toca las palabras en orden para armar la frase.',clipFile:'extra_aa78cbdf.mp3'}],
 ['Elige qué hace.',{text:'Ahora toca las palabras en orden para armar la frase.',clipFile:'extra_aa78cbdf.mp3'}],
 ['Elige el objeto.',{text:'Ahora toca las palabras en orden para armar la frase.',clipFile:'extra_aa78cbdf.mp3'}],
 ['¿Cuál de estos pertenece al grupo de alimentos?',{text:'¿Cuál de estos pertenece al grupo de Frutas y comida?',clipFile:'extra_dce8548e.mp3'}],
 ['¿Cuál de estos pertenece al grupo de lugares?',{text:'Toca solamente el que te pido.',clipFile:'inst_catch.mp3'}],
 ['Encuentra las diferencias entre las dos escenas.',{text:'Mira con atención: una tarjeta tiene un detalle diferente. ¡Tócala!',clipFile:'extra_e079764f.mp3'}],
 ['Recorre el laberinto hasta llegar al tesoro.',{text:'Sigue el camino azul con tu dedo empezando en el número uno.',clipFile:'inst_writing.mp3'}],
 ['Elige un tema para practicar.',{text:'¡Hola! Elige un juego para aprender y divertirte.',clipFile:'hello.mp3'}],
 ['Mi aventura. Elige un nivel desbloqueado o toca jugar para continuar.',{text:'¡Hola! Elige un juego para aprender y divertirte.',clipFile:'hello.mp3'}],
 ['¡Muy bien!',{text:'¡Muy bien! Lo lograste.',clipFile:'praise1.mp3'}],
 ['¡Excelente lectura!',{text:'¡Muy bien! Lo lograste.',clipFile:'praise1.mp3'}],
 ['Escucha y elige',{text:'Escucha bien y toca la sílaba que suena.',clipFile:'inst_mono_listen.mp3'}],
 ['Atrapa la sílaba',{text:'Toca solamente el que te pido.',clipFile:'inst_catch.mp3'}],
 ['Atrapa burbujas',{text:'Toca solamente el que te pido.',clipFile:'inst_catch.mp3'}],
 ['Completa la palabra',{text:'Mira el dibujo. ¿Qué sílaba falta para completar la palabra?',clipFile:'inst_mono_complete.mp3'}],
 ['Escucha y escribe la palabra.',{text:'Escucha la palabra y toca sus sílabas en orden.',clipFile:'inst_word_build.mp3'}],
 ['Completa los espacios de la oración.',{text:'Mira el dibujo. ¿Qué sílaba falta para completar la palabra?',clipFile:'inst_mono_complete.mp3'}],
 ['Escucha y escribe toda la oración.',{text:'Ahora toca las palabras en orden para armar la frase.',clipFile:'extra_aa78cbdf.mp3'}],
 ['Familias de sílabas',{text:'Elige la familia de sílabas que quieres practicar.',clipFile:'inst_mono_choose.mp3'}],
 ['Familias silábicas',{text:'Elige la familia de sílabas que quieres practicar.',clipFile:'inst_mono_choose.mp3'}],
 ['Letras y vocales',{text:'Toca cualquier letra para escuchar su nombre y su palabra.',clipFile:'inst_abc_explore.mp3'}],
 ['Palabras y frases',{text:'Escucha la palabra y toca sus sílabas en orden.',clipFile:'inst_word_build.mp3'}],
 ['Números',{text:'Números. Vamos a contar y encontrar números.',clipFile:'extra_7264ef8e.mp3'}],
 ['Sumas',{text:'Sumas. Vamos a juntar objetos y descubrir el total.',clipFile:'extra_b03f1ce4.mp3'}],
 ['Restas',{text:'Restas. Vamos a quitar objetos y ver cuántos quedan.',clipFile:'extra_777e5677.mp3'}],
 ['Escritura',{text:'Escritura. Elige qué quieres trazar hoy.',clipFile:'extra_7d289a98.mp3'}],
 ['Rimas y sonidos',{text:'Escucha con atención los sonidos de las palabras y elige el dibujo.',clipFile:'inst_phonological.mp3'}],
 ['Memorama',{text:'Memorama. Voltea las tarjetas y encuentra cada pareja.',clipFile:'extra_1c3c9aa9.mp3'}],
 ['Rompecabezas',{text:'Rompecabezas. Coloca cada pieza en su lugar.',clipFile:'extra_6c32ce60.mp3'}],
 ['Lógica',{text:'Lógica. Descubre patrones y dónde hay más.',clipFile:'extra_391d3a09.mp3'}],
 ['Cuentos',{text:'Cuentos interactivos. Escucha, toca las palabras y decide la historia.',clipFile:'extra_888e24f9.mp3'}],
 ['¿A dónde viaja primero el gato astronauta?',{text:'¿Qué aventura vamos a descubrir hoy?',clipFile:'phrase_rg_3.mp3'}], // Temporal §40 hasta Fase 8 (regenerar con Muse).
 ['Toca el punto verde. Sigue el camino.',{text:'Sigue el camino azul con tu dedo empezando en el número uno.',clipFile:'inst_writing.mp3'}], // Respaldo §40 hasta grabación dedicada.
 ['Vamos a seguir practicando.',{text:'¡Buen intento! Vamos al siguiente trazo para seguir practicando.',clipFile:supplementalClipFile('¡Buen intento! Vamos al siguiente trazo para seguir practicando.')}],
].map(([key,value])=>[normalizeClipText(key as string),value as SpeechItem]));


/**
 * Normalizes Spanish text for natural Latin American pronunciation:
 * - Converts math operators (+, −, ×, =) to natural Spanish words.
 * - Converts isolated uppercase letters/syllables so TTS engines never spell them out.
 */
export function normalizeSpanishForSpeech(raw: string, contentType?: SpeechContentType): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';

  // Only interpret isolated uppercase characters as letter names in untyped text.
  // A standalone Y in a word or sentence is the conjunction, pronounced i.
  if (contentType === 'letter' || (!contentType && /^[A-ZÑ]$/.test(trimmed))) {
    const lower = trimmed.toLowerCase();
    return SPANISH_LETTER_NAMES[lower] ?? trimmed.replace(/^([A-ZÑ])(?=\s|,)/, (_,l:string)=>SPANISH_LETTER_NAMES[l.toLowerCase()]??l);
  }

  if (contentType === 'syllable' || (contentType === 'word' && /^[A-ZÁÉÍÓÚÑ]$/.test(trimmed)) || /^[A-ZÁÉÍÓÚÑ]{2,4}$/.test(trimmed)) {
    return trimmed.toLowerCase();
  }

  return trimmed
    .replace(/\bLeah\b/gi, 'Lea')
    .replace(/(\d+)\s*\+\s*(\d+)/g, '$1 más $2')
    .replace(/(\d+)\s*[−-]\s*(\d+)/g, '$1 menos $2')
    .replace(/(\d+)\s*×\s*(\d+)/g, '$1 por $2')
    .replace(/\s*=\s*\?/g, '')
    .replace(/\s*=\s*/g, ' igual a ')
    .replace(/\b([A-ZÑ]{2,3})\b/g, (m) => m.toLowerCase())
    .trim();
}

/**
 * Pure helper so unit tests can verify strict Spanish voice selection and zero English fallback.
 */
export function selectStrictSpanishVoice(
  voices: Pick<SpeechSynthesisVoice, 'name' | 'lang'>[],
  voiceId: VoiceId,
): Pick<SpeechSynthesisVoice, 'name' | 'lang'> | null {
  const spanishVoices = voices.filter((v) => /^es(?:[-_]|$)/i.test(v.lang));
  if (spanishVoices.length === 0) return null;

  const pack = VOICE_PACKS[normalizeVoiceId(voiceId)];
  for (const kw of pack.preferredTtsKeywords) {
    const found = spanishVoices.find(
      (v) => v.name.toLowerCase().includes(kw) || v.lang.toLowerCase().includes(kw),
    );
    if (found) return found;
  }

  const mx = spanishVoices.find((v) => /^es-mx/i.test(v.lang));
  if (mx) return mx;
  const latam = spanishVoices.find((v) => /^es-(419|us|co|ar|cl|pe|ec|uy|ve)/i.test(v.lang));
  return latam ?? spanishVoices[0];
}

/**
 * Exact Spanish star phrase ("una estrella", "dos estrellas", "tres estrellas")
 * and combined reward announcement (Spec §17).
 */
export function formatSpanishStarsCount(stars: number): string {
  const clamped = Math.max(1, Math.min(3, Math.round(stars || 1)));
  if (clamped === 1) return 'una estrella';
  if (clamped === 2) return 'dos estrellas';
  return 'tres estrellas';
}

export function buildStarRewardAnnouncement(
  stars: number,
  reward?: WorldRewardItem | null,
  isNewReward = true,
  hasOtherNewPrize = false,
): { starHeadline: string; fullSpokenText: string; items: SpeechItem[] } {
  const countPhrase = formatSpanishStarsCount(stars);
  const starHeadline = `¡Ganaste ${countPhrase}!`;

  if(reward&&(reward.worldId==='reinoDragones'||reward.objectKind==='munecoNieve')&&isNewReward){
    const celebration='¡Mira qué premio tan especial desbloqueaste!';
    return {starHeadline,fullSpokenText:`¡Felicidades! ${starHeadline} ${celebration}`,items:[{text:'¡Felicidades!'},{text:starHeadline},{clipFile:'phrase_pr_2.mp3',text:celebration}]};
  }
  if (reward && isNewReward) {
    const lowerName = reward.name.charAt(0).toLowerCase() + reward.name.slice(1);
    const fullSpokenText = `¡Felicidades! ¡Ganaste ${countPhrase} y conseguiste ${reward.article} ${lowerName}!`;
    return {
      starHeadline,
      fullSpokenText,
      items: [{text:'¡Felicidades!'},{text:starHeadline},{text:`¡Conseguiste ${reward.article} ${lowerName}!`}],
    };
  }
  if (!reward && hasOtherNewPrize) {
    const celebration = '¡Mira qué premio tan especial desbloqueaste!';
    return {
      starHeadline,
      fullSpokenText: `¡Felicidades! ${starHeadline} ${celebration}`,
      items: [{ text: '¡Felicidades!' }, { text: starHeadline }, { clipFile: 'phrase_pr_2.mp3', text: celebration }],
    };
  }

  const fullSpokenText = `¡Felicidades! ${starHeadline}`;
  return {
    starHeadline,
    fullSpokenText,
    items: [{text:'¡Felicidades!'},{text:starHeadline}],
  };
}

/**
 * Pure FIFO sequential speech queue controller (exported for deterministic unit testing).
 * Supports interrupting priority sequences and non-interrupting sequential enqueued clips
 * (e.g. rapid counting taps: "uno", "dos", "tres") while ALWAYS resolving cancelled promises.
 */
export class SpeechQueueController {
  private token = 0;
  private queue: Array<{ item: SpeechItem; rateOverride?: number; resolve: () => void }> = [];
  private processing = false;
  private cancelCurrent: (() => void) | null = null;
  private readonly playSingle: (
    item: SpeechItem,
    token: number,
    rateOverride: number | undefined,
    registerCancel: (fn: () => void) => void,
  ) => Promise<void>;

  private readonly onSpeakingChange?: (speaking: boolean) => void;

  constructor(
    playSingle: (
      item: SpeechItem,
      token: number,
      rateOverride: number | undefined,
      registerCancel: (fn: () => void) => void,
    ) => Promise<void>,
    onSpeakingChange?: (speaking: boolean) => void,
  ) {
    this.playSingle = playSingle;
    this.onSpeakingChange = onSpeakingChange;
  }

  public getToken(): number {
    return this.token;
  }

  public stopAll(): void {
    this.token++;
    const cancel = this.cancelCurrent;
    this.cancelCurrent = null;
    if (cancel) {
      try {
        cancel();
      } catch {
        // ignore
      }
    }
    const pending = this.queue.splice(0, this.queue.length);
    for (const entry of pending) {
      entry.resolve();
    }
  }

  public playPrioritySequence(items: SpeechItem[], rateOverride?: number): Promise<void> {
    this.stopAll();
    if (items.length === 0) return Promise.resolve();
    const promises = items.map((item) => this.enqueue(item, rateOverride, true));
    return Promise.all(promises).then(() => undefined);
  }

  public enqueue(item: SpeechItem, rateOverride?: number, preserveSequence = false): Promise<void> {
    return new Promise<void>((resolve) => {
      // Cap queued short clips to prevent unbounded backlog on frantic rapid taps
      if (!preserveSequence && this.queue.length >= 128) {
        resolve();
        return;
      }
      this.queue.push({ item, rateOverride, resolve });
      if (!this.processing) {
        void this.drain();
      }
    });
  }

  private async drain(): Promise<void> {
    if (this.processing) return;
    this.processing = true;
    this.onSpeakingChange?.(true);
    try {
      while (this.queue.length > 0) {
        const next = this.queue.shift()!;
        const currentToken = this.token;
        try {
          await this.playSingle(
            next.item,
            currentToken,
            next.item.rateOverride ?? next.rateOverride,
            (fn) => {
              if(currentToken===this.token)this.cancelCurrent = fn;
              else fn();
            },
          );
        } catch {
          // A failed clip must not stall subsequent speech or leave rejected promises.
        } finally {
          this.cancelCurrent = null;
          next.resolve();
        }
      }
    } finally {
      this.processing = false;
      this.onSpeakingChange?.(false);
    }
  }
}

class LeaAudioEngine {
  private settings: AudioSettings = {
    voiceId: 'femenina-natural',
    voiceVolume: 1,
    sfxVolume: 0.72,
    musicVolume: 0.35,
    speechRate: 1.0,
  };

  private activeAudio: HTMLAudioElement | null = null;
  private playerAudio: HTMLAudioElement | null = null;
  private audioUnlocked = false;
  private autoplayRetryPending = false;
  private missingSpeech = new Map<string,{text:string;reason:string;count:number}>();
  public getMissingSpeech(){return [...this.missingSpeech.values()].sort((a,b)=>b.count-a.count);}
  private logMissing(text:string,reason:string){const key=normalizeClipText(text);if(!key)return;const old=this.missingSpeech.get(key);if(this.missingSpeech.size<1500||old)this.missingSpeech.set(key,{text,reason,count:(old?.count??0)+1});}
  public exportMissingSpeech(){const pending=buildFullAudioCatalog().filter(e=>e.status==='pendiente').map(e=>({fileName:e.fileName,text:e.spokenText,category:e.category}));const known=new Set(pending.map(e=>normalizeClipText(e.text)));return [...pending,...this.getMissingSpeech().filter(e=>e.reason==='sin grabación disponible'&&!known.has(normalizeClipText(e.text))).map(e=>({fileName:supplementalClipFile(e.text),text:e.text,category:'detectado_en_uso',reason:e.reason,count:e.count}))];}
  private audioCtx: AudioContext | null = null;
  private lastPrompt: SpeechItem[] = [];
  private autoplayBlocked = false;
  public wasAutoplayBlocked() { return this.autoplayBlocked && this.autoplayRetryPending; }
  public consumeAutoplayRetry(): boolean {
    if (!this.autoplayBlocked || !this.autoplayRetryPending) return false;
    this.autoplayRetryPending = false;
    return true;
  }
  public unlock(): void {
    if (typeof window === 'undefined') return;
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
    if (typeof Audio === 'undefined') return;
    if (!this.playerAudio) {
      this.playerAudio = new Audio();
      this.playerAudio.preload = 'auto';
    }
    if (!this.audioUnlocked && !this.activeAudio) {
      this.audioUnlocked = true;
      try {
        // Silent 44-byte WAV unlocks HTMLMediaElement playback across mobile autoplay policies without disturbing active clips.
        const el = this.playerAudio;
        el.muted = true;
        el.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
        const p = el.play();
        if (p) p.then(() => { el.pause(); el.muted = false; }).catch(() => { el.muted = false; this.audioUnlocked = false; });
        else el.muted = false;
      } catch {
        this.audioUnlocked = false;
      }
    }
  }
  private voiceLoadPromise: Promise<SpeechSynthesisVoice[]> | null = null;
  private notice: AudioNotice = { hasSpanishTtsVoice: false, message: null };
  private noticeListeners = new Set<NoticeListener>();
  private legacyCachesCleaned = false;
  private downloadAbortFlag = false;
  private readonly controller: SpeechQueueController;

  constructor() {
    this.controller = new SpeechQueueController(
      async (item, token, rateOverride, registerCancel) => {
        if (token !== this.controller.getToken()) return;
        const playedRecorded = await this.tryPlayRecordedClip(item, token, rateOverride, registerCancel);
        if (!playedRecorded && token === this.controller.getToken()) {
          this.logMissing(item.text,this.resolveRecordedClip(item)?'archivo no reproducido':'sin grabación disponible');
          this.setNotice({hasSpanishTtsVoice:false,message:'No se pudo reproducir una grabación de Muse. Comprueba la conexión o descarga la voz completa. La voz del sistema está desactivada.'});
        }else if(playedRecorded&&token===this.controller.getToken()&&this.notice.message){
          this.setNotice({hasSpanishTtsVoice:false,message:null});
        }
      },
      (speaking) => {
        musicEngine.setDucked(speaking);
      },
    );
  }

  public configure(next: AudioSettings) {
    this.settings = {
      ...next,
      voiceId: normalizeVoiceId(next.voiceId),
    };
    musicEngine.setVolume(this.settings.musicVolume);
    if (!this.legacyCachesCleaned) {
      this.legacyCachesCleaned = true;
      void this.cleanupLegacyAudioCaches();
    }
  }

  public getSettings(): AudioSettings {
    return { ...this.settings };
  }

  public getNotice(): AudioNotice {
    return { ...this.notice };
  }

  public subscribeNotice(listener: NoticeListener): () => void {
    this.noticeListeners.add(listener);
    listener(this.notice);
    return () => {
      this.noticeListeners.delete(listener);
    };
  }

  private setNotice(next: AudioNotice) {
    if (this.notice.hasSpanishTtsVoice === next.hasSpanishTtsVoice && this.notice.message === next.message) {
      return;
    }
    this.notice = next;
    this.noticeListeners.forEach((fn) => fn(this.notice));
  }

  public setLastPrompt(items: SpeechItem[]) {
    this.lastPrompt = items;
  }

  public replayPrompt(): Promise<void> {
    if (this.lastPrompt.length === 0) return Promise.resolve();
    this.autoplayRetryPending = false;
    return this.playSequence(this.lastPrompt);
  }

  public stopAll() {
    this.controller.stopAll();
    musicEngine.setDucked(false);
    if (this.activeAudio) {
      try {
        this.activeAudio.pause();
        this.activeAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.activeAudio = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  public async waitForVoices(timeoutMs = 1100): Promise<SpeechSynthesisVoice[]> {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
    const existing = window.speechSynthesis.getVoices();
    if (existing.some(v=>/^es(?:[-_]|$)/i.test(v.lang))) return existing;
    if (this.voiceLoadPromise) return this.voiceLoadPromise;

    this.voiceLoadPromise = new Promise<SpeechSynthesisVoice[]>((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        window.speechSynthesis.removeEventListener?.('voiceschanged', onChange);
        this.voiceLoadPromise = null;
        resolve(window.speechSynthesis.getVoices());
      };
      const onChange = () => {
        if (window.speechSynthesis.getVoices().some(v=>/^es(?:[-_]|$)/i.test(v.lang))) finish();
      };
      const timer=window.setTimeout(finish, timeoutMs);
      window.speechSynthesis.addEventListener?.('voiceschanged', onChange);
    });

    return this.voiceLoadPromise;
  }

  /**
   * High-priority sequence: cancels currently speaking prompt and speaks items sequentially.
   * Safe to interrupt at any moment — cancelled promises always resolve cleanly.
   */
  public playSequence(items: SpeechItem[], rateOverride?: number): Promise<void> {
    return this.controller.playPrioritySequence(items.flatMap(item=>this.expandRecordedSpeech(item)), rateOverride);
  }

  /**
   * Non-interrupting sequential queue: ideal for counting ("uno", "dos", "tres") or
   * rapid taps where cutting off the previous number mid-word feels broken.
   */
  /** Finish the current instruction before the praise; the recorded clip watchdog
   * resolves missing or stalled audio so the activity cannot stay locked. */
  public playFeedbackSequence(items: SpeechItem[], rateOverride?: number): Promise<void> {
    return Promise.all(items.flatMap(item=>this.expandRecordedSpeech(item)).map(part=>this.controller.enqueue(part,rateOverride,true))).then(()=>undefined);
  }

  public enqueueClip(item: SpeechItem, rateOverride?: number): Promise<void> {
    const expanded=this.expandRecordedSpeech(item);
    return Promise.all(expanded.map(part=>this.controller.enqueue(part,rateOverride))).then(()=>{});
  }

  /**
   * Plays an immediate single clip, cancelling stale instructions (e.g. tapping an option button).
   */
  public playImmediateClip(item: SpeechItem): void {
    void this.playSequence([item]);
  }

  /** Use recorded components for dynamic speech only when ALL pieces exist. */
  public expandRecordedSpeech(item:SpeechItem):SpeechItem[]{
    if(this.resolveRecordedClip(item))return [item];
    const names=RECORDED_NUMBER_NAMES;
    const key=normalizeClipText(item.text);
    const partsForWords=(raw:string):SpeechItem[]=>raw.trim().split(/\s+/).filter(Boolean).map(text=>({text,contentType:'word' as const}));
    const complete=(parts:SpeechItem[])=>parts.length>0&&parts.every(p=>this.resolveRecordedClip(p))?parts:[item];
    const num=(text:string):SpeechItem=>({text,contentType:'number'});
    const subtract=key.match(/^tienes (.+) y quitas (.+) toca (.+) para ver cuántos quedan$/);
    if(subtract&&names.includes(subtract[1])&&names.includes(subtract[2])&&subtract[2]===subtract[3])return complete([{text:'Tienes'},num(subtract[1]),{text:'Quita'},num(subtract[2]),{text:'¿Cuántos quedan?'}]);
    if(/^muy bien quitaste .+ cuántos quedaron$/.test(key))return complete([{text:'¡Muy bien! Lo lograste.',clipFile:'praise1.mp3'},{text:'¿Cuántos quedan?'}]);
    const order=key.match(/^escucha el orden (.+) toca la tarjeta con ese mismo orden$/);
    if(order){const list=item.text.match(/Escucha el orden:\s*(.+?)\.\s*Toca la tarjeta/i)?.[1];if(list)return complete([{text:'Escucha el orden.'},...list.split(',').map(text=>({text:text.trim(),contentType:'word' as const})),{text:'Toca la tarjeta con ese mismo orden.'}]);}
    const search=key.match(/^ojos de detective encuentra dónde está escondido (.+)$/);
    if(search)return complete([{text:'Toca solamente el que te pido.',clipFile:'inst_catch.mp3'}, {text:search[1],contentType:'word'}]);
    const path=key.match(/^sigue el camino con tus ojos cuál llega hasta (.+)$/);
    if(path)return complete([{text:'Toca solamente el que te pido.',clipFile:'inst_catch.mp3'}, {text:path[1],contentType:'word'}]);
    if(key==='toca la figura que es una estrella')return complete([{text:'Toca solamente el que te pido.',clipFile:'inst_catch.mp3'},{text:'estrella',contentType:'word'}]);
    const math=key.match(/^(?:cuánto es )?(.+) (más|menos) (.+)$/);
    if(!math){
      // Only concatenate known word recordings when reading a short label/phrase, never guess an instruction.
      const alias=RECORDED_INSTRUCTION_ALIASES[key];
      if(alias)return complete([alias]);
      if(item.contentType==='word'||item.contentType==='phrase')return complete(partsForWords(key));
      return [item];
    }
    const a=names.indexOf(math[1]),b=names.indexOf(math[3]);
    if(a<0||b<0)return [item];
    const parts:SpeechItem[]=[...(normalizeClipText(item.text).startsWith('cuánto es ')?[{text:'¿Cuánto es?'}]:[]),{text:names[a],contentType:'number'},{text:math[2]},{text:names[b],contentType:'number'}];
    return parts.every(p=>this.resolveRecordedClip(p))?parts:[item];
  }
  public resolveRecordedClip(item: SpeechItem): string | undefined {
    const voiceId = normalizeVoiceId(this.settings.voiceId);
    if (!RECORDED_VOICE_IDS.has(voiceId)) return undefined;
    const allowed = (clip: string | undefined): string | undefined =>
      clip && !BLOCKED_CONTRADICTORY_CLIP_FILES.has(clip) ? clip : undefined;
    const categories = {instruction:'instrucciones',letter:'letras',syllable:'silabas',word:'palabras',number:'numeros',math:'operaciones',phrase:'frases_lectura',story:'cuentos',phonological:'fonologia'} as const;
    const exact = allowed(findRecordedText(item.text,item.contentType?categories[item.contentType]:undefined));
    // If clipFile is absent or is a syllable whose exact text maps to another syllable (e.g. "ña" -> sil_nna.mp3),
    // exact spoken text wins.
    if (exact) {
      return exact;
    }
    if (item.clipFile && RECORDED_CLIP_FILES.has(item.clipFile) && !BLOCKED_CONTRADICTORY_CLIP_FILES.has(item.clipFile)) return item.clipFile;
    if (item.contentType !== 'letter') {
      const supplemental=supplementalClipFile(item.text);
      if(RECORDED_CLIP_FILES.has(supplemental) && !BLOCKED_CONTRADICTORY_CLIP_FILES.has(supplemental))return supplemental;
    }
    // An isolated syllable or number word is acoustically identical (e.g. la, dos, ocho); never use a letter name.
    if(item.contentType==='word')return allowed(findRecordedText(item.text,'silabas')??findRecordedText(item.text,'numeros'));
    if(item.contentType==='syllable')return allowed(findRecordedText(item.text,'palabras'));
    return undefined;
  }

  private async loadCachedClipBlobUrl(voiceId: VoiceId, url: string): Promise<string | null> {
    if (typeof caches === 'undefined' || typeof URL === 'undefined' || typeof URL.createObjectURL !== 'function') return null;
    try {
      const cache = await caches.open(getVoiceCacheName(voiceId));
      const matched = await cache.match(url);
      if (!matched || matched.status !== 200) return null;
      const blob = await matched.blob();
      if (!blob || blob.size === 0) return null;
      return URL.createObjectURL(blob);
    } catch {
      return null;
    }
  }

  private async tryPlayRecordedClip(
    item: SpeechItem,
    token: number,
    rateOverride: number | undefined,
    registerCancel: (fn: () => void) => void,
  ): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    // Respect intentional mute cleanly without raising a missing-clip alert.
    if (this.settings.voiceVolume <= 0.01) return true;
    const clipFile = this.resolveRecordedClip(item);
    if (!clipFile) return false;

    const voiceId = normalizeVoiceId(this.settings.voiceId);
    const url = new URL(`${VOICE_PACKS[voiceId].basePath}/${clipFile}`,document.baseURI).href;

    return new Promise<boolean>((resolve) => {
      if (token !== this.controller.getToken()) {
        resolve(true);
        return;
      }

      let settled = false;
      let triedCache = false;
      let objectUrl: string | null = null;
      const audio = this.playerAudio ?? new Audio();
      this.playerAudio = audio;
      try {
        audio.pause();
      } catch {
        // ignore
      }
      audio.muted = false;
      audio.preload = 'auto';
      audio.volume = Math.max(0, Math.min(1, this.settings.voiceVolume));
      // Preserve natural studio MP3 cadence at 1.0 unless explicit slow/fast override is requested
      const rate = item.rateOverride ?? rateOverride ?? this.settings.speechRate;
      audio.playbackRate = Math.max(0.75, Math.min(1.25, rate));
      this.activeAudio = audio;

      let lastPosition=0;
      let lastProgressAt=Date.now();
      const timer=window.setInterval(()=>{
        if(audio.currentTime>lastPosition+.04){lastPosition=audio.currentTime;lastProgressAt=Date.now();}
        if(Date.now()-lastProgressAt>=CLIP_SAFETY_TIMEOUT_MS){audio.pause();finish(false);}
      },500);

      const cleanupBlob = () => {
        if (objectUrl) {
          try { URL.revokeObjectURL(objectUrl); } catch { /* ignore */ }
          objectUrl = null;
        }
      };

      const finish = (ok: boolean) => {
        if (settled) return;
        settled = true;
        window.clearInterval(timer);
        audio.removeEventListener('ended', onEnded);
        audio.removeEventListener('error', onError);
        cleanupBlob();
        if (this.activeAudio === audio) {
          this.activeAudio = null;
        }
        resolve(ok);
      };

      const tryCacheFallback = () => {
        if (settled || triedCache || token !== this.controller.getToken()) {
          finish(token !== this.controller.getToken());
          return;
        }
        triedCache = true;
        void this.loadCachedClipBlobUrl(voiceId, url).then((blobUrl) => {
          if (settled || token !== this.controller.getToken()) {
            if (blobUrl) { try { URL.revokeObjectURL(blobUrl); } catch { /* ignore */ } }
            finish(token !== this.controller.getToken());
            return;
          }
          if (!blobUrl) {
            finish(false);
            return;
          }
          objectUrl = blobUrl;
          lastPosition = 0;
          lastProgressAt = Date.now();
          audio.src = blobUrl;
          audio.playbackRate = Math.max(0.75, Math.min(1.25, rate));
          const retry = audio.play();
          if (retry) {
            retry.then(() => { this.autoplayBlocked = false; this.autoplayRetryPending = false; }).catch((err: unknown) => {
              if (token !== this.controller.getToken()) { finish(true); return; }
              const name = err && typeof err === 'object' && 'name' in err ? String((err as { name: string }).name) : '';
              if (name === 'AbortError') { finish(true); return; }
              if (name === 'NotAllowedError') { this.autoplayBlocked = true; this.autoplayRetryPending = true; }
              finish(false);
            });
          }
        });
      };

      const onEnded = () => { this.autoplayBlocked = false; this.autoplayRetryPending = false; finish(true); };
      const onError = () => {
        if (token !== this.controller.getToken()) { finish(true); return; }
        tryCacheFallback();
      };

      audio.addEventListener('ended', onEnded);
      audio.addEventListener('error', onError);

      registerCancel(() => {
        try {
          audio.pause();
          audio.currentTime = 0;
        } catch {
          // ignore
        }
        finish(true);
      });

      if(token!==this.controller.getToken()||settled)return;
      audio.src = url;
      audio.playbackRate = Math.max(0.75, Math.min(1.25, rate));
      const playPromise = audio.play();
      if (playPromise) {
        playPromise.then(() => { this.autoplayBlocked = false; this.autoplayRetryPending = false; }).catch((err: unknown) => {
          // If interrupted by cancel/stopAll or AbortError, treat as cleanly stopped rather than raising an error notice.
          if (token !== this.controller.getToken()) {
            finish(true);
            return;
          }
          const name = err && typeof err === 'object' && 'name' in err ? String((err as { name: string }).name) : '';
          if (name === 'AbortError') {
            finish(true);
            return;
          }
          if (name === 'NotAllowedError') {
            this.autoplayBlocked = true;
            this.autoplayRetryPending = true;
            finish(false); // Recorded-only: retry after a real user gesture, never synthesize speech.
            return;
          }
          tryCacheFallback();
        });
      }
    });
  }

  public normalizeSpanishForSpeech(raw: string, contentType?: SpeechContentType): string {
    return normalizeSpanishForSpeech(raw, contentType);
  }

  /**
   * Safely purges obsolete shared audio caches (lea-voice-clips-v1/v2) without touching user progress.
   */
  public async cleanupLegacyAudioCaches(): Promise<void> {
    if (typeof caches === 'undefined') return;
    try {
      const names = await caches.keys();
      await Promise.all(
        names
          .filter((name) => (LEGACY_VOICE_CACHE_NAMES as readonly string[]).includes(name))
          .map((name) => caches.delete(name)),
      );
    } catch {
      // ignore
    }
  }

  public cancelOfflineDownload(): void {
    this.downloadAbortFlag = true;
  }

  public async downloadVoicePackOffline(
    voiceId: VoiceId,
    onProgress?: (loaded: number, total: number) => void,
    signal?: AbortSignal,
  ): Promise<OfflineDownloadResult> {
    const normalized = normalizeVoiceId(voiceId);
    if (!RECORDED_VOICE_IDS.has(normalized) || typeof caches === 'undefined') {
      return { cached: 0, total: RECORDED_CLIP_FILES.size, failed: RECORDED_CLIP_FILES.size, quotaExceeded: false, aborted: false };
    }
    this.downloadAbortFlag = false;
    const files = Array.from(RECORDED_CLIP_FILES);
    const cacheName = getVoiceCacheName(normalized);
    const cache = await caches.open(cacheName);
    let cached = 0;
    let failed = 0;
    let quotaExceeded = false;

    // Bounded batches keep memory usage low while avoiding 4,097 serial network round trips.
    for (let i = 0; i < files.length; i += 4) {
      if (this.downloadAbortFlag || signal?.aborted) {
        return { cached, total: files.length, failed, quotaExceeded, aborted: true };
      }
      const batch=files.slice(i,i+4);
      await Promise.all(batch.map(async file=>{
        if(signal?.aborted||this.downloadAbortFlag||quotaExceeded)return;
        const url=new URL(VOICE_PACKS[normalized].basePath+'/'+file,document.baseURI).href;
        try{
          const existing=await cache.match(url);
          if(!existing||existing.status!==200||!/^(audio\/|application\/octet-stream)/i.test(existing.headers.get('content-type')??'')){
            const response=await fetch(url,{cache:'reload',signal});
            if(response.status!==200||!/^(audio\/|application\/octet-stream)/i.test(response.headers.get('content-type')??''))throw Error('El recurso no es un MP3 válido');
            await cache.put(url,response);
          }
          cached++;
        }catch(err:unknown){
          if(signal?.aborted||this.downloadAbortFlag)return;
          failed++;
          if(err&&typeof err==='object'&&'name' in err&&err.name==='QuotaExceededError')quotaExceeded=true;
        }
      }));
      onProgress?.(cached,files.length);
      if(quotaExceeded||signal?.aborted||this.downloadAbortFlag)return {cached,total:files.length,failed,quotaExceeded,aborted:Boolean(signal?.aborted||this.downloadAbortFlag)};
    }
    return { cached, total: files.length, failed, quotaExceeded, aborted: false };
  }

  public async getOfflineVoicePackCount(voiceId?: VoiceId): Promise<number> {
    if (typeof caches === 'undefined') return 0;
    try {
      const target = normalizeVoiceId(voiceId ?? this.settings.voiceId);
      const cache = await caches.open(getVoiceCacheName(target));
      const keys = await cache.keys();
      return new Set(keys.map(req=>{try{return decodeURIComponent(new URL(req.url).pathname.split('/').pop()??'');}catch{return '';}}).filter(file=>RECORDED_CLIP_FILES.has(file))).size;
    } catch {
      return 0;
    }
  }

  public async getAllOfflineVoiceCounts(): Promise<Record<VoiceId, number>> {
    const [fem, masc] = await Promise.all([
      this.getOfflineVoicePackCount('femenina-natural'),
      this.getOfflineVoicePackCount('masculina'),
    ]);
    return {
      'femenina-natural': fem,
      masculina: masc,
    };
  }

  public playSfx(kind: SfxKind) {
    if (typeof window === 'undefined' || this.settings.sfxVolume <= 0.01) return;
    try {
      if (!this.audioCtx) {
        const AudioCtx =
          window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        this.audioCtx = new AudioCtx();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
      const ctx = this.audioCtx;
      const vol = this.settings.sfxVolume * 0.24;

      const tone = (freq: number, startOffset: number, dur: number, type: OscillatorType = 'sine', volScale = 1) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.002, vol * volScale), ctx.currentTime + startOffset + 0.014);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + startOffset);
        osc.stop(ctx.currentTime + startOffset + dur + 0.02);
      };

      if (kind === 'pop') {
        tone(520, 0, 0.08, 'sine', 0.9);
        tone(700, 0.035, 0.07, 'triangle', 0.85);
      } else if (kind === 'bubblePop') {
        tone(440, 0, 0.05, 'sine', 0.85);
        tone(880, 0.03, 0.09, 'sine', 1.0);
        tone(1180, 0.07, 0.08, 'triangle', 0.7);
      } else if (kind === 'count') {
        tone(640, 0, 0.07, 'triangle', 0.8);
        tone(820, 0.04, 0.07, 'sine', 0.75);
      } else if (kind === 'flip') {
        tone(420, 0, 0.065, 'triangle', 0.8);
      } else if (kind === 'snap') {
        tone(587, 0, 0.08, 'sine', 0.95);
        tone(880, 0.055, 0.13, 'sine', 1.0);
      } else if (kind === 'ding') {
        tone(587, 0, 0.11, 'triangle', 0.95);
        tone(784, 0.08, 0.13, 'triangle', 1.0);
        tone(1046, 0.16, 0.22, 'sine', 1.05);
      } else if (kind === 'reward') {
        tone(659, 0, 0.1, 'triangle', 0.95);
        tone(880, 0.07, 0.11, 'triangle', 1.0);
        tone(1175, 0.14, 0.13, 'sine', 1.0);
        tone(1319, 0.22, 0.22, 'sine', 1.05);
      } else if (kind === 'sparkle') {
        tone(784, 0, 0.07, 'sine', 0.85);
        tone(988, 0.06, 0.08, 'sine', 0.95);
        tone(1175, 0.12, 0.14, 'sine', 0.9);
      } else if (kind === 'traceDone') {
        tone(523, 0, 0.1, 'triangle', 0.9);
        tone(659, 0.08, 0.1, 'triangle', 0.95);
        tone(784, 0.16, 0.12, 'sine', 1.0);
        tone(1046, 0.24, 0.2, 'sine', 1.0);
      } else if (kind === 'wrong') {
        tone(330, 0, 0.13, 'sine', 0.75);
        tone(277, 0.1, 0.16, 'sine', 0.7);
      } else if (kind === 'fanfare') {
        tone(523, 0, 0.13, 'triangle', 1.0);
        tone(659, 0.11, 0.13, 'triangle', 1.0);
        tone(784, 0.22, 0.15, 'triangle', 1.05);
        tone(1046, 0.35, 0.36, 'sine', 1.1);
      }
    } catch {
      // ignore AudioContext restriction errors
    }
  }
}

export const audioEngine = new LeaAudioEngine();
