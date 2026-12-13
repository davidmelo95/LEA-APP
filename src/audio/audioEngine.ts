import { AudioSettings, VoiceId } from '../types/lea';
import { VOICE_PACKS } from './voiceCatalog';
import { CLIP_BY_EXACT_SPOKEN_TEXT, RECORDED_CLIP_FILES } from './audioCatalog';

/** Voces con paquete MP3 grabado completo; Niño/Niña siguen con TTS español. */
const RECORDED_VOICE_IDS: ReadonlySet<VoiceId> = new Set(['femenina-natural', 'masculina']);

export type SpeechContentType = 'instruction' | 'letter' | 'syllable' | 'word' | 'number' | 'math' | 'phrase' | 'story';

export interface SpeechItem {
  clipFile?: string;
  text: string;
  contentType?: SpeechContentType;
}

export type SfxKind = 'pop' | 'ding' | 'wrong' | 'flip' | 'snap' | 'sparkle' | 'fanfare';

export interface AudioNotice {
  hasSpanishTtsVoice: boolean;
  message: string | null;
}

type NoticeListener = (notice: AudioNotice) => void;

const SPANISH_LETTER_NAMES: Record<string, string> = {
  a: 'a', b: 'be', c: 'ce', d: 'de', e: 'e', f: 'efe', g: 'ge', h: 'hache',
  i: 'i', j: 'jota', k: 'ka', l: 'ele', m: 'eme', n: 'ene', ñ: 'eñe', o: 'o',
  p: 'pe', q: 'cu', r: 'erre', s: 'ese', t: 'te', u: 'u', v: 'uve', w: 'doble u',
  x: 'equis', y: 'ye', z: 'zeta',
};

/**
 * Normalizes Spanish text for natural Latin American pronunciation (§14):
 * - Converts math operators (+, −, ×, =) to natural Spanish words.
 * - Converts isolated uppercase letters/syllables (e.g., "MA", "ME", "MI") to lowercase
 *   or natural phonetic form so TTS engines NEVER spell them out or read them as English acronyms.
 */
export function normalizeSpanishForSpeech(raw: string, contentType?: SpeechContentType): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';

  if (contentType === 'letter' || (/^[A-ZÑ]$/.test(trimmed) && trimmed.length === 1)) {
    const lower = trimmed.toLowerCase();
    return SPANISH_LETTER_NAMES[lower] ?? lower;
  }

  if (contentType === 'syllable' || /^[A-ZÁÉÍÓÚÑ]{2,4}$/.test(trimmed)) {
    return trimmed.toLowerCase();
  }

  return trimmed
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
  const spanishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));
  if (spanishVoices.length === 0) return null;

  const pack = VOICE_PACKS[voiceId];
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

class LeaAudioEngine {
  private settings: AudioSettings = {
    voiceId: 'femenina-natural',
    voiceVolume: 1,
    sfxVolume: 0.7,
    musicVolume: 0.35,
    speechRate: 0.94,
  };

  private playToken = 0;
  private activeAudio: HTMLAudioElement | null = null;
  private audioCtx: AudioContext | null = null;
  private cachedUrls = new Map<string, string>();
  private lastPrompt: SpeechItem[] = [];
  private voicesLoaded = false;
  private voiceLoadPromise: Promise<SpeechSynthesisVoice[]> | null = null;
  private notice: AudioNotice = { hasSpanishTtsVoice: true, message: null };
  private noticeListeners = new Set<NoticeListener>();

  public configure(next: AudioSettings) {
    this.settings = { ...next };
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
    return this.playSequence(this.lastPrompt);
  }

  public stopAll() {
    this.playToken++;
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
    if (existing.length > 0) {
      this.voicesLoaded = true;
      return existing;
    }
    if (this.voicesLoaded) return existing;
    if (this.voiceLoadPromise) return this.voiceLoadPromise;

    this.voiceLoadPromise = new Promise<SpeechSynthesisVoice[]>((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        this.voicesLoaded = true;
        window.speechSynthesis.removeEventListener?.('voiceschanged', onChange);
        resolve(window.speechSynthesis.getVoices());
      };
      const onChange = () => {
        if (window.speechSynthesis.getVoices().length > 0) finish();
      };
      window.speechSynthesis.addEventListener?.('voiceschanged', onChange);
      window.setTimeout(finish, timeoutMs);
    });

