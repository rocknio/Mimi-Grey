import { AmbienceState } from '../types/game';

/**
 * Cozy Web Audio soundscape & SFX synthesizer inspired by Feather Land (鸟语森林).
 * Generates soft pentatonic music box/piano loops, 4 independent ambience beds
 * (birds, rain, wind, fireplace), gentle UI/pet/feed/heal SFX, and ending voice playback.
 */
class CozyAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private rainGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private fireGain: GainNode | null = null;
  private birdsGain: GainNode | null = null;
  private started = false;
  private musicTimer: number | null = null;
  private birdTimer: number | null = null;
  private noteIndex = 0;
  private ambience: AmbienceState = {
    music: 0.45,
    birds: 0.4,
    rain: 0,
    wind: 0.2,
    fire: 0,
    muted: false,
  };

  public unlock(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.setupGraph();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.started && this.ctx) {
      this.started = true;
      this.startMusicLoop();
      this.startBirdAmbienceLoop();
    }
  }

  private setupGraph(): void {
    if (!this.ctx) return;
    const ctx = this.ctx;

    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = this.ambience.muted ? 0 : 0.85;
    this.masterGain.connect(ctx.destination);

    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = this.ambience.music * 1.15;
    this.musicGain.connect(this.masterGain);

    this.birdsGain = ctx.createGain();
    this.birdsGain.gain.value = this.ambience.birds * 0.35;
    this.birdsGain.connect(this.masterGain);

    // Create looping filtered noise buffer for rain, wind, fireplace
    const sampleRate = ctx.sampleRate;
    const bufferLength = sampleRate * 3;
    const noiseBuffer = ctx.createBuffer(1, bufferLength, sampleRate);
    const data = noiseBuffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < bufferLength; i++) {
      const white = Math.random() * 2 - 1;
      // Pink-ish soft noise
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.05) * 0.4;
    }

    // Rain bed (bandpass gentle patter)
    const rainSource = ctx.createBufferSource();
    rainSource.buffer = noiseBuffer;
    rainSource.loop = true;
    const rainFilter = ctx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1650;
    rainFilter.Q.value = 0.65;
    this.rainGain = ctx.createGain();
    this.rainGain.gain.value = this.ambience.rain * 0.42;
    rainSource.connect(rainFilter);
    rainFilter.connect(this.rainGain);
    this.rainGain.connect(this.masterGain);
    rainSource.start();

    // Wind bed (low-mid soft breeze)
    const windSource = ctx.createBufferSource();
    windSource.buffer = noiseBuffer;
    windSource.loop = true;
    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'lowpass';
    windFilter.frequency.value = 420;
    windFilter.Q.value = 1.4;
    this.windGain = ctx.createGain();
    this.windGain.gain.value = this.ambience.wind * 0.45;
    windSource.connect(windFilter);
    windFilter.connect(this.windGain);
    this.windGain.connect(this.masterGain);
    windSource.start();

    // Fireplace bed (warm low rumble)
    const fireSource = ctx.createBufferSource();
    fireSource.buffer = noiseBuffer;
    fireSource.loop = true;
    const fireFilter = ctx.createBiquadFilter();
    fireFilter.type = 'lowpass';
    fireFilter.frequency.value = 210;
    this.fireGain = ctx.createGain();
    this.fireGain.gain.value = this.ambience.fire * 0.65;
    fireSource.connect(fireFilter);
    fireFilter.connect(this.fireGain);
    this.fireGain.connect(this.masterGain);
    fireSource.start();
  }

  public updateAmbience(next: AmbienceState): void {
    this.ambience = { ...next };
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.setTargetAtTime(next.muted ? 0 : 0.85, now, 0.08);
    this.musicGain?.gain.setTargetAtTime(next.music * 1.15, now, 0.1);
    this.birdsGain?.gain.setTargetAtTime(next.birds * 0.35, now, 0.1);
    this.rainGain?.gain.setTargetAtTime(next.rain * 0.42, now, 0.15);
    this.windGain?.gain.setTargetAtTime(next.wind * 0.45, now, 0.15);
    this.fireGain?.gain.setTargetAtTime(next.fire * 0.65, now, 0.15);
  }

  /**
   * Healing generative BGM: a slow 4-bar progression (Fmaj7 -> C -> Dm7 -> Bb) played by
   * three soft layers — a breathing pad, a sparse music-box melody drawn from the
   * F-major pentatonic scale, and a warm low bass note — all sent through a long, airy
   * convolution reverb so the whole loop feels like it drifts through the room.
   */
  private startMusicLoop(): void {
    const ctx = this.ctx;
    if (!ctx || !this.musicGain) return;

    // ---- airy reverb bus -------------------------------------------------
    const convolver = ctx.createConvolver();
    const irLen = Math.floor(ctx.sampleRate * 3.2);
    const ir = ctx.createBuffer(2, irLen, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = ir.getChannelData(ch);
      for (let i = 0; i < irLen; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / irLen, 2.8);
      }
    }
    convolver.buffer = ir;

    const wet = ctx.createGain();
    wet.gain.value = 0.4;
    const dry = ctx.createGain();
    dry.gain.value = 0.7;
    convolver.connect(wet);
    wet.connect(this.musicGain);
    dry.connect(this.musicGain);

    const musicBus = ctx.createGain();
    musicBus.gain.value = 1;
    musicBus.connect(dry);
    musicBus.connect(convolver);

    // ---- warm pad voice --------------------------------------------------
    const playPadNote = (freq: number, start: number, dur: number, peak: number) => {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      osc.type = 'sine';
      osc2.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      osc2.frequency.setValueAtTime(freq * 1.002, start);
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, start);
      filter.Q.value = 0.4;
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peak, start + dur * 0.42);
      gain.gain.linearRampToValueAtTime(0.0001, start + dur);
      osc.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(musicBus);
      osc.start(start);
      osc2.start(start);
      osc.stop(start + dur + 0.05);
      osc2.stop(start + dur + 0.05);
    };

    // ---- music-box bell --------------------------------------------------
    const playBell = (freq: number, start: number, peak: number) => {
      const osc = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc2.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      osc2.frequency.setValueAtTime(freq * 2.01, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(peak, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 2.1);
      const g2 = ctx.createGain();
      g2.gain.value = 0.3;
      osc.connect(gain);
      osc2.connect(g2);
      g2.connect(gain);
      gain.connect(musicBus);
      osc.start(start);
      osc2.start(start);
      osc.stop(start + 2.2);
      osc2.stop(start + 2.2);
    };

    // ---- score ------------------------------------------------------------
    // 4 bars, 8 steps each (~740ms per step => a lazy 40 BPM feel)
    const chords: number[][] = [
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [130.81, 196.0, 261.63, 329.63], // C
      [146.83, 174.61, 220.0, 261.63], // Dm7
      [116.54, 146.83, 174.61, 220.0], // Bb
    ];
    const bassRoots = [87.31, 65.41, 73.42, 58.27];
    const pentatonic = [349.23, 392.0, 440.0, 523.25, 587.33, 698.46, 783.99];
    const melodyPattern = [1, 0, 3, 0, 2, 0, 4, 0, 3, 0, 1, 0, 2, 0, 0, 0];

    const STEP_MS = 740;
    let stepCount = 0;

    const step = () => {
      if (
        this.ctx &&
        this.musicGain &&
        !this.ambience.muted &&
        this.ambience.music > 0.01 &&
        this.ctx.state === 'running'
      ) {
        const now = this.ctx.currentTime;
        const barIndex = Math.floor(stepCount / 8) % chords.length;
        const inBar = stepCount % 8;

        // pad + bass at the top of each bar
        if (inBar === 0) {
          const chord = chords[barIndex];
          chord.forEach((f, i) => playPadNote(f, now + i * 0.09, 6.4, 0.105));
          playPadNote(bassRoots[barIndex], now, 6.6, 0.17);
        }

        // sparse music-box melody
        const patIdx = stepCount % melodyPattern.length;
        if (melodyPattern[patIdx] > 0 && Math.random() < 0.78) {
          const base = melodyPattern[patIdx];
          const octaveShift = Math.random() < 0.18 ? 12 : 0;
          const note = pentatonic[Math.min(pentatonic.length - 1, base + (octaveShift ? 2 : 0))];
          playBell(note, now + Math.random() * 0.06, 0.1 + Math.random() * 0.04);
        } else if (Math.random() < 0.12) {
          // occasional gentle sparkle high above
          playBell(pentatonic[5 + Math.floor(Math.random() * 2)], now + 0.2, 0.03);
        }

        stepCount++;
      }
      this.musicTimer = window.setTimeout(step, STEP_MS);
    };
    step();
  }

  private startBirdAmbienceLoop(): void {
    const chirp = () => {
      if (this.ctx && this.birdsGain && !this.ambience.muted && this.ambience.birds > 0.02 && this.ctx.state === 'running') {
        this.playForestBirdChirp(this.birdsGain);
      }
      const nextDelay = 2400 + Math.random() * 3800;
      this.birdTimer = window.setTimeout(chirp, nextDelay);
    };
    this.birdTimer = window.setTimeout(chirp, 1600);
  }

  private playSoftTone(
    freq: number,
    duration: number,
    volume: number,
    type: OscillatorType,
    destination: AudioNode
  ): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(destination);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private playForestBirdChirp(dest: AudioNode): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = 2 + Math.floor(Math.random() * 2);
    for (let i = 0; i < notes; i++) {
      const start = now + i * 0.14;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      const base = 1900 + Math.random() * 1100;
      osc.frequency.setValueAtTime(base, start);
      osc.frequency.exponentialRampToValueAtTime(base * (1.2 + Math.random() * 0.25), start + 0.06);
      osc.frequency.exponentialRampToValueAtTime(base * 0.92, start + 0.12);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.13);
      osc.connect(gain);
      gain.connect(dest);
      osc.start(start);
      osc.stop(start + 0.15);
    }
  }

  public playClick(): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    this.playSoftTone(520, 0.09, 0.12, 'triangle', this.masterGain);
  }

  public playEggTap(step: number): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    const base = 360 + step * 95;
    this.playSoftTone(base, 0.14, 0.22, 'triangle', this.masterGain);
    this.playSoftTone(base * 1.5, 0.18, 0.12, 'sine', this.masterGain);
  }

  public playHatchCelebrate(): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      window.setTimeout(() => {
        if (this.masterGain) this.playSoftTone(n, 0.55, 0.2, 'sine', this.masterGain);
      }, idx * 110);
    });
  }

  public playBirdHappyChirp(): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1180, now);
    osc.frequency.exponentialRampToValueAtTime(1780, now + 0.08);
    osc.frequency.exponentialRampToValueAtTime(1420, now + 0.16);
    osc.frequency.exponentialRampToValueAtTime(1920, now + 0.24);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  public playPeck(): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    this.playSoftTone(760 + Math.random() * 140, 0.07, 0.11, 'triangle', this.masterGain);
  }

  public playSipWater(): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    const now = this.ctx.currentTime;
    [680, 920].forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const start = now + idx * 0.075;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.38, start + 0.065);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.11, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.075);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 0.085);
    });
  }

  public playPourFood(): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    [540, 660, 740, 860].forEach((freq, idx) => {
      window.setTimeout(() => {
        if (this.masterGain) {
          this.playSoftTone(freq + Math.random() * 70, 0.07, 0.1, 'triangle', this.masterGain);
        }
      }, idx * 55);
    });
  }

  public playPourWater(): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    const now = this.ctx.currentTime;
    const freqs = [520, 640, 780, 960];
    freqs.forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const start = now + idx * 0.07;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, start);
      osc.frequency.exponentialRampToValueAtTime(f * 1.32, start + 0.09);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.linearRampToValueAtTime(0.12, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.11);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 0.12);
    });
  }

  public playSwingSwoosh(): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    this.playSoftTone(410, 0.16, 0.08, 'sine', this.masterGain);
    window.setTimeout(() => {
      if (this.masterGain) this.playSoftTone(515, 0.18, 0.07, 'sine', this.masterGain);
    }, 90);
  }

  public playWingFlap(): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    const now = this.ctx.currentTime;
    // Soft airy feather whoosh using short filtered noise burst
    const len = Math.floor(this.ctx.sampleRate * 0.14);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      ch[i] = (Math.random() * 2 - 1) * env * 0.45;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + 0.14);
    filter.Q.value = 1.2;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.035);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    src.start(now);
  }

  public playCorrectChime(): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    const chord = [523.25, 659.25, 783.99, 987.77, 1046.5];
    chord.forEach((f, idx) => {
      window.setTimeout(() => {
        if (this.masterGain) this.playSoftTone(f, 0.7, 0.18, 'sine', this.masterGain);
      }, idx * 85);
    });
  }

  public playGentleEncourage(): void {
    this.unlock();
    if (!this.ctx || !this.masterGain || this.ambience.muted) return;
    // Soft warm descending marimba-like double tone, never harsh
    this.playSoftTone(440, 0.24, 0.14, 'sine', this.masterGain);
    window.setTimeout(() => {
      if (this.masterGain) this.playSoftTone(392, 0.36, 0.14, 'sine', this.masterGain);
    }, 140);
  }

  public speakEndingLine(): boolean {
    this.unlock();
    this.playCorrectChime();
    if (typeof window === 'undefined' || this.ambience.muted) {
      return false;
    }
    const line = '蜜蜜是世界上最漂亮的妈妈！';
    // Prefer native Android TTS bridge inside APK WebView where Web Speech API is often unavailable
    const androidBridge = (window as unknown as { AndroidTtsBridge?: { speak?: (t: string) => boolean } }).AndroidTtsBridge;
    if (androidBridge?.speak) {
      try {
        if (androidBridge.speak(line)) return true;
      } catch {
        // fall through to Web Speech API
      }
    }
    if (!('speechSynthesis' in window)) {
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(line);
      utter.lang = 'zh-CN';
      utter.pitch = 1.45;
      utter.rate = 0.96;
      utter.volume = 1;
      const voices = window.speechSynthesis.getVoices();
      const zhVoice =
        voices.find((v) => /zh|chinese|普通话/i.test(v.lang + ' ' + v.name) && /female|xiaoxiao|tingting|yaoyao|huihui/i.test(v.name)) ||
        voices.find((v) => /zh/i.test(v.lang));
      if (zhVoice) utter.voice = zhVoice;
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  }

  public dispose(): void {
    if (this.musicTimer) window.clearTimeout(this.musicTimer);
    if (this.birdTimer) window.clearTimeout(this.birdTimer);
  }
}

export const audioEngine = new CozyAudioEngine();
