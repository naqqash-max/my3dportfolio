class AudioManager {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isMuted: boolean = false;
  private backgroundAudio: HTMLAudioElement | null = null;
  private backgroundGain: GainNode | null = null;

  constructor() {
    // Singleton instance
  }

  init() {
    if (this.ctx) return;
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    this.ctx = new AudioContext();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.3;
    this.masterGain.connect(this.ctx.destination);

    // Initialize background music
    this.initBackgroundMusic();
  }

  private initBackgroundMusic() {
    if (this.backgroundAudio) return;

    // Create audio element for background music
    this.backgroundAudio = new Audio();
    this.backgroundAudio.src = '/music/cyberpunk-bg.mp3';
    this.backgroundAudio.loop = true;
    this.backgroundAudio.volume = 0.15; // Quiet background level
    
    // Create gain node for background music volume control
    if (this.ctx) {
      const source = this.ctx.createMediaElementSource(this.backgroundAudio);
      this.backgroundGain = this.ctx.createGain();
      this.backgroundGain.gain.value = 0.3;
      source.connect(this.backgroundGain);
      this.backgroundGain.connect(this.ctx.destination);
    }
  }

  playBackgroundMusic() {
    if (!this.backgroundAudio) return;
    
    // Resume audio context if suspended
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    if (this.backgroundAudio.paused) {
      this.backgroundAudio.play().catch(err => {
        console.log('Background music autoplay prevented:', err);
      });
    }
  }

  stopBackgroundMusic() {
    if (!this.backgroundAudio) return;
    this.backgroundAudio.pause();
    this.backgroundAudio.currentTime = 0;
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    if (!this.isMuted && this.backgroundAudio?.paused) {
      this.playBackgroundMusic();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.ctx) {
        if (this.isMuted) {
            this.ctx.suspend();
            this.stopBackgroundMusic();
        } else {
            this.ctx.resume();
            this.playBackgroundMusic();
        }
    }
    return this.isMuted;
  }

  playHover() {
    if (!this.ctx || this.isMuted) return;
    
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Sound Design: Subtle high-tech blip
    // High frequency sine wave with rapid decay
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, t);
    osc.frequency.exponentialRampToValueAtTime(1200, t + 0.05);

    // Filter
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(500, t);

    // Envelope
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.1, t + 0.01); // Attack
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.1); // Decay

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain!);

    osc.start(t);
    osc.stop(t + 0.1);
  }

  playClick() {
    if (!this.ctx || this.isMuted) return;

    const t = this.ctx.currentTime;
    
    // Sound Design: Glassy digital chime
    // Two oscillators for harmony
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc1.type = 'sine';
    osc2.type = 'triangle';

    // Harmony (Perfect 5th)
    osc1.frequency.setValueAtTime(600, t);
    osc2.frequency.setValueAtTime(900, t); // 600 * 1.5

    // Pitch envelope (subtle drop)
    osc1.frequency.exponentialRampToValueAtTime(300, t + 0.3);
    osc2.frequency.exponentialRampToValueAtTime(450, t + 0.3);

    // Amplitude Envelope
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.2, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.4);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.masterGain!);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + 0.4);
    osc2.stop(t + 0.4);
  }
}

export const audioManager = new AudioManager();