    return this.voiceLoadPromise;
  }

  public async playSequence(items: SpeechItem[], rateOverride?: number): Promise<void> {
    this.stopAll();
    const token = this.playToken;

    for (const item of items) {
      if (token !== this.playToken) return;
      const playedRecorded = await this.tryPlayRecordedClip(item, token, rateOverride);
      if (!playedRecorded && token === this.playToken) {
        await this.speakSpanishTTS(item.text, token, rateOverride, item.contentType);
      }
    }
  }

  public playImmediateClip(item: SpeechItem): void {
    this.playSequence([item]).catch(() => {});
  }

  private resolveRecordedClip(item: SpeechItem): string | undefined {
    if (!RECORDED_VOICE_IDS.has(this.settings.voiceId)) return undefined;
    const exact = CLIP_BY_EXACT_SPOKEN_TEXT.get(item.text);
    // Sin clipFile: solo match exacto e inequívoco contra el catálogo.
    // Con clipFile de sílaba cuyo texto exacto apunta a otra sílaba
    // (p. ej. "ña" con sil_na.mp3), manda el texto exacto (sil_nna.mp3).
    if (exact && (!item.clipFile || (item.clipFile.startsWith('sil_') && exact.startsWith('sil_')))) {
      return exact;
    }
    if (item.clipFile && RECORDED_CLIP_FILES.has(item.clipFile)) return item.clipFile;
    return undefined;
  }

  private async tryPlayRecordedClip(
    item: SpeechItem,
    token: number,
    rateOverride?: number,
  ): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    const clipFile = this.resolveRecordedClip(item);
    if (!clipFile) return false;

    const url = `${VOICE_PACKS[this.settings.voiceId].basePath}/${clipFile}`;

    return new Promise<boolean>((resolve) => {
      if (token !== this.playToken) {
        resolve(false);
        return;
      }
      const audio = new Audio(this.cachedUrls.get(url) ?? url);
      audio.volume = Math.max(0, Math.min(1, this.settings.voiceVolume));
      const desiredRate = rateOverride ?? this.settings.speechRate;
      audio.playbackRate = Math.max(0.7, Math.min(1.25, desiredRate));
      this.activeAudio = audio;

      const finish = (ok: boolean) => {
        if (this.activeAudio === audio) this.activeAudio = null;
        resolve(ok);
      };

      audio.addEventListener('ended', () => finish(true), { once: true });
      audio.addEventListener('error', () => finish(false), { once: true });

      const playPromise = audio.play();
      if (playPromise) {
        playPromise.catch(() => finish(false));
      }
    });
  }

  public normalizeSpanishForSpeech(raw: string, contentType?: SpeechContentType): string {
    return normalizeSpanishForSpeech(raw, contentType);
  }

  private async speakSpanishTTS(
    text: string,
    token: number,
    rateOverride?: number,
    contentType?: SpeechContentType,
  ): Promise<void> {
    const normalized = this.normalizeSpanishForSpeech(text, contentType);
    if (
      !normalized ||
      token !== this.playToken ||
      typeof window === 'undefined' ||
      !('speechSynthesis' in window)
    ) {
      return;
    }

    const voices = await this.waitForVoices(1100);
    if (token !== this.playToken) return;

    const spanishVoice = selectStrictSpanishVoice(voices, this.settings.voiceId) as SpeechSynthesisVoice | null;

    if (!spanishVoice) {
      this.setNotice({
        hasSpanishTtsVoice: false,
        message:
          'Este dispositivo no tiene una voz en español instalada para textos nuevos. Se reproducen los audios grabados en español y se bloquea el inglés.',
      });
      return;
    }

    this.setNotice({ hasSpanishTtsVoice: true, message: null });

    return new Promise<void>((resolve) => {
      const pack = VOICE_PACKS[this.settings.voiceId];
      const utter = new SpeechSynthesisUtterance(normalized);
      utter.lang = spanishVoice.lang || 'es-MX';
      utter.voice = spanishVoice;
      utter.volume = Math.max(0, Math.min(1, this.settings.voiceVolume));
      const baseRate = rateOverride ?? this.settings.speechRate;
      utter.rate = Math.max(0.68, Math.min(1.2, baseRate + pack.ttsRateOffset));
      utter.pitch = pack.ttsPitch;

      const done = () => resolve();
      utter.onend = done;
      utter.onerror = done;

      try {
        window.speechSynthesis.speak(utter);
      } catch {
        resolve();
      }
    });
  }

  public async downloadVoicePackOffline(
    voiceId: VoiceId,
    onProgress?: (loaded: number, total: number) => void,
  ): Promise<{ cached: number; total: number }> {
    if (!RECORDED_VOICE_IDS.has(voiceId) || typeof caches === 'undefined') {
      return { cached: 0, total: 0 };
    }
    const files = Array.from(RECORDED_CLIP_FILES);
    const cache = await caches.open('lea-voice-clips-v2');
    let cached = 0;

    for (const file of files) {
      const url = `${VOICE_PACKS[voiceId].basePath}/${file}`;
      try {
        const existing = await cache.match(url);
        if (!existing) {
          await cache.add(url);
        }
        cached++;
      } catch {
        // continue gracefully
      }
      onProgress?.(cached, files.length);
    }
    return { cached, total: files.length };
  }

  public async getOfflineVoicePackCount(): Promise<number> {
    if (typeof caches === 'undefined') return 0;
    try {
      const cache = await caches.open('lea-voice-clips-v2');
      const keys = await cache.keys();
      return keys.length;
    } catch {
      return 0;
    }
  }

  public playSfx(kind: SfxKind) {
    if (typeof window === 'undefined' || this.settings.sfxVolume <= 0.01) return;
    try {
      if (!this.audioCtx) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        this.audioCtx = new AudioCtx();
      }
      if (this.audioCtx.state === 'suspended') {
        this.audioCtx.resume().catch(() => {});
      }
      const ctx = this.audioCtx;
      const vol = this.settings.sfxVolume * 0.22;

      const tone = (freq: number, startOffset: number, dur: number, type: OscillatorType = 'sine') => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime + startOffset);
        gain.gain.setValueAtTime(0.001, ctx.currentTime + startOffset);
        gain.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + startOffset + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + startOffset);
        osc.stop(ctx.currentTime + startOffset + dur + 0.02);
      };

      if (kind === 'pop') {
        tone(520, 0, 0.09, 'sine');
        tone(680, 0.04, 0.08, 'triangle');
      } else if (kind === 'flip') {
        tone(420, 0, 0.07, 'triangle');
      } else if (kind === 'snap') {
        tone(587, 0, 0.09, 'sine');
        tone(880, 0.06, 0.14, 'sine');
      } else if (kind === 'ding') {
        tone(587, 0, 0.12, 'triangle');
        tone(784, 0.09, 0.14, 'triangle');
        tone(1046, 0.18, 0.22, 'sine');
      } else if (kind === 'sparkle') {
        tone(784, 0, 0.08, 'sine');
        tone(988, 0.07, 0.08, 'sine');
        tone(1175, 0.14, 0.14, 'sine');
      } else if (kind === 'wrong') {
        tone(330, 0, 0.14, 'sine');
        tone(277, 0.11, 0.18, 'sine');
      } else if (kind === 'fanfare') {
        tone(523, 0, 0.14, 'triangle');
        tone(659, 0.12, 0.14, 'triangle');
        tone(784, 0.24, 0.16, 'triangle');
        tone(1046, 0.38, 0.36, 'sine');
      }
    } catch {
      // ignore AudioContext restriction errors
    }
  }
}

export const audioEngine = new LeaAudioEngine();
