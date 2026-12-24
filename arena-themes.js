// Standalone distinct themes for Levels 1-9 across all three Diwali Battle arenas.
// Each level draws its OWN complete sky mood, ground tone, architecture, and live animation.
(() => {
  const themes = {
    palace: {
      title: 'Royal Palace',
      levels: [
        { icon: '🪔', name: 'Midnight Diya Court', desc: 'Quiet indigo courtyard with brass diya pillars', sky: [[7, 6, 26], [20, 14, 52], [46, 26, 78]], haze: '255, 200, 108', ground: ['#251636', '#150B24', '#0A0514'], accent: '#FFD166', rangoli: ['#FF9F1C', '#FFD166', '#FFF3B0', '#C77DFF'] },
        { icon: '🏯', name: 'Crimson Haveli Court', desc: 'Ruby-red Rajasthani haveli facades & red kandils', sky: [[26, 4, 14], [76, 12, 28], [148, 34, 42]], haze: '255, 118, 92', ground: ['#46161F', '#2B0C14', '#16060B'], accent: '#FF7B54', rangoli: ['#FF4D6D', '#FF9F1C', '#FFD166', '#E63946'] },
        { icon: '🪷', name: 'Violet Lotus Domes', desc: 'Grand amethyst onion domes & silver finials', sky: [[18, 6, 42], [60, 20, 98], [130, 56, 152]], haze: '218, 156, 255', ground: ['#35174E', '#1F0C32', '#10051B'], accent: '#E0AAFF', rangoli: ['#C77DFF', '#FF70A6', '#E0FBFC', '#9D4EDD'] },
        { icon: '🌸', name: 'Rose Marigold Garden', desc: 'Arched garden colonnade & cascading garlands', sky: [[32, 8, 36], [102, 22, 68], [198, 72, 102]], haze: '255, 138, 178', ground: ['#4A1934', '#2C0E20', '#170712'], accent: '#FF85A1', rangoli: ['#FF4D8D', '#FFD43B', '#FF8C1A', '#FFF3B0'] },
        { icon: '💎', name: 'Emerald Mirror Hall', desc: 'Sheesh Mahal diamond mirror arches in green-gold', sky: [[4, 24, 22], [10, 62, 52], [28, 118, 86]], haze: '96, 240, 186', ground: ['#103B33', '#092420', '#041210'], accent: '#6EE7B7', rangoli: ['#38B000', '#4ECDC4', '#FFD166', '#FFF3B0'] },
        { icon: '🔥', name: 'Amber Fort Ramparts', desc: 'Stepped fort battlements & flaming watchtowers', sky: [[30, 10, 6], [88, 32, 14], [184, 86, 28]], haze: '255, 168, 72', ground: ['#4D2414', '#31140B', '#180905'], accent: '#FFA94D', rangoli: ['#FF6B35', '#FFD166', '#E63946', '#FFF3B0'] },
        { icon: '🌌', name: 'Sapphire Star Canopy', desc: 'Open royal pavilions under a starlight arch', sky: [[4, 12, 40], [14, 38, 96], [42, 78, 152]], haze: '142, 202, 255', ground: ['#12264E', '#0B1732', '#050B1B'], accent: '#90E0EF', rangoli: ['#00B4D8', '#FFD166', '#E0FBFC', '#90E0EF'] },
        { icon: '🦚', name: 'Peacock Throne Court', desc: 'Glowing peacock-feather arches & cyan aurora', sky: [[6, 18, 38], [24, 52, 92], [52, 128, 134]], haze: '98, 242, 218', ground: ['#143846', '#0B222E', '#05121A'], accent: '#56CFE1', rangoli: ['#00F5D4', '#C77DFF', '#FFD166', '#FF4D8D'] },
        { icon: '👑', name: 'Imperial Golden Palace', desc: 'Three-tier radiant golden palace & sunburst halo', sky: [[24, 12, 8], [94, 54, 14], [218, 156, 46]], haze: '255, 226, 120', ground: ['#4A3214', '#2D1D0A', '#170E05'], accent: '#FFE066', rangoli: ['#FFD166', '#FFFFFF', '#FF9F1C', '#FF4D8D'] },
      ],
    },
    village: {
      title: 'Gujarati Village',
      levels: [
        { icon: '🪔', name: 'Starlit Mud-Hut Chowk', desc: 'Cozy rural huts with warm glowing otlo diyas', sky: [[10, 10, 28], [28, 20, 44], [64, 38, 38]], haze: '255, 190, 96', ground: ['#3D231C', '#261411', '#130908'], accent: '#FFCA6B', rangoli: ['#FF9F1C', '#FFD166', '#FF6B35', '#FFF3B0'] },
        { icon: '🏠', name: 'Terracotta Tile Lane', desc: 'Sloped naliya clay-tile roofs & glowing bari windows', sky: [[24, 8, 16], [72, 26, 22], [148, 58, 30]], haze: '255, 146, 78', ground: ['#4D2418', '#30150E', '#180A07'], accent: '#FF924C', rangoli: ['#E63946', '#FF9F1C', '#FFD43B', '#FFF3B0'] },
        { icon: '🏛️', name: 'Heritage Pol Arches', desc: 'Carved wooden pol balconies & brass temple bells', sky: [[22, 14, 10], [66, 42, 20], [144, 96, 38]], haze: '255, 204, 112', ground: ['#452F1A', '#2B1C0F', '#160E07'], accent: '#F4C95D', rangoli: ['#FFD166', '#FF7F11', '#C9184A', '#FFF3B0'] },
        { icon: '🌼', name: 'Marigold Toran Street', desc: 'Sweeping galgota & asopalav garlands swaying live', sky: [[32, 10, 26], [104, 28, 44], [212, 92, 42]], haze: '255, 178, 72', ground: ['#4A2218', '#2E1410', '#160908'], accent: '#FFBD38', rangoli: ['#FF8C1A', '#FFD43B', '#FF4D8D', '#70E000'] },
        { icon: '🛕', name: 'Village Mandir Courtyard', desc: 'Carved temple shikhara, kalash & fluttering dhaja', sky: [[36, 8, 14], [116, 24, 24], [214, 78, 30]], haze: '255, 134, 68', ground: ['#4E1D16', '#31110D', '#180806'], accent: '#FF6B35', rangoli: ['#FF5400', '#FFD166', '#FFFFFF', '#FF9F1C'] },
        { icon: '🌳', name: 'Moonlit Banyan Grove', desc: 'Ancient fairy-lit banyan & neem trees by the lane', sky: [[6, 20, 18], [16, 54, 42], [44, 98, 66]], haze: '132, 232, 168', ground: ['#183626', '#0E2117', '#07110C'], accent: '#80ED99', rangoli: ['#70E000', '#FFD166', '#4ECDC4', '#FFF3B0'] },
        { icon: '🎪', name: 'Mela Bunting Fair', desc: 'Festival stalls, bright bulbs & colourful flags', sky: [[28, 8, 40], [92, 24, 78], [192, 58, 92]], haze: '255, 146, 194', ground: ['#441936', '#290E22', '#140611'], accent: '#FF70A6', rangoli: ['#FF4D8D', '#FFD166', '#4ECDC4', '#C77DFF'] },
        { icon: '🪘', name: 'Garba Raas Ground', desc: 'Illuminated garba arches & glowing perforated garbo pots', sky: [[34, 10, 20], [112, 32, 26], [224, 118, 34]], haze: '255, 198, 84', ground: ['#4C2014', '#2F120C', '#180906'], accent: '#FFD166', rangoli: ['#E63946', '#00B4D8', '#FFD166', '#FF4D8D'] },
        { icon: '🏆', name: 'Grand Swarna Gaam', desc: 'Twin royal village gateways & golden sky lanterns', sky: [[26, 8, 30], [108, 38, 32], [238, 158, 48]], haze: '255, 224, 122', ground: ['#4E2D14', '#301A0B', '#180D05'], accent: '#FFE066', rangoli: ['#FFD166', '#FF6B35', '#FF4D8D', '#FFFFFF'] },
      ],
    },
    riverfront: {
      title: 'Riverfront Ghat',
      levels: [
        { icon: '🪔', name: 'Calm Navy Steps', desc: 'Quiet stone ghat steps & mirrored clay lamps', sky: [[3, 8, 24], [8, 24, 52], [18, 48, 80]], haze: '112, 212, 232', ground: ['#102840', '#091829', '#040C15'], accent: '#72EFDD', rangoli: ['#4ECDC4', '#FFD166', '#90E0EF', '#FFF3B0'] },
        { icon: '🌆', name: 'Slate Promenade', desc: 'Modern curved waterfront walkway & warm bollards', sky: [[14, 16, 30], [36, 44, 68], [86, 86, 104]], haze: '255, 198, 134', ground: ['#222A3C', '#141926', '#0A0D14'], accent: '#FFD6A5', rangoli: ['#FFD166', '#90E0EF', '#FF9F1C', '#FFFFFF'] },
        { icon: '🛶', name: 'Glowing Boat Parade', desc: 'Fleet of lantern-lit wooden boats drifting softly', sky: [[4, 20, 32], [10, 52, 70], [24, 102, 112]], haze: '108, 236, 220', ground: ['#0D333C', '#072026', '#031014'], accent: '#64DFDF', rangoli: ['#00F5D4', '#FFD166', '#FF9F1C', '#E0FBFC'] },
        { icon: '🕌', name: 'Sandstone Ghat Chhatris', desc: 'Symmetrical riverside domes & glowing water arches', sky: [[10, 14, 38], [26, 42, 82], [68, 92, 128]], haze: '176, 224, 248', ground: ['#182C46', '#0E1B2D', '#070E18'], accent: '#B8E0F8', rangoli: ['#90E0EF', '#FFBD38', '#E0FBFC', '#4ECDC4'] },
        { icon: '🌉', name: 'Cable Suspension Bridge', desc: 'Sweeping geometric Atal-style cable bridge lights', sky: [[4, 10, 36], [12, 32, 86], [34, 78, 148]], haze: '122, 212, 255', ground: ['#0E244A', '#081630', '#040B1A'], accent: '#48CAE4', rangoli: ['#00B4D8', '#FF4D8D', '#FFD166', '#FFFFFF'] },
        { icon: '🪷', name: 'Lotus Lake Garden', desc: 'Glowing floating pink lotuses & jade-calm water', sky: [[4, 22, 24], [12, 56, 56], [42, 108, 98]], haze: '255, 166, 204', ground: ['#123836', '#0A2222', '#051212'], accent: '#FF85A1', rangoli: ['#FF4D8D', '#70E000', '#FFD166', '#FFF3B0'] },
        { icon: '🌈', name: 'Rainbow Light Viaduct', desc: 'Multi-arch river bridge in glowing festival LEDs', sky: [[14, 8, 38], [46, 24, 92], [108, 52, 128]], haze: '198, 152, 255', ground: ['#221842', '#140D2A', '#0A0616'], accent: '#C77DFF', rangoli: ['#FF4D8D', '#4ECDC4', '#FFD166', '#C77DFF'] },
        { icon: '🌕', name: 'Silver Full-Moon Bay', desc: 'Huge silver moon casting a sparkling water path', sky: [[6, 14, 34], [20, 42, 78], [62, 106, 140]], haze: '212, 238, 255', ground: ['#162E48', '#0D1D2E', '#060F19'], accent: '#E0FBFC', rangoli: ['#FFFFFF', '#90E0EF', '#4ECDC4', '#FFD166'] },
        { icon: '🏆', name: 'Celestial Royal Ghat', desc: 'Twin ceremonial towers, water fountains & gold aurora', sky: [[6, 16, 36], [24, 54, 88], [136, 118, 92]], haze: '255, 224, 142', ground: ['#1C3242', '#101F2B', '#081018'], accent: '#FFE066', rangoli: ['#FFD166', '#4ECDC4', '#FFFFFF', '#FF4D8D'] },
      ],
    },
  };

  // Helpers
  const cRect = (c, x, y, w, h, f) => { c.fillStyle = f; c.fillRect(x, y, w, h); };
  const cCirc = (c, x, y, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill(); };
  const cGlow = (c, x, y, r, col, a = 0.25) => {
    const g = c.createRadialGradient(x, y, 1, x, y, r);
    g.addColorStop(0, col.replace('ALPHA', a.toFixed(2)));
    g.addColorStop(1, 'rgba(0,0,0,0)');
    c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  };
  const cArch = (c, x, y, w, h, fill, trim) => {
    c.beginPath();
    c.moveTo(x, y + h); c.lineTo(x, y + w * 0.48);
    c.quadraticCurveTo(x, y + w * 0.14, x + w / 2, y);
    c.quadraticCurveTo(x + w, y + w * 0.14, x + w, y + w * 0.48);
    c.lineTo(x + w, y + h); c.closePath();
    c.fillStyle = fill; c.fill();
    if (trim) { c.strokeStyle = trim; c.lineWidth = 1.6; c.stroke(); }
  };
  const cDome = (c, x, base, w, h, fill, trim) => {
    c.beginPath();
    c.moveTo(x - w / 2, base);
    c.bezierCurveTo(x - w * 0.68, base - h * 0.46, x - w * 0.24, base - h * 0.78, x, base - h);
    c.bezierCurveTo(x + w * 0.24, base - h * 0.78, x + w * 0.68, base - h * 0.46, x + w / 2, base);
    c.closePath();
    c.fillStyle = fill; c.fill();
    if (trim) { c.strokeStyle = trim; c.lineWidth = 1.8; c.stroke(); }
    cRect(c, x - w * 0.54, base - 2, w * 1.08, 4, trim || fill);
    cCirc(c, x, base - h - 4, 3, trim || fill);
  };
  const cLamp = (c, x, y, col, time, phase = 0, r = 3) => {
    const tw = 0.7 + 0.3 * Math.sin(time * 4.2 + phase);
    cGlow(c, x, y, r * 4.2, 'rgba(255, 214, 118, ALPHA)', 0.26 * tw);
    cCirc(c, x, y, r * (0.85 + tw * 0.2), col);
  };
  const cGarland = (c, x1, y1, x2, y2, sag, time, phase = 0, colA = '#FF8C1A', colB = '#FFD43B') => {
    const sway = Math.sin(time * 1.3 + phase) * 4;
    const cx = (x1 + x2) * 0.5 + sway, cy = (y1 + y2) * 0.5 + sag;
    c.strokeStyle = 'rgba(255, 214, 102, 0.55)'; c.lineWidth = 1.4;
    c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(cx, cy, x2, y2); c.stroke();
    const steps = Math.max(8, Math.floor(Math.abs(x2 - x1) / 14));
    for (let i = 1; i < steps; i++) {
      const t = i / steps, iv = 1 - t;
      const gx = iv * iv * x1 + 2 * iv * t * cx + t * t * x2;
      const gy = iv * iv * y1 + 2 * iv * t * cy + t * t * y2;
      if (i % 2 === 1) {
        c.fillStyle = '#2E7D32';
        c.beginPath(); c.moveTo(gx, gy); c.lineTo(gx - 3, gy + 9); c.lineTo(gx + 3, gy + 9); c.closePath(); c.fill();
      }
      cCirc(c, gx, gy + 1, 3.2, i % 2 === 0 ? colA : colB);
    }
  };
  const cAurora = (c, w, h, col1, col2, time) => {
    const pulse = 0.72 + 0.28 * Math.sin(time * 1.4);
    for (const [frac, col] of [[0.18, col1], [0.5, col2], [0.82, col1]]) {
      const bx = w * frac;
      const g = c.createLinearGradient(bx, 0, bx, h);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.55, col.replace('ALPHA', (0.11 * pulse).toFixed(3)));
      g.addColorStop(1, col.replace('ALPHA', (0.24 * pulse).toFixed(3)));
      c.fillStyle = g;
      c.beginPath(); c.moveTo(bx - 24, h); c.lineTo(bx - 92, 0); c.lineTo(bx + 92, 0); c.lineTo(bx + 24, h); c.closePath(); c.fill();
    }
  };
  const cPetals = (c, w, h, cols, count, time) => {
    for (let i = 0; i < count; i++) {
      const py = ((time * (20 + (i % 4) * 5) + i * 57) % Math.max(80, h));
      const px = ((i * 113 + Math.sin(time * 0.9 + i * 1.5) * 32) % w + w) % w;
      c.save(); c.translate(px, py); c.rotate(time * 1.1 + i);
      c.fillStyle = cols[i % cols.length];
      c.beginPath(); c.ellipse(0, 0, 4.4, 2.2, 0, 0, Math.PI * 2); c.fill();
      c.restore();
    }
  };

  // ---------------- ROYAL PALACE (9 UNIQUE STANDALONE THEMES) ----------------
  function drawPalace(c, w, h, lv, t) {
    const mid = w * 0.5;
    if (lv === 1) {
      // Midnight Diya Courtyard — low classic walls & tall brass lamp pillars
      cRect(c, 0, h - 34, w, 36, '#1D1233');
      cRect(c, 0, h - 36, w, 3, '#E9B85E');
      const cols = Math.max(6, Math.floor(w / 145));
      for (let i = 0; i <= cols; i++) {
        const px = 40 + ((w - 80) * i) / cols;
        cRect(c, px - 5, h - 68, 10, 34, '#3B2358');
        cRect(c, px - 9, h - 71, 18, 4, '#FFD166');
        cLamp(c, px, h - 76, '#FFF3B0', t, i, 4.2);
      }
    } else if (lv === 2) {
      // Crimson Haveli Court — tall symmetrical ruby havelis & glowing red kandils
      const n = Math.max(4, Math.floor(w / 190));
      const sw = w / n;
      for (let i = 0; i < n; i++) {
        const x = i * sw + 8, bw = sw - 16, bh = 86 + (i % 2) * 26;
        cRect(c, x, h - bh, bw, bh + 4, '#4E1220');
        cRect(c, x - 4, h - bh, bw + 8, 6, '#D97742');
        cRect(c, x, h - bh + 10, bw, 2, '#FFD166');
        for (let wx = x + 16; wx < x + bw - 22; wx += 32) {
          cArch(c, wx, h - bh + 22, 18, 30, '#FFB76B', '#F4A261');
        }
        const sway = Math.sin(t * 1.6 + i) * 3;
        cLamp(c, x + bw * 0.5 + sway, h - bh + 16, '#FF5D6E', t, i * 1.4, 5);
      }
    } else if (lv === 3) {
      // Violet Lotus Domes — grand amethyst domes & silver finials across the skyline
      cRect(c, 0, h - 56, w, 58, '#2C1146');
      const count = 5;
      for (let i = 0; i < count; i++) {
        const cx = ((i + 0.5) / count) * w;
        const isCenter = i === 2;
        const dw = isCenter ? 148 : 88, dh = isCenter ? 78 : 48;
        cRect(c, cx - dw * 0.42, h - 78 - (isCenter ? 24 : 0), dw * 0.84, 80 + (isCenter ? 24 : 0), '#3C185E');
        cDome(c, cx, h - 78 - (isCenter ? 24 : 0), dw, dh, isCenter ? '#7B2CBF' : '#5A189A', '#E0AAFF');
        for (let a = -1; a <= 1; a++) cArch(c, cx + a * 26 - 9, h - 50, 18, 44, '#E0AAFF', '#FFF3B0');
      }
    } else if (lv === 4) {
      // Rose Marigold Garden — lush colonnade, sweeping marigold curtains & drifting petals
      cRect(c, 0, h - 68, w, 70, '#3C122E');
      const spans = Math.max(4, Math.floor(w / 170)), sw = w / spans;
      for (let i = 0; i < spans; i++) {
        const x = i * sw;
        cArch(c, x + 12, h - 60, sw - 24, 62, '#6A1E46', '#FFD43B');
        cGarland(c, x + 6, h - 68, x + sw - 6, h - 68, 22, t, i * 1.1, '#FF4D8D', '#FFD43B');
      }
      cPetals(c, w, h, ['rgba(255,77,141,0.72)', 'rgba(255,212,59,0.75)', 'rgba(255,140,26,0.68)'], 20, t);
    } else if (lv === 5) {
      // Emerald Mirror Hall — Sheesh Mahal geometric diamond mirror arches
      cRect(c, 0, h - 92, w, 94, '#0D3B32');
      cRect(c, 0, h - 94, w, 4, '#6EE7B7');
      const cols = Math.max(5, Math.floor(w / 140)), sw = w / cols;
      for (let i = 0; i < cols; i++) {
        const cx = i * sw + sw * 0.5;
        cArch(c, cx - sw * 0.34, h - 78, sw * 0.68, 78, '#145848', '#FFD166');
        // Sparkling mirror diamonds
        for (let r = 0; r < 3; r++) {
          const dy = h - 62 + r * 20;
          const tw = 0.55 + 0.45 * Math.sin(t * 4 + i + r * 1.6);
          c.fillStyle = `rgba(190, 255, 226, ${(0.82 * tw).toFixed(2)})`;
          c.beginPath(); c.moveTo(cx, dy - 6); c.lineTo(cx + 8, dy); c.lineTo(cx, dy + 6); c.lineTo(cx - 8, dy); c.closePath(); c.fill();
        }
      }
    } else if (lv === 6) {
      // Amber Fort Ramparts — stepped battlements & flaming torches
      cRect(c, 0, h - 76, w, 78, '#4F2414');
      for (let x = 0; x < w; x += 28) cRect(c, x, h - 88, 18, 14, '#6A3218');
      for (const frac of [0.12, 0.38, 0.62, 0.88]) {
        const tx = w * frac;
        cRect(c, tx - 22, h - 116, 44, 118, '#5E2A16');
        cRect(c, tx - 28, h - 122, 56, 8, '#FFA94D');
        const fl = 0.75 + 0.25 * Math.sin(t * 9 + tx);
        cGlow(c, tx, h - 134, 26, 'rgba(255, 140, 40, ALPHA)', 0.45 * fl);
        cCirc(c, tx, h - 132, 6 * fl + 2, '#FFE066');
      }
    } else if (lv === 7) {
      // Sapphire Star Canopy — open pavilions under a sweeping glowing constellation arch
      cAurora(c, w, h, 'rgba(72, 149, 239, ALPHA)', 'rgba(144, 224, 239, ALPHA)', t);
      for (const frac of [0.14, 0.5, 0.86]) {
        const cx = w * frac;
        cRect(c, cx - 34, h - 54, 68, 56, '#142B58');
        cDome(c, cx, h - 54, 82, 34, '#1D3E7A', '#90E0EF');
      }
      // Constellation canopy arch
      c.strokeStyle = 'rgba(255, 226, 130, 0.55)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(0, h * 0.45); c.quadraticCurveTo(mid, h * 0.08, w, h * 0.45); c.stroke();
      for (let i = 1; i < 20; i++) {
        const u = i / 20, iv = 1 - u;
        const sx = w * u, sy = iv * iv * h * 0.45 + 2 * iv * u * h * 0.08 + u * u * h * 0.45;
        cLamp(c, sx, sy, i % 2 ? '#FFF3B0' : '#90E0EF', t, i * 0.8, 3.2);
      }
    } else if (lv === 8) {
      // Peacock Throne Court — giant stylized glowing peacock feather arches & teal aurora
      cAurora(c, w, h, 'rgba(0, 245, 212, ALPHA)', 'rgba(199, 125, 255, ALPHA)', t);
      for (let i = -3; i <= 3; i++) {
        const ang = -Math.PI / 2 + i * 0.24;
        const len = Math.min(180, h * 0.72);
        const fx = mid + Math.cos(ang) * len, fy = h - 18 + Math.sin(ang) * len;
        c.strokeStyle = 'rgba(86, 207, 225, 0.65)'; c.lineWidth = 2.6;
        c.beginPath(); c.moveTo(mid, h - 12); c.lineTo(fx, fy); c.stroke();
        cGlow(c, fx, fy, 20, 'rgba(86, 207, 225, ALPHA)', 0.35);
        cCirc(c, fx, fy, 11, '#1E6091');
        cCirc(c, fx, fy, 6, '#56CFE1');
        cCirc(c, fx, fy, 2.8, '#FFD166');
      }
      cRect(c, mid - 72, h - 42, 144, 44, '#1B4965');
      cRect(c, mid - 78, h - 46, 156, 5, '#FFD166');
    } else {
      // Lv 9: Imperial Golden Palace — monumental 3-tier golden palace & sunburst halo
      cGlow(c, mid, h - 98, Math.min(280, w * 0.32), 'rgba(255, 214, 102, ALPHA)', 0.42);
      c.save(); c.translate(mid, h - 102); c.rotate(t * 0.12);
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        c.strokeStyle = 'rgba(255, 232, 150, 0.36)'; c.lineWidth = 3;
        c.beginPath(); c.moveTo(Math.cos(a) * 58, Math.sin(a) * 58); c.lineTo(Math.cos(a) * 165, Math.sin(a) * 165); c.stroke();
      }
      c.restore();
      cRect(c, mid - Math.min(340, w * 0.38), h - 62, Math.min(680, w * 0.76), 64, '#5A3A12');
      cRect(c, mid - Math.min(210, w * 0.24), h - 102, Math.min(420, w * 0.48), 44, '#7A4F18');
      cRect(c, mid - 84, h - 134, 168, 36, '#9B681E');
      cDome(c, mid, h - 134, 156, 62, '#E9B85E', '#FFF8D6');
      for (const off of [-200, -110, 110, 200]) {
        if (Math.abs(off) < w * 0.44) cDome(c, mid + off, h - 64, 62, 30, '#D49B40', '#FFF3B0');
      }
      // Floating glowing champion crown
      const cy = h - 222 + Math.sin(t * 2) * 5;
      c.fillStyle = '#FFE066'; c.strokeStyle = '#FFF8D6'; c.lineWidth = 1.6;
      c.beginPath();
      c.moveTo(mid - 20, cy + 12); c.lineTo(mid - 24, cy - 8); c.lineTo(mid - 9, cy + 2);
      c.lineTo(mid, cy - 16); c.lineTo(mid + 9, cy + 2); c.lineTo(mid + 24, cy - 8); c.lineTo(mid + 20, cy + 12);
      c.closePath(); c.fill(); c.stroke();
    }
  }

  // ---------------- GUJARATI VILLAGE (9 UNIQUE STANDALONE THEMES) ----------------
  function drawVillage(c, w, h, lv, t) {
    const mid = w * 0.5;
    if (lv === 1) {
      // Starlit Mud-Hut Chowk — simple cozy huts with glowing doorways & otlo diyas
      const n = Math.max(4, Math.floor(w / 220)), sw = w / n;
      for (let i = 0; i < n; i++) {
        const x = i * sw + 24, bw = sw - 48;
        cRect(c, x, h - 50, bw, 52, '#3B231E');
        c.fillStyle = '#5C2C20';
        c.beginPath(); c.moveTo(x - 10, h - 50); c.lineTo(x + bw / 2, h - 76); c.lineTo(x + bw + 10, h - 50); c.closePath(); c.fill();
        cRect(c, x + bw / 2 - 8, h - 26, 16, 26, '#FFCA6B');
        cLamp(c, x + bw / 2, h - 52, '#FFF3B0', t, i, 3);
      }
    } else if (lv === 2) {
      // Terracotta Tile Lane — naliya clay-tile roofs & glowing bari windows
      const n = Math.max(5, Math.floor(w / 170)), sw = w / n;
      for (let i = 0; i < n; i++) {
        const x = i * sw + 8, bw = sw - 16, wh = 62 + (i % 2) * 14;
        cRect(c, x, h - wh, bw, wh + 4, i % 2 ? '#612E1E' : '#4E2418');
        c.fillStyle = '#9C3B22';
        c.beginPath(); c.moveTo(x - 8, h - wh + 2); c.lineTo(x + bw / 2, h - wh - 30); c.lineTo(x + bw + 8, h - wh + 2); c.closePath(); c.fill();
        c.strokeStyle = '#FFD166'; c.lineWidth = 1.4; c.stroke();
        cRect(c, x + 14, h - wh + 18, 16, 16, '#FFD488');
        if (bw > 70) cRect(c, x + bw - 30, h - wh + 18, 16, 16, '#FFD488');
        for (let lx = x; lx <= x + bw; lx += 16) cLamp(c, lx, h - wh + 4, '#FFE08A', t, lx, 2);
      }
    } else if (lv === 3) {
      // Heritage Pol Arches — carved wooden balconies & swinging brass bells
      const n = Math.max(4, Math.floor(w / 180)), sw = w / n;
      for (let i = 0; i < n; i++) {
        const x = i * sw + 6, bw = sw - 12;
        cRect(c, x, h - 98, bw, 100, '#4E331A');
        cRect(c, x - 4, h - 54, bw + 8, 8, '#D9A05B');
        cRect(c, x - 4, h - 102, bw + 8, 6, '#F4C95D');
        cArch(c, x + bw * 0.25, h - 46, bw * 0.5, 46, '#2D1A0E', '#F4C95D');
        for (let bx = x + 12; bx < x + bw - 12; bx += 22) cArch(c, bx, h - 88, 14, 28, '#FFCA6B', '#8C5828');
        cLamp(c, x + bw * 0.5, h - 42, '#FFD166', t, i, 3.6);
      }
    } else if (lv === 4) {
      // Marigold Toran Street — vibrant sweeping garlands & asopalav leaves
      const spans = Math.max(4, Math.floor(w / 180)), sw = w / spans;
      for (let i = 0; i <= spans; i++) {
        const px = i * sw;
        cRect(c, px - 4, h - 94, 8, 96, '#5A2C16');
        cLamp(c, px, h - 96, '#FFF3B0', t, i, 4.2);
        if (i < spans) {
          cGarland(c, px, h - 90, px + sw, h - 90, 28, t, i * 1.1);
          cGarland(c, px, h - 62, px + sw, h - 62, 18, t, i * 1.1 + 1.5, '#FF4D8D', '#FFD43B');
        }
      }
      cPetals(c, w, h, ['rgba(255,140,26,0.75)', 'rgba(255,212,59,0.78)'], 18, t);
    } else if (lv === 5) {
      // Village Mandir Courtyard — grand glowing shikhara temple centerpiece & fluttering dhaja
      const wave = Math.sin(t * 3.8) * 5;
      cGlow(c, mid, h - 90, 180, 'rgba(255, 168, 52, ALPHA)', 0.34);
      // Side walls
      cRect(c, 0, h - 42, w, 44, '#4B1F16');
      // Grand temple shikhara tiers
      cRect(c, mid - 92, h - 66, 184, 68, '#7A3022');
      c.fillStyle = '#A43E24';
      c.beginPath(); c.moveTo(mid - 74, h - 66); c.lineTo(mid, h - 182); c.lineTo(mid + 74, h - 66); c.closePath(); c.fill();
      c.strokeStyle = '#FFD166'; c.lineWidth = 2.2; c.stroke();
      cRect(c, mid - 2, h - 216, 4, 38, '#FFD166');
      c.fillStyle = '#FF5400';
      c.beginPath(); c.moveTo(mid + 2, h - 215); c.quadraticCurveTo(mid + 22, h - 208 + wave, mid + 38, h - 202 + wave); c.lineTo(mid + 2, h - 190); c.closePath(); c.fill();
      cArch(c, mid - 26, h - 54, 52, 54, '#FFE599', '#FFD166');
      cDome(c, mid - 120, h - 66, 62, 28, '#963A22', '#FFD166');
      cDome(c, mid + 120, h - 66, 62, 28, '#963A22', '#FFD166');
    } else if (lv === 6) {
      // Moonlit Banyan Grove — giant spreading trees draped with fairy lights
      const spots = [0.16, 0.5, 0.84];
      spots.forEach((f, idx) => {
        const tx = w * f, sw = Math.sin(t * 1.1 + idx) * 3;
        cRect(c, tx - 14, h - 86, 28, 88, '#2D1B12');
        cCirc(c, tx + sw, h - 102, idx === 1 ? 66 : 52, '#1C4A33');
        cCirc(c, tx - 40 + sw * 0.6, h - 82, 38, '#23593E');
        cCirc(c, tx + 40 + sw * 0.6, h - 82, 38, '#23593E');
        for (let k = -3; k <= 3; k++) {
          cLamp(c, tx + k * 14 + sw * 0.8, h - 76 - Math.abs(k) * 4, k % 2 ? '#FFF3B0' : '#80ED99', t, k + idx, 2.8);
        }
      });
    } else if (lv === 7) {
      // Mela Bunting Fair — colourful striped stalls & diagonal triangle bunting flags
      const stalls = Math.max(4, Math.floor(w / 210)), sw = w / stalls;
      for (let i = 0; i < stalls; i++) {
        const x = i * sw + 18, bw = sw - 36;
        cRect(c, x, h - 56, bw, 58, '#4E1C3C');
        for (let s = 0; s < 5; s++) {
          cRect(c, x + (bw / 5) * s, h - 66, bw / 5, 14, s % 2 ? '#FF4D8D' : '#FFD166');
        }
        cLamp(c, x + bw / 2, h - 38, '#FFE599', t, i, 4);
      }
      // Overhead colourful bunting string
      const fCols = ['#FF4D8D', '#FFD166', '#4ECDC4', '#FF8C1A', '#C77DFF'];
      const steps = 18;
      for (let i = 0; i < steps; i++) {
        const x1 = (i / steps) * w, x2 = ((i + 1) / steps) * w;
        const y1 = h - 108 - Math.sin((i / steps) * Math.PI) * 28;
        c.fillStyle = fCols[i % fCols.length];
        c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y1); c.lineTo((x1 + x2) / 2, y1 + 18 + Math.sin(t * 2 + i) * 3); c.closePath(); c.fill();
      }
    } else if (lv === 8) {
      // Garba Raas Ground — glowing perforated garbo pots & circular pavilion arches
      const n = 5, sw = w / n;
      for (let i = 0; i < n; i++) {
        const cx = i * sw + sw * 0.5;
        cArch(c, cx - sw * 0.36, h - 78, sw * 0.72, 78, 'rgba(130, 32, 24, 0.75)', '#FFD166');
        // Glowing terracotta Garbo pot
        cGlow(c, cx, h - 34, 34, 'rgba(255, 196, 68, ALPHA)', 0.36);
        cCirc(c, cx, h - 22, 16, '#C84B24');
        cRect(c, cx - 8, h - 40, 16, 6, '#FFD166');
        for (const [dx, dy] of [[-7, -22], [0, -26], [7, -22], [-4, -15], [4, -15]]) {
          cLamp(c, cx + dx, h + dy, '#FFF3B0', t, i + dx, 1.8);
        }
      }
    } else {
      // Lv 9: Grand Swarna Gaam — twin welcome toran gateways & glowing golden sky
      cAurora(c, w, h, 'rgba(255, 196, 64, ALPHA)', 'rgba(255, 92, 138, ALPHA)', t);
      for (const frac of [0.22, 0.78]) {
        const gx = w * frac;
        cRect(c, gx - 54, h - 118, 18, 120, '#B55B24');
        cRect(c, gx + 36, h - 118, 18, 120, '#B55B24');
        c.strokeStyle = '#FFE066'; c.lineWidth = 8;
        c.beginPath(); c.arc(gx, h - 118, 45, Math.PI, 0); c.stroke();
        cGarland(c, gx - 42, h - 112, gx + 42, h - 112, 18, t, frac * 8);
      }
      cDome(c, mid, h - 72, 118, 52, '#E07A2E', '#FFE066');
      cRect(c, mid - 54, h - 72, 108, 74, '#7A301A');
      cArch(c, mid - 22, h - 50, 44, 50, '#FFE599', '#FFD166');
    }
  }

  // ---------------- RIVERFRONT GHAT (9 UNIQUE STANDALONE THEMES) ----------------
  function drawRiverfront(c, w, h, lv, t) {
    const mid = w * 0.5;
    if (lv === 1) {
      // Calm Navy Steps — minimal quiet ghat steps & mirrored clay lamps
      for (let i = 0; i < 4; i++) cRect(c, 0, h - 34 + i * 9, w, 9, i % 2 ? '#0E2942' : '#153654');
      for (let x = 50; x < w - 30; x += 90) cLamp(c, x, h - 36, '#FFE599', t, x, 3.2);
    } else if (lv === 2) {
      // Slate Promenade — modern minimalist walkway & sleek glowing bollard lights
      cRect(c, 0, h - 48, w, 50, '#1D2536');
      cRect(c, 0, h - 50, w, 3, '#FFD6A5');
      for (let x = 36; x < w - 20; x += 78) {
        cRect(c, x - 3, h - 76, 6, 28, '#46546E');
        cLamp(c, x, h - 78, '#FFE5B4', t, x * 0.2, 3.8);
      }
    } else if (lv === 3) {
      // Glowing Boat Parade — fleet of lantern-lit wooden boats gliding smoothly!
      cRect(c, 0, h - 38, w, 40, '#0A3B48');
      for (let i = 0; i < 6; i++) {
        const bx = ((i * (w / 5) + t * (14 + (i % 3) * 5)) % (w + 140)) - 70;
        const by = h - 18 - (i % 2) * 14 + Math.sin(t * 2 + i) * 2;
        c.fillStyle = '#5C3A21';
        c.beginPath(); c.moveTo(bx - 36, by); c.lineTo(bx + 36, by); c.lineTo(bx + 24, by + 12); c.lineTo(bx - 24, by + 12); c.closePath(); c.fill();
        cRect(c, bx - 1.5, by - 26, 3, 26, '#A47148');
        cLamp(c, bx, by - 28, '#FFE066', t, i * 1.5, 4.4);
      }
    } else if (lv === 4) {
      // Sandstone Ghat Chhatris — symmetrical domed riverside pavilions
      for (let i = 0; i < 4; i++) {
        const cx = ((i + 0.5) / 4) * w;
        cRect(c, cx - 42, h - 74, 84, 76, '#234460');
        cArch(c, cx - 22, h - 60, 44, 58, '#FFD992', '#B8E0F8');
        cDome(c, cx, h - 74, 96, 38, '#3B698C', '#D6F0FF');
        cLamp(c, cx, h - 116, '#E0FBFC', t, i, 3.2);
      }
    } else if (lv === 5) {
      // Grand Cable Suspension Bridge (Atal-style diagonal cables!)
      cRect(c, 0, h - 42, w, 6, '#90E0EF');
      for (const px of [w * 0.25, w * 0.75]) {
        c.strokeStyle = '#E0FBFC'; c.lineWidth = 7;
        c.beginPath(); c.moveTo(px - 22, h); c.lineTo(px, h - 168); c.lineTo(px + 22, h); c.stroke();
        c.strokeStyle = 'rgba(72, 202, 228, 0.72)'; c.lineWidth = 1.6;
        for (let k = 1; k <= 7; k++) {
          const off = k * 28;
          c.beginPath();
          c.moveTo(px, h - 156 + k * 14); c.lineTo(px - off, h - 40);
          c.moveTo(px, h - 156 + k * 14); c.lineTo(px + off, h - 40);
          c.stroke();
        }
        cLamp(c, px, h - 170, '#FFE066', t, px, 4.5);
      }
    } else if (lv === 6) {
      // Lotus Lake Garden — giant glowing pink lotuses floating across mirror water
      cRect(c, 0, h - 46, w, 48, '#0D3E3B');
      for (let i = 0; i < 9; i++) {
        const lx = ((i + 0.5) / 9) * w + Math.sin(t * 0.8 + i) * 8;
        const ly = h - 14 - (i % 3) * 10;
        c.fillStyle = '#2D6A4F';
        c.beginPath(); c.ellipse(lx, ly + 4, 24, 6, 0, 0, Math.PI * 2); c.fill();
        cGlow(c, lx, ly - 4, 26, 'rgba(255, 112, 166, ALPHA)', 0.34);
        for (const a of [-0.55, -0.25, 0, 0.25, 0.55]) {
          c.save(); c.translate(lx, ly); c.rotate(a);
          c.fillStyle = Math.abs(a) < 0.3 ? '#FF85A1' : '#FF4D8D';
          c.beginPath(); c.ellipse(0, -10, 6, 12, 0, 0, Math.PI * 2); c.fill();
          c.restore();
        }
        cCirc(c, lx, ly - 4, 3.2, '#FFE066');
      }
    } else if (lv === 7) {
      // Rainbow Light Viaduct — multi-arch bridge in cycling neon pastel LEDs
      const cols = ['#FF4D8D', '#4ECDC4', '#FFD166', '#C77DFF', '#70E000'];
      const arches = 6, aw = w / arches;
      cRect(c, 0, h - 84, w, 12, '#1B1438');
      for (let i = 0; i < arches; i++) {
        const col = cols[(i + Math.floor(t * 1.4)) % cols.length];
        cArch(c, i * aw + 6, h - 72, aw - 12, 72, 'rgba(18, 12, 42, 0.85)', col);
        cGlow(c, i * aw + aw * 0.5, h - 38, 34, 'rgba(255, 255, 255, ALPHA)', 0.14);
        cLamp(c, i * aw + aw * 0.5, h - 88, col, t, i, 3.4);
      }
    } else if (lv === 8) {
      // Silver Full-Moon Bay — huge full moon & shimmering light path on the water
      const my = h * 0.34, mr = Math.min(54, w * 0.055);
      cGlow(c, mid, my, mr * 2.8, 'rgba(212, 238, 255, ALPHA)', 0.32);
      cCirc(c, mid, my, mr, '#F1FAFF');
      cRect(c, 0, h - 46, w, 48, '#0D2A44');
      // Sparkling moon reflection path across water
      for (let r = 0; r < 10; r++) {
        const rw = 26 + r * 14 + Math.sin(t * 2.6 + r) * 8;
        const ry = h - 42 + r * 4.5;
        cRect(c, mid - rw / 2, ry, rw, 2, 'rgba(224, 248, 255, 0.55)');
      }
    } else {
      // Lv 9: Celestial Royal Ghat — twin ceremonial towers, water fountains & golden aurora
      cAurora(c, w, h, 'rgba(78, 232, 224, ALPHA)', 'rgba(255, 214, 102, ALPHA)', t);
      for (const frac of [0.16, 0.84]) {
        const tx = w * frac;
        cRect(c, tx - 38, h - 104, 76, 106, '#1B4965');
        cDome(c, tx, h - 104, 92, 42, '#48BFE3', '#FFE066');
      }
      // Graceful glowing water fountain arcs across the ghat
      for (const off of [-120, 0, 120]) {
        const fx = mid + off;
        for (let k = -4; k <= 4; k++) {
          const p = ((t * 1.4 + Math.abs(k) * 0.14) % 1);
          const x = fx + k * 14 * p, y = h - 6 - Math.sin(p * Math.PI) * (off === 0 ? 96 : 64);
          cCirc(c, x, y, 2.6, 'rgba(224, 251, 252, 0.85)');
        }
      }
      cDome(c, mid, h - 46, 106, 36, '#56CFE1', '#FFF3B0');
    }
  }

  window.arenaThemes = {
    getLevel(key, lv) {
      const theme = themes[key] || themes.palace;
      const idx = Math.max(0, Math.min(8, (lv || 1) - 1));
      const e = theme.levels[idx];
      return { icon: e.icon, name: e.name, description: e.desc, title: theme.title, accent: e.accent, rangoli: e.rangoli };
    },
    getSkyMood(key, lv) {
      const theme = themes[key] || themes.palace;
      const idx = Math.max(0, Math.min(8, (lv || 1) - 1));
      const e = theme.levels[idx];
      return { top: e.sky[0], mid: e.sky[1], horizon: e.sky[2], haze: e.haze };
    },
    getGroundMood(key, lv) {
      const theme = themes[key] || themes.palace;
      const idx = Math.max(0, Math.min(8, (lv || 1) - 1));
      return theme.levels[idx].ground;
    },
    draw(c, width, horizon, key, lv, time) {
      const theme = themes[key];
      if (!theme || !width || !horizon) return;
      lv = Math.max(1, Math.min(9, lv || 1));
      c.save();
      if (key === 'palace') drawPalace(c, width, horizon, lv, time);
      else if (key === 'village') drawVillage(c, width, horizon, lv, time);
      else drawRiverfront(c, width, horizon, lv, time);
      c.restore();
    },
  };
})();
