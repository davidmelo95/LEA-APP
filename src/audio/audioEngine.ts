import { AudioSettings, VoiceId } from '../types/lea';
import { RECORDED_FEMENINA_CLIPS, VOICE_PACKS } from './voiceCatalog';

export interface SpeechItem {
  clipFile?: string;
  text: string;
}

export type SfxKind = 'pop' | 'ding' | 'wrong' | 'flip' | 'snap' | 'sparkle' | 'fanfare';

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

  public configure(next: AudioSettings) {
    this.settings = { ...next };
  }

  public getSettings(): AudioSettings {
    return { ...this.settings };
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

  /**
   * Plays a sequence of spoken items, cancelling any stale speech immediately.
   * Uses real pre-recorded MP3 clips when available for the active voice pack,
   * and falls back strictly to an explicit Spanish voice (never English).
   */
  public async playSequence(items: SpeechItem[], rateOverride?: number): Promise<void> {
    this.stopAll();
    const token = this.playToken;

    for (const item of items) {
      if (token !== this.playToken) return;
      const playedRecorded = await this.tryPlayRecordedClip(item.clipFile, token, rateOverride);
      if (!playedRecorded && token === this.playToken) {
        await this.speakSpanishTTS(item.text, token, rateOverride);
      }
    }
  }

  /**
   * Plays a quick non-blocking number/syllable clip for rapid counting touches
   * so consecutive taps never swallow each other silently.
   */
  public playImmediateClip(item: SpeechItem): void {
    this.playSequence([item]).catch(() => {});
  }

  private async tryPlayRecordedClip(
    clipFile: string | undefined,
    token: number,
    rateOverride?: number,
  ): Promise<boolean> {
    if (!clipFile || typeof window === 'undefined') return false;
    // Currently natural MP3s are available for 'femenina-natural'
    if (this.settings.voiceId !== 'femenina-natural') return false;
    if (!RECORDED_FEMENINA_CLIPS.has(clipFile)) return false;

    const url = `${VOICE_PACKS['femenina-natural'].basePath}/${clipFile}`;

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

  private pickSpanishVoice(voiceId: VoiceId): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const spanishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('es'));
    if (spanishVoices.length === 0) return null;

    const pack = VOICE_PACKS[voiceId];
    for (const kw of pack.preferredTtsKeywords) {
      const found = spanishVoices.find(
        (v) => v.name.toLowerCase().includes(kw) || v.lang.toLowerCase().includes(kw),
      );
      if (found) return found;
    }
    // Prefer Latin American Spanish over European Spanish when available
    const latam = spanishVoices.find((v) =>
      /es-(mx|419|us|co|ar|cl|pe)/i.test(v.lang),
    );
    return latam ?? spanishVoices[0];
  }

  /**
   * Normalizes visual symbols (+, −, =, ×) into natural spoken Spanish before synthesis.
   */
  public normalizeSpanishForSpeech(raw: string): string {
    return raw
      .replace(/(\d+)\s*\+\s*(\d+)/g, '$1 más $2')
      .replace(/(\d+)\s*[−-]\s*(\d+)/g, '$1 menos $2')
      .replace(/(\d+)\s*×\s*(\d+)/g, '$1 por $2')
      .replace(/\s*=\s*\?/g, '')
      .replace(/\s*=\s*/g, ' igual a ')
      .trim();
  }

  private speakSpanishTTS(text: string, token: number, rateOverride?: number): Promise<void> {
    return new Promise<void>((resolve) => {
      const normalized = this.normalizeSpanishForSpeech(text);
      if (
        !normalized ||
        token !== this.playToken ||
        typeof window === 'undefined' ||
        !('speechSynthesis' in window)
      ) {
        resolve();
        return;
      }

      const spanishVoice = this.pickSpanishVoice(this.settings.voiceId);
      // Strict rule (§15.2): NEVER use an English voice as fallback.
      if (!spanishVoice && window.speechSynthesis.getVoices().length > 0) {
        resolve();
        return;
      }

      const pack = VOICE_PACKS[this.settings.voiceId];
      const utter = new SpeechSynthesisUtterance(normalized);
      utter.lang = 'es-MX';
      if (spanishVoice) utter.voice = spanishVoice;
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

  /**
   * Pre-caches all 138 real MP3 clips into Cache API for full offline tablet play.
   */
  public async downloadVoicePackOffline(
    voiceId: VoiceId,
    onProgress?: (loaded: number, total: number) => void,
  ): Promise<{ cached: number; total: number }> {
    if (voiceId !== 'femenina-natural' || typeof caches === 'undefined') {
      return { cached: 0, total: 0 };
    }
    const files = Array.from(RECORDED_FEMENINA_CLIPS);
    const cache = await caches.open('lea-voice-clips-v2');
    let cached = 0;

    for (const file of files) {
      const url = `${VOICE_PACKS['femenina-natural'].basePath}/${file}`;
      try {
        const existing = await cache.match(url);
        if (!existing) {
          await cache.add(url);
        }
        cached++;
      } catch {
        // continue gracefully on individual failure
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

  /**
   * Gentle procedural Web Audio API sound effects (works 100% offline).
   */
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
        // Gentle, warm, non-punitive wooden marimba drop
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
