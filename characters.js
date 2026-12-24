/**
 * Realistic Illustrated Indian Festive Character Renderer
 * Shared across Diwali Family Milan (Dada, Dadi, Papa, Mummy, Beta, Beti),
 * Walk Mode (Boy / Girl / Both), and Team Battle (Orange / Blue Fighters).
 *
 * Features:
 * - Anatomically proportioned body (head, tapered neck, rounded shoulders, waist, thighs, calves, mojari shoes)
 * - 3D-shaded oval face with eyebrows, almond eyes + sclera/iris/catchlight, nose, cheek blush, natural smile, ears
 * - Detailed ethnic attire with fabric fold shading & gold zari borders:
 *   • Men/Boys: Kurta-Pyjama, Mandarin collar, gold button placket, draped fringed shawl/dupatta
 *   • Women: Draped Silk Saree with pleated skirt, choli blouse, diagonal pallu & gold bangles
 *   • Girls: Multi-pleat flaring Chaniya Choli / Lehenga with gota-patti border, odhani & swaying braid
 * - Articulated upper arm + forearm + hands for walking, hugging, sharing/eating sweets, and holding sparklers
 */
(() => {
  function drawArm(ctx, sx, sy, ex, ey, hx, hy, sleeveColor, skinColor, bangleColor, sleeveLen = 0.65) {
    // Upper arm sleeve
    const slx = sx + (ex - sx) * Math.min(1, sleeveLen);
    const sly = sy + (ey - sy) * Math.min(1, sleeveLen);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Forearm skin
    ctx.strokeStyle = skinColor;
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(ex, ey);
    ctx.lineTo(hx, hy);
    ctx.stroke();

    // Sleeve
    ctx.strokeStyle = sleeveColor;
    ctx.lineWidth = 5.6;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(ex, ey);
    ctx.stroke();

    // Extra gold sleeve cuff
    if (bangleColor) {
      ctx.strokeStyle = bangleColor;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(hx - (hx - ex) * 0.16, hy - (hy - ey) * 0.16, 2.2, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Small cuff rim on elbow/sleeve
    if (sleeveLen < 1) {
      ctx.strokeStyle = "rgba(255, 224, 140, 0.5)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(slx - 1, sly - 2);
      ctx.lineTo(slx + 1, sly + 2);
      ctx.stroke();
    }

    // Natural rounded hand
    ctx.fillStyle = skinColor;
    ctx.beginPath();
    ctx.arc(hx, hy, 2.9, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawLeg(ctx, hx, hy, kx, ky, fx, fy, pantColor, shoeColor, width = 6.2) {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    // Pant thigh -> knee -> ankle
    ctx.strokeStyle = pantColor;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(kx, ky);
    ctx.lineTo(fx, fy);
    ctx.stroke();

    // Subtle fabric crease highlight along thigh
    ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(hx + 1.1, hy + 2);
    ctx.lineTo(kx + 0.8, ky - 2);
    ctx.stroke();

    // Embroidered traditional Mojari / Jutti shoe (curved toe!)
    ctx.fillStyle = shoeColor;
    ctx.strokeStyle = "#FFD166";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(fx - 3.6, fy + 1.2);
    ctx.lineTo(fx + 5.8, fy + 1.2);
    ctx.quadraticCurveTo(fx + 7.6, fy + 0.2, fx + 6.4, fy - 2.2);
    ctx.quadraticCurveTo(fx + 2.8, fy - 2.4, fx - 3.2, fy - 1.6);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  window.drawRealisticPerson = function (ctx, o) {
    const {
      time = 0,
      phase = 0,
      moving = false,
      style = "kurta", // "kurta" | "saree" | "lehenga"
      topColor = "#FF9F1C",
      midColor = "#E66B22",
      botColor = "#9B1D20",
      accentColor = "#FFD166",
      scarfColor = "#E63946",
      pantColor = "#F5E9D3",
      skinLight = "#F6C9A2",
      skinMid = "#DDA072",
      skinDark = "#B5784E",
      hairColor = "#1F1412",
      shoeColor = "#6B2E1E",
      glasses = false,
      moustache = false,
      gajra = false,
      bindi = false,
      shawl = false,
      headbandColor = null,
      isElder = false,
      burned = false,
      sootAlpha = 0,
      dead = false,
      surprised = false,
      airborne = false,
      reaching = false,
      hugging = false,
      holdingSweet = false,
      sparkler = false,
      sparklerGlow = true,
      facing = 1,
      scale = 1,
      tilt = 0,
    } = o;

    const walk = moving ? Math.sin(phase) : 0;
    const walkOpp = moving ? Math.sin(phase + Math.PI) : 0;
    const stride = moving ? walk * 9.5 : 0;
    const kneeLiftA = moving ? Math.max(0, -Math.cos(phase)) * 4.5 : 0;
    const kneeLiftB = moving ? Math.max(0, -Math.cos(phase + Math.PI)) * 4.5 : 0;
    const sway = Math.sin(time * 4.2 + phase) * 2.8;
    const breath = Math.sin(time * 2.4 + phase) * 0.7;

    const tCol = burned ? "#FF6D00" : topColor;
    const mCol = burned ? "#B5171E" : midColor;
    const bCol = burned ? "#370617" : botColor;
    const skinG = ctx.createRadialGradient(2.2, -57.5, 1.2, 0.5, -55.5, 10.5);
    skinG.addColorStop(0, burned ? "#E09A72" : skinLight);
    skinG.addColorStop(0.65, burned ? "#A85E42" : skinMid);
    skinG.addColorStop(1, burned ? "#63281A" : skinDark);

    ctx.save();
    if (Math.abs(tilt) > 0.01) {
      ctx.translate(0, -32 * scale);
      ctx.rotate(tilt);
      ctx.translate(0, 32 * scale);
    }
    ctx.scale(facing * scale, scale);

    // 1. Flowing back hair / long braid for women & girls
    if (style === "lehenga") {
      ctx.fillStyle = hairColor;
      ctx.beginPath();
      ctx.moveTo(-4, -56);
      ctx.quadraticCurveTo(-13, -44, -10.5, -24 + sway * 0.55);
      ctx.lineTo(-6, -24 + sway * 0.55);
      ctx.quadraticCurveTo(-7.5, -42, -1, -54);
      ctx.closePath();
      ctx.fill();
      // Golden hair paranda tassel on braid
      ctx.fillStyle = "#FFD166";
      ctx.beginPath();
      ctx.arc(-8.3, -23.5 + sway * 0.55, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Trailing shawl / dupatta / odhani behind torso
    if (shawl || style === "saree" || style === "lehenga") {
      const dg = ctx.createLinearGradient(-4, -44, -22, -16);
      dg.addColorStop(0, burned ? "#5A1818" : scarfColor);
      dg.addColorStop(1, burned ? "#280808" : accentColor);
      ctx.fillStyle = dg;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.moveTo(-3, -44 + breath);
      ctx.quadraticCurveTo(-15, -34 + sway, -18, -17 + sway);
      ctx.lineTo(-11, -14 + sway);
      ctx.quadraticCurveTo(-8.5, -29 + sway, 2, -41 + breath);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      // Subtle golden fringe border
      ctx.strokeStyle = "rgba(255, 224, 130, 0.65)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-18, -17 + sway);
      ctx.lineTo(-11, -14 + sway);
      ctx.stroke();
    }

    // 3. Back Arm (natural swinging or waving)
    if (!hugging) {
      const bElX = -8 + walkOpp * 3 - (airborne ? 6 : 0);
      const bElY = -31 + (airborne ? -10 : 0);
      const bHx = -10 + walkOpp * 6 - (airborne ? 10 : 0);
      const bHy = -21 + (airborne ? -16 : 0);
      drawArm(ctx, -6, -42 + breath, bElX, bElY, bHx, bHy, mCol, skinMid, style !== "kurta" ? "#FFD166" : null, 0.72);
    } else {
      // Cozy hug wrap back arm
      drawArm(ctx, -4, -42 + breath, 7, -38, 17, -36, mCol, skinMid, style !== "kurta" ? "#FFD166" : null, 0.72);
    }

    // 4. Articulated Legs + Traditional Mojari Footwear
    if (style === "kurta") {
      drawLeg(ctx, -3.2, -23, -3.5 - stride * 0.45, -12 - kneeLiftA * 0.4, -4.5 - stride, -1.2 - kneeLiftA * 0.35, pantColor, shoeColor, 6.2);
      drawLeg(ctx, 3.6, -23, 4.2 + stride * 0.45, -12 - kneeLiftB * 0.4, 4.8 + stride, -1.2 - kneeLiftB * 0.35, pantColor, shoeColor, 6.2);
    } else {
      // Tucked ankles & embroidered juttis visible beneath saree/lehenga hem
      drawLeg(ctx, -3, -12, -3.2 - stride * 0.25, -7, -3.8 - stride * 0.5, -1.2, skinMid, shoeColor, 4.2);
      drawLeg(ctx, 3, -12, 3.2 + stride * 0.25, -7, 3.8 + stride * 0.5, -1.2, skinMid, shoeColor, 4.2);
    }

    // 5. Realistic Draped Traditional Outfit (with shaded vertical folds & gold zari!)
    const og = ctx.createLinearGradient(-11, -45, 11, -6);
    og.addColorStop(0, tCol);
    og.addColorStop(0.5, mCol);
    og.addColorStop(1, bCol);
    ctx.fillStyle = og;
    ctx.strokeStyle = burned ? "#3D0A0A" : "rgba(255, 224, 140, 0.72)";
    ctx.lineWidth = 1.1;

    if (style === "saree") {
      // Fitted choli + gracefully pleated silk saree flowing to ankles
      const hemSway = moving ? Math.sin(phase) * 2.2 : 0;
      ctx.beginPath();
      ctx.moveTo(-7.2, -44 + breath);
      ctx.quadraticCurveTo(0, -46 + breath, 7.2, -44 + breath);
      ctx.lineTo(6.4, -31);
      ctx.quadraticCurveTo(11.5, -22, 13.5 + hemSway, -4.5);
      ctx.quadraticCurveTo(0, -2.5, -13.5 + hemSway, -4.5);
      ctx.quadraticCurveTo(-11, -22, -6.4, -31);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Saree pleated vertical drape folds
      ctx.strokeStyle = "rgba(0, 0, 0, 0.2)";
      ctx.lineWidth = 0.9;
      for (const fx of [-5, -1, 3, 7]) {
        ctx.beginPath();
        ctx.moveTo(fx * 0.55, -30);
        ctx.quadraticCurveTo(fx + hemSway * 0.5, -17, fx * 1.25 + hemSway, -5);
        ctx.stroke();
      }
      // Thick shimmering golden zari bottom border
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-12.5 + hemSway, -6.5);
      ctx.quadraticCurveTo(0, -4.8, 12.5 + hemSway, -6.5);
      ctx.stroke();

      // Diagonal silk pallu across torso
      ctx.fillStyle = scarfColor;
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.moveTo(-8, -43 + breath);
      ctx.lineTo(-1, -43 + breath);
      ctx.lineTo(8.5, -24);
      ctx.lineTo(2, -21);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      // Waist gold waistband hint
      ctx.strokeStyle = "#FFD166";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-6.5, -31);
      ctx.lineTo(6.5, -31);
      ctx.stroke();
    } else if (style === "lehenga") {
      // Fitted choli + flaring heavily pleated Gujarati Chaniya Choli / Ghagra
      const hemSway = moving ? Math.sin(phase) * 3.0 : 0;
      ctx.beginPath();
      ctx.moveTo(-7, -44 + breath);
      ctx.quadraticCurveTo(0, -46 + breath, 7, -44 + breath);
      ctx.lineTo(6.2, -31);
      ctx.quadraticCurveTo(13, -19, 16.5 + hemSway, -5.5);
      ctx.quadraticCurveTo(0, -3.2, -16.5 + hemSway, -5.5);
      ctx.quadraticCurveTo(-13, -19, -6.2, -31);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Radial ghagra pleat shadows
      ctx.strokeStyle = "rgba(0,0,0,0.2)";
      ctx.lineWidth = 0.9;
      for (const fx of [-9, -4.5, 0, 4.5, 9]) {
        ctx.beginPath();
        ctx.moveTo(fx * 0.48, -30);
        ctx.lineTo(fx * 1.38 + hemSway, -5.8);
        ctx.stroke();
      }
      // Two golden gota-patti horizontal bands
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(-12.5 + hemSway * 0.6, -13);
      ctx.quadraticCurveTo(0, -11.5, 12.5 + hemSway * 0.6, -13);
      ctx.moveTo(-15.5 + hemSway, -7.2);
      ctx.quadraticCurveTo(0, -5.2, 15.5 + hemSway, -7.2);
      ctx.stroke();
      // Embroidered waistband
      ctx.fillStyle = "#FFD166";
      ctx.fillRect(-6.5, -31.5, 13, 2.2);
    } else {
      // Tailored Kurta with rounded shoulders, Mandarin collar & gold placket
      ctx.beginPath();
      ctx.moveTo(-8.5, -43 + breath);
      ctx.quadraticCurveTo(0, -46.5 + breath, 8.5, -43 + breath);
      ctx.lineTo(10.8, -16);
      ctx.quadraticCurveTo(0, -13.5, -10.8, -16);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle vertical kurta fabric shading
      ctx.strokeStyle = "rgba(0,0,0,0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(-4, -40); ctx.lineTo(-5.5, -16.5);
      ctx.moveTo(4.5, -40); ctx.lineTo(6, -16.5);
      ctx.stroke();

      // Golden Mandarin collar + button placket
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-3.6, -44.2 + breath);
      ctx.quadraticCurveTo(0, -42.5 + breath, 3.6, -44.2 + breath);
      ctx.moveTo(0.8, -42.8 + breath);
      ctx.lineTo(0.8, -31 + breath);
      ctx.stroke();
      // Tiny gold kurta buttons
      ctx.fillStyle = "#FFF3B0";
      for (const by of [-40, -36.5, -33]) {
        ctx.beginPath(); ctx.arc(0.8, by + breath, 0.9, 0, Math.PI * 2); ctx.fill();
      }
      // Subtle embroidered golden hem
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(-10.2, -17.5);
      ctx.quadraticCurveTo(0, -15.4, 10.2, -17.5);
      ctx.stroke();

      // Festive draped shoulder stole/shawl on men (Dada/Papa)
      if (shawl) {
        ctx.fillStyle = scarfColor;
        ctx.globalAlpha = 0.88;
        ctx.beginPath();
        ctx.moveTo(-8.2, -43 + breath);
        ctx.quadraticCurveTo(0, -35 + breath, 8.2, -42 + breath);
        ctx.lineTo(7.4, -37 + breath);
        ctx.quadraticCurveTo(-1, -30 + breath, -7.8, -38 + breath);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // 6. Tapered Neck + Soft Collar Shadow
    ctx.fillStyle = skinDark;
    ctx.fillRect(-2.6, -49.5 + breath, 5.2, 6);
    ctx.fillStyle = skinMid;
    ctx.fillRect(-2.2, -49.5 + breath, 4.4, 4.8);

    // 7. 3D-Shaded Oval Realistic Head + Ear
    ctx.fillStyle = skinMid;
    ctx.beginPath();
    ctx.ellipse(-6.8, -55 + breath, 1.9, 2.7, 0, 0, Math.PI * 2); // ear
    ctx.fill();
    if (style !== "kurta") {
      // Hanging golden jhumka earring!
      ctx.fillStyle = "#FFD166";
      ctx.beginPath();
      ctx.arc(-6.8, -51.4 + breath, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FF4D8D";
      ctx.beginPath();
      ctx.arc(-6.8, -50.2 + breath, 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = skinG;
    ctx.beginPath();
    ctx.ellipse(0.4, -55.8 + breath, 7.6, 8.9, 0.04, 0, Math.PI * 2);
    ctx.fill();

    // Soft warm rim-light contour on front of face (diya glow!)
    ctx.strokeStyle = "rgba(255, 226, 150, 0.42)";
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(0.8, -55.6 + breath, 7.4, -0.7, 0.9);
    ctx.stroke();

    // Warm cheek blush
    if (!burned && !dead) {
      ctx.fillStyle = style === "kurta" ? "rgba(218, 96, 80, 0.22)" : "rgba(255, 96, 130, 0.3)";
      ctx.beginPath();
      ctx.ellipse(3.2, -53.2 + breath, 2.2, 1.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Soot smudge if singed by bomb
    if (sootAlpha > 0.05) {
      ctx.fillStyle = `rgba(34, 24, 20, ${Math.min(0.58, sootAlpha).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(2.6, -53 + breath, 4.4, 2.6, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 8. Layered Styled Hair + Bun (Saree) / Gajra / Headband
    ctx.fillStyle = hairColor;
    if (style === "saree") {
      // Classic parted hair pulled into an elegant low bun
      ctx.beginPath();
      ctx.arc(0.1, -57.2 + breath, 7.9, Math.PI * 0.96, Math.PI * 2.02);
      ctx.quadraticCurveTo(3.5, -59.5 + breath, -7.8, -55.5 + breath);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(-7.6, -55.8 + breath, 4.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (style === "lehenga") {
      ctx.beginPath();
      ctx.arc(0.1, -57.4 + breath, 7.9, Math.PI * 0.95, Math.PI * 2.04);
      ctx.fill();
    } else {
      // Layered styled men's hair with subtle volume & side part
      ctx.beginPath();
      ctx.moveTo(-7.2, -56.5 + breath);
      ctx.quadraticCurveTo(-8.2, -65.2 + breath, 1.2, -65.6 + breath);
      ctx.quadraticCurveTo(8.5, -64.8 + breath, 8.0, -59.5 + breath);
      ctx.quadraticCurveTo(4.0, -61.8 + breath, -2.5, -60.2 + breath);
      ctx.quadraticCurveTo(-6.2, -59.2 + breath, -7.2, -56.5 + breath);
      ctx.closePath();
      ctx.fill();
      // Subtle hair sheen
      ctx.strokeStyle = isElder ? "rgba(255,255,255,0.45)" : "rgba(255,220,160,0.22)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0.6, -60.5 + breath, 5.2, Math.PI * 1.15, Math.PI * 1.8);
      ctx.stroke();
    }

    // Mogra white flower gajra around bun/braid
    if (gajra) {
      for (const [gx, gy] of [[-5.6, -59.2], [-7.4, -57.4], [-7.9, -55.0], [-6.8, -52.8]]) {
        ctx.fillStyle = "#FFF8E1";
        ctx.beginPath(); ctx.arc(gx, gy + breath, 1.65, 0, Math.PI * 2); ctx.fill();
      }
    }

    // Optional battle team headband
    if (headbandColor) {
      ctx.fillStyle = headbandColor;
      ctx.fillRect(-7.2, -60.2 + breath, 14.8, 2.3);
    }

    // Festive Bindi (women/girls) or subtle Tilak (men)
    if (bindi) {
      ctx.fillStyle = "#E63946";
      ctx.beginPath(); ctx.arc(3.8, -58.3 + breath, 1.05, 0, Math.PI * 2); ctx.fill();
    } else if (style === "kurta" && !headbandColor) {
      ctx.fillStyle = "#FF9F1C";
      ctx.fillRect(3.2, -60.2 + breath, 1.6, 3.0);
    }

    // 9. Expressive Face (Eyebrow, Almond Eye + Catchlight, Nose, Mouth / Moustache / Glasses)
    if (dead) {
      ctx.strokeStyle = "#1D110E";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(2.0, -57.8 + breath); ctx.lineTo(5.6, -54.2 + breath);
      ctx.moveTo(5.6, -57.8 + breath); ctx.lineTo(2.0, -54.2 + breath);
      ctx.stroke();
    } else {
      // Natural eyebrow
      ctx.strokeStyle = isElder ? "#D1D5DB" : hairColor;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(1.4, -58.5 + breath);
      ctx.quadraticCurveTo(3.8, -59.6 + breath, 6.2, -58.2 + breath);
      ctx.stroke();

      // Almond eye sclera + iris + sparkle catchlight!
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.ellipse(3.9, -56.2 + breath, 2.2, surprised ? 2.1 : 1.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#241410";
      ctx.beginPath();
      ctx.arc(4.3, -56.2 + breath, 1.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(4.7, -56.6 + breath, 0.42, 0, Math.PI * 2);
      ctx.fill();

      // Optional thin gold spectacles (Dada)
      if (glasses) {
        ctx.strokeStyle = "#D4AF37";
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.arc(3.9, -56.1 + breath, 2.8, 0, Math.PI * 2);
        ctx.moveTo(1.1, -56.1 + breath);
        ctx.lineTo(-5.8, -55.4 + breath);
        ctx.stroke();
      }

      // Subtle nose bridge profile
      ctx.strokeStyle = skinDark;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(6.2, -55.8 + breath);
      ctx.quadraticCurveTo(7.4, -53.8 + breath, 5.6, -53.2 + breath);
      ctx.stroke();

      // Moustache (Dada) OR warm natural smile / surprised O-mouth
      if (moustache) {
        ctx.strokeStyle = hairColor;
        ctx.lineWidth = 2.0;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(1.2, -51.6 + breath);
        ctx.quadraticCurveTo(4.0, -52.8 + breath, 6.2, -51.2 + breath);
        ctx.stroke();
      } else if (surprised) {
        ctx.fillStyle = "#5A1818";
        ctx.beginPath();
        ctx.ellipse(4.8, -51.0 + breath, 1.8, 2.1, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.strokeStyle = style === "kurta" ? "#7C2D12" : "#B5384B";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(3.6, -52.2 + breath, 2.3, 0.15, Math.PI * 0.72);
        ctx.stroke();
      }
    }

    // 10. Front Articulated Arm + Action Prop (Hug / Sweet / Sparkler / Walking)
    let fElX = 8 + walk * 2.5, fElY = -32, fHx = 11 + walk * 5, fHy = -23;
    if (hugging) {
      fElX = 11; fElY = -37; fHx = 21; fHy = -33;
    } else if (holdingSweet) {
      const lift = Math.sin(time * 6 + phase) * 2.6;
      fElX = 11; fElY = -38 + lift * 0.4; fHx = 15.5; fHy = -44 + lift;
    } else if (reaching) {
      fElX = 12; fElY = -32; fHx = 20; fHy = -22;
    } else if (sparkler) {
      const wave = Math.sin(time * 6.5 + phase) * 5;
      fElX = 10; fElY = -35; fHx = 16; fHy = -43 + wave * 0.5;
    } else if (airborne) {
      fElX = 9; fElY = -42; fHx = 14; fHy = -52;
    }
    drawArm(ctx, 5, -42 + breath, fElX, fElY, fHx, fHy, tCol, skinLight, style !== "kurta" ? "#FFD166" : null, 0.7);

    // Golden Ladoo sweet in hand with pistachio flecks
    if (holdingSweet) {
      ctx.fillStyle = "#FFA91C";
      ctx.beginPath(); ctx.arc(fHx + 2.2, fHy - 1.5, 4.1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFE599";
      ctx.beginPath(); ctx.arc(fHx + 1.0, fHy - 2.8, 1.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#38B000";
      ctx.beginPath(); ctx.arc(fHx + 3.1, fHy - 0.8, 0.8, 0, Math.PI * 2); ctx.fill();
    }

    // Sparkler / Agarbatti stick in hand
    if (sparkler || reaching) {
      const tipX = fHx + (reaching ? 11 : 8);
      const tipY = fHy + (reaching ? 2 : -8);
      ctx.strokeStyle = "#CBD5E1";
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(fHx, fHy);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();

      if (sparklerGlow) {
        const sg = ctx.createRadialGradient(tipX, tipY, 0.8, tipX, tipY, 17);
        sg.addColorStop(0, "#FFFFFF");
        sg.addColorStop(0.35, "rgba(255, 224, 125, 0.92)");
        sg.addColorStop(1, "rgba(255, 140, 20, 0)");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(tipX, tipY, 17, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  };
})();
