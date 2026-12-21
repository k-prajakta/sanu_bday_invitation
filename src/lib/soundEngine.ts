/**
 * Zero-dependency Web Audio API sound engine for Sanjeet's 5th Birthday Invitation.
 * Synthesizes heroic background music and distinct SFX (envelope open, web swing, celebration)
 * without external audio files or autoplay violations.
 */

class SuperheroSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isMuted = false;
  private isMusicPlaying = false;
  private loopTimer: number | null = null;
  private stepIndex = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.85;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.22;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.55;
      this.sfxGain.connect(this.masterGain);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public getMusicPlaying(): boolean {
    return this.isMusicPlaying && !this.isMuted;
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : 0.85,
        this.ctx.currentTime,
        0.05
      );
    }
  }

  public toggleMusic(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (!this.isMusicPlaying) {
      this.setMuted(false);
      this.startBackgroundMusic();
      return true;
    }

    this.setMuted(!this.isMuted);
    return !this.isMuted;
  }

  /**
   * Plays a magical rising shimmer + seal pop + warm golden chord for opening the envelope.
   */
  public playEnvelopeOpen(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.isMuted) return;

    const now = ctx.currentTime;

    // Crisp wax-seal pop
    const popOsc = ctx.createOscillator();
    const popGain = ctx.createGain();
    popOsc.type = "triangle";
    popOsc.frequency.setValueAtTime(220, now);
    popOsc.frequency.exponentialRampToValueAtTime(520, now + 0.08);
    popGain.gain.setValueAtTime(0.4, now);
    popGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    popOsc.connect(popGain);
    popGain.connect(this.sfxGain);
    popOsc.start(now);
    popOsc.stop(now + 0.13);

    // Golden shimmer arpeggio (C5 - E5 - G5 - B5 - C6)
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5];
    notes.forEach((freq, idx) => {
      const t = now + 0.08 + idx * 0.075;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.24, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.65);
      osc.connect(gain);
      gain.connect(this.sfxGain!);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  /**
   * Plays a Spider-Man "THWIP!" + web-swing whoosh sound effect.
   */
  public playWebSwing(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.isMuted) return;

    const now = ctx.currentTime;

    // 1. "Thwip" filtered noise burst
    const bufferSize = Math.floor(ctx.sampleRate * 0.16);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2800, now);
    filter.frequency.exponentialRampToValueAtTime(900, now + 0.15);
    filter.Q.value = 3.2;

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.45, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

    whiteNoise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.sfxGain);
    whiteNoise.start(now);

    // 2. Whoosh Doppler sweep
    const whooshOsc = ctx.createOscillator();
    const whooshGain = ctx.createGain();
    whooshOsc.type = "sine";
    whooshOsc.frequency.setValueAtTime(160, now + 0.04);
    whooshOsc.frequency.exponentialRampToValueAtTime(420, now + 0.22);
    whooshOsc.frequency.exponentialRampToValueAtTime(130, now + 0.45);

    whooshGain.gain.setValueAtTime(0.001, now + 0.04);
    whooshGain.gain.linearRampToValueAtTime(0.22, now + 0.18);
    whooshGain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);

    whooshOsc.connect(whooshGain);
    whooshGain.connect(this.sfxGain);
    whooshOsc.start(now + 0.04);
    whooshOsc.stop(now + 0.48);
  }

  /**
   * Plays a heroic celebratory fanfare + sparkle chimes for Scene 4 / Scene 6.
   */
  public playCelebration(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.isMuted) return;

    const now = ctx.currentTime;
    // Heroic rising triad fanfare: C5 -> E5 -> G5 -> C6
    const fanfare = [
      { freq: 523.25, delay: 0, dur: 0.18 },
      { freq: 659.25, delay: 0.11, dur: 0.18 },
      { freq: 783.99, delay: 0.22, dur: 0.22 },
      { freq: 1046.5, delay: 0.34, dur: 0.75 },
    ];

    fanfare.forEach(({ freq, delay, dur }) => {
      const t = now + delay;
      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "triangle";
      sub.type = "sine";
      osc.frequency.setValueAtTime(freq, t);
      sub.frequency.setValueAtTime(freq * 0.5, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.28, t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);

      osc.connect(gain);
      sub.connect(gain);
      gain.connect(this.sfxGain!);

      osc.start(t);
      sub.start(t);
      osc.stop(t + dur + 0.05);
      sub.stop(t + dur + 0.05);
    });
  }

  /**
   * Starts an upbeat, playful superhero synth-orchestral loop.
   * Must only be called after a user gesture.
   */
  public startBackgroundMusic(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.musicGain) return;
    if (this.isMusicPlaying) return;

    this.isMusicPlaying = true;
    this.stepIndex = 0;

    // 16-step heroic progression in C major / A minor (playful & cinematic)
    const bassPattern = [
      130.81, 130.81, 196.0, 130.81, // C3
      110.0, 110.0, 164.81, 110.0,   // A2
      174.61, 174.61, 220.0, 174.61, // F3
      196.0, 196.0, 246.94, 196.0,   // G3
    ];

    const melodyPattern = [
      523.25, 0, 659.25, 783.99,
      659.25, 0, 523.25, 440.0,
      523.25, 659.25, 880.0, 0,
      783.99, 659.25, 587.33, 783.99,
    ];

    const stepMs = 260;

    const tick = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.musicGain) return;
      const now = this.ctx.currentTime;
      const idx = this.stepIndex % 16;

      // Warm rhythmic bass pulse
      const bassFreq = bassPattern[idx];
      if (bassFreq > 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(bassFreq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.32, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
        osc.connect(gain);
        gain.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + 0.24);
      }

      // Heroic bell/synth melody
      const melFreq = melodyPattern[idx];
      if (melFreq > 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(melFreq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.22, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        osc.connect(gain);
        gain.connect(this.musicGain);
        osc.start(now);
        osc.stop(now + 0.25);
      }

      this.stepIndex++;
      this.loopTimer = window.setTimeout(tick, stepMs);
    };

    tick();
  }

  public stopBackgroundMusic(): void {
    this.isMusicPlaying = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
  }
}

export const soundEngine = new SuperheroSoundEngine();
