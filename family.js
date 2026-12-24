/**
 * Diwali Family Milan (Get-Together Mode)
 * A heartwarming interactive scene where the whole family meets around the rangoli,
 * hugs each other with floating hearts, shares & eats Diwali sweets from the brass thali,
 * and celebrates with sparkling fuljaris!
 */
(() => {
  const WISHES = {
    hug: {
      gu: ["શુભ દિવાળી! 🤗", "સાલ મુબારક! ❤️", "તમને દિવાળીની શુભેચ્છા!", "આશીર્વાદ બેટા! 🙏"],
      hi: ["शुभ दीपावली! 🤗", "गले मिलो! ❤️", "खुश रहो हमेशा!", "नया साल मुबारक! 🙏"],
      en: ["Shubh Diwali! 🤗", "Big Diwali hug! ❤️", "So happy together!", "Blessings! 🙏"],
    },
    sweet: {
      gu: ["મીઠું મોઢું કરો! 🍬", "લાડુ બહુ સરસ છે! 😋", "સાથે ખાવાની મજા!", "કાજુ કતરી લો! ✨"],
      hi: ["मीठा मुँह करो! 🍬", "लड्डू बहुत स्वादिष्ट हैं! 😋", "साथ खाने का मज़ा!", "काजू कतली लो! ✨"],
      en: ["Have a sweet! 🍬", "Yummy ladoo! 😋", "Sharing the same sweet!", "So delicious! ✨"],
    },
    celebrate: {
      gu: ["દિવાળીની મજા! ✨", "જય શ્રી રામ! 🪔", "પરિવાર સાથે દિવાળી!", "ખૂબ ખૂબ ખુશીઓ! 🎉"],
      hi: ["दीपावली की मस्ती! ✨", "परिवार के साथ त्यौहार!", "रोशनी और खुशियाँ! 🪔", "शानदार दिवाली! 🎉"],
      en: ["Happy Diwali! ✨", "Best family night! 🪔", "Together in light!", "Joy & love! 🎉"],
    },
  };

  const NAMES = {
    gu: ["દાદા", "દાદી", "પપ્પા", "મમ્મી", "બેટા", "બેટી"],
    hi: ["दादाजी", "दादीजी", "पापा", "मम्मी", "बेटा", "बेटी"],
    en: ["Dada", "Dadi", "Papa", "Mummy", "Beta", "Beti"],
  };

  const FAMILY_SPECS = [
    { id: "dada", role: "elder_m", top: "#FFF3D6", bot: "#EAD2A8", accent: "#FF9F1C", hair: "#E5E7EB", glasses: true, shawl: true, homeOff: [-2.1, -0.3] },
    { id: "dadi", role: "elder_f", top: "#9B1D20", bot: "#C9184A", accent: "#FFD166", hair: "#E5E7EB", saree: true, gajra: true, homeOff: [-1.45, 0.35] },
    { id: "papa", role: "adult_m", top: "#FFD166", bot: "#FF9F1C", accent: "#E63946", hair: "#1F1412", shawl: true, homeOff: [-0.72, -0.5] },
    { id: "mummy", role: "adult_f", top: "#FF4D8D", bot: "#C9184A", accent: "#FFD166", hair: "#1F1412", saree: true, gajra: true, homeOff: [0.72, -0.45] },
    { id: "beta", role: "kid_m", top: "#FF7F11", bot: "#E63946", accent: "#FFF3B0", hair: "#1F1412", kid: true, homeOff: [1.45, 0.38] },
    { id: "beti", role: "kid_f", top: "#4ECDC4", bot: "#0077B6", accent: "#FFD166", hair: "#1F1412", kid: true, lehenga: true, gajra: true, homeOff: [2.1, -0.25] },
  ];

  class FamilyMilan {
    constructor() {
      this.active = false;
      this.members = [];
      this.hearts = [];
      this.crumbs = [];
      this.action = "idle"; // "idle" | "hug" | "sweet" | "celebrate"
      this.actionTimer = 0;
      this.autoTimer = 3.2;
      this.time = 0;
      this.width = 0;
      this.height = 0;
      this.horizonY = 0;
      this.rangoliX = 0;
      this.rangoliY = 0;
      this.rangoliR = 90;
      this.toastFn = () => {};
      this.chimeFn = () => {};
      this._bar = null;
      this._btn = null;
    }

    _lang() {
      const l = window.diwaliSettings?.lang;
      return l === "gu" || l === "hi" ? l : "en";
    }

    _pickWish(kind) {
      const pool = (WISHES[kind] && WISHES[kind][this._lang()]) || WISHES[kind].en;
      return pool[Math.floor(Math.random() * pool.length)];
    }

    bindUI({ btn, bar, hugBtn, sweetBtn, celebrateBtn, closeBtn, onToast, onChime }) {
      this._btn = btn;
      this._bar = bar;
      if (onToast) this.toastFn = onToast;
      if (onChime) this.chimeFn = onChime;

      btn?.addEventListener("click", () => this.toggle());
      hugBtn?.addEventListener("click", () => this.triggerHug());
      sweetBtn?.addEventListener("click", () => this.triggerSweets());
      celebrateBtn?.addEventListener("click", () => this.triggerCelebrate());
      closeBtn?.addEventListener("click", () => this.stop());
    }

    setLayout({ width, height, horizonY, rangoliX, rangoliY, rangoliR }) {
      this.width = width;
      this.height = height;
      this.horizonY = horizonY;
      this.rangoliX = rangoliX;
      this.rangoliY = rangoliY;
      this.rangoliR = rangoliR || 90;
      if (this.members.length === 0) this._initMembers();
      this._updateHomes();
    }

    _initMembers() {
      this.members = FAMILY_SPECS.map((s, idx) => ({
        ...s,
        idx,
        x: 0,
        y: 0,
        homeX: 0,
        homeY: 0,
        targetX: 0,
        targetY: 0,
        facing: idx < 3 ? 1 : -1,
        moving: false,
        phase: Math.random() * Math.PI * 2,
        huggingWith: null,
        holdingSweet: false,
        eating: false,
        sparkler: false,
        bubble: "",
        bubbleTimer: 0,
      }));
    }

    _updateHomes() {
      const span = Math.min(115, Math.max(58, this.width * 0.088));
      const baseY = Math.min(this.height - 148, Math.max(this.horizonY + 86, this.rangoliY + 28));
      this.members.forEach((m) => {
        m.homeX = Math.max(48, Math.min(this.width - 48, this.rangoliX + m.homeOff[0] * span));
        m.homeY = Math.max(this.horizonY + 58, Math.min(this.height - 130, baseY + m.homeOff[1] * 48));
        if (!this.active) {
          m.x = m.homeX;
          m.y = m.homeY;
          m.targetX = m.homeX;
          m.targetY = m.homeY;
        }
      });
    }

    toggle() {
      if (this.active) this.stop();
      else this.start();
    }

    start() {
      if (this.members.length === 0) this._initMembers();
      this._updateHomes();
      this.active = true;
      this.action = "idle";
      this.actionTimer = 0;
      this.autoTimer = 1.6;
      this.hearts = [];
      this.crumbs = [];
      this.members.forEach((m) => {
        m.x = m.homeX;
        m.y = m.homeY;
        m.targetX = m.homeX;
        m.targetY = m.homeY;
        m.huggingWith = null;
        m.holdingSweet = false;
        m.eating = false;
        m.sparkler = false;
        m.bubble = "";
        m.bubbleTimer = 0;
      });
      this._btn?.classList.add("active");
      this._btn?.setAttribute("aria-pressed", "true");
      this._bar?.classList.remove("hidden");
      this.chimeFn?.();
      this.toastFn(
        this._lang() === "gu"
          ? "👨‍👩‍👧‍👦 પરિવાર મિલન શરૂ! કોઈપણ સભ્ય પર ટૅપ કરો!"
          : this._lang() === "hi"
            ? "👨‍👩‍👧‍👦 परिवार मिलन शुरू! किसी भी सदस्य पर टैप करें!"
            : "👨‍👩‍👧‍👦 Family Get-Together! Tap any family member to hug or share sweets!",
        3000
      );
      this.triggerHug();
    }

    stop() {
      this.active = false;
      this.action = "idle";
      this._btn?.classList.remove("active");
      this._btn?.setAttribute("aria-pressed", "false");
      this._bar?.classList.add("hidden");
    }

    _spawnHearts(x, y, count = 10) {
      const cols = ["#FF4D8D", "#FFD166", "#FF6B6B", "#FF9F1C", "#FFF3B0"];
      for (let i = 0; i < count; i++) {
        this.hearts.push({
          x: x + (Math.random() - 0.5) * 44,
          y: y - 42 - Math.random() * 18,
          vx: (Math.random() - 0.5) * 26,
          vy: -36 - Math.random() * 34,
          size: 10 + Math.random() * 9,
          life: 1.5 + Math.random() * 0.9,
          maxLife: 2.4,
          color: cols[i % cols.length],
        });
      }
    }

    _spawnSweetCrumbs(x, y) {
      const cols = ["#FFD166", "#FF9F1C", "#FFF3B0", "#FF4D8D"];
      for (let i = 0; i < 8; i++) {
        this.crumbs.push({
          x,
          y: y - 34,
          vx: (Math.random() - 0.5) * 65,
          vy: -45 - Math.random() * 45,
          r: 2 + Math.random() * 2.2,
          life: 0.7 + Math.random() * 0.4,
          maxLife: 1.1,
          color: cols[i % cols.length],
        });
      }
    }

    triggerHug(preferredIdx = null) {
      if (!this.active || this.members.length < 2) return;
      this.action = "hug";
      this.actionTimer = 4.2;
      this.autoTimer = 6.2;
      this.members.forEach((m) => {
        m.huggingWith = null;
        m.holdingSweet = false;
        m.eating = false;
        m.sparkler = false;
      });

      // Pick loving pairs: Dada↔Dadi, Papa↔Mummy, Beta↔Beti (or include clicked member!)
      const pairs =
        preferredIdx !== null
          ? [
              [preferredIdx, (preferredIdx + 1) % 2 === 0 ? Math.min(5, preferredIdx + 1) : Math.max(0, preferredIdx - 1)],
              ...[[0, 1], [2, 3], [4, 5]].filter(([a, b]) => a !== preferredIdx && b !== preferredIdx),
            ]
          : [[0, 1], [2, 3], [4, 5]];

      const spots = [
        { x: this.rangoliX - Math.min(180, this.width * 0.18), y: this.rangoliY + 26 },
        { x: this.rangoliX, y: this.rangoliY + 4 },
        { x: this.rangoliX + Math.min(180, this.width * 0.18), y: this.rangoliY + 30 },
      ];

      pairs.slice(0, 3).forEach(([aIdx, bIdx], pi) => {
        const a = this.members[aIdx];
        const b = this.members[bIdx];
        if (!a || !b || a === b) return;
        const spot = spots[pi % spots.length];
        a.targetX = spot.x - 15;
        a.targetY = spot.y;
        b.targetX = spot.x + 15;
        b.targetY = spot.y;
        a.huggingWith = b.idx;
        b.huggingWith = a.idx;
        a.bubble = this._pickWish("hug");
        a.bubbleTimer = 3.6;
        b.bubble = pi === 1 ? "❤️" : "";
        b.bubbleTimer = 2.8;
      });
      this.chimeFn?.();
    }

    triggerSweets() {
      if (!this.active) return;
      this.action = "sweet";
      this.actionTimer = 4.6;
      this.autoTimer = 6.6;
      const thaliX = this.rangoliX;
      const thaliY = this.rangoliY + 34;

      // Arrange entire family closely in a happy semi-circle around the brass sweet thali!
      this.members.forEach((m, i) => {
        m.huggingWith = null;
        m.sparkler = false;
        m.holdingSweet = true;
        m.eating = true;
        const ang = Math.PI + (i / (this.members.length - 1)) * Math.PI;
        const rx = Math.min(148, this.width * 0.2);
        const ry = 48;
        m.targetX = thaliX + Math.cos(ang) * rx;
        m.targetY = Math.min(this.height - 134, thaliY + Math.sin(ang) * ry + 18);
        if (i === 1 || i === 4) {
          m.bubble = this._pickWish("sweet");
          m.bubbleTimer = 3.8;
        }
      });
      this._spawnSweetCrumbs(thaliX, thaliY);
      this._spawnHearts(thaliX, thaliY - 12, 8);
      this.chimeFn?.();
    }

    triggerCelebrate() {
      if (!this.active) return;
      this.action = "celebrate";
      this.actionTimer = 4.8;
      this.autoTimer = 6.8;
      this.members.forEach((m, i) => {
        m.huggingWith = null;
        m.holdingSweet = false;
        m.eating = false;
        m.sparkler = true;
        m.targetX = m.homeX;
        m.targetY = m.homeY;
        if (i === 0 || i === 3 || i === 5) {
          m.bubble = this._pickWish("celebrate");
          m.bubbleTimer = 3.5;
        }
      });
      this._spawnHearts(this.rangoliX, this.rangoliY - 24, 14);
      this.chimeFn?.();
    }

    handleTap(px, py) {
      if (!this.active) return false;
      for (const m of this.members) {
        if (Math.hypot(px - m.x, py - (m.y - 32)) < 38) {
          if (this.action === "hug") this.triggerSweets();
          else this.triggerHug(m.idx);
          return true;
        }
      }
      // Tapping the brass sweet thali shares sweets with everyone!
      if (Math.hypot(px - this.rangoliX, py - (this.rangoliY + 34)) < 54) {
        this.triggerSweets();
        return true;
      }
      return false;
    }

    update(dt) {
      if (!this.active) return;
      this.time += dt;

      if (this.actionTimer > 0) {
        this.actionTimer -= dt;
      }
      this.autoTimer -= dt;
      if (this.autoTimer <= 0) {
        const order = ["hug", "sweet", "celebrate"];
        const next = order[(order.indexOf(this.action) + 1) % order.length];
        if (next === "hug") this.triggerHug();
        else if (next === "sweet") this.triggerSweets();
        else this.triggerCelebrate();
      }

      // Move family members smoothly toward their targets
      this.members.forEach((m) => {
        const dx = m.targetX - m.x;
        const dy = m.targetY - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 3) {
          const spd = Math.min(135, 55 + dist * 1.4);
          m.x += (dx / dist) * spd * dt;
          m.y += (dy / dist) * spd * dt;
          m.facing = dx >= 0 ? 1 : -1;
          m.moving = true;
          m.phase += dt * 9.5;
        } else {
          m.moving = false;
          if (m.huggingWith !== null) {
            const partner = this.members[m.huggingWith];
            if (partner) m.facing = partner.x >= m.x ? 1 : -1;
            if (Math.random() < dt * 2.4) this._spawnHearts((m.x + (partner?.x || m.x)) * 0.5, m.y - 6, 1);
          } else {
            m.facing = m.x < this.rangoliX ? 1 : -1;
          }
          if (m.eating && Math.random() < dt * 1.1) {
            this._spawnSweetCrumbs(m.x + m.facing * 12, m.y - 8);
          }
        }
        if (m.bubbleTimer > 0) m.bubbleTimer -= dt;
      });

      // Update floating hearts
      for (let i = this.hearts.length - 1; i >= 0; i--) {
        const h = this.hearts[i];
        h.life -= dt;
        h.x += h.vx * dt + Math.sin(this.time * 4 + i) * 0.25;
        h.y += h.vy * dt;
        if (h.life <= 0) this.hearts.splice(i, 1);
      }
      // Update sweet crumbs/sparkles
      for (let i = this.crumbs.length - 1; i >= 0; i--) {
        const c = this.crumbs[i];
        c.life -= dt;
        c.vy += 120 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        if (c.life <= 0) this.crumbs.splice(i, 1);
      }
    }

    _drawSweetThali(ctx) {
      const tx = this.rangoliX;
      const ty = this.rangoliY + 34;
      ctx.save();
      ctx.translate(tx, ty);

      // Warm golden glow under the brass sweet platter
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 56);
      g.addColorStop(0, "rgba(255, 224, 120, 0.42)");
      g.addColorStop(1, "rgba(255, 160, 40, 0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.ellipse(0, 0, 56, 22, 0, 0, Math.PI * 2); ctx.fill();

      // Brass thali plate
      ctx.fillStyle = "#D49B40";
      ctx.strokeStyle = "#FFF3B0";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, 0, 34, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#9B681E";
      ctx.beginPath(); ctx.ellipse(0, 1, 27, 9.5, 0, 0, Math.PI * 2); ctx.fill();

      // Diwali Mithai: Golden Ladoos, White Kaju Katli, Orange Jalebi & Pink Rose Barfi!
      const ladoos = [[-13, -1], [-6, -4], [-1, 2], [-18, 2]];
      for (const [lx, ly] of ladoos) {
        ctx.fillStyle = "#FFA91C";
        ctx.beginPath(); ctx.arc(lx, ly - 2, 4.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FFE599";
        ctx.beginPath(); ctx.arc(lx - 1.4, ly - 3.6, 1.5, 0, Math.PI * 2); ctx.fill();
      }
      // Silver Kaju Katli diamonds
      for (const [kx, ky] of [[10, -2], [18, 1]]) {
        ctx.fillStyle = "#F3F4F6";
        ctx.strokeStyle = "#CBD5E1";
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(kx, ky - 5); ctx.lineTo(kx + 6, ky); ctx.lineTo(kx, ky + 5); ctx.lineTo(kx - 6, ky);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      // Rose barfi
      ctx.fillStyle = "#FF5D8F";
      ctx.fillRect(2, -7, 8, 6);
      ctx.fillStyle = "#FFF3B0";
      ctx.fillRect(4, -5.5, 4, 2);

      // Small "Mithai" tag
      ctx.font = "700 10px 'Noto Sans Gujarati','Outfit',sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFF3B0";
      const label = this._lang() === "gu" ? "🍬 મીઠાઈ થાળી" : this._lang() === "hi" ? "🍬 मिठाई थाली" : "🍬 Diwali Sweets";
      ctx.fillText(label, 0, 24);
      ctx.restore();
    }

    _drawMember(ctx, m) {
      const sc = (m.kid ? 0.88 : 1.06) * (1 + ((m.y - this.horizonY) / Math.max(1, this.height - this.horizonY)) * 0.28);
      const isHugging = m.huggingWith !== null && !m.moving;
      const bounce = m.moving ? Math.abs(Math.sin(m.phase)) * 3.8 : m.eating ? Math.abs(Math.sin(this.time * 6.5 + m.idx)) * 2.2 : Math.sin(this.time * 2.2 + m.idx) * 0.9;

      ctx.save();
      ctx.translate(m.x, m.y);

      // Soft warm ground shadow under feet
      ctx.fillStyle = "rgba(0,0,0,0.42)";
      ctx.beginPath(); ctx.ellipse(0, 2, 16 * sc, 5.5 * sc, 0, 0, Math.PI * 2); ctx.fill();

      ctx.save();
      ctx.translate(0, -bounce);
      const style = m.saree ? "saree" : m.lehenga ? "lehenga" : "kurta";
      const skinPal =
        m.id === "dada" || m.id === "dadi"
          ? { skinLight: "#F2C6A0", skinMid: "#D49B6E", skinDark: "#AA724A" }
          : m.id === "mummy" || m.id === "beti"
            ? { skinLight: "#F8CEAA", skinMid: "#DFA57A", skinDark: "#B57B52" }
            : { skinLight: "#F0B98D", skinMid: "#CE8E60", skinDark: "#9E643C" };

      if (window.drawRealisticPerson) {
        window.drawRealisticPerson(ctx, {
          time: this.time,
          phase: m.phase,
          moving: m.moving,
          style,
          topColor: m.top,
          midColor: m.top,
          botColor: m.bot,
          accentColor: m.accent,
          scarfColor: m.accent,
          pantColor: m.id === "dada" ? "#FFF7E6" : "#F3E5CC",
          hairColor: m.hair,
          glasses: Boolean(m.glasses),
          moustache: Boolean(m.glasses),
          gajra: Boolean(m.gajra),
          bindi: Boolean(m.saree || m.lehenga),
          shawl: Boolean(m.shawl),
          isElder: m.id === "dada" || m.id === "dadi",
          hugging: isHugging,
          holdingSweet: m.holdingSweet,
          sparkler: m.sparkler,
          sparklerGlow: true,
          facing: m.facing,
          scale: sc,
          tilt: isHugging ? 0.09 : 0,
          ...skinPal,
        });
      }
      ctx.restore();

      // Readable Name tag
      const label = (NAMES[this._lang()] || NAMES.en)[m.idx];
      ctx.font = "700 11px 'Noto Sans Gujarati','Outfit',sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#FFF3B0";
      ctx.fillText(label, 0, -76 * sc);

      // Warm speech bubble!
      if (m.bubble && m.bubbleTimer > 0) {
        const alpha = Math.min(1, m.bubbleTimer * 1.4);
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = "700 11px 'Noto Sans Gujarati','Outfit',sans-serif";
        const tw = ctx.measureText(m.bubble).width;
        const pw = tw + 16, ph = 22;
        const bx = -pw / 2, by = -102 * sc;
        ctx.fillStyle = "rgba(24, 10, 44, 0.9)";
        ctx.strokeStyle = "#FFD166";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.roundRect(bx, by, pw, ph, 10);
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FFF8D6";
        ctx.fillText(m.bubble, 0, by + 15);
        ctx.restore();
      }

      ctx.restore();
    }

    draw(ctx) {
      if (!this.active) return;
      this._drawSweetThali(ctx);

      const sorted = [...this.members].sort((a, b) => a.y - b.y);
      for (const m of sorted) this._drawMember(ctx, m);

      // Floating golden & pink hearts during hugs and celebration!
      for (const h of this.hearts) {
        const a = Math.max(0, Math.min(1, h.life / 1.2));
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = h.color;
        ctx.font = `${Math.round(h.size)}px sans-serif`;
        ctx.textAlign = "center";
        ctx.fillText("❤", h.x, h.y);
        ctx.restore();
      }
      // Sweet golden crumbs/sparkles
      for (const c of this.crumbs) {
        const a = Math.max(0, c.life / c.maxLife);
        ctx.save();
        ctx.globalAlpha = a;
        ctx.fillStyle = c.color;
        ctx.beginPath(); ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }
  }

  window.familyMilan = new FamilyMilan();
})();
