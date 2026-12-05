class KatanaAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.muted = false;
  }

  init() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.65;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  async ensureRunning() {
    const ctx = this.init();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    return ctx.state === 'running';
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : 0.65,
        this.ctx.currentTime,
        0.03
      );
    }
  }

  createNoiseBuffer(ctx, duration = 2.0) {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  async playKatanaDraw() {
    if (this.muted) return true;
    const running = await this.ensureRunning();
    if (!running || !this.ctx || !this.masterGain) return false;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    // 1. Sub-bass cinematic tension swell
    const subOsc = ctx.createOscillator();
    const subGain = ctx.createGain();
    subOsc.type = 'sine';
    subOsc.frequency.setValueAtTime(68, now);
    subOsc.frequency.exponentialRampToValueAtTime(38, now + 1.8);
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.28, now + 0.35);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 2.0);
    subOsc.connect(subGain);
    subGain.connect(this.masterGain);
    subOsc.start(now);
    subOsc.stop(now + 2.05);

    // 2. Scabbard friction & steel glide (sweeping bandpass noise)
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = this.createNoiseBuffer(ctx, 1.9);

    const frictionFilter = ctx.createBiquadFilter();
    frictionFilter.type = 'bandpass';
    frictionFilter.Q.setValueAtTime(9, now);
    frictionFilter.frequency.setValueAtTime(420, now + 0.05);
    frictionFilter.frequency.exponentialRampToValueAtTime(3100, now + 1.15);
    frictionFilter.frequency.exponentialRampToValueAtTime(1400, now + 1.65);

    const frictionGain = ctx.createGain();
    frictionGain.gain.setValueAtTime(0.001, now);
    frictionGain.gain.linearRampToValueAtTime(0.22, now + 0.25);
    frictionGain.gain.linearRampToValueAtTime(0.32, now + 0.95);
    frictionGain.gain.exponentialRampToValueAtTime(0.001, now + 1.75);

    noiseSrc.connect(frictionFilter);
    frictionFilter.connect(frictionGain);
    frictionGain.connect(this.masterGain);
    noiseSrc.start(now);
    noiseSrc.stop(now + 1.8);

    // 3. Resonant steel blade "shing" harmonics
    const partials = [
      { freqStart: 1540, freqEnd: 1760, gain: 0.11, dur: 1.75, delay: 0.38 },
      { freqStart: 2790, freqEnd: 3120, gain: 0.075, dur: 1.55, delay: 0.42 },
      { freqStart: 4180, freqEnd: 4620, gain: 0.045, dur: 1.35, delay: 0.48 },
    ];

    partials.forEach(({ freqStart, freqEnd, gain, dur, delay }) => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freqStart, now + delay);
      osc.frequency.exponentialRampToValueAtTime(freqEnd, now + delay + 0.55);

      oscGain.gain.setValueAtTime(0.0001, now + delay);
      oscGain.gain.linearRampToValueAtTime(gain, now + delay + 0.08);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);

      osc.connect(oscGain);
      oscGain.connect(this.masterGain);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.05);
    });

    return true;
  }

  async playSlashTransition() {
    if (this.muted) return true;
    const running = await this.ensureRunning();
    if (!running || !this.ctx || !this.masterGain) return false;

    const ctx = this.ctx;
    const now = ctx.currentTime;

    // Fast air slice
    const sliceNoise = ctx.createBufferSource();
    sliceNoise.buffer = this.createNoiseBuffer(ctx, 0.7);

    const sliceFilter = ctx.createBiquadFilter();
    sliceFilter.type = 'highpass';
    sliceFilter.frequency.setValueAtTime(2400, now);
    sliceFilter.frequency.exponentialRampToValueAtTime(320, now + 0.42);

    const sliceGain = ctx.createGain();
    sliceGain.gain.setValueAtTime(0.001, now);
    sliceGain.gain.linearRampToValueAtTime(0.28, now + 0.04);
    sliceGain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);

    sliceNoise.connect(sliceFilter);
    sliceFilter.connect(sliceGain);
    sliceGain.connect(this.masterGain);
    sliceNoise.start(now);
    sliceNoise.stop(now + 0.52);

    // Subtle steel ring tail
    const ringOsc = ctx.createOscillator();
    const ringGain = ctx.createGain();
    ringOsc.type = 'sine';
    ringOsc.frequency.setValueAtTime(1180, now);
    ringGain.gain.setValueAtTime(0.001, now);
    ringGain.gain.linearRampToValueAtTime(0.06, now + 0.03);
    ringGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
    ringOsc.connect(ringGain);
    ringGain.connect(this.masterGain);
    ringOsc.start(now);
    ringOsc.stop(now + 0.95);

    return true;
  }
}

export const katanaAudio = new KatanaAudioEngine();
