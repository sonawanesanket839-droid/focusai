// Web Audio API Synthesizer for Focus Soundscapes and UI Audio

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.activeSource = null;
    this.gainNode = null;
    this.currentTrack = null;
    this.volume = 0.5;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.gainNode = this.ctx.createGain();
        this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);
        this.gainNode.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    }
  }

  stop() {
    if (this.activeSource) {
      if (Array.isArray(this.activeSource)) {
        this.activeSource.forEach(s => {
          try { s.stop(); s.disconnect(); } catch (e) {}
        });
      } else {
        try { this.activeSource.stop(); this.activeSource.disconnect(); } catch (e) {}
      }
      this.activeSource = null;
    }
    this.currentTrack = null;
  }

  playBinauralBeats(baseFreq = 216, beatFreq = 40) { // 40Hz Gamma waves for intense focus
    this.init();
    this.stop();
    if (!this.ctx) return;

    const leftOsc = this.ctx.createOscillator();
    const rightOsc = this.ctx.createOscillator();
    const leftPanner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;
    const rightPanner = this.ctx.createStereoPanner ? this.ctx.createStereoPanner() : null;

    leftOsc.type = 'sine';
    leftOsc.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);

    rightOsc.type = 'sine';
    rightOsc.frequency.setValueAtTime(baseFreq + beatFreq, this.ctx.currentTime);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.18, this.ctx.currentTime);

    if (leftPanner && rightPanner) {
      leftPanner.pan.setValueAtTime(-1, this.ctx.currentTime);
      rightPanner.pan.setValueAtTime(1, this.ctx.currentTime);

      leftOsc.connect(leftPanner);
      rightOsc.connect(rightPanner);

      leftPanner.connect(subGain);
      rightPanner.connect(subGain);
    } else {
      leftOsc.connect(subGain);
      rightOsc.connect(subGain);
    }

    subGain.connect(this.gainNode);

    leftOsc.start();
    rightOsc.start();

    this.activeSource = [leftOsc, rightOsc];
    this.currentTrack = 'binaural';
  }

  playRainNoise() {
    this.init();
    this.stop();
    if (!this.ctx) return;

    const bufferSize = this.ctx.sampleRate * 2;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // Pink noise filter approximation (soft rain sound)
      data[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = data[i];
      data[i] *= 3.5;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    // Filter to make it warm rainfall
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(800, this.ctx.currentTime);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.25, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(subGain);
    subGain.connect(this.gainNode);

    noise.start();
    this.activeSource = noise;
    this.currentTrack = 'rain';
  }

  playSynthDrone() {
    this.init();
    this.stop();
    if (!this.ctx) return;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const osc3 = this.ctx.createOscillator();

    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(110, this.ctx.currentTime); // A2

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(164.81, this.ctx.currentTime); // E3

    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(220, this.ctx.currentTime); // A3

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, this.ctx.currentTime);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(0.12, this.ctx.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    osc3.connect(filter);
    filter.connect(subGain);
    subGain.connect(this.gainNode);

    osc1.start();
    osc2.start();
    osc3.start();

    this.activeSource = [osc1, osc2, osc3];
    this.currentTrack = 'synth';
  }

  playCompletionChime() {
    this.init();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 arpeggio
    notes.forEach((freq, index) => {
      const osc = this.ctx.createOscillator();
      const noteGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime + index * 0.12);

      noteGain.gain.setValueAtTime(0, this.ctx.currentTime + index * 0.12);
      noteGain.gain.linearRampToValueAtTime(0.3, this.ctx.currentTime + index * 0.12 + 0.04);
      noteGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + index * 0.12 + 1.2);

      osc.connect(noteGain);
      noteGain.connect(this.gainNode);

      osc.start(this.ctx.currentTime + index * 0.12);
      osc.stop(this.ctx.currentTime + index * 0.12 + 1.3);
    });
  }

  playClick() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(400, this.ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.05, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(this.gainNode);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.06);
  }
}

export const soundEngine = new SoundEngine();
