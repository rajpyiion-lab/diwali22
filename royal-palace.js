// Decorative palace backdrop and marble inlay for the Royal Palace arena.
// The artwork uses a fixed drawing space and is cached between frames.
(() => {
  const art = document.createElement('canvas');
  art.width = 1200;
  art.height = 330;
  const c = art.getContext('2d');
  const gold = '#e9b85e';
  const edge = '#8f582b';
  const rect = (x, y, w, h, fill) => { c.fillStyle = fill; c.fillRect(x, y, w, h); };
  const line = (points, color, thickness = 1) => {
    c.beginPath(); c.moveTo(...points[0]);
    points.slice(1).forEach(p => c.lineTo(...p));
    c.strokeStyle = color; c.lineWidth = thickness; c.stroke();
  };
  function archPath(x, y, w, h) {
    c.beginPath(); c.moveTo(x, y + h); c.lineTo(x, y + w * .52);
    c.bezierCurveTo(x, y + w * .25, x + w * .28, y + w * .15, x + w / 2, y);
    c.bezierCurveTo(x + w * .72, y + w * .15, x + w, y + w * .25, x + w, y + w * .52);
    c.lineTo(x + w, y + h); c.closePath();
  }
  function windowArch(x, y, w, h, doorway = false) {
    archPath(x - 3, y - 3, w + 6, h + 3); c.fillStyle = gold; c.fill();
    archPath(x, y, w, h); c.fillStyle = doorway ? '#592715' : '#7d421b'; c.fill();
    c.save(); c.clip();
    const glow = c.createLinearGradient(0, y, 0, y + h);
    glow.addColorStop(0, '#ffdc87'); glow.addColorStop(1, doorway ? '#a45727' : '#d58235');
    rect(x + 2, y + 4, w - 4, h - 5, glow);
    c.strokeStyle = 'rgba(90, 43, 23, .65)'; c.lineWidth = doorway ? 2.5 : 1.4;
    for (let k = -h; k < w + h; k += doorway ? 15 : 9) {
      c.beginPath(); c.moveTo(x + k, y); c.lineTo(x + k + h, y + h); c.stroke();
      c.beginPath(); c.moveTo(x + k, y); c.lineTo(x + k - h, y + h); c.stroke();
    }
    c.restore();
    line([[x - 5, y + h], [x + w + 5, y + h]], gold, 3);
  }
  function dome(x, base, w, h) {
    const g = c.createLinearGradient(x - w / 2, base - h, x + w / 2, base);
    g.addColorStop(0, '#fff0a8'); g.addColorStop(.35, '#e6ab43');
    g.addColorStop(.7, '#aa662a'); g.addColorStop(1, '#e8b85d');
    c.beginPath(); c.moveTo(x - w / 2, base);
    c.bezierCurveTo(x - w * .7, base - h * .48, x - w * .28, base - h * .78, x, base - h);
    c.bezierCurveTo(x + w * .28, base - h * .78, x + w * .7, base - h * .48, x + w / 2, base);
    c.closePath(); c.fillStyle = g; c.fill(); c.strokeStyle = gold; c.lineWidth = 2; c.stroke();
    c.save(); c.clip();
    for (let i = -3; i <= 3; i++) {
      c.beginPath(); c.moveTo(x, base - h);
      c.quadraticCurveTo(x + i * w * .24, base - h * .35, x + i * w * .15, base);
      c.strokeStyle = 'rgba(109, 61, 24, .38)'; c.lineWidth = 1.5; c.stroke();
    }
    c.restore();
    rect(x - w * .53, base - 2, w * 1.06, 5, gold);
    line([[x, base - h + 2], [x, base - h - 13]], gold, 2.5);
    c.beginPath(); c.arc(x, base - h - 9, 3.5, 0, Math.PI * 2); c.fillStyle = gold; c.fill();
  }
  function facade(x, y, w, h, count) {
    const g = c.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#a66a35'); g.addColorStop(.12, '#774225'); g.addColorStop(1, '#47241d');
    rect(x, y, w, h, g);
    rect(x, y + 3, w, 4, gold); rect(x, y + 11, w, 2, edge);
    rect(x, y + h - 8, w, 3, gold);
    const span = w / count;
    for (let i = 0; i < count; i++) {
      const wx = x + i * span + span * .22;
      windowArch(wx, y + 20, span * .56, h - 32);
      rect(x + i * span + 2, y + 15, 3, h - 23, '#c78d44');
    }
    rect(x + w - 4, y + 15, 4, h - 23, gold);
  }
  // Side pavilions and symmetrical wings.
  facade(88, 175, 368, 110, 7); facade(744, 175, 368, 110, 7);
  rect(82, 169, 380, 6, gold); rect(738, 169, 380, 6, gold);
  for (const x of [130, 408, 792, 1070]) {
    facade(x - 30, 144, 60, 137, 1);
    dome(x, 143, 70, 43);
    rect(x - 36, 145, 72, 5, gold);
  }
  // Central entrance, upper gallery and ribbed dome.
  facade(441, 119, 318, 166, 5);
  rect(430, 113, 340, 7, gold); rect(437, 124, 326, 3, '#f1c675');
  rect(514, 77, 172, 36, '#8d522b');
  for (let x = 526; x < 678; x += 25) windowArch(x, 82, 15, 25);
  dome(600, 77, 184, 62);
  // Main arched doorway overlays the gallery.
  windowArch(561, 149, 78, 126, true);
  for (const x of [546, 649]) {
    rect(x, 148, 7, 130, gold); rect(x - 4, 146, 15, 5, '#f6d488');
    rect(x - 4, 270, 15, 7, gold);
  }
  // Stepped marble plinth.
  for (let i = 0; i < 4; i++) {
    rect(66 - i * 13, 281 + i * 7, 1068 + i * 26, 7, i % 2 ? '#7d5034' : '#a97946');
    rect(66 - i * 13, 281 + i * 7, 1068 + i * 26, 1.5, '#e2b773');
  }
  // Marigold torans draped across both palace wings.
  function toran(left, right, y) {
    for (let x = left; x <= right; x += 5) {
      const phase = (x - left) / 70;
      const yy = y + Math.abs(Math.sin(phase * Math.PI)) * 12;
      c.beginPath(); c.arc(x, yy, 3.2, 0, Math.PI * 2);
      c.fillStyle = Math.round(x / 5) % 2 ? '#ffbd38' : '#f47b20'; c.fill();
      if (Math.round(x / 5) % 3 === 0) {
        line([[x, yy + 3], [x - 2, yy + 8], [x + 2, yy + 8]], '#65a65b', 2);
      }
    }
  }
  toran(165, 375, 181); toran(825, 1035, 181);
  // Small illuminated lamps on the entrance pillars.
  for (const x of [550, 652]) {
    for (const y of [171, 218, 260]) {
      c.save(); c.shadowColor = '#ffb72e'; c.shadowBlur = 12;
      c.beginPath(); c.arc(x, y, 3.5, 0, Math.PI * 2);
      c.fillStyle = '#fff1a5'; c.fill(); c.restore();
    }
  }
  window.drawRoyalPalaceBackdrop = (ctx, width, height, horizon, time) => {
    const w = Math.min(1150, Math.max(width * .88, Math.min(width, 600)));
    const h = Math.min(horizon * .64, w * 330 / 1200);
    const x = (width - w) / 2, y = horizon - h + 4;
    ctx.save();
    ctx.drawImage(art, x, y, w, h);
    // A gentle light along the palace steps.
    for (let i = 0; i <= 24; i++) {
      const px = x + w * (.045 + .91 * i / 24);
      const py = y + h * .88;
      const r = Math.max(1.2, w / 420);
      ctx.fillStyle = `rgba(255, 207, 105, ${.65 + .2 * Math.sin(time * 1.8 + i)})`;
      ctx.beginPath(); ctx.arc(px, py, r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  };
  window.drawRoyalMarbleInlay = (ctx, width, height, horizon, centerX) => {
    ctx.save();
    const depth = height - horizon;
    // Repeating brass diamonds along the terrace edges.
    for (const side of [-1, 1]) {
      for (let row = 0; row < 3; row++) {
        const y = horizon + depth * (.19 + row * .23);
        const size = Math.max(5, width * .012) * (1 + row * .3);
        for (let col = 0; col < 4; col++) {
          const x = centerX + side * width * (.27 + col * .075) * (1 + row * .09);
          ctx.beginPath(); ctx.moveTo(x, y - size * .28); ctx.lineTo(x + size, y);
          ctx.lineTo(x, y + size * .28); ctx.lineTo(x - size, y); ctx.closePath();
          ctx.strokeStyle = 'rgba(232, 184, 105, .32)'; ctx.lineWidth = 1; ctx.stroke();
        }
      }
    }
    ctx.restore();
  };
  window.drawRoyalRangoliBorder = (ctx, radius) => {
    ctx.save();
    for (let i = 0; i < 32; i++) {
      ctx.save(); ctx.rotate(i * Math.PI * 2 / 32);
      ctx.beginPath(); ctx.moveTo(radius * 1.06, 0);
      ctx.quadraticCurveTo(radius * 1.2, -radius * .055, radius * 1.28, 0);
      ctx.quadraticCurveTo(radius * 1.2, radius * .055, radius * 1.06, 0);
      ctx.fillStyle = i % 2 ? '#f5a53d' : '#e65b88'; ctx.fill();
      ctx.strokeStyle = '#ffe3a0'; ctx.lineWidth = 1; ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  };
})();
