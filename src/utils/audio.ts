class AudioEngine {
  private ctx: AudioContext | null = null;
  private waveGain: GainNode | null = null;
  private synthGain: GainNode | null = null;
  private masterGain: GainNode | null = null;
  private waveInterval: any = null;
  private padInterval: any = null;
  private isPlaying = false;

  constructor() {}

  init() {
    if (this.ctx) return;
    try {
      // @ts-ignore
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.setupWaves();
      this.setupPad();
    } catch (e) {
      console.warn("Web Audio API not fully supported:", e);
    }
  }

  private setupWaves() {
    if (!this.ctx || !this.masterGain) return;

    this.waveGain = this.ctx.createGain();
    this.waveGain.gain.setValueAtTime(0.02, this.ctx.currentTime);
    this.waveGain.connect(this.masterGain);

    // Create custom pink noise-like node for waves
    const bufferSize = 2 * this.ctx.sampleRate;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    
    // Fill buffer with random noise filtered towards low-ends
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5; // Gain boost for filter
    }

    const noiseNode = this.ctx.createBufferSource();
    noiseNode.buffer = noiseBuffer;
    noiseNode.loop = true;

    // Filter to make it sound like washing waves
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(400, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.0, this.ctx.currentTime);

    noiseNode.connect(filter);
    filter.connect(this.waveGain);
    noiseNode.start(0);

    // Wave swell LFO simulator
    let swellDir = 1;
    let swellIntensity = 400; // Filter cutoff
    
    this.waveInterval = setInterval(() => {
      if (!this.ctx || !this.isPlaying) return;
      const t = this.ctx.currentTime;
      
      // Modulate gain for surf crash
      const newGain = 0.01 + (Math.sin(t * 0.4) + 1.0) * 0.04;
      this.waveGain?.gain.linearRampToValueAtTime(newGain, t + 1.5);
      
      // Modulate frequency cutoff for wave swoosh
      const newFreq = 300 + (Math.sin(t * 0.4 - Math.PI/2) + 1.0) * 250;
      filter.frequency.exponentialRampToValueAtTime(newFreq, t + 1.5);
    }, 1500);
  }

  private setupPad() {
    if (!this.ctx || !this.masterGain) return;

    this.synthGain = this.ctx.createGain();
    this.synthGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.synthGain.connect(this.masterGain);

    // Premium minor seventh chord progressions matching sunset
    // Am7, Gmaj7, Fmaj7, E7sus4
    const progressions = [
      [220.00, 261.63, 293.66, 329.63], // Am7
      [196.00, 246.94, 293.66, 329.63], // Gmaj7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [164.81, 220.00, 293.66, 329.63]  // E7sus4
    ];

    let currentChordIndex = 0;
    const oscs: OscillatorNode[] = [];
    const chordGains: GainNode[] = [];

    const playChord = (chord: number[]) => {
      if (!this.ctx || !this.synthGain || !this.isPlaying) return;
      
      const now = this.ctx.currentTime;
      
      // Stop previous
      oscs.forEach((osc, i) => {
        try {
          chordGains[i].gain.exponentialRampToValueAtTime(0.0001, now + 1.5);
          osc.stop(now + 2);
        } catch(e){}
      });
      oscs.length = 0;
      chordGains.length = 0;

      // Start new oscillators (sawtooth + triangle with heavy lowpass filtering)
      chord.forEach((freq, idx) => {
        if (!this.ctx || !this.synthGain) return;
        
        const osc = this.ctx.createOscillator();
        osc.type = idx % 2 === 0 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq * (idx === 0 ? 0.5 : 1), now); // Bass octave root

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(320, now);

        const oscGain = this.ctx.createGain();
        oscGain.gain.setValueAtTime(0.0001, now);
        
        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(this.synthGain);

        osc.start(now);
        
        // Gentle swell in
        oscGain.gain.linearRampToValueAtTime(0.08 / chord.length, now + 2.0);
        
        oscs.push(osc);
        chordGains.push(oscGain);
      });
    };

    // Cycle chords every 7 seconds
    this.padInterval = setInterval(() => {
      if (!this.isPlaying) return;
      currentChordIndex = (currentChordIndex + 1) % progressions.length;
      playChord(progressions[currentChordIndex]);
    }, 7000);

    // Play first chord right away
    setTimeout(() => {
      if (this.isPlaying) playChord(progressions[0]);
    }, 500);
  }

  toggle() {
    this.init();
    if (!this.ctx) return false;

    if (this.isPlaying) {
      // Mute
      this.masterGain?.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + 1.0);
      this.isPlaying = false;
    } else {
      // Unmute
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      this.masterGain?.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      this.masterGain?.gain.exponentialRampToValueAtTime(0.35, this.ctx.currentTime + 1.5);
      this.isPlaying = true;
    }
    return this.isPlaying;
  }

  setVolume(vol: number) {
    if (!this.ctx || !this.masterGain) return;
    const cleanVol = Math.max(0, Math.min(1, vol));
    this.masterGain.gain.linearRampToValueAtTime(cleanVol * 0.4, this.ctx.currentTime + 0.1);
  }

  playGuitarSwell() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    
    // Play a lovely little high note resonance when user clicks and interacts with events/music
    const notes = [440.00, 554.37, 659.25, 880.00]; // A major arpeggio
    notes.forEach((freq, i) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + (i * 0.1));

      const gainNode = this.ctx.createGain();
      gainNode.gain.setValueAtTime(0.001, now);
      
      osc.connect(gainNode);
      gainNode.connect(this.masterGain);

      osc.start(now + (i * 0.1));
      
      gainNode.gain.exponentialRampToValueAtTime(0.05, now + (i * 0.1) + 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + (i * 0.1) + 1.2);
      osc.stop(now + (i * 0.1) + 1.5);
    });
  }

  playAloBebe() {
    this.init();
    if (!this.ctx) return;
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    
    const now = this.ctx.currentTime;
    
    // Create direct master out link for effect so it always sounds premium
    const fxGain = this.ctx.createGain();
    fxGain.gain.setValueAtTime(0.3, now);
    
    if (this.masterGain) {
      fxGain.connect(this.masterGain);
    } else {
      fxGain.connect(this.ctx.destination);
    }

    // 1. Phone "Ring Ring" opening chime
    const bellNotes = [880, 987];
    bellNotes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      osc.connect(g);
      g.connect(fxGain);
      
      osc.start(now + idx * 0.08);
      g.gain.exponentialRampToValueAtTime(0.06, now + idx * 0.08 + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.22);
      osc.stop(now + idx * 0.08 + 0.25);
    });

    // 2. Synced melo-voice notes for: Al (G4), -ou (C5), Be- (E5), -be (D5), (C5 resonance)
    const melNotes = [392.00, 523.25, 659.25, 587.33, 523.25];
    const timings = [0.26, 0.44, 0.62, 0.80, 1.00];
    const durations = [0.16, 0.16, 0.16, 0.16, 0.45];

    melNotes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const start = now + timings[idx];
      
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      
      osc1.type = "triangle";
      osc2.type = "sine";
      
      osc1.frequency.setValueAtTime(freq, start);
      osc2.frequency.setValueAtTime(freq * 1.5, start); // Sweet fifth resonance element

      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1200, start);

      const noteGain = this.ctx.createGain();
      noteGain.gain.setValueAtTime(0.001, now);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(fxGain);

      osc1.start(start);
      osc2.start(start);

      noteGain.gain.setValueAtTime(0.001, start);
      noteGain.gain.linearRampToValueAtTime(0.1, start + 0.03);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, start + durations[idx]);
      
      osc1.stop(start + durations[idx] + 0.1);
      osc2.stop(start + durations[idx] + 0.1);
    });
  }

  destroy() {
    clearInterval(this.waveInterval);
    clearInterval(this.padInterval);
    if (this.ctx) {
      this.ctx.close();
    }
  }
}

export const brandAmbientAudio = new AudioEngine();
