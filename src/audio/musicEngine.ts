import { MusicThemeId } from '../types/lea';
import { WORLDS } from '../data/worlds';

interface MelodyPattern {
  tempoMs: number;
  notes: number[];
  bass: number[];
  wave: OscillatorType;
  harmonyWave: OscillatorType;
}

/**
 * 10 gentle, cozy, music-box / harp / kalimba ambient themes (100% local Web Audio synthesis).
 * Zero external files, zero network calls, zero harsh square/sawtooth waves.
 */
export const MUSIC_PATTERNS: Record<MusicThemeId, MelodyPattern> = {
  home: {
    tempoMs: 560,
    notes: [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46],
    bass: [261.63, 261.63, 293.66, 293.66],
    wave: 'sine',
    harmonyWave: 'triangle',
  },
  fairy: {
    tempoMs: 520,
    notes: [587.33, 739.99, 880.0, 1174.66, 987.77, 880.0, 739.99, 659.25],
    bass: [293.66, 293.66, 246.94, 220.0],
    wave: 'sine',
    harmonyWave: 'sine',
  },
  sea: {
    tempoMs: 640,
    notes: [440.0, 523.25, 659.25, 783.99, 659.25, 523.25, 587.33, 493.88],
    bass: [220.0, 196.0, 174.61, 196.0],
    wave: 'sine',
    harmonyWave: 'triangle',
  },
  ice: {
    tempoMs: 580,
    notes: [659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33, 783.99],
    bass: [329.63, 261.63, 246.94, 293.66],
    wave: 'sine',
    harmonyWave: 'sine',
  },
  forest: {
    tempoMs: 550,
    notes: [392.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 523.25],
    bass: [196.0, 196.0, 220.0, 196.0],
    wave: 'triangle',
    harmonyWave: 'sine',
  },
  space: {
    tempoMs: 680,
    notes: [523.25, 587.33, 783.99, 987.77, 880.0, 659.25, 587.33, 523.25],
    bass: [261.63, 220.0, 196.0, 246.94],
    wave: 'sine',
    harmonyWave: 'sine',
  },
  heroes: {
    tempoMs: 490,
    notes: [523.25, 659.25, 783.99, 1046.5, 880.0, 783.99, 659.25, 783.99],
    bass: [261.63, 196.0, 220.0, 196.0],
    wave: 'triangle',
    harmonyWave: 'sine',
  },
  palace: {
    tempoMs: 570,
    notes: [440.0, 554.37, 659.25, 880.0, 739.99, 659.25, 554.37, 493.88],
    bass: [220.0, 220.0, 246.94, 220.0],
    wave: 'sine',
    harmonyWave: 'triangle',
  },
  workshop: {
    tempoMs: 500,
    notes: [523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 659.25],
    bass: [261.63, 293.66, 261.63, 196.0],
    wave: 'triangle',
    harmonyWave: 'sine',
  },
  result: {
    tempoMs: 440,
    notes: [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1174.66, 1318.51],
    bass: [261.63, 329.63, 392.0, 261.63],
    wave: 'sine',
    harmonyWave: 'triangle',
  },
};

/** Deterministic world-specific arrangement: four longer phrases, different key,
 * register, rhythm and harmony. No copyrighted melodies or external assets. */
export function buildWorldMusicPattern(theme: MusicThemeId, worldKey: string): MelodyPattern {
  const base = MUSIC_PATTERNS[theme];
  let hash=0;
  for(const c of worldKey) hash=(Math.imul(hash,31)+c.charCodeAt(0))>>>0;
  const transpose=[-5,-3,0,2,5][hash%5];
  const factor=2**(transpose/12);
  const phraseA=base.notes;
  const phraseB=base.notes.map((_,i)=>base.notes[(i*3+2+(hash%3))%base.notes.length]);
  const phraseC=base.notes.map((_,i)=>base.notes[(base.notes.length-1-i)]);
  const phraseD=base.notes.map((n,i)=>i===7?base.notes[0]:n*(i===3?1.5:1));
  return {...base,tempoMs:base.tempoMs+Math.max(0,Object.keys(WORLDS).indexOf(worldKey))*4-40,notes:[...phraseA,...phraseB,...phraseC,...phraseD].map(n=>n*factor),bass:[...base.bass,...base.bass.map(n=>n*0.75)].map(n=>n*factor)};
}
export interface MusicEngineState {
  theme: MusicThemeId;
  volume: number;
  ducked: boolean;
  running: boolean;
  tabHidden: boolean;
}

/**
 * Computes the effective Web Audio gain (kept purposefully gentle so voice narration always dominates).
 */
export function computeEffectiveMusicGain(volume: number, ducked: boolean, tabHidden: boolean): number {
  const clamped = Math.max(0, Math.min(1, Number.isFinite(volume) ? volume : 0));
  if (tabHidden || clamped <= 0.001) return 0;
  // Base ceiling 0.14 for cozy background ambience; duck to 24% when voice speaks.
  const base = clamped * 0.22;
  return ducked ? base * 0.24 : base;
}

class LeaMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private step = 0;
  private theme: MusicThemeId = 'home';
  private variationKey = 'home';
  private pattern = buildWorldMusicPattern('home','home');
  private volume = 0.28;
  private ducked = false;
  private tabHidden = false;
  private unlocked = false;
  private visibilityBound = false;

  private ensureVisibilityListener() {
    if (this.visibilityBound || typeof document === 'undefined') return;
    this.visibilityBound = true;
    this.tabHidden = document.hidden;
    document.addEventListener('visibilitychange', () => {
      this.tabHidden = document.hidden;
      this.applyMasterGain(0.18);
      if (this.tabHidden) {
        this.pauseTimer();
      } else if (this.unlocked && this.volume > 0.001) {
        this.startTimer();
      }
    });
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private applyMasterGain(rampSeconds = 0.28) {
    if (!this.ctx || !this.masterGain) return;
    const target = computeEffectiveMusicGain(this.volume, this.ducked, this.tabHidden);
    const now = this.ctx.currentTime;
    try {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(target, now + rampSeconds);
    } catch {
      this.masterGain.gain.value = target;
    }
  }

  private playStep() {
    if (!this.ctx || !this.masterGain || this.tabHidden || this.volume <= 0.001) return;
    if (this.ctx.state !== 'running') return;

    const pattern = this.pattern;
    const freq = pattern.notes[this.step % pattern.notes.length];
    const now = this.ctx.currentTime;
    const dur = Math.min(0.95, (pattern.tempoMs / 1000) * 1.45);

    // Gentle bell / harp voice
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = pattern.wave;
    osc.frequency.setValueAtTime(freq, now);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.35, now + 0.045);
    env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + dur + 0.04);

    // Warm soft bass pad on even steps
    if (this.step % 2 === 0) {
      const bassFreq = pattern.bass[Math.floor(this.step / 2) % pattern.bass.length];
      const bassOsc = this.ctx.createOscillator();
      const bassEnv = this.ctx.createGain();
      bassOsc.type = pattern.harmonyWave;
      bassOsc.frequency.setValueAtTime(bassFreq, now);
      bassEnv.gain.setValueAtTime(0.0001, now);
      bassEnv.gain.linearRampToValueAtTime(0.22, now + 0.08);
      bassEnv.gain.exponentialRampToValueAtTime(0.0001, now + dur * 1.7);
      bassOsc.connect(bassEnv);
      bassEnv.connect(this.masterGain);
      bassOsc.start(now);
      bassOsc.stop(now + dur * 1.75);
    }

    this.step = (this.step + 1) % 64;
  }

  private pauseTimer() {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private startTimer() {
    this.pauseTimer();
    if (this.tabHidden || this.volume <= 0.001) return;
    const pattern = this.pattern;
    this.timer = setInterval(() => this.playStep(), pattern.tempoMs);
  }

  /** Must be called after a user gesture to respect browser autoplay policies. */
  public unlockAndStart() {
    this.ensureVisibilityListener();
    this.unlocked = true;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.applyMasterGain(0.35);
    if (!this.timer && !this.tabHidden && this.volume > 0.001) {
      this.startTimer();
    }
  }

  /** Smoothly crossfades to a new musical theme (only restarts rhythm when theme actually changes). */
  public setTheme(theme: MusicThemeId, variationKey: string = theme) {
    this.ensureVisibilityListener();
    if (this.theme === theme && this.variationKey === variationKey) return;
    this.theme = theme;
    this.variationKey = variationKey;
    this.pattern = buildWorldMusicPattern(theme,variationKey);
    this.step = 0;
    if (this.unlocked && !this.tabHidden && this.volume > 0.001) {
      if (this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        const target = computeEffectiveMusicGain(this.volume, this.ducked, this.tabHidden);
        try {
          this.masterGain.gain.cancelScheduledValues(now);
          this.masterGain.gain.linearRampToValueAtTime(target * 0.25, now + 0.2);
          this.masterGain.gain.linearRampToValueAtTime(target, now + 0.65);
        } catch {
          // ignore
        }
      }
      this.startTimer();
    }
  }

  public setVolume(volume: number) {
    this.volume = Math.max(0, Math.min(1, Number.isFinite(volume) ? volume : 0));
    this.applyMasterGain(0.2);
    if (this.volume <= 0.001) {
      this.pauseTimer();
    } else if (this.unlocked && !this.tabHidden && !this.timer) {
      this.startTimer();
    }
  }

  /** Automatically lowers music volume when voice narration plays, restoring gently afterward. */
  public setDucked(ducked: boolean) {
    if (this.ducked === ducked) return;
    this.ducked = ducked;
    this.applyMasterGain(ducked ? 0.12 : 0.45);
  }

  public stop() {
    this.pauseTimer();
    this.unlocked = false;
    if (this.ctx && this.masterGain) {
      try {
        this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
      } catch {
        // ignore
      }
    }
  }

  public getState(): MusicEngineState {
    return {
      theme: this.theme,
      volume: this.volume,
      ducked: this.ducked,
      running: this.timer !== null,
      tabHidden: this.tabHidden,
    };
  }
}

export const musicEngine = new LeaMusicEngine();
