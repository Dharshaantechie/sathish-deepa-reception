/**
 * Graceful Web Audio API Chola-inspired ambient soundscape.
 * Generates a warm Carnatic tanpura-like drone (Sa - Pa - Sa) with occasional
 * soft antique bronze temple bell overtones — used as an instant serene fallback
 * when no standalone MP3 file is provided.
 */
class RoyalAmbientEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private bellTimer: number | null = null;
  private running = false;
  private currentVolume = 0.4;

  public start(volume = 0.4): void {
    this.currentVolume = volume;
    if (this.running) {
      this.setVolume(volume);
      if (this.ctx?.state === 'suspended') {
        void this.ctx.resume();
      }
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    const ctx = this.ctx;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(Math.max(0.001, volume * 0.28), ctx.currentTime + 1.8);
    master.connect(ctx.destination);
    this.masterGain = master;

    // Gentle low-pass filter to make the drone warm and palace-like
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(620, ctx.currentTime);
    lp.Q.setValueAtTime(0.7, ctx.currentTime);
    lp.connect(master);

    // Classic Shruti C#3 (138.59 Hz) Sa - Pa (207.65 Hz) - Sa (277.18 Hz) - subtle octave shimmer
    const voices = [
      { freq: 138.59, type: 'sawtooth' as OscillatorType, gain: 0.14, detune: -3 },
      { freq: 138.59, type: 'triangle' as OscillatorType, gain: 0.22, detune: 2 },
      { freq: 207.65, type: 'triangle' as OscillatorType, gain: 0.13, detune: 1.5 },
      { freq: 277.18, type: 'sine' as OscillatorType, gain: 0.12, detune: -2 },
    ];

    this.droneOscs = voices.map((v) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, ctx.currentTime);
      osc.detune.setValueAtTime(v.detune, ctx.currentTime);

      // Slow subtle breathing LFO
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.setValueAtTime(0.11 + Math.random() * 0.08, ctx.currentTime);
      lfoGain.gain.setValueAtTime(v.gain * 0.25, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      lfo.start();

      g.gain.setValueAtTime(v.gain, ctx.currentTime);
      osc.connect(g);
      g.connect(lp);
      osc.start();
      return osc;
    });

    // Subtle soft bronze temple bell chime every ~9.5s
    this.ringBell(0.08);
    this.bellTimer = window.setInterval(() => {
      if (this.running) this.ringBell(0.065);
    }, 9500);

    this.running = true;
  }

  public ringBell(strength = 0.08): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const partials = [
      { freq: 554.37, amp: 1.0, decay: 4.5 },
      { freq: 1108.73, amp: 0.42, decay: 3.4 },
      { freq: 1656.0, amp: 0.22, decay: 2.3 },
      { freq: 2217.46, amp: 0.1, decay: 1.6 },
    ];

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(strength * p.amp, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);
      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + p.decay + 0.1);
    });
  }

  public setVolume(volume: number): void {
    this.currentVolume = Math.max(0, Math.min(1, volume));
    if (this.ctx && this.masterGain) {
      const target = Math.max(0.0001, this.currentVolume * 0.28);
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    }
  }

  public pause(): void {
    if (!this.ctx || !this.masterGain) return;
    if (this.bellTimer !== null) {
      window.clearInterval(this.bellTimer);
      this.bellTimer = null;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.18);
    const ctxRef = this.ctx;
    const oscs = this.droneOscs;
    this.droneOscs = [];
    this.running = false;
    window.setTimeout(() => {
      oscs.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore
        }
      });
      void ctxRef.close().catch(() => {});
    }, 450);
    this.ctx = null;
    this.masterGain = null;
  }

  public isRunning(): boolean {
    return this.running && this.currentVolume > 0;
  }
}

export const royalAmbient = new RoyalAmbientEngine();
