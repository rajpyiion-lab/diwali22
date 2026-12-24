/**
 * Procedural Web Audio API sound engine for Shubh Diwali.
 * Generates realistic synthesized firecracker and festive chime sounds offline.
 */
class FestivalAudio {
  constructor() {
    this.ctx = null;
    this.noiseBuffer = null;
    this.enabled = true;
    this.masterGain = null;
    this.musicGain = null;
    this.musicPlaying = false;
    this.trackIndex = 0; // 0..4 (auto repeats 1 -> 2 -> 3 -> 4 -> 5 -> 1)
    this._musicTimer = null;
    this._musicStep = 0;
    this._onTrackChange = null;
    this._htmlAudio = null;
    this._customMp3s = []; // Only plays user-added songs (no built-in songs)
    this.TRACKS = [];
    this._yeLeAudio = null;
    this._yeLeTimer = null;
    this._yeLeBuffer = null;
    this._yeLeLoading = false;
    this._mahaVoiceAudio = null;
    this._mahaVoiceTimer = null;
    this._mahaVoiceBuffer = null;
    this._mahaVoiceLoading = false;
    this._deathVoiceAudio = null;
    this._deathVoiceTimer = null;
    this._deathVoiceBuffer = null;
    this._deathVoiceLoading = false;
    this._lastDeathVoiceAt = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.65 : 0;
      this.masterGain.connect(this.ctx.destination);

      // Dedicated loud-enough music channel so background songs are clearly heard!
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.62;
      this.musicGain.connect(this.ctx.destination);
      this._preloadYeLe();
      this._preloadMahabombVoice();
      this._preloadDeathVoice();

      this.noiseBuffer = this._createNoiseBuffer(2.5);
    }
    if (this.ctx && this.ctx.state === "suspended") {
      return this.ctx.resume().catch(() => {});
    }
    return Promise.resolve();
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(enabled ? 0.52 : 0, this.ctx.currentTime, 0.04);
    }
  }

  _ready() {
    if (!this.enabled) return false;
    if (!this.ctx) this.init();
    return Boolean(this.ctx && this.masterGain && this.ctx.state === "running");
  }

  _createNoiseBuffer(seconds) {
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * seconds);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  playEnterChime() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25];
    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = i % 2 === 0 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.08 + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 1.35);
      osc.connect(gain).connect(this.masterGain);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 1.4);
    });
  }

  playDiyaLight() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(660, now);
    osc.frequency.exponentialRampToValueAtTime(990, now + 0.14);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
    osc.connect(gain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.45);
  }

  playRangoliPulse() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;
    [392, 493.88, 587.33, 783.99].forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.055);
      gain.gain.setValueAtTime(0.001, now + idx * 0.055);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.055 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.7);
      osc.connect(gain).connect(this.masterGain);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.75);
    });
  }

  playRocketLaunch() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;

    // Ascending whistle
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(340 + Math.random() * 90, now);
    osc.frequency.exponentialRampToValueAtTime(1650 + Math.random() * 350, now + 0.72);
    oGain.gain.setValueAtTime(0.001, now);
    oGain.gain.linearRampToValueAtTime(0.06, now + 0.08);
    oGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.75);
    osc.connect(oGain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.78);

    // Thrust fizz noise
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(4200, now + 0.65);
    filter.Q.value = 1.6;
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.09, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.68);
    src.connect(filter).connect(nGain).connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.7);
  }

  playFireworkBurst(intensity = 1) {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;

    // Sub-bass boom
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(130 + Math.random() * 30, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.36 * intensity);
    oGain.gain.setValueAtTime(Math.min(0.45, 0.28 * intensity), now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.42 * intensity);
    osc.connect(oGain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.45 * intensity);

    // Crisp burst crackle
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(2400 * intensity, now);
    filter.frequency.exponentialRampToValueAtTime(320, now + 0.55 * intensity);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(Math.min(0.48, 0.3 * intensity), now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.65 * intensity);
    src.connect(filter).connect(nGain).connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.7 * intensity);
  }

  playAtomBomb() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;

    // Huge punchy thump
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(24, now + 0.65);
    oGain.gain.setValueAtTime(0.65, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
    osc.connect(oGain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.78);

    // Thunder noise blast
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(3800, now);
    filter.frequency.exponentialRampToValueAtTime(180, now + 1.15);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.62, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 1.25);
    src.connect(filter).connect(nGain).connect(this.masterGain);
    src.start(now);
    src.stop(now + 1.3);
  }

  playBigBombBoom() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;

    // Massive deep cinematic sub-bass boom
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.exponentialRampToValueAtTime(18, now + 1.15);
    oGain.gain.setValueAtTime(0.85, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);
    osc.connect(oGain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 1.4);

    // Colossal rolling thunder noise blast
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(4800, now);
    filter.frequency.exponentialRampToValueAtTime(110, now + 2.1);
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.82, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 2.25);
    src.connect(filter).connect(nGain).connect(this.masterGain);
    src.start(now);
    src.stop(now + 2.3);
  }

  playCartoonKO() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;
    // Playful descending cartoon slide whistle
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.65);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
    osc.connect(gain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.75);
  }

  playKothiFountain(duration = 3.8) {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1800, now);
    filter.frequency.linearRampToValueAtTime(3900, now + duration * 0.45);
    filter.frequency.linearRampToValueAtTime(1600, now + duration);
    filter.Q.value = 0.85;

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.16, now + 0.25);
    gain.gain.linearRampToValueAtTime(0.24, now + duration * 0.45);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter).connect(gain).connect(this.masterGain);
    src.start(now);
    src.stop(now + duration + 0.05);
  }

  playChakadiSpin(duration = 4.2) {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(900, now);
    filter.frequency.exponentialRampToValueAtTime(3400, now + duration * 0.35);
    filter.frequency.exponentialRampToValueAtTime(750, now + duration);
    filter.Q.value = 2.4;

    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.setValueAtTime(11, now);
    lfo.frequency.linearRampToValueAtTime(22, now + duration * 0.35);
    lfo.frequency.linearRampToValueAtTime(5, now + duration);
    lfoGain.gain.value = 420;
    lfo.connect(lfoGain).connect(filter.frequency);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    src.connect(filter).connect(gain).connect(this.masterGain);
    lfo.start(now);
    src.start(now);
    lfo.stop(now + duration + 0.05);
    src.stop(now + duration + 0.05);
  }

  playLadiPop() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.setValueAtTime(1400 + Math.random() * 1400, now);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.28 + Math.random() * 0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065 + Math.random() * 0.04);
    src.connect(filter).connect(gain).connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.11);
  }

  playSparkleTick() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "highpass";
    filter.frequency.value = 4200 + Math.random() * 2600;
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    src.connect(filter).connect(gain).connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.045);
  }

  playLanternRelease() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.5);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.07, now + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
    osc.connect(gain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.62);
  }

  playLanternDestroy() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;

    // Warm paper whoosh-pop
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 0.36);
    filter.Q.value = 1.2;
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.32, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    src.connect(filter).connect(nGain).connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.45);

    // Subtle ember sizzle pop
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(65, now + 0.24);
    oGain.gain.setValueAtTime(0.22, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(oGain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.3);
  }

  playSkyShotLaunch() {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;

    // Deep mortar tube thump
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(175, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.22);
    oGain.gain.setValueAtTime(0.38, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
    osc.connect(oGain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.26);

    // Shimmering ascending hiss
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(3800, now + 0.55);
    filter.Q.value = 1.4;
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(0.11, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    src.connect(filter).connect(nGain).connect(this.masterGain);
    src.start(now);
    src.stop(now + 0.6);
  }

  playSkyShotBurst(climax = false) {
    if (!this._ready()) return;
    const now = this.ctx.currentTime;

    // Wide cinematic booming chord
    const osc = this.ctx.createOscillator();
    const oGain = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(climax ? 140 : 120, now);
    osc.frequency.exponentialRampToValueAtTime(28, now + (climax ? 0.85 : 0.55));
    oGain.gain.setValueAtTime(climax ? 0.52 : 0.36, now);
    oGain.gain.exponentialRampToValueAtTime(0.001, now + (climax ? 0.92 : 0.62));
    osc.connect(oGain).connect(this.masterGain);
    osc.start(now);
    osc.stop(now + (climax ? 0.95 : 0.65));

    // Rolling sky thunder crackle tail
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(climax ? 4200 : 3200, now);
    filter.frequency.exponentialRampToValueAtTime(240, now + (climax ? 1.45 : 0.95));
    const nGain = this.ctx.createGain();
    nGain.gain.setValueAtTime(climax ? 0.44 : 0.32, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + (climax ? 1.55 : 1.05));
    src.connect(filter).connect(nGain).connect(this.masterGain);
    src.start(now);
    src.stop(now + (climax ? 1.6 : 1.1));
  }

  // Support loading user's own MP3 songs (all built-in songs removed)
  setCustomMp3Files(fileList) {
    if (!fileList || fileList.length === 0) return;
    this._customMp3s.forEach((t) => URL.revokeObjectURL(t.url));
    this._customMp3s = Array.from(fileList).slice(0, 10).map((file, idx) => ({
      id: idx + 1,
      name: file.name.replace(/\.(mp3|wav|m4a|ogg)$/i, "").slice(0, 26),
      url: URL.createObjectURL(file),
      isCustom: true,
    }));
    this.trackIndex = 0;
    this.startMusic(0);
  }

  getPlaylist() {
    return this._customMp3s;
  }

  getCurrentTrack() {
    const list = this.getPlaylist();
    if (list.length === 0) return null;
    return list[this.trackIndex % list.length];
  }

  onTrackChange(cb) {
    this._onTrackChange = cb;
  }

  _notifyTrack() {
    if (typeof this._onTrackChange === "function") {
      this._onTrackChange(this.getCurrentTrack(), this.musicPlaying, this.getPlaylist().length);
    }
  }

  async toggleMusic() {
    if (this.musicPlaying) {
      this.stopMusic();
      return false;
    }
    if (this.getPlaylist().length === 0) {
      return false;
    }
    await this.startMusic(this.trackIndex);
    return true;
  }

  async nextTrack() {
    const len = this.getPlaylist().length;
    if (len === 0) return null;
    this.trackIndex = (this.trackIndex + 1) % len;
    if (this.musicPlaying) await this.startMusic(this.trackIndex);
    else this._notifyTrack();
    return this.getCurrentTrack();
  }

  async prevTrack() {
    const len = this.getPlaylist().length;
    if (len === 0) return null;
    this.trackIndex = (this.trackIndex - 1 + len) % len;
    if (this.musicPlaying) await this.startMusic(this.trackIndex);
    else this._notifyTrack();
    return this.getCurrentTrack();
  }

  _preloadYeLe() {
    if (this._yeLeLoading || this._yeLeBuffer) return;
    this._yeLeLoading = true;
    fetch("music/ye-le.m4a")
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((ab) => (ab && this.ctx ? this.ctx.decodeAudioData(ab) : null))
      .then((buf) => {
        if (buf) this._yeLeBuffer = buf;
      })
      .catch(() => {})
      .finally(() => {
        this._yeLeLoading = false;
      });
  }

  // Plays the trimmed 2-second "Ye le" meme sound ONLY locally for the thrower!
  playYeLe() {
    if (!this.enabled) return;
    this.init();
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && this._yeLeBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this._yeLeBuffer;
      const g = this.ctx.createGain();
      g.gain.value = 1.0;
      src.connect(g).connect(this.masterGain || this.ctx.destination);
      src.start(0, 0, Math.min(2.0, this._yeLeBuffer.duration));
      return;
    }
    // Instant HTMLAudio fallback if buffer is still decoding
    try {
      if (!this._yeLeAudio) {
        this._yeLeAudio = new Audio("music/ye-le.m4a");
        this._yeLeAudio.preload = "auto";
      }
      if (this._yeLeTimer) clearTimeout(this._yeLeTimer);
      this._yeLeAudio.currentTime = 0;
      this._yeLeAudio.volume = 0.9;
      this._yeLeAudio.play().catch(() => {});
      this._yeLeTimer = setTimeout(() => {
        try {
          this._yeLeAudio.pause();
          this._yeLeAudio.currentTime = 0;
        } catch {}
      }, 2000);
    } catch {}
  }

  _preloadMahabombVoice() {
    if (this._mahaVoiceLoading || this._mahaVoiceBuffer) return;
    this._mahaVoiceLoading = true;
    fetch("music/ye-aya-bhuri.m4a")
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((ab) => (ab && this.ctx ? this.ctx.decodeAudioData(ab) : null))
      .then((buf) => {
        if (buf) this._mahaVoiceBuffer = buf;
      })
      .catch(() => {})
      .finally(() => {
        this._mahaVoiceLoading = false;
      });
  }

  // Plays the trimmed last-1-second "Ye aya bhuri" meme sound ONLY locally for the thrower on Mahabomb!
  playMahabombVoice() {
    if (!this.enabled) return;
    this.init();
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && this._mahaVoiceBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this._mahaVoiceBuffer;
      const g = this.ctx.createGain();
      g.gain.value = 1.05;
      src.connect(g).connect(this.masterGain || this.ctx.destination);
      src.start(0, 0, Math.min(1.0, this._mahaVoiceBuffer.duration));
      return;
    }
    try {
      if (!this._mahaVoiceAudio) {
        this._mahaVoiceAudio = new Audio("music/ye-aya-bhuri.m4a");
        this._mahaVoiceAudio.preload = "auto";
      }
      if (this._mahaVoiceTimer) clearTimeout(this._mahaVoiceTimer);
      this._mahaVoiceAudio.currentTime = 0;
      this._mahaVoiceAudio.volume = 0.95;
      this._mahaVoiceAudio.play().catch(() => {});
      this._mahaVoiceTimer = setTimeout(() => {
        try {
          this._mahaVoiceAudio.pause();
          this._mahaVoiceAudio.currentTime = 0;
        } catch {}
      }, 1050);
    } catch {}
  }

  _preloadDeathVoice() {
    if (this._deathVoiceLoading || this._deathVoiceBuffer) return;
    this._deathVoiceLoading = true;
    fetch("music/death-aag.m4a")
      .then((r) => (r.ok ? r.arrayBuffer() : null))
      .then((ab) => (ab && this.ctx ? this.ctx.decodeAudioData(ab) : null))
      .then((buf) => {
        if (buf) this._deathVoiceBuffer = buf;
      })
      .catch(() => {})
      .finally(() => {
        this._deathVoiceLoading = false;
      });
  }

  // Plays the trimmed last-1-second "agghhhh" death sound effect for BOTH parties on any character death!
  playDeathVoice() {
    if (!this.enabled) return;
    const nowMs = Date.now();
    if (nowMs - this._lastDeathVoiceAt < 350) return; // prevent double echo on simultaneous packets
    this._lastDeathVoiceAt = nowMs;
    this.init();
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    if (this.ctx && this._deathVoiceBuffer) {
      const src = this.ctx.createBufferSource();
      src.buffer = this._deathVoiceBuffer;
      const g = this.ctx.createGain();
      g.gain.value = 1.05;
      src.connect(g).connect(this.masterGain || this.ctx.destination);
      src.start(0, 0, Math.min(1.0, this._deathVoiceBuffer.duration));
      return;
    }
    try {
      if (!this._deathVoiceAudio) {
        this._deathVoiceAudio = new Audio("music/death-aag.m4a");
        this._deathVoiceAudio.preload = "auto";
      }
      if (this._deathVoiceTimer) clearTimeout(this._deathVoiceTimer);
      this._deathVoiceAudio.currentTime = 0;
      this._deathVoiceAudio.volume = 0.95;
      this._deathVoiceAudio.play().catch(() => {});
      this._deathVoiceTimer = setTimeout(() => {
        try {
          this._deathVoiceAudio.pause();
          this._deathVoiceAudio.currentTime = 0;
        } catch {}
      }, 1050);
    } catch {}
  }

  setMusicVolume(v) {
    this.musicVolume = Math.max(0, Math.min(1, Number(v) || 0));
    if (this._htmlAudio) this._htmlAudio.volume = this.musicVolume;
  }

  async startMusic(index = this.trackIndex) {
    const list = this.getPlaylist();
    if (list.length === 0) {
      this.stopMusic();
      return;
    }
    this.trackIndex = ((index % list.length) + list.length) % list.length;

    if (this._musicTimer) {
      clearInterval(this._musicTimer);
      this._musicTimer = null;
    }
    if (this._htmlAudio) {
      this._htmlAudio.pause();
      this._htmlAudio = null;
    }

    const track = this.getCurrentTrack();
    if (track && track.url) {
      this.musicPlaying = true;
      const el = new Audio(track.url);
      el.volume = typeof this.musicVolume === "number" ? this.musicVolume : 0.7;
      el.onended = () => {
        if (this.musicPlaying && this.getPlaylist().length > 0) {
          this.startMusic((this.trackIndex + 1) % this.getPlaylist().length);
        }
      };
      this._htmlAudio = el;
      this._notifyTrack();
      await el.play().catch(() => {});
    }
  }

  stopMusic() {
    this.musicPlaying = false;
    if (this._musicTimer) {
      clearInterval(this._musicTimer);
      this._musicTimer = null;
    }
    if (this._htmlAudio) {
      this._htmlAudio.pause();
      this._htmlAudio = null;
    }
    this._notifyTrack();
  }
}

window.festivalAudio = new FestivalAudio();
