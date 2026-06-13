/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

class SleekAudioSynth {
  private ctx: AudioContext | null = null;
  private primaryGain: GainNode | null = null;
  private oscillatorNode1: OscillatorNode | null = null;
  private oscillatorNode2: OscillatorNode | null = null;
  private biquadFilter: BiquadFilterNode | null = null;
  private updateInterval: any = null;

  constructor() {}

  private init() {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioContextClass();
      this.primaryGain = this.ctx.createGain();
      this.primaryGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.primaryGain.connect(this.ctx.destination);

      // Lowpass filter to make the wave cozy and subtle
      this.biquadFilter = this.ctx.createBiquadFilter();
      this.biquadFilter.type = 'lowpass';
      this.biquadFilter.frequency.setValueAtTime(180, this.ctx.currentTime);
      this.biquadFilter.connect(this.primaryGain);
    } catch (e) {
      console.warn('Web Audio API not supported on this platform/browser.', e);
    }
  }

  public playAmbientSound(type: 'focus-drone' | 'sine-wave' | 'binaural-beats') {
    if (!this.ctx) {
      this.init();
    }

    if (!this.ctx || !this.biquadFilter || !this.primaryGain) return;

    // Ensure state is running
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    this.stop();

    const t = this.ctx.currentTime;

    // Build soft generative soundscapes
    if (type === 'focus-drone') {
      // 110Hz (A2) + 165Hz (E3) cozy fifth chord
      this.oscillatorNode1 = this.ctx.createOscillator();
      this.oscillatorNode1.type = 'triangle';
      this.oscillatorNode1.frequency.setValueAtTime(110, t);

      this.oscillatorNode2 = this.ctx.createOscillator();
      this.oscillatorNode2.type = 'triangle';
      this.oscillatorNode2.frequency.setValueAtTime(165, t);

      this.oscillatorNode1.connect(this.biquadFilter);
      this.oscillatorNode2.connect(this.biquadFilter);

      this.oscillatorNode1.start(t);
      this.oscillatorNode2.start(t);

      // Program subtle slow frequency automation to simulate organic "pulsing" waves
      let phase = 0;
      this.updateInterval = setInterval(() => {
        if (!this.ctx || !this.biquadFilter) return;
        phase += 0.05;
        const cutoff = 150 + Math.sin(phase) * 50;
        this.biquadFilter.frequency.setValueAtTime(cutoff, this.ctx.currentTime);
      }, 100);

    } else if (type === 'sine-wave') {
      // 220Hz (A3) clean pure sound wave
      this.oscillatorNode1 = this.ctx.createOscillator();
      this.oscillatorNode1.type = 'sine';
      this.oscillatorNode1.frequency.setValueAtTime(220, t);
      this.oscillatorNode1.connect(this.biquadFilter);
      this.oscillatorNode1.start(t);

    } else if (type === 'binaural-beats') {
      // Create binaural beat separation (150Hz in left ear, 155Hz in right ear)
      const merger = this.ctx.createChannelMerger(2);

      this.oscillatorNode1 = this.ctx.createOscillator();
      this.oscillatorNode1.type = 'sine';
      this.oscillatorNode1.frequency.setValueAtTime(150, t);

      this.oscillatorNode2 = this.ctx.createOscillator();
      this.oscillatorNode2.type = 'sine';
      this.oscillatorNode2.frequency.setValueAtTime(155, t);

      const gainL = this.ctx.createGain();
      const gainR = this.ctx.createGain();

      this.oscillatorNode1.connect(gainL);
      this.oscillatorNode2.connect(gainR);

      gainL.connect(merger, 0, 0);
      gainR.connect(merger, 0, 1);

      merger.connect(this.primaryGain);

      this.oscillatorNode1.start(t);
      this.oscillatorNode2.start(t);
    }

    // Gentle fade-in to prevent audio click triggers
    this.primaryGain.gain.linearRampToValueAtTime(0.25, t + 1.5);
  }

  public playClickTick() {
    if (!this.ctx) {
      this.init();
    }
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const t = this.ctx.currentTime;
    const clickOsc = this.ctx.createOscillator();
    const clickGain = this.ctx.createGain();

    clickOsc.type = 'sine';
    clickOsc.frequency.setValueAtTime(800, t);
    clickOsc.frequency.exponentialRampToValueAtTime(100, t + 0.05);

    clickGain.gain.setValueAtTime(0.08, t);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);

    clickOsc.connect(clickGain);
    clickGain.connect(this.ctx.destination);

    clickOsc.start(t);
    clickOsc.stop(t + 0.06);
  }

  public stop() {
    const t = this.ctx ? this.ctx.currentTime : 0;
    
    if (this.updateInterval) {
      clearInterval(this.updateInterval);
      this.updateInterval = null;
    }

    if (this.primaryGain && this.ctx) {
      this.primaryGain.gain.setValueAtTime(this.primaryGain.gain.value, t);
      this.primaryGain.gain.linearRampToValueAtTime(0, t + 0.5);
    }

    setTimeout(() => {
      try {
        if (this.oscillatorNode1) {
          this.oscillatorNode1.stop();
          this.oscillatorNode1.disconnect();
          this.oscillatorNode1 = null;
        }
        if (this.oscillatorNode2) {
          this.oscillatorNode2.stop();
          this.oscillatorNode2.disconnect();
          this.oscillatorNode2 = null;
        }
      } catch (e) {
        // Suppress already stopped errors safely
      }
    }, 600);
  }
}

export const soundscapeEngine = new SleekAudioSynth();
