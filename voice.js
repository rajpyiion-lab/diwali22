/**
 * PUBG-Style Real-Time Room Voice Chat (WebRTC P2P over existing SSE+POST room signaling).
 * Zero external servers or dependencies required!
 * Supports: One-tap Mic Mute/Unmute, Speaker Deafen, Push-to-Talk (V key), and live talking indicator.
 */
(() => {
  const RTC_CFG = {
    iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
  };

  class RoomVoiceChat {
    constructor() {
      this.pc = null;
      this.localStream = null;
      this.remoteAudio = null;
      this.sendFn = null;
      this.role = "";
      this.active = false;
      this.micEnabled = false;
      this.spkEnabled = true;
      this.pttHeld = false;
      this.toastFn = () => {};

      this._audioCtx = null;
      this._localAnalyser = null;
      this._remoteAnalyser = null;
      this._vadTimer = null;

      this._micBtn = null;
      this._spkBtn = null;
      this._wrap = null;
    }

    bindUI({ wrap, micBtn, spkBtn, onToast }) {
      this._wrap = wrap;
      this._micBtn = micBtn;
      this._spkBtn = spkBtn;
      if (onToast) this.toastFn = onToast;

      if (this._micBtn) {
        this._micBtn.addEventListener("click", () => this.toggleMic());
      }
      if (this._spkBtn) {
        this._spkBtn.addEventListener("click", () => this.toggleSpeaker());
      }

      // Classic PC PUBG Push-to-Talk: hold V to talk, release to mute!
      window.addEventListener("keydown", (e) => {
        if (!this.active || e.repeat) return;
        const tag = e.target?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (e.code === "KeyV" && !this.micEnabled && !this.pttHeld) {
          this.pttHeld = true;
          this._setTrackEnabled(true);
          this._syncUI();
        }
      });
      window.addEventListener("keyup", (e) => {
        if (e.code === "KeyV" && this.pttHeld) {
          this.pttHeld = false;
          if (!this.micEnabled) {
            this._setTrackEnabled(false);
            this._syncUI();
          }
        }
      });
    }

    async start({ role, sendNet, onToast }) {
      this.stop();
      this.role = role || "host";
      this.sendFn = sendNet;
      if (onToast) this.toastFn = onToast;
      this.active = true;
      this.micEnabled = false;
      this.spkEnabled = true;

      if (this._wrap) this._wrap.classList.remove("hidden");
      this._syncUI();

      // Prepare hidden remote audio playback element
      if (!this.remoteAudio) {
        this.remoteAudio = document.createElement("audio");
        this.remoteAudio.autoplay = true;
        this.remoteAudio.playsInline = true;
        this.remoteAudio.hidden = true;
        document.body.appendChild(this.remoteAudio);
      }
      this.remoteAudio.muted = false;

      // Setup WebRTC peer connection immediately (so listening works even if mic is blocked!)
      this.pc = new RTCPeerConnection(RTC_CFG);
      this.pc.onicecandidate = (ev) => {
        if (ev.candidate && this.sendFn) {
          this.sendFn({ type: "rtc", kind: "ice", candidate: ev.candidate });
        }
      };
      this.pc.ontrack = (ev) => {
        const stream = ev.streams[0];
        if (stream && this.remoteAudio) {
          this.remoteAudio.srcObject = stream;
          this.remoteAudio.play().catch(() => {});
          this._attachRemoteVAD(stream);
        }
      };

      // Try grabbing microphone gracefully
      await this._ensureMic(false);

      // Host creates initial offer once ready
      if (this.role === "host") {
        setTimeout(() => this._makeOffer(), 450);
      }
      this._startVADLoop();
    }

    async _ensureMic(notifyUser = true) {
      if (this.localStream) return true;
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        if (notifyUser) {
          const hint = !window.isSecureContext
            ? "🎤 Mic blocked on HTTP LAN — use HTTPS/localhost or allow insecure origin in Chrome!"
            : "🎤 Microphone not available on this device.";
          this.toastFn(hint, 4200);
        }
        return false;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
          video: false,
        });
        this.localStream = stream;
        if (this.pc) {
          stream.getTracks().forEach((track) => {
            track.enabled = this.micEnabled || this.pttHeld;
            this.pc.addTrack(track, stream);
          });
        }
        this._attachLocalVAD(stream);
        return true;
      } catch (err) {
        if (notifyUser) {
          this.toastFn("🎤 Allow microphone permission to talk!", 3200);
        }
        return false;
      }
    }

    async _makeOffer() {
      if (!this.pc || !this.active) return;
      try {
        const offer = await this.pc.createOffer({ offerToReceiveAudio: true });
        await this.pc.setLocalDescription(offer);
        this.sendFn?.({ type: "rtc", kind: "offer", sdp: this.pc.localDescription });
      } catch {}
    }

    async handleSignal(msg) {
      if (!this.active || !this.pc || !msg) return;
      try {
        if (msg.kind === "offer" && msg.sdp) {
          await this.pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
          const answer = await this.pc.createAnswer();
          await this.pc.setLocalDescription(answer);
          this.sendFn?.({ type: "rtc", kind: "answer", sdp: this.pc.localDescription });
        } else if (msg.kind === "answer" && msg.sdp) {
          await this.pc.setRemoteDescription(new RTCSessionDescription(msg.sdp));
        } else if (msg.kind === "ice" && msg.candidate) {
          await this.pc.addIceCandidate(new RTCIceCandidate(msg.candidate));
        }
      } catch {}
    }

    async toggleMic() {
      if (!this.active) return;
      if (!this.micEnabled) {
        const ok = await this._ensureMic(true);
        if (!ok) return;
        this.micEnabled = true;
        this._setTrackEnabled(true);
        // Renegotiate so newly added mic track reaches opponent instantly
        this._makeOffer();
        this.toastFn("🎤 Mic ON — Talking live! (Hold V for Push-to-Talk)", 2200);
      } else {
        this.micEnabled = false;
        this._setTrackEnabled(false);
        this.toastFn("🔇 Mic Muted", 1400);
      }
      this._syncUI();
    }

    toggleSpeaker() {
      if (!this.active) return;
      this.spkEnabled = !this.spkEnabled;
      if (this.remoteAudio) this.remoteAudio.muted = !this.spkEnabled;
      this.toastFn(this.spkEnabled ? "🔊 Voice Speaker ON" : "🔈 Voice Speaker Muted", 1400);
      this._syncUI();
    }

    _setTrackEnabled(on) {
      if (!this.localStream) return;
      this.localStream.getAudioTracks().forEach((t) => {
        t.enabled = Boolean(on);
      });
    }

    _ensureAudioCtx() {
      if (!this._audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this._audioCtx = new AC();
      }
      if (this._audioCtx && this._audioCtx.state === "suspended") {
        this._audioCtx.resume().catch(() => {});
      }
      return this._audioCtx;
    }

    _attachLocalVAD(stream) {
      try {
        const ctx = this._ensureAudioCtx();
        if (!ctx) return;
        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        this._localAnalyser = analyser;
      } catch {}
    }

    _attachRemoteVAD(stream) {
      try {
        const ctx = this._ensureAudioCtx();
        if (!ctx) return;
        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        this._remoteAnalyser = analyser;
      } catch {}
    }

    _levelOf(analyser) {
      if (!analyser) return 0;
      const arr = new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(arr);
      let sum = 0;
      for (let i = 0; i < arr.length; i++) sum += arr[i];
      return sum / arr.length;
    }

    _startVADLoop() {
      if (this._vadTimer) clearInterval(this._vadTimer);
      this._vadTimer = setInterval(() => {
        if (!this.active) return;
        const localTalk = (this.micEnabled || this.pttHeld) && this._levelOf(this._localAnalyser) > 14;
        const remoteTalk = this.spkEnabled && this._levelOf(this._remoteAnalyser) > 14;
        this._micBtn?.classList.toggle("talking", localTalk);
        this._spkBtn?.classList.toggle("talking", remoteTalk);
      }, 120);
    }

    _syncUI() {
      const micOn = this.micEnabled || this.pttHeld;
      if (this._micBtn) {
        this._micBtn.textContent = micOn ? "🎤" : "🔇";
        this._micBtn.classList.toggle("on", micOn);
        this._micBtn.setAttribute("aria-pressed", String(micOn));
        this._micBtn.title = micOn ? "Mute Mic (or release V)" : "Turn Mic ON (or hold V)";
      }
      if (this._spkBtn) {
        this._spkBtn.textContent = this.spkEnabled ? "🔊" : "🔈";
        this._spkBtn.classList.toggle("on", this.spkEnabled);
        this._spkBtn.setAttribute("aria-pressed", String(this.spkEnabled));
        this._spkBtn.title = this.spkEnabled ? "Mute Opponent Voice" : "Unmute Opponent Voice";
      }
    }

    stop() {
      this.active = false;
      this.micEnabled = false;
      this.pttHeld = false;
      if (this._vadTimer) {
        clearInterval(this._vadTimer);
        this._vadTimer = null;
      }
      this._localAnalyser = null;
      this._remoteAnalyser = null;
      if (this.localStream) {
        this.localStream.getTracks().forEach((t) => t.stop());
        this.localStream = null;
      }
      if (this.pc) {
        try { this.pc.close(); } catch {}
        this.pc = null;
      }
      if (this.remoteAudio) {
        this.remoteAudio.srcObject = null;
      }
      this._micBtn?.classList.remove("talking", "on");
      this._spkBtn?.classList.remove("talking", "on");
      if (this._wrap) this._wrap.classList.add("hidden");
    }
  }

  window.roomVoiceChat = new RoomVoiceChat();
})();
