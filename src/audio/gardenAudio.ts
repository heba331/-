/**
 * Organic Web Audio API soundscape generator for the Science & Children's Garden.
 * Synthesizes:
 * - Soft breeze rustling through shade trees
 * - Gentle trickling garden stream
 * - Stereo songbirds with varied natural pitch glides
 * - Warm sunlit wooden chimes & playful pentatonic notes (evoking children's garden joy)
 * - Soft marimba/chime UI feedback sounds on slide changes and lightbox open
 */

export interface AudioMix {
  nature: number; // 0..1 (breeze + songbirds)
  water: number;  // 0..1 (garden stream)
  joy: number;    // 0..1 (warm pentatonic garden chimes & playful melodies)
}

const DEFAULT_MIX: AudioMix = {
  nature: 0.72,
  water: 0.38,
  joy: 0.56,
};

// Bright, sunny C-major / F-lydian pentatonic frequencies (gentle & joyful)
const JOY_NOTES = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  1046.5, // C6
  1174.66, // D6
  1318.51, // E6
];

class GardenAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private natureGain: GainNode | null = null;
  private waterGain: GainNode | null = null;
  private joyGain: GainNode | null = null;
  private birdsTimer: number | null = null;
  private chimesTimer: number | null = null;
  private isPlaying = false;
  private isDucked = false;
  private initialized = false;
  private mix: AudioMix = { ...DEFAULT_MIX };

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  private createNoiseBuffer(ctx: AudioContext, seconds = 6, type: 'pink' | 'brown' = 'pink'): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * seconds;
    const buffer = ctx.createBuffer(2, length, sampleRate);

    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch);
      if (type === 'pink') {
        let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
        for (let i = 0; i < length; i++) {
          const white = Math.random() * 2 - 1;
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          b4 = 0.55000 * b4 + white * 0.5329522;
          b5 = -0.7616 * b5 - white * 0.0168980;
          data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.045;
          b6 = white * 0.115926;
        }
      } else {
        let lastOut = 0;
        for (let i = 0; i < length; i++) {
          const white = Math.random() * 2 - 1;
          data[i] = (lastOut + 0.02 * white) / 1.02;
          lastOut = data[i];
          data[i] *= 0.85;
        }
      }
    }
    return buffer;
  }

  private setupGraph(ctx: AudioContext) {
    if (this.initialized) return;
    this.initialized = true;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.connect(ctx.destination);
    this.masterGain = master;

    // 1. Soft Breeze through Trees
    const natureBus = ctx.createGain();
    natureBus.gain.setValueAtTime(this.mix.nature, ctx.currentTime);
    natureBus.connect(master);
    this.natureGain = natureBus;

    const pinkBuffer = this.createNoiseBuffer(ctx, 8, 'pink');
    const breeze = ctx.createBufferSource();
    breeze.buffer = pinkBuffer;
    breeze.loop = true;

    const breezeFilter = ctx.createBiquadFilter();
    breezeFilter.type = 'bandpass';
    breezeFilter.frequency.setValueAtTime(420, ctx.currentTime);
    breezeFilter.Q.setValueAtTime(0.65, ctx.currentTime);

    const breezeLfo = ctx.createOscillator();
    breezeLfo.type = 'sine';
    breezeLfo.frequency.setValueAtTime(0.075, ctx.currentTime);
    const breezeLfoDepth = ctx.createGain();
    breezeLfoDepth.gain.setValueAtTime(190, ctx.currentTime);
    breezeLfo.connect(breezeLfoDepth);
    breezeLfoDepth.connect(breezeFilter.frequency);
    breezeLfo.start();

    const breezeGain = ctx.createGain();
    breezeGain.gain.setValueAtTime(0.28, ctx.currentTime);
    const breezeAmpLfo = ctx.createOscillator();
    breezeAmpLfo.type = 'sine';
    breezeAmpLfo.frequency.setValueAtTime(0.11, ctx.currentTime);
    const breezeAmpDepth = ctx.createGain();
    breezeAmpDepth.gain.setValueAtTime(0.12, ctx.currentTime);
    breezeAmpLfo.connect(breezeAmpDepth);
    breezeAmpDepth.connect(breezeGain.gain);
    breezeAmpLfo.start();

    breeze.connect(breezeFilter);
    breezeFilter.connect(breezeGain);
    breezeGain.connect(natureBus);
    breeze.start();

    // 2. Gentle Trickling Garden Stream
    const waterBus = ctx.createGain();
    waterBus.gain.setValueAtTime(this.mix.water, ctx.currentTime);
    waterBus.connect(master);
    this.waterGain = waterBus;

    const streamBuffer = this.createNoiseBuffer(ctx, 6, 'pink');
    const stream = ctx.createBufferSource();
    stream.buffer = streamBuffer;
    stream.loop = true;

    const streamLow = ctx.createBiquadFilter();
    streamLow.type = 'bandpass';
    streamLow.frequency.setValueAtTime(1150, ctx.currentTime);
    streamLow.Q.setValueAtTime(1.1, ctx.currentTime);

    const streamLfo = ctx.createOscillator();
    streamLfo.type = 'triangle';
    streamLfo.frequency.setValueAtTime(0.32, ctx.currentTime);
    const streamLfoDepth = ctx.createGain();
    streamLfoDepth.gain.setValueAtTime(380, ctx.currentTime);
    streamLfo.connect(streamLfoDepth);
    streamLfoDepth.connect(streamLow.frequency);
    streamLfo.start();

    const streamGain = ctx.createGain();
    streamGain.gain.setValueAtTime(0.18, ctx.currentTime);

    stream.connect(streamLow);
    streamLow.connect(streamGain);
    streamGain.connect(waterBus);
    stream.start();

    // 3. Joyful Garden Chimes & Melodic Warmth Bus
    const joyBus = ctx.createGain();
    joyBus.gain.setValueAtTime(this.mix.joy, ctx.currentTime);
    joyBus.connect(master);
    this.joyGain = joyBus;
  }

  private scheduleBirdChirp() {
    if (!this.isPlaying || !this.ctx || !this.natureGain) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;
    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime((Math.random() - 0.5) * 1.4, now);
    panner.connect(this.natureGain);

    // Choose between 2 natural songbird phrase styles
    const style = Math.random();
    const notesCount = style > 0.5 ? 3 : 2;
    const baseFreq = 2250 + Math.random() * 1400;

    for (let i = 0; i < notesCount; i++) {
      const t = now + i * (0.14 + Math.random() * 0.08);
      const dur = 0.09 + Math.random() * 0.09;

      const osc = ctx.createOscillator();
      const mod = ctx.createOscillator();
      const modGain = ctx.createGain();
      const env = ctx.createGain();

      osc.type = 'sine';
      const startFreq = baseFreq * (1 + (i % 2 === 0 ? 0 : 0.16));
      const endFreq = startFreq * (style > 0.35 ? 1.28 : 0.84);
      osc.frequency.setValueAtTime(startFreq, t);
      osc.frequency.exponentialRampToValueAtTime(endFreq, t + dur);

      // Soft natural vibrato
      mod.type = 'sine';
      mod.frequency.setValueAtTime(28 + Math.random() * 18, t);
      modGain.gain.setValueAtTime(startFreq * 0.028, t);
      mod.connect(modGain);
      modGain.connect(osc.frequency);

      const peak = 0.032 + Math.random() * 0.026;
      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(peak, t + 0.018);
      env.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.02);

      osc.connect(env);
      env.connect(panner);

      osc.start(t);
      mod.start(t);
      osc.stop(t + dur + 0.04);
      mod.stop(t + dur + 0.04);
    }

    const nextDelay = 1700 + Math.random() * 2900;
    this.birdsTimer = window.setTimeout(() => this.scheduleBirdChirp(), nextDelay);
  }

  private scheduleJoyfulChime() {
    if (!this.isPlaying || !this.ctx || !this.joyGain) return;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Gentle sunlit phrase of 1 to 3 joyful marimba/glockenspiel notes
    const count = Math.random() > 0.55 ? 3 : 2;
    let prevIndex = Math.floor(Math.random() * (JOY_NOTES.length - 2));

    for (let i = 0; i < count; i++) {
      const step = Math.random() > 0.45 ? 1 : -1;
      const idx = Math.max(0, Math.min(JOY_NOTES.length - 1, prevIndex + step));
      prevIndex = idx;
      const freq = JOY_NOTES[idx];
      const t = now + i * (0.26 + Math.random() * 0.14);

      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime((Math.random() - 0.5) * 1.1, t);
      panner.connect(this.joyGain);

      // Warm fundamental + gentle wooden harmonic overtone
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const env = ctx.createGain();
      const overEnv = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      overtone.type = 'triangle';
      overtone.frequency.setValueAtTime(freq * 2, t);

      env.gain.setValueAtTime(0.0001, t);
      env.gain.linearRampToValueAtTime(0.055, t + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, t + 1.35);

      overEnv.gain.setValueAtTime(0.0001, t);
      overEnv.gain.linearRampToValueAtTime(0.015, t + 0.01);
      overEnv.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);

      osc.connect(env);
      overtone.connect(overEnv);
      env.connect(panner);
      overEnv.connect(panner);

      osc.start(t);
      overtone.start(t);
      osc.stop(t + 1.45);
      overtone.stop(t + 0.5);
    }

    const nextDelay = 2400 + Math.random() * 2600;
    this.chimesTimer = window.setTimeout(() => this.scheduleJoyfulChime(), nextDelay);
  }

  public async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      this.setupGraph(ctx);
      if (this.masterGain) {
        const now = ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
        const target = this.isDucked ? 0.04 : 0.68;
        this.masterGain.gain.exponentialRampToValueAtTime(target, now + 1.1);
      }

      if (!this.isPlaying) {
        this.isPlaying = true;
        // Immediate welcoming garden chirp & cheerful chime pair
        this.birdsTimer = window.setTimeout(() => this.scheduleBirdChirp(), 450);
        this.chimesTimer = window.setTimeout(() => this.scheduleJoyfulChime(), 900);
      }
      return true;
    } catch {
      return false;
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.birdsTimer !== null) {
      clearTimeout(this.birdsTimer);
      this.birdsTimer = null;
    }
    if (this.chimesTimer !== null) {
      clearTimeout(this.chimesTimer);
      this.chimesTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
    }
  }

  public setDucked(ducked: boolean) {
    this.isDucked = ducked;
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const target = ducked ? 0.0001 : 0.68;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(target, now, ducked ? 0.14 : 0.35);
  }

  public setMix(nextMix: Partial<AudioMix>) {
    this.mix = { ...this.mix, ...nextMix };
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    if (this.natureGain) {
      this.natureGain.gain.setTargetAtTime(this.mix.nature, now, 0.12);
    }
    if (this.waterGain) {
      this.waterGain.gain.setTargetAtTime(this.mix.water, now, 0.12);
    }
    if (this.joyGain) {
      this.joyGain.gain.setTargetAtTime(this.mix.joy, now, 0.12);
    }
  }

  public getMix(): AudioMix {
    return { ...this.mix };
  }

  public playSlideCue(direction: 'next' | 'prev' = 'next') {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    const startFreq = direction === 'next' ? 523.25 : 659.25;
    const endFreq = direction === 'next' ? 659.25 : 523.25;
    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 0.11);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.045, now + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.28);
  }

  public playSelectCue() {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(783.99, now);
    osc.frequency.exponentialRampToValueAtTime(1046.5, now + 0.09);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.05, now + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.32);
  }
}

export const gardenAudio = new GardenAudioEngine();
