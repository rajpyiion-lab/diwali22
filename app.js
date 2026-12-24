/**
 * Shubh Diwali — Interactive Festival of Lights & Fireworks Engine
 * Features: Kothi, Chakadi, Rocket, Fuljari, Ladi, Atom Bomb, Sky Lantern, Diya, Interactive Rangoli.
 */
(() => {
  const canvas = document.getElementById("festivalCanvas");
  const ctx = canvas.getContext("2d");

  const entryOverlay = document.getElementById("entryOverlay");
  const enterBtn = document.getElementById("enterBtn");
  const hudTop = document.getElementById("hudTop");
  const crackerDock = document.getElementById("crackerDock");
  const hintToast = document.getElementById("hintToast");
  const celebrationBanner = document.getElementById("celebrationBanner");
  const koOverlay = document.getElementById("koOverlay");
  const respawnBtn = document.getElementById("respawnBtn");
  const battleModeBtn = document.getElementById("battleModeBtn");
  const battleScoreboard = document.getElementById("battleScoreboard");
  const killFeed = document.getElementById("killFeed");
  const saffronAliveEl = document.getElementById("saffronAlive");
  const cyanAliveEl = document.getElementById("cyanAlive");
  const saffronHpFill = document.getElementById("saffronHpFill");
  const cyanHpFill = document.getElementById("cyanHpFill");
  const saffronHpText = document.getElementById("saffronHpText");
  const cyanHpText = document.getElementById("cyanHpText");
  const matchClockEl = document.getElementById("matchClock");
  const roundLabelEl = document.getElementById("roundLabel");
  const seriesScoreEl = document.getElementById("seriesScore");
  const battleDurationText = document.getElementById("battleDurationText");
  const battleCountdownEl = document.getElementById("battleCountdown");
  const battlePauseBtn = document.getElementById("battlePauseBtn");
  const battlePauseOverlay = document.getElementById("battlePauseOverlay");
  const resumeBattleBtn = document.getElementById("resumeBattleBtn");
  const restartBattleBtn = document.getElementById("restartBattleBtn");
  const pauseExitBattleBtn = document.getElementById("pauseExitBattleBtn");
  const battleHelpBtn = document.getElementById("battleHelpBtn");
  const setupHelpBtn = document.getElementById("setupHelpBtn");
  const battleHelpOverlay = document.getElementById("battleHelpOverlay");
  const closeBattleHelpBtn = document.getElementById("closeBattleHelpBtn");
  const exitBattleBtn = document.getElementById("exitBattleBtn");
  const battleSetupOverlay = document.getElementById("battleSetupOverlay");
  const startBattleBtn = document.getElementById("startBattleBtn");
  const cancelBattleBtn = document.getElementById("cancelBattleBtn");
  const battleEndOverlay = document.getElementById("battleEndOverlay");
  const battleEndEmoji = document.getElementById("battleEndEmoji");
  const battleEndTitle = document.getElementById("battleEndTitle");
  const battleEndSub = document.getElementById("battleEndSub");
  const levelUpBanner = document.getElementById("levelUpBanner");
  const autoRestartText = document.getElementById("autoRestartText");
  const profPlayerName = document.getElementById("profPlayerName");
  const profLevelBadge = document.getElementById("profLevelBadge");
  const profRankBadge = document.getElementById("profRankBadge");
  const profStreakText = document.getElementById("profStreakText");
  const profProgressCount = document.getElementById("profProgressCount");
  const profProgressFill = document.getElementById("profProgressFill");
  const profTotalWins = document.getElementById("profTotalWins");
  const profNextLevel = document.getElementById("profNextLevel");
  const arenaLevelStatus = document.getElementById("arenaLevelStatus");
  const rematchBtn = document.getElementById("rematchBtn");
  const closeBattleEndBtn = document.getElementById("closeBattleEndBtn");
  const teamChoiceBtns = Array.from(document.querySelectorAll("#teamPickChoices .choice-btn"));
  const sizeChoiceBtns = Array.from(document.querySelectorAll("#sizePickChoices .choice-btn"));
  const arenaChoiceBtns = Array.from(document.querySelectorAll("#arenaPickChoices .choice-btn"));
  const modeChoiceBtns = Array.from(document.querySelectorAll("#modePickChoices .choice-btn"));
  const botSetupPane = document.getElementById("botSetupPane");
  const multiSetupPane = document.getElementById("multiSetupPane");
  const hostRoomBtn = document.getElementById("hostRoomBtn");
  const joinRoomBtn = document.getElementById("joinRoomBtn");
  const cancelMultiBtn = document.getElementById("cancelMultiBtn");
  const joinCodeInput = document.getElementById("joinCodeInput");
  const roomStatus = document.getElementById("roomStatus");
  const roomCodeBox = document.getElementById("roomCodeBox");
  const roomCodeValue = document.getElementById("roomCodeValue");
  const roomUrlHint = document.getElementById("roomUrlHint");
  const litCountEl = document.getElementById("litCount");
  const personModeBtn = document.getElementById("personModeBtn");
  const charPicker = document.getElementById("charPicker");
  const charBtns = Array.from(document.querySelectorAll(".char-btn"));
  const battleCharBtns = Array.from(document.querySelectorAll("#battleCharChoices .choice-btn"));
  const playerNameInput = document.getElementById("playerNameInput");
  const personControls = document.getElementById("personControls");
  const personLightBtn = document.getElementById("personLightBtn");
  const joystickZone = document.getElementById("joystickZone");
  const joystickKnob = document.getElementById("joystickKnob");
  const padBtns = Array.from(document.querySelectorAll(".pad-btn"));
  const finaleBtn = document.getElementById("finaleBtn");
  const lightDiyasBtn = document.getElementById("lightDiyasBtn");
  const soundBtn = document.getElementById("soundBtn");
  const soundIcon = document.getElementById("soundIcon");
  const clearBtn = document.getElementById("clearBtn");
  const dockButtons = Array.from(document.querySelectorAll(".dock-item"));

  const audio = window.festivalAudio;

  // Color palettes for festive fireworks & sparks
  const PALETTES = [
    ["#FFF8D6", "#FFD166", "#FF9F1C", "#FF6B35"],
    ["#FFE5EC", "#FF4D8D", "#C9184A", "#FFD166"],
    ["#E0FBFC", "#4ECDC4", "#00F5D4", "#FFF3B0"],
    ["#F3E8FF", "#C77DFF", "#FF70A6", "#FFD166"],
    ["#FFF3B0", "#70E000", "#38B000", "#FFEA00"],
    ["#FFFFFF", "#90E0EF", "#00B4D8", "#FFD166"],
  ];

  const ITEM_HINTS = {
    kothi: "કોઠી (Kothi): Click courtyard to fire a shimmering flower pot fountain!",
    chakadi: "ચકડી (Chakadi): Click courtyard to spin a blazing colorful ground wheel!",
    rocket: "રોકેટ (Rocket): Tap anywhere in the sky or ground to launch a sky rocket!",
    skyshot: "સ્કાય શૉટ (SkyShot): Launch a breathtaking multicolor show lighting the whole sky!",
    fuljari: "ફૂલઝડી (Fuljari): Drag / swipe across the screen to wave your sparkling stick!",
    ladi: "લડી (Ladi): Tap courtyard to ignite a rapid-fire cracker chain!",
    bomb: "ધમાકો (Atom Bomb): Tap courtyard for a booming shockwave blast!",
    bigbomb: "મહા બોમ્બ (Big Bomb): Run away fast when lit or BOOM — K.O.!!",
    lantern: "ફાનસ (Sky Lantern): Tap to release a glowing floating kandil into the night sky!",
    diya: "દીવડો (Diya): Place glowing terracotta oil lamps or tap unlit diyas!",
  };

  // Viewport & scene metrics
  let width = 0;
  let height = 0;
  let dpr = 1;
  let horizonY = 0;
  let rangoliX = 0;
  let rangoliY = 0;
  let rangoliRadius = 0;

  // App state
  let enteredFestival = false;
  let selectedItem = "kothi";
  let litCount = 0;
  let lastTime = 0;
  let time = 0;
  let shakeMag = 0;
  let skyFlash = 0;
  let skyFlashColor = "255, 209, 102";
  let skyFlashX = 0;
  let skyFlashY = 0;
  let burstLights = []; // Big volumetric radial light blooms in sky/courtyard
  let toastTimer = null;
  let finaleTimers = [];
  let pointerDown = false;
  let rightMouseDown = false;
  let touchAimPointerId = null; // Mobile touch drag-to-aim & release-to-fire!
  let joystickActive = false;
  let joystickPointerId = null;
  let joyX = 0; // -1..1 smooth mobile joystick vector
  let joyY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let lastSparkleSound = 0;
  let sparklerTrail = [];
  let idleShowTimer = 0;

  // Person Mode (interactive walking Boy / Girl / Both controlled via Arrow keys / WASD)
  let personMode = false;
  let personCharMode = "boy"; // "boy" | "girl" | "both"
  let battlePlayerChar = "boy"; // "boy" | "girl"
  const VALID_ARENAS = ["palace", "village", "riverfront"];
  const savedArena = localStorage.getItem("diwali_battle_arena_v1");
  let battleArena = VALID_ARENAS.includes(savedArena) ? savedArena : "palace";
  arenaChoiceBtns.forEach((b) => b.classList.toggle("active", b.dataset.arena === battleArena));
  function isBattlePreviewOpen() {
    return Boolean(battleSetupOverlay && !battleSetupOverlay.classList.contains("hidden"));
  }
  function getArenaKey() {
    if (battleMode || isBattlePreviewOpen()) return battleArena;
    return window.diwaliSettings && window.diwaliSettings.bgStyle === "village" ? "village" : "palace";
  }
  function isVillageScene() {
    return getArenaKey() === "village";
  }
  let customPlayerName = (localStorage.getItem("diwali_player_name") || "").trim();
  if (playerNameInput && customPlayerName) playerNameInput.value = customPlayerName;
  playerNameInput?.addEventListener("input", () => {
    customPlayerName = playerNameInput.value.trim().slice(0, 14);
    try { localStorage.setItem("diwali_player_name", customPlayerName); } catch {}
    renderPlayerProfile();
  });
  const keysHeld = new Set();
  const person = {
    x: 0,
    y: 0,
    facing: 1, // 1 = right, -1 = left
    moving: false,
    walkPhase: 0,
    lightAnim: 0, // >0 while reaching out to ignite a cracker
    hopBack: 0,
    targetX: null,
    targetY: null,
    autoLightOnArrive: false,
    // Burn & bomb knockback physics state
    burnTimer: 0,
    burnCooldown: 0,
    sootTimer: 0,
    slowTimer: 0, // slowed/staggered after getting hit by a cracker/bomb
    bubbleText: "",
    bubbleTimer: 0,
    knockVx: 0,
    knockZ: 0, // height above ground
    knockVz: 0,
    knockSpin: 0,
    knockAngle: 0,
    // Cartoon K.O. state for Big Bomb
    dead: false,
    ghostY: 0,
  };
  let nearbyItem = null;

  // Scene entities
  let stars = [];
  let clouds = [];
  let fireflies = [];
  let farBuildings = [];
  let buildings = [];
  let particles = [];
  let shockwaves = [];
  let smokePuffs = [];
  let confetti = [];
  let rockets = [];
  let skyshots = [];
  let lightningBolts = []; // Smooth growing luminous light cracks across the sky
  let rainbowWaves = []; // Slowly blooming multicolor sky washes
  let textSparks = []; // Shimmering firework particles spelling "HAPPY DIWALI"
  let kothis = [];
  let chakadis = [];
  let ladis = [];
  let bombs = [];
  let lanterns = [];
  let diyas = [];
  let rangoliRipples = [];
  let groundGlows = [];
  let scorchMarks = [];
  let damageTexts = []; // Floating "-22" damage popups in Team Battle Mode
  let thrownBombs = []; // Arcing bombs thrown over the invisible center wall
  let barrierFlash = 0; // Shimmer flash when someone bumps the invisible center wall
  let hitstopTimer = 0;
  let sunsetMix = 0; // Smooth animated transition 0 (Night) <-> 1 (Golden Sunset/Sanj)

  // Team Battle Mode state (Saffron vs Cyan, 100% HP fighters)
  let battleMode = false;
  let battleActive = false;
  let battlePaused = false;
  let battleCountdownTimer = null;
  let battleElapsed = 0;
  // Best-of-3 Round Series state (first to 2 wins takes the match!)
  let saffronWins = 0;
  let cyanWins = 0;
  let matchRound = 1;
  let matchOver = false;
  let battlePlayerTeam = "saffron";
  let battleTeamSize = 1; // Simple 1 vs 1 default so it's immediately clear!
  let fighters = [];
  // Charge times scaled to damage: Rocket=5 shots then 10s reload, Bomb=3.5s, Big Bomb=8.5s
  const ROCKET_CLIP_MAX = 5;
  const ROCKET_RELOAD_TIME = 10.0;
  const WEAPON_COOLDOWNS = {
    rocket: 0.35,
    bomb: 3.5,
    bigbomb: 8.5,
  };
  // 2-Device Online / LAN Multiplayer State (SSE + POST via server.js)
  let onlineMode = false;
  let netCode = "";
  let netPlayerId = "";
  let netRole = ""; // "host" | "guest"
  let netEventSource = null;
  let netSyncTimer = 0;
  let netRoundId = 1;
  let lastSentNx = -1;
  let lastSentNy = -1;
  let lastSentMoving = false;
  let lastSentHp = 200;
  let moveInFlight = false;
  let autoRematchInterval = null;
  let battleEndShowTimer = null;
  let autoRematchSeconds = 0;

  let prevPlayerCdReady = { rocket: true, bomb: true, bigbomb: false };

  // Initialize hanging toran & fairy lights DOM elements
  function buildHeaderDecor() {
    const fairyEl = document.getElementById("fairyLights");
    const toranEl = document.getElementById("toranGarlands");
    const bulbColors = ["#FFD166", "#FF6B35", "#FF4D8D", "#4ECDC4", "#FFF3B0", "#A8FF78"];
    const bulbCount = Math.max(18, Math.floor(window.innerWidth / 44));
    fairyEl.innerHTML = "";
    for (let i = 0; i < bulbCount; i++) {
      const b = document.createElement("span");
      b.className = "fairy-bulb";
      const c = bulbColors[i % bulbColors.length];
      b.style.background = c;
      b.style.boxShadow = `0 0 10px ${c}, 0 0 18px ${c}`;
      b.style.animationDelay = `${(i * 0.17) % 1.8}s`;
      fairyEl.appendChild(b);
    }

    const swirlCount = Math.max(6, Math.ceil(window.innerWidth / 96));
    toranEl.innerHTML = "";
    for (let i = 0; i < swirlCount; i++) {
      const s = document.createElement("span");
      s.className = "toran-swirl";
      toranEl.appendChild(s);
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    horizonY = height * 0.66;
    rangoliX = width * 0.5;
    // Keep Rangoli & labels cleanly lifted above the compact bottom dock!
    rangoliY = horizonY + (height - horizonY) * 0.34;
    rangoliRadius = Math.max(52, Math.min(108, width * 0.1, (height - horizonY) * 0.38));
    window.familyMilan?.setLayout({ width, height, horizonY, rangoliX, rangoliY, rangoliR: rangoliRadius });

    buildHeaderDecor();
    buildStars();
    buildClouds();
    buildFireflies();
    buildSkyline();
    if (diyas.length === 0) {
      seedCourtyardScene();
      person.x = width * 0.44;
      person.y = horizonY + (height - horizonY) * 0.56;
    } else {
      repositionSeededDiyas();
      person.x = Math.max(40, Math.min(width - 40, person.x));
      person.y = clampGroundY(person.y);
    }
  }

  function buildStars() {
    stars = [];
    const starColors = ["255, 248, 224", "255, 228, 170", "210, 234, 255", "255, 214, 232"];
    const count = Math.min(210, Math.floor((width * horizonY) / 3100));
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * (horizonY - 24),
        r: Math.random() * 1.9 + 0.35,
        phase: Math.random() * Math.PI * 2,
        speed: 0.7 + Math.random() * 2.4,
        rgb: starColors[i % starColors.length],
        cross: Math.random() > 0.88,
      });
    }
  }

  function buildClouds() {
    clouds = [];
    const count = Math.max(5, Math.floor(width / 240));
    for (let i = 0; i < count; i++) {
      const puffs = [];
      const puffCount = 4 + Math.floor(Math.random() * 3);
      for (let p = 0; p < puffCount; p++) {
        puffs.push({
          ox: (p - (puffCount - 1) / 2) * (36 + Math.random() * 22),
          oy: (Math.random() - 0.5) * 18,
          r: 42 + Math.random() * 38,
        });
      }
      clouds.push({
        x: Math.random() * width,
        y: 68 + Math.random() * (horizonY * 0.48),
        vx: 4 + Math.random() * 8,
        puffs,
        alpha: 0.055 + Math.random() * 0.045,
      });
    }
  }

  function buildFireflies() {
    fireflies = [];
    const count = Math.min(28, Math.floor(width / 46));
    for (let i = 0; i < count; i++) {
      fireflies.push({
        x: Math.random() * width,
        y: horizonY - 20 + Math.random() * (height - horizonY) * 0.85,
        baseY: horizonY - 20 + Math.random() * (height - horizonY) * 0.85,
        vx: (Math.random() - 0.5) * 14,
        phase: Math.random() * Math.PI * 2,
        speed: 1.4 + Math.random() * 1.8,
        r: 1.2 + Math.random() * 1.4,
      });
    }
  }

  function buildSkyline() {
    // Distant misty royal palace layer (parallax depth)
    farBuildings = [];
    let fx = -20;
    while (fx < width + 60) {
      const fw = 76 + Math.random() * 94;
      const fh = 68 + Math.random() * 86;
      farBuildings.push({
        x: fx,
        w: fw,
        h: fh,
        hasDome: Math.random() > 0.32,
        hasMinaret: Math.random() > 0.55,
      });
      fx += fw - 10;
    }

    // Foreground crisp haveli / temple skyline with fairy lights & arched windows
    buildings = [];
    let x = -10;
    while (x < width + 40) {
      const w = 58 + Math.random() * 76;
      const h = 44 + Math.random() * 68;
      const hasDome = Math.random() > 0.42;
      const hasSpire = hasDome && Math.random() > 0.35;
      const hasBalcony = Math.random() > 0.45;
      const windows = [];
      const cols = Math.max(2, Math.floor(w / 22));
      const rows = Math.max(1, Math.floor(h / 24));
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (Math.random() > 0.3) {
            windows.push({
              rx: (c + 0.5) / cols,
              ry: 0.32 + (r / rows) * 0.5,
              lit: Math.random() > 0.2,
              tint: Math.random() > 0.78 ? "255, 168, 110" : "255, 208, 112",
            });
          }
        }
      }
      buildings.push({ x, w, h, hasDome, hasSpire, hasBalcony, windows });
      x += w - 4;
    }
  }

  function seedCourtyardScene() {
    diyas = [];
    // Graceful row of terracotta diyas along the courtyard terrace edge
    const edgeCount = Math.max(6, Math.min(12, Math.floor(width / 110)));
    for (let i = 0; i < edgeCount; i++) {
      const t = edgeCount === 1 ? 0.5 : i / (edgeCount - 1);
      diyas.push({
        x: width * (0.08 + t * 0.84),
        y: horizonY + 12 + Math.sin(t * Math.PI) * 6,
        lit: i === 0 || i === edgeCount - 1 || i === Math.floor(edgeCount / 2),
        phase: Math.random() * Math.PI * 2,
        seeded: true,
        seedIndex: i,
        seedGroup: "edge",
        seedTotal: edgeCount,
      });
    }

    // Ring of 6 diyas around the central rangoli
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
      diyas.push({
        x: rangoliX + Math.cos(angle) * (rangoliRadius * 1.18),
        y: rangoliY + Math.sin(angle) * (rangoliRadius * 0.44),
        lit: i % 2 === 0,
        phase: Math.random() * Math.PI * 2,
        seeded: true,
        seedIndex: i,
        seedGroup: "rangoli",
        seedTotal: 6,
      });
    }

    // Pre-placed unlit interactive courtyard crackers inviting user touch!
    kothis = [
      createKothiObj(width * 0.22, horizonY + (height - horizonY) * 0.34, false),
      createKothiObj(width * 0.78, horizonY + (height - horizonY) * 0.34, false),
    ];
    chakadis = [
      createChakadiObj(width * 0.34, horizonY + (height - horizonY) * 0.52, false),
    ];
    bombs = [
      createBombObj(width * 0.67, horizonY + (height - horizonY) * 0.54, false, false),
      createBombObj(width * 0.84, horizonY + (height - horizonY) * 0.6, false, true),
    ];
    ladis = [
      createLadiObj(width * 0.14, horizonY + (height - horizonY) * 0.58, false),
    ];
    skyshots = [
      createSkyShotObj(width * 0.5, horizonY + 26, false),
    ];
    lanterns = [
      createLanternObj(width * 0.16, height * 0.34),
      createLanternObj(width * 0.84, height * 0.28),
      createLanternObj(width * 0.68, height * 0.42),
    ];
  }

  function repositionSeededDiyas() {
    diyas.forEach((d) => {
      if (!d.seeded) return;
      if (d.seedGroup === "edge") {
        const t = d.seedTotal === 1 ? 0.5 : d.seedIndex / (d.seedTotal - 1);
        d.x = width * (0.08 + t * 0.84);
        d.y = horizonY + 12 + Math.sin(t * Math.PI) * 6;
      } else if (d.seedGroup === "rangoli") {
        const angle = (d.seedIndex / d.seedTotal) * Math.PI * 2 + Math.PI / 6;
        d.x = rangoliX + Math.cos(angle) * (rangoliRadius * 1.18);
        d.y = rangoliY + Math.sin(angle) * (rangoliRadius * 0.44);
      }
    });
  }

  function incrementLit(n = 1) {
    litCount += n;
    litCountEl.textContent = String(litCount);
  }

  function showToast(msg, duration = 3000) {
    hintToast.textContent = msg;
    hintToast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      hintToast.classList.add("hidden");
    }, duration);
  }

  const DIYA_PAINTS = [
    "#9B3D1F", // Classic terracotta clay
    "#D4A017", // Royal gold
    "#C1121F", // Crimson red
    "#008B8B", // Peacock teal
    "#C91870", // Festive magenta
    "#2D6A4F", // Emerald green
    "#6A0DAD", // Royal purple
  ];

  function randomPalette() {
    const custom = window.diwaliSettings && window.diwaliSettings.getPalette();
    if (custom) return custom;
    return PALETTES[Math.floor(Math.random() * PALETTES.length)];
  }

  function clampGroundY(y) {
    return Math.max(horizonY + 14, Math.min(height - 118, y));
  }

  // --- Entity factories ---
  function createKothiObj(x, y, lit = true, ownerTeam = null, ownerName = "", weaponIcon = "🎆") {
    return {
      x,
      y: clampGroundY(y),
      lit,
      age: 0,
      duration: 4.4,
      palette: randomPalette(),
      done: false,
      idleHint: !lit,
      scale: 0.95 + Math.random() * 0.16,
      ownerTeam,
      ownerName,
      weaponIcon,
    };
  }

  function createChakadiObj(x, y, lit = true, ownerTeam = null, ownerName = "", weaponIcon = "🌀") {
    return {
      x,
      y: clampGroundY(y),
      lit,
      age: 0,
      duration: 4.8,
      angle: Math.random() * Math.PI * 2,
      spinSpeed: 0,
      driftVx: (Math.random() - 0.5) * 18,
      driftVy: (Math.random() - 0.5) * 6,
      palette: randomPalette(),
      done: false,
      idleHint: !lit,
      ownerTeam,
      ownerName,
      weaponIcon,
    };
  }

  function createBombObj(x, y, lit = true, isBig = false, ownerTeam = null, ownerName = "", weaponIcon = "💣") {
    return {
      x,
      y: clampGroundY(y),
      lit,
      age: 0,
      fuseTime: isBig ? 2.2 : 1.05,
      isBig,
      done: false,
      idleHint: !lit,
      ownerTeam,
      ownerName,
      weaponIcon: isBig ? "💥" : weaponIcon,
    };
  }

  function createLadiObj(x, y, lit = true, ownerTeam = null, ownerName = "", weaponIcon = "🧨") {
    const count = 20;
    const crackers = [];
    for (let i = 0; i < count; i++) {
      const col = i % 2 === 0 ? -1 : 1;
      crackers.push({
        ox: col * (9 + Math.random() * 4) + (i - count / 2) * 3.6,
        oy: Math.sin(i * 0.7) * 5 + col * 3,
        rot: col * (0.28 + Math.random() * 0.25),
        popped: false,
      });
    }
    return {
      x: Math.max(70, Math.min(width - 70, x)),
      y: clampGroundY(y),
      lit,
      crackers,
      nextIndex: 0,
      popTimer: 0,
      done: false,
      idleHint: !lit,
      ownerTeam,
      ownerName,
      weaponIcon,
    };
  }

  function createLanternObj(x, y) {
    return {
      x,
      y,
      vy: -(24 + Math.random() * 20),
      swayAmp: 10 + Math.random() * 14,
      swayFreq: 0.7 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
      scale: 0.7 + Math.random() * 0.42,
      hue: Math.random() > 0.3 ? 32 : 12 + Math.random() * 28,
      baseX: x,
    };
  }

  function createSkyShotObj(x, y, lit = true) {
    return {
      x: Math.max(60, Math.min(width - 60, x)),
      y: clampGroundY(y),
      lit,
      totalShots: 7,
      shotsFired: 0,
      shotTimer: 0,
      done: false,
      idleHint: !lit,
    };
  }

  function spawnSkyLightning(x, y, color, spread = 240, branches = 2) {
    // Graceful, slow-growing shimmering light cracks (NOT harsh jagged lightning)
    const createCrack = (sx, sy, baseAngle, totalLen, depth = 0, delay = 0) => {
      const steps = depth === 0 ? 12 : 7;
      const stepLen = totalLen / steps;
      const points = [{ x: sx, y: sy }];
      let px = sx;
      let py = sy;
      let ang = baseAngle;
      for (let i = 1; i <= steps; i++) {
        // Gentle organic drifting curve like glowing filigree / silk crackle
        ang += (Math.random() - 0.5) * (depth === 0 ? 0.34 : 0.45);
        px += Math.cos(ang) * stepLen;
        py += Math.sin(ang) * stepLen * 0.65;
        points.push({ x: px, y: py });
        if (depth === 0 && i >= 3 && i <= steps - 2 && Math.random() > 0.58) {
          createCrack(
            px,
            py,
            ang + (Math.random() > 0.5 ? 1 : -1) * (0.45 + Math.random() * 0.4),
            totalLen * (0.36 + Math.random() * 0.22),
            1,
            delay + i * 0.08
          );
        }
      }
      const growDuration = depth === 0 ? 1.55 + Math.random() * 0.55 : 0.95 + Math.random() * 0.4;
      const fadeDuration = depth === 0 ? 1.35 + Math.random() * 0.45 : 0.85 + Math.random() * 0.3;
      lightningBolts.push({
        points,
        color,
        age: -delay,
        growDuration,
        fadeDuration,
        width: depth === 0 ? 2.4 : 1.35,
        sparkTimer: 0,
      });
    };

    for (let b = 0; b < branches; b++) {
      const angle = (b / branches) * Math.PI * 2 + (Math.random() - 0.5) * 0.55;
      createCrack(x, y, angle, spread * (0.72 + Math.random() * 0.35), 0, b * 0.14);
    }
  }

  function spawnRainbowWave(x, y, colors, climax = false) {
    // Slowly builds UP across the whole sky, holds warmly, then gently fades away
    rainbowWaves.push({
      x,
      y,
      colors,
      age: 0,
      fadeIn: climax ? 1.7 : 1.25,
      hold: climax ? 1.35 : 0.75,
      fadeOut: climax ? 2.1 : 1.45,
      maxAlpha: climax ? 0.2 : 0.14,
    });
  }

  function fireSkyShotShell(box, shotIndex) {
    const t = shotIndex / (box.totalShots - 1);
    const fanX = width * (0.12 + t * 0.76) + (Math.random() - 0.5) * 55;
    const isClimax = shotIndex === box.totalShots - 1;
    const targetY = isClimax ? height * 0.19 : height * (0.14 + Math.random() * 0.24);
    const pal = PALETTES[shotIndex % PALETTES.length];
    const duration = 0.58 + Math.random() * 0.14;

    rockets.push({
      x: box.x + (t - 0.5) * 28,
      y: box.y - 18,
      vx: (fanX - box.x) / duration,
      vy: (targetY - (box.y - 18)) / duration,
      age: 0,
      duration,
      wobblePhase: Math.random() * Math.PI * 2,
      palette: pal,
      pattern: isClimax ? "double" : ["chrysanthemum", "willow", "palm", "double"][shotIndex % 4],
      isSkyShot: true,
      climax: isClimax,
    });

    // Brief fiery flash out of the SkyShot box tube
    addBurstLight(box.x, box.y - 24, 240, pal[1], 0.44, 0.24);
    addGroundGlow(box.x, box.y + 4, 340, pal[1], 0.42, 0.28);
    audio.playSkyShotLaunch();
    incrementLit(1);
  }

  function spawnTextFirework(text, originX, originY, subText = "") {
    // Keep HAPPY DIWALI slightly left & bounded so it NEVER overlaps the golden moon!
    const targetY = Math.max(114, Math.min(horizonY * 0.36, originY));
    const maxW = Math.min(width * 0.72, 780);
    const centerX = Math.min(width * 0.45, width - maxW * 0.5 - 95);
    const fontSize = Math.max(34, Math.min(90, Math.floor(maxW / 8.2)));

    const off = document.createElement("canvas");
    off.width = Math.ceil(maxW);
    off.height = Math.ceil(fontSize * (subText ? 2.75 : 1.9));
    const octx = off.getContext("2d");

    octx.fillStyle = "#FFFFFF";
    octx.textAlign = "center";
    octx.textBaseline = "middle";
    octx.font = `900 ${fontSize}px 'Cinzel Decorative', 'Outfit', sans-serif`;
    octx.fillText(text, off.width / 2, subText ? fontSize * 0.92 : off.height / 2);

    if (subText) {
      const subSize = Math.max(26, Math.min(62, Math.floor(fontSize * 0.68)));
      octx.font = `800 ${subSize}px 'Noto Sans Gujarati', 'Outfit', sans-serif`;
      octx.fillText(subText.toUpperCase(), off.width / 2, fontSize * 1.98);
    }

    const img = octx.getImageData(0, 0, off.width, off.height).data;
    const step = fontSize >= 72 ? 5 : 4;
    const colors = ["#FFF8D6", "#FFD166", "#FF9F1C", "#FF4D8D", "#4ECDC4", "#FFFFFF"];
    const baseLeft = Math.max(18, centerX - off.width / 2);
    const baseTop = targetY - off.height / 2;

    // Limit particle count gracefully on huge monitors for silky 60fps
    const candidates = [];
    for (let y = 0; y < off.height; y += step) {
      for (let x = 0; x < off.width; x += step) {
        const alpha = img[(y * off.width + x) * 4 + 3];
        if (alpha > 150) {
          candidates.push({ tx: baseLeft + x, ty: baseTop + y, nx: x / off.width });
        }
      }
    }

    const stride = candidates.length > 1050 ? Math.ceil(candidates.length / 1050) : 1;
    for (let i = 0; i < candidates.length; i += stride) {
      const c = candidates[i];
      const color = c.nx < 0.48
        ? (i % 3 === 0 ? "#FFFFFF" : i % 2 === 0 ? "#FFD166" : "#FF9F1C")
        : colors[Math.floor(c.nx * colors.length) % colors.length];
      textSparks.push({
        x: originX + (Math.random() - 0.5) * 18,
        y: originY + (Math.random() - 0.5) * 18,
        tx: c.tx,
        ty: c.ty,
        vx: 0,
        vy: 0,
        color,
        size: fontSize >= 72 ? 2.6 : 2.1,
        age: 0,
        formTime: 0.65 + Math.random() * 0.35,
        holdTime: 3.1 + Math.random() * 0.55,
        fallTime: 1.5 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
      });
    }

    // Soft wide warm glow right behind the HAPPY DIWALI letters
    addBurstLight(width / 2, targetY, Math.max(width * 0.68, 560), "#FFD166", 0.34, 4.4);
    addBurstLight(width / 2, targetY, Math.max(width * 0.45, 380), "#FF4D8D", 0.18, 4.0);
  }

  function explodeSkyShotPanorama(x, y, pal, climax = false) {
    const rainbow = ["#FF4D8D", "#FFD166", "#4ECDC4", "#C77DFF", "#70E000", "#FF6B35", "#FFF3B0"];
    const maxSpan = Math.max(width, height);

    if (enteredFestival) audio.playSkyShotBurst(climax);
    shakeMag = Math.max(shakeMag, climax ? 3.5 : 1.8);

    // Slowly crack open with glowing multicolor threads & gently bloom light across the WHOLE sky!
    spawnRainbowWave(x, y, rainbow, climax);
    spawnSkyLightning(x, y, pal[1], maxSpan * (climax ? 0.42 : 0.28), climax ? 7 : 4);
    spawnSkyLightning(x, y, pal[2] || "#4ECDC4", maxSpan * (climax ? 0.34 : 0.22), climax ? 4 : 3);

    // Spell "HAPPY DIWALI" in glittering firework sparks on the SkyShot climax blast!
    if (climax) {
      spawnTextFirework("HAPPY DIWALI", x, y);
      showToast("✨ HAPPY DIWALI!! ✨", 4200);
    }

    // Gentle gradual ground reflection glow
    addGroundGlow(x, horizonY + 28, Math.max(width * 0.9, 920), pal[1], climax ? 0.28 : 0.2, climax ? 3.2 : 2.2);

    addShockwave(x, y, climax ? 380 : 250, pal[0], 3.2, 1.35);
    addShockwave(x, y, climax ? 260 : 175, pal[1], 2.2, 1.05);
    addSmoke(x, y, 36, (Math.random() - 0.5) * 14, -10, 0.1);

    // Destroy any fanas caught in the SkyShot bloom!
    destroyLanternsNear(x, y, climax ? 210 : 165);

    // Dreamy, slowly expanding multi-colored glowing burst covering the sky
    const count = climax ? 165 : 115;
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = climax
        ? 90 + Math.random() * 310
        : 80 + Math.random() * 245;
      const c = rainbow[i % rainbow.length];
      addParticle({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        color: c,
        size: climax ? 2.8 + Math.random() * 2.2 : 2.3 + Math.random() * 2.0,
        life: climax ? 2.6 + Math.random() * 1.4 : 1.9 + Math.random() * 1.1,
        gravity: 48,
        drag: 0.978,
        shape: i % 3 === 0 ? "star" : "circle",
        twinkle: true,
      });
    }

    // Soft glowing inner crown ring slowly drifting outward
    const ringCount = climax ? 48 : 32;
    for (let i = 0; i < ringCount; i++) {
      const a = (i / ringCount) * Math.PI * 2;
      const spd = climax ? 165 + Math.random() * 26 : 120 + Math.random() * 20;
      addParticle({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        color: i % 2 === 0 ? "#FFF8D6" : pal[1],
        size: 2.8,
        life: 1.9 + Math.random() * 0.65,
        gravity: 36,
        drag: 0.98,
        shape: "star",
        twinkle: true,
      });
    }
  }

  function igniteSkyShot(ss) {
    if (ss.lit) return;
    ss.lit = true;
    ss.idleHint = false;
    ss.shotsFired = 0;
    ss.shotTimer = 0;
    window.diwaliStudio?.recordEvent("skyshots", 1);
    showToast("🌈 સ્કાય શૉટ શરૂ! • Whole-sky multicolor show!", 3800);
  }

  // --- Particle helpers ---
  function addParticle(opts) {
    if (particles.length > 1800) return;
    particles.push({
      x: opts.x,
      y: opts.y,
      vx: opts.vx || 0,
      vy: opts.vy || 0,
      life: opts.life || 1,
      maxLife: opts.life || 1,
      size: opts.size || 2.5,
      color: opts.color || "#FFD166",
      gravity: opts.gravity !== undefined ? opts.gravity : 140,
      drag: opts.drag !== undefined ? opts.drag : 0.985,
      shape: opts.shape || "circle", // circle | star | streak
      twinkle: Boolean(opts.twinkle),
      groundBounce: Boolean(opts.groundBounce),
      prevX: opts.x,
      prevY: opts.y,
    });
  }

  function addGroundGlow(x, y, radius, color, alpha, life = 0.25) {
    if (groundGlows.length > 14) groundGlows.shift();
    groundGlows.push({ x, y, radius, color, alpha: Math.min(0.42, alpha), life, maxLife: life });
  }

  function addBurstLight(x, y, radius, color, alpha = 0.65, life = 0.65) {
    // Hard cap on concurrent light blooms so many fireworks never wash the screen white!
    if (burstLights.length > 10) burstLights.shift();
    burstLights.push({ x, y, radius, color, alpha: Math.min(0.28, alpha), life, maxLife: life });
  }

  function triggerSkyWash(x, y, intensity, rgbString) {
    const capped = Math.min(0.32, intensity * 0.62);
    if (capped >= skyFlash) {
      skyFlash = capped;
      skyFlashColor = rgbString;
      skyFlashX = x;
      skyFlashY = y;
    }
  }

  function hexToRgbString(hex) {
    if (!hex || !hex.startsWith("#")) return "255, 209, 102";
    const h = hex.replace("#", "");
    const n = parseInt(h, 16);
    return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
  }

  function destroyLantern(ln) {
    const cx = ln.x;
    const cy = ln.y;
    audio.playLanternDestroy();

    // Wide softer golden-orange spread when fanas bursts!
    addBurstLight(cx, cy, 580 * ln.scale, "#FF9F1C", 0.5, 1.05);
    addBurstLight(cx, cy, 290 * ln.scale, "#FFF8D6", 0.62, 0.48);
    addGroundGlow(cx, horizonY + 24, 520 * ln.scale, "#FF9F1C", 0.25, 0.9);
    addShockwave(cx, cy, 155 * ln.scale, "#FFD166", 4, 0.55);
    addSmoke(cx, cy, 28 * ln.scale, (Math.random() - 0.5) * 22, -28, 0.28);
    triggerSkyWash(cx, cy, 0.34, "255, 165, 70");

    // Burning sparks & glowing embers spreading wider outward
    const emberColors = ["#FFFFFF", "#FFF3B0", "#FF9F1C", "#FF5400", "#E63946"];
    for (let i = 0; i < 48; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 75 + Math.random() * 290;
      addParticle({
        x: cx + (Math.random() - 0.5) * 18 * ln.scale,
        y: cy + (Math.random() - 0.5) * 20 * ln.scale,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 24,
        color: emberColors[i % emberColors.length],
        size: 2.2 + Math.random() * 2.6,
        life: 0.8 + Math.random() * 0.95,
        gravity: 110,
        drag: 0.968,
        shape: i % 3 === 0 ? "star" : "streak",
        twinkle: true,
      });
    }

    // Torn glowing paper lantern shreds fluttering wider down
    const shredColors = [
      `hsl(${ln.hue}, 95%, 58%)`,
      `hsl(${ln.hue - 12}, 88%, 45%)`,
      "#3A1C1A",
      "#FFD166",
    ];
    for (let i = 0; i < 22; i++) {
      confetti.push({
        x: cx + (Math.random() - 0.5) * 22 * ln.scale,
        y: cy + (Math.random() - 0.5) * 26 * ln.scale,
        vx: (Math.random() - 0.5) * 285,
        vy: -95 - Math.random() * 165,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 16,
        w: 8 + Math.random() * 9,
        h: 5 + Math.random() * 7,
        color: shredColors[i % shredColors.length],
        life: 1.7 + Math.random() * 1.1,
      });
    }
  }

  function destroyLanternsNear(x, y, blastRadius) {
    let hitCount = 0;
    for (let i = lanterns.length - 1; i >= 0; i--) {
      const ln = lanterns[i];
      const dist = Math.hypot(ln.x - x, ln.y - y);
      if (dist <= blastRadius + 24 * ln.scale) {
        destroyLantern(ln);
        lanterns.splice(i, 1);
        hitCount++;
      }
    }
    if (hitCount > 0 && enteredFestival) {
      incrementLit(hitCount);
      window.diwaliStudio?.recordEvent("lanternsHit", hitCount);
      showToast(
        hitCount === 1
          ? "🔥 રોકેટથી ફાનસ ફૂટી ગયું! • Sky lantern destroyed!"
          : `🔥 ${hitCount} ફાનસ ફૂટી ગયા! • ${hitCount} lanterns destroyed!`,
        3000
      );
    }
  }

  function addShockwave(x, y, maxRadius, color, lineWidth = 4, life = 0.55) {
    shockwaves.push({ x, y, r: 6, maxRadius, color, lineWidth, life, maxLife: life });
  }

  function addSmoke(x, y, size = 18, vx = 0, vy = -18, alpha = 0.22) {
    if (smokePuffs.length > 160) return;
    smokePuffs.push({ x, y, vx, vy, size, life: 1.5 + Math.random() * 1.1, maxLife: 2.5, alpha });
  }

  // --- Actions & Explosions ---
  function launchRocket(startX, startY, targetX, targetY, ownerTeam = null, combatRocket = false, ownerName = "") {
    const sx = startX !== undefined ? startX : width * (0.2 + Math.random() * 0.6);
    const sy = startY !== undefined ? startY : horizonY + 12;
    const tx = targetX !== undefined ? targetX : sx + (Math.random() - 0.5) * 160;
    const ty = combatRocket
      ? clampGroundY(targetY)
      : targetY !== undefined
        ? Math.min(targetY, horizonY - 45)
        : 70 + Math.random() * (horizonY * 0.55);

    const dx = tx - sx;
    const dy = ty - sy;
    const dist = Math.hypot(dx, dy);
    const duration = combatRocket
      ? Math.max(0.55, Math.min(0.95, dist / 410))
      : Math.max(0.45, Math.min(0.95, dist / 620));

    rockets.push({
      x: sx,
      y: sy,
      vx: dx / duration,
      vy: dy / duration,
      age: 0,
      duration,
      wobblePhase: Math.random() * Math.PI * 2,
      palette: ownerTeam === "cyan" ? ["#E0FBFC", "#4ECDC4", "#00B4D8", "#FFF3B0"] : ownerTeam === "saffron" ? ["#FFF3B0", "#FF9F1C", "#FF6B35", "#FFD166"] : randomPalette(),
      pattern: ["chrysanthemum", "willow", "ring", "palm", "double"][Math.floor(Math.random() * 5)],
      ownerTeam,
      ownerName,
      weaponIcon: "🚀",
      combatRocket,
    });

    if (enteredFestival) {
      audio.playRocketLaunch();
      incrementLit(1);
      window.diwaliStudio?.recordEvent("rockets", 1);
    }
  }

  // Clear crisp kill-feed entry so it's 100% obvious who knocked out whom!
  function addKillFeed(attackerName, attackerTeam, victimName, victimTeam, weaponIcon = "💥") {
    if (!killFeed) return;
    const row = document.createElement("div");
    row.className = "kill-item";
    const atkCls = attackerTeam === "cyan" ? "name-cyan" : "name-saffron";
    const vicCls = victimTeam === "cyan" ? "name-cyan" : "name-saffron";
    const atkLabel = attackerName || (attackerTeam === "cyan" ? "BLUE" : "ORANGE");
    row.innerHTML = `<span class="${atkCls}">${atkLabel}</span><span class="kill-arrow">${weaponIcon} KO</span><span class="${vicCls}">${victimName}</span>`;
    killFeed.prepend(row);
    while (killFeed.children.length > 3) {
      killFeed.removeChild(killFeed.lastChild);
    }
    setTimeout(() => {
      if (row.parentNode) row.parentNode.removeChild(row);
    }, 5500);
  }

  // --- Player Level Up & Rank System (persistent localStorage profile) ---
  const PROFILE_LS_KEY = "diwali_battle_profile_v1";
  const RANK_TABLE = [
    { level: 1, minWins: 0, rank: "Beginner", icon: "🌱" },
    { level: 2, minWins: 2, rank: "Beginner", icon: "🌱" },
    { level: 3, minWins: 4, rank: "Bronze", icon: "🥉" },
    { level: 4, minWins: 6, rank: "Bronze", icon: "🥉" },
    { level: 5, minWins: 8, rank: "Silver", icon: "🥈" },
    { level: 6, minWins: 10, rank: "Silver", icon: "🥈" },
    { level: 7, minWins: 12, rank: "Gold", icon: "🥇" },
    { level: 8, minWins: 14, rank: "Gold", icon: "🥇" },
    { level: 9, minWins: 16, rank: "Champion", icon: "🏆" },
  ];
  function loadBattleProfile() {
    try {
      const raw = JSON.parse(localStorage.getItem(PROFILE_LS_KEY) || "{}");
      return {
        wins: Math.max(0, Number(raw.wins) || 0),
        losses: Math.max(0, Number(raw.losses) || 0),
        streak: Math.max(0, Number(raw.streak) || 0),
      };
    } catch {
      return { wins: 0, losses: 0, streak: 0 };
    }
  }
  let battleProfile = loadBattleProfile();
  function saveBattleProfile() {
    try {
      localStorage.setItem(PROFILE_LS_KEY, JSON.stringify(battleProfile));
    } catch {}
  }
  function getRankInfo(wins) {
    let cur = RANK_TABLE[0];
    for (let i = 0; i < RANK_TABLE.length; i++) {
      if (wins >= RANK_TABLE[i].minWins) cur = RANK_TABLE[i];
    }
    const isMax = cur.level >= RANK_TABLE[RANK_TABLE.length - 1].level;
    const progress = isMax ? 2 : Math.max(0, wins - cur.minWins);
    const needed = isMax ? 0 : Math.max(0, 2 - progress);
    return {
      level: cur.level,
      rank: cur.rank,
      icon: cur.icon,
      isMax,
      progress,
      needed,
      pct: isMax ? 100 : Math.round((progress / 2) * 100),
    };
  }
  // Level-Up Arena Decorations unlocked automatically as the player levels up!
  const ARENA_DECORATIONS = [
    { level: 1, icon: "🪔", name: "Base Lamps" },
    { level: 2, icon: "🎊", name: "Side Torans" },
    { level: 3, icon: "🏮", name: "Kandils" },
    { level: 4, icon: "🌸", name: "Petal Shower" },
    { level: 5, icon: "✨", name: "Rangoli Halo" },
    { level: 6, icon: "🎆", name: "Sparklers" },
    { level: 7, icon: "👑", name: "Sky Canopy" },
    { level: 8, icon: "🦚", name: "Royal Glow" },
    { level: 9, icon: "🏆", name: "Champion Crown" },
  ];
  // One clean standalone theme per map per level — NO sub-options to pick inside each place!
  function getArenaLevel() {
    return getRankInfo(battleProfile.wins).level;
  }

  function renderPlayerProfile() {
    const tr = (k, fb) => (typeof window.diwaliT === "function" ? window.diwaliT(k) : fb);
    const info = getRankInfo(battleProfile.wins);
    const activeLv = info.level;
    const pName = customPlayerName || "YOU";
    if (profPlayerName) profPlayerName.textContent = `🏆 ${tr("profPlayer", "Player")}: ${pName}`;
    if (profLevelBadge) profLevelBadge.textContent = `⭐ ${tr("profLevel", "Level")} ${info.level}`;
    if (profRankBadge) profRankBadge.textContent = `${info.icon} ${tr("profRank", "Rank")}: ${info.rank}`;
    if (profStreakText) profStreakText.textContent = `🔥 ${tr("profStreak", "Streak")}: ${battleProfile.streak}`;
    if (profProgressCount) {
      profProgressCount.textContent = info.isMax
        ? tr("profMaxRank", "MAX RANK")
        : `${info.progress}/2`;
    }
    if (profProgressFill) profProgressFill.style.width = `${info.pct}%`;
    if (profTotalWins) profTotalWins.textContent = `${tr("profWins", "Matches Won")}: ${battleProfile.wins}`;
    if (profNextLevel) {
      profNextLevel.textContent = info.isMax
        ? tr("profMaxTitle", "👑 Ultimate Champion!")
        : `${tr("profNext", "Next Level")}: ${info.needed} ${tr("profMoreWin", "more win")}`;
    }
    const currentTheme = window.arenaThemes?.getLevel(battleArena, activeLv);
    const title = document.getElementById("arenaDecorTitle");
    if (title && currentTheme) {
      const localizedTitle =
        battleArena === "village"
          ? tr("arenaVillage", currentTheme.title)
          : battleArena === "riverfront"
            ? tr("arenaRiverfront", currentTheme.title)
            : tr("arenaPalace", currentTheme.title);
      title.textContent = `✨ ${localizedTitle} · Lv.${activeLv} ${tr("profAutoTheme", "Auto Theme")}`;
    }
    const next = info.isMax ? null : window.arenaThemes?.getLevel(battleArena, info.level + 1);
    const preview = document.getElementById("arenaThemePreview");
    if (preview && currentTheme) {
      preview.textContent = `${currentTheme.icon} ${currentTheme.name} — ${currentTheme.description}`;
    }
    if (arenaLevelStatus && currentTheme) {
      arenaLevelStatus.innerHTML =
        `<span><strong>${currentTheme.icon} Lv.${activeLv} ${currentTheme.name}</strong>${next ? ` <span class="als-next">• Next: Lv.${info.level + 1} ${next.icon} ${next.name}</span>` : ` <span class="als-next">• ${tr("profMaxTheme", "🏆 Max Theme!")}</span>`}</span>`;
    }
  }
  window.onDiwaliLangChange = () => renderPlayerProfile();

  // --- Team Battle Helpers (100% Health, Teams, Damage & AI) ---
  function createFighter(team, isPlayer, x, y, index) {
    const isEnemy = team !== battlePlayerTeam;
    const myRank = getRankInfo(battleProfile.wins);
    const readableName = isPlayer
      ? (customPlayerName || "YOU")
      : isEnemy
        ? (onlineMode ? "Opponent" : `Bot ${index + 1}`)
        : `Ally ${index}`;
    return {
      id: `${team}-${index}`,
      team, // "saffron" (ORANGE) | "cyan" (BLUE)
      isPlayer,
      gender: isPlayer ? battlePlayerChar : (index % 2 === 1 ? "girl" : "boy"),
      level: isPlayer ? myRank.level : 1,
      name: readableName,
      x,
      y: clampGroundY(y),
      facing: team === "saffron" ? 1 : -1,
      hp: 200,
      maxHp: 200,
      displayHp: 200,
      dead: false,
      koByText: "",
      moving: false,
      walkPhase: Math.random() * Math.PI * 2,
      lightAnim: 0,
      burnTimer: 0,
      burnCooldown: 0,
      sootTimer: 0,
      slowTimer: 0, // cannot run quickly right after being hit by a bomb/rocket!
      aiAttackCd: 1.0 + Math.random() * 1.4,
      aiMoveTimer: 0,
      aiTargetX: x,
      aiTargetY: y,
      // Per-fighter weapon charge timers & 5-rocket magazine
      cdRocket: 0,
      rocketsLeft: ROCKET_CLIP_MAX,
      rocketReloadTimer: 0,
      cdBomb: 0,
      cdBigBomb: 4.0, // starts half-charging so match doesn't end instantly!
      knockVx: 0,
      knockZ: 0,
      knockVz: 0,
      knockSpin: 0,
      knockAngle: 0,
      ghostY: 0,
    };
  }

  function sendNet(payload) {
    if (!onlineMode || !netCode || !netPlayerId) return Promise.resolve();
    return fetch("/api/room/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: netCode, playerId: netPlayerId, payload: { ...payload, roundId: netRoundId } }),
    }).catch(() => {});
  }

  function disconnectOnline() {
    window.roomVoiceChat?.stop();
    if (netEventSource) {
      netEventSource.close();
      netEventSource = null;
    }
    onlineMode = false;
    netCode = "";
    netPlayerId = "";
    netRole = "";
    roomCodeBox.classList.add("hidden-pane");
    roomStatus.textContent = "Both devices must be on the same Wi-Fi!";
  }

  function connectRoomStream(code, playerId, myTeam, role = "host") {
    if (netEventSource) netEventSource.close();
    onlineMode = true;
    netCode = code;
    netPlayerId = playerId;
    netRole = role;
    netRoundId = 1;
    battlePlayerTeam = myTeam;
    battleTeamSize = 1;

    netEventSource = new EventSource(`/api/room/stream?code=${encodeURIComponent(code)}&playerId=${encodeURIComponent(playerId)}`);
    netEventSource.onmessage = (e) => {
      let msg;
      try {
        msg = JSON.parse(e.data);
      } catch {
        return;
      }
      if (msg.type === "waiting") {
        roomStatus.textContent = "Waiting for 2nd device to join...";
      } else if (msg.type === "ready") {
        roomStatus.textContent = "Connected! Starting Best-of-3 match...";
        netRoundId = 1;
        startTeamBattle(true, true);
        window.roomVoiceChat?.start({
          role: netRole,
          sendNet,
          onToast: (txt, ms) => showToast(txt, ms || 2400),
        });
      } else if (msg.type === "rtc" && onlineMode) {
        window.roomVoiceChat?.handleSignal(msg);
      } else if (msg.type === "rematch") {
        // Sync both devices to the exact same new round ID & fresh 200 HP!
        if (typeof msg.roundId === "number") netRoundId = msg.roundId;
        else netRoundId++;
        if (typeof msg.saffronWins === "number") saffronWins = msg.saffronWins;
        if (typeof msg.cyanWins === "number") cyanWins = msg.cyanWins;
        if (typeof msg.matchRound === "number") matchRound = msg.matchRound;
        matchOver = Boolean(msg.resetSeries) ? false : matchOver;
        clearAutoRematch();
        startTeamBattle(true, Boolean(msg.resetSeries));
      } else if (msg.type === "move" && onlineMode) {
        if (typeof msg.roundId === "number" && msg.roundId !== netRoundId) return;
        const opp = fighters.find((f) => !f.isPlayer);
        if (opp) {
          opp.remoteTargetX = Math.max(44, Math.min(width - 44, msg.nx * width));
          opp.remoteTargetY = clampGroundY(horizonY + msg.ny * (height - horizonY));
          opp.facing = msg.facing || opp.facing;
          opp.moving = Boolean(msg.moving);
          if (typeof msg.name === "string" && msg.name.trim()) opp.name = msg.name.trim().slice(0, 14);
          if (typeof msg.level === "number" && msg.level >= 1) opp.level = Math.min(99, Math.round(msg.level));
          if (msg.gender === "girl" || msg.gender === "boy") opp.gender = msg.gender;
          // Keep opponent HP strictly synced to the opponent's authoritative value!
          if (typeof msg.hp === "number" && !opp.dead && msg.hp < opp.hp) {
            opp.hp = Math.max(0, msg.hp);
            updateBattleScoreboard();
            if (opp.hp <= 0) {
              opp.dead = true;
              opp.ghostY = 0;
              audio.playDeathVoice();
              updateBattleScoreboard();
            }
          }
        }
      } else if (msg.type === "hp" && onlineMode) {
        if (typeof msg.roundId === "number" && msg.roundId !== netRoundId) return;
        const opp = fighters.find((f) => !f.isPlayer);
        if (opp && typeof msg.hp === "number") {
          const prevHp = opp.hp;
          opp.hp = Math.max(0, msg.hp);
          updateBattleScoreboard();
          if (opp.hp < prevHp && msg.dmg) {
            opp.burnTimer = 0.42;
            opp.sootTimer = 3.0;
            addDamagePopup(opp.x, opp.y - 68, `-${msg.dmg}`, msg.dmg >= 45 ? "#FFEA00" : msg.dmg >= 22 ? "#FF6B35" : "#FF4D6D");
          }
          if ((msg.dead || opp.hp <= 0) && !opp.dead) {
            opp.dead = true;
            opp.hp = 0;
            opp.ghostY = 0;
            opp.koByText = msg.koByText || opp.koByText;
            addKillFeed(
              msg.attackerName || "YOU",
              msg.attackerTeam || battlePlayerTeam,
              opp.name,
              opp.team,
              msg.weaponIcon || "💥"
            );
            audio.playCartoonKO();
            audio.playDeathVoice();
            updateBattleScoreboard();
          }
        }
      } else if (msg.type === "fire" && onlineMode) {
        if (typeof msg.roundId === "number" && msg.roundId !== netRoundId) return;
        const opp = fighters.find((f) => !f.isPlayer);
        if (opp && !opp.dead) {
          const tx = Math.max(52, Math.min(width - 52, msg.ntx * width));
          const ty = clampGroundY(horizonY + msg.nty * (height - horizonY));
          fighterThrowCracker(opp, msg.item, tx, ty, true);
        }
      } else if (msg.type === "peer_left" && onlineMode) {
        showToast("Opponent disconnected!", 3500);
        battleActive = false;
        roomStatus.textContent = "Other device left the room.";
        disconnectOnline();
        exitTeamBattle();
      }
    };
    netEventSource.onerror = () => {
      if (onlineMode && roomStatus) {
        roomStatus.textContent = "Connection interrupted — make sure server.js is running!";
      }
    };
  }

  async function hostOnlineRoom() {
    roomStatus.textContent = "Creating room...";
    try {
      const res = await fetch("/api/room/create", { method: "POST" });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || "Could not create room");
      roomCodeValue.textContent = data.code;
      const urlText = data.joinUrls && data.joinUrls.length > 0
        ? `Open on 2nd device: ${data.joinUrls[0]}`
        : `Run server.js on Wi-Fi and open this PC's IP:${location.port}`;
      roomUrlHint.textContent = urlText;
      roomCodeBox.classList.remove("hidden-pane");
      connectRoomStream(data.code, data.playerId, "saffron", "host");
    } catch {
      roomStatus.textContent = "Start server.js first to enable 2-device play!";
    }
  }

  async function joinOnlineRoom() {
    const code = (joinCodeInput.value || "").trim();
    if (!/^\d{4}$/.test(code)) {
      roomStatus.textContent = "Enter the 4-digit room code!";
      return;
    }
    roomStatus.textContent = "Joining room...";
    try {
      const res = await fetch("/api/room/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!data.ok) {
        roomStatus.textContent = data.error || "Room not found!";
        return;
      }
      connectRoomStream(data.code, data.playerId, "cyan", "guest");
    } catch {
      roomStatus.textContent = "Could not connect to server!";
    }
  }

  function clearAutoRematch() {
    if (battleEndShowTimer) {
      clearTimeout(battleEndShowTimer);
      battleEndShowTimer = null;
    }
    if (autoRematchInterval) {
      clearInterval(autoRematchInterval);
      autoRematchInterval = null;
    }
    autoRematchSeconds = 0;
    if (autoRestartText) autoRestartText.textContent = "";
  }

  function startAutoRematchCountdown() {
    clearAutoRematch();
    autoRematchSeconds = 5;
    if (autoRestartText) {
      autoRestartText.textContent = `New game starts in ${autoRematchSeconds}s...`;
    }
    autoRematchInterval = setInterval(() => {
      if (!battleMode) {
        clearAutoRematch();
        return;
      }
      autoRematchSeconds--;
      if (autoRematchSeconds <= 0) {
        clearAutoRematch();
        if (onlineMode) {
          // Host triggers synchronized start for BOTH devices on exact same roundId!
          if (netRole === "host") {
            netRoundId++;
            sendNet({
              type: "rematch",
              roundId: netRoundId,
              resetSeries: false,
              saffronWins,
              cyanWins,
              matchRound,
            });
            startTeamBattle(true, false);
          } else {
            if (autoRestartText) autoRestartText.textContent = "Starting next round...";
            battleEndShowTimer = setTimeout(() => {
              if (battleMode && !battleActive && onlineMode && !matchOver) {
                netRoundId++;
                startTeamBattle(true, false);
              }
            }, 900);
          }
        } else {
          startTeamBattle(false, false);
        }
      } else if (autoRestartText) {
        autoRestartText.textContent = `New game starts in ${autoRematchSeconds}s...`;
      }
    }, 1000);
  }

  function formatClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const mm = String(Math.floor(s / 60)).padStart(2, "0");
    const ss = String(s % 60).padStart(2, "0");
    return `${mm}:${ss}`;
  }

  function clearBattleCountdown() {
    if (battleCountdownTimer) {
      clearInterval(battleCountdownTimer);
      battleCountdownTimer = null;
    }
    battleCountdownEl?.classList.add("hidden");
  }

  function startBattleCountdown() {
    clearBattleCountdown();
    battleActive = false;
    let step = 3;
    if (battleCountdownEl) {
      battleCountdownEl.textContent = "3";
      battleCountdownEl.classList.remove("hidden");
    }
    battleCountdownTimer = setInterval(() => {
      if (!battleMode) {
        clearBattleCountdown();
        return;
      }
      step--;
      if (step > 0) {
        if (battleCountdownEl) {
          battleCountdownEl.textContent = String(step);
          battleCountdownEl.style.animation = "none";
          void battleCountdownEl.offsetWidth;
          battleCountdownEl.style.animation = "";
        }
        audio.playSparkleTick();
      } else if (step === 0) {
        if (battleCountdownEl) battleCountdownEl.textContent = "GO! 🚀";
        audio.playEnterChime();
        battleActive = true;
      } else {
        clearBattleCountdown();
      }
    }, 800);
  }

  function spawnVictoryConfetti() {
    const colors = ["#FFD166", "#FF4D8D", "#4ECDC4", "#FF9F1C", "#70E000", "#FFFFFF"];
    for (let i = 0; i < 90; i++) {
      confetti.push({
        x: Math.random() * width,
        y: -10 - Math.random() * 140,
        vx: (Math.random() - 0.5) * 140,
        vy: 110 + Math.random() * 180,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 12,
        w: 8 + Math.random() * 6,
        h: 4 + Math.random() * 4,
        color: colors[i % colors.length],
        life: 3.4 + Math.random() * 1.4,
      });
    }
  }

  function updateSeriesUI() {
    if (seriesScoreEl) seriesScoreEl.textContent = `${saffronWins} - ${cyanWins}`;
    if (roundLabelEl) {
      const isFinal = saffronWins === 1 && cyanWins === 1;
      roundLabelEl.textContent = isFinal ? "FINAL R3" : `R${Math.min(3, matchRound)}`;
      roundLabelEl.classList.toggle("final", isFinal);
    }
  }

  function startTeamBattle(isOnlineMatch = false, resetSeries = false) {
    window.familyMilan?.stop();
    clearAutoRematch();
    clearBattleCountdown();
    battlePaused = false;
    battleElapsed = 0;
    if (resetSeries || matchOver) {
      saffronWins = 0;
      cyanWins = 0;
      matchRound = 1;
      matchOver = false;
    }
    updateSeriesUI();
    if (matchClockEl) matchClockEl.textContent = "00:00";
    battlePauseOverlay?.classList.add("hidden");
    if (!isOnlineMatch && onlineMode) disconnectOnline();
    battleMode = true;
    battleActive = false;
    personMode = false;
    personModeBtn?.classList.remove("active");
    personModeBtn?.setAttribute("aria-pressed", "false");
    battleModeBtn.classList.add("active");
    battleModeBtn.setAttribute("aria-pressed", "true");
    charPicker?.classList.add("hidden");
    personControls.classList.remove("hidden");
    battleSetupOverlay.classList.add("hidden");
    battleHelpOverlay?.classList.add("hidden");
    battleEndOverlay.classList.add("hidden");
    levelUpBanner?.classList.add("hidden-pane");
    koOverlay.classList.add("hidden");
    battleScoreboard.classList.remove("hidden");
    document.body.classList.add("in-battle");
    document.getElementById("colorBar")?.classList.add("hidden");
    crackerDock.classList.add("battle-lock");
    if (!["rocket", "bomb", "bigbomb"].includes(selectedItem)) {
      selectedItem = "rocket";
      dockButtons.forEach((b) => {
        const active = b.dataset.item === "rocket";
        b.classList.toggle("active", active);
        b.setAttribute("aria-checked", String(active));
      });
    }
    killFeed.innerHTML = "";
    killFeed.classList.remove("hidden");

    // Clear old stray crackers so the arena starts fair & crisp
    kothis = [];
    chakadis = [];
    ladis = [];
    bombs = [];
    rockets = [];
    thrownBombs = [];
    scorchMarks = [];
    damageTexts = [];
    fighters = [];
    lastSentNx = -1;
    lastSentNy = -1;
    lastSentHp = 200;
    moveInFlight = false;

    const yBase = horizonY + (height - horizonY) * 0.32;
    const ySpan = (height - horizonY) * 0.42;

    for (let i = 0; i < battleTeamSize; i++) {
      const t = battleTeamSize === 1 ? 0.5 : i / (battleTeamSize - 1);
      const sy = yBase + t * ySpan;
      fighters.push(createFighter("saffron", battlePlayerTeam === "saffron" && i === 0, width * 0.16 + (i % 2) * 38, sy, i));
      fighters.push(createFighter("cyan", battlePlayerTeam === "cyan" && i === 0, width * 0.84 - (i % 2) * 38, sy, i));
    }

    updateBattleScoreboard();
    prevPlayerCdReady = { rocket: true, bomb: true, bigbomb: false };
    updateDockCooldownUI();
    updateBattleScoreboard();
    startBattleCountdown(); // Crisp 3... 2... 1... GO! start animation
    showToast("⚔️ 5 Rockets then 10s reload • Bomb 3.5s • Mahabomb 8.5s!", 4500);
  }

  function clearDockCooldownOverlays() {
    dockButtons.forEach((btn) => {
      btn.classList.remove("charging", "ready-pulse");
      const old = btn.querySelector(".cd-overlay");
      if (old) old.remove();
      const ammo = btn.querySelector(".ammo-badge");
      if (ammo) ammo.remove();
    });
  }

  function updateDockCooldownUI() {
    if (!battleMode) {
      clearDockCooldownOverlays();
      return;
    }
    const player = fighters.find((f) => f.isPlayer);
    if (!player) return;

    // Live 5-rocket ammo counter badge on the Rocket dock button
    const rocketBtn = dockButtons.find((b) => b.dataset.item === "rocket");
    if (rocketBtn) {
      let ammoBadge = rocketBtn.querySelector(".ammo-badge");
      if (!ammoBadge) {
        ammoBadge = document.createElement("span");
        ammoBadge.className = "ammo-badge";
        rocketBtn.appendChild(ammoBadge);
      }
      ammoBadge.textContent = String(player.rocketsLeft);
    }

    const map = [
      { item: "rocket", cd: player.rocketReloadTimer, max: ROCKET_RELOAD_TIME },
      { item: "bomb", cd: player.cdBomb, max: WEAPON_COOLDOWNS.bomb },
      { item: "bigbomb", cd: player.cdBigBomb, max: WEAPON_COOLDOWNS.bigbomb },
    ];
    for (const entry of map) {
      const btn = dockButtons.find((b) => b.dataset.item === entry.item);
      if (!btn) continue;
      let ov = btn.querySelector(".cd-overlay");
      if (entry.cd > 0.05) {
        if (!ov) {
          ov = document.createElement("div");
          ov.className = "cd-overlay";
          btn.appendChild(ov);
        }
        const pct = Math.min(100, Math.round((entry.cd / entry.max) * 100));
        ov.style.background = `linear-gradient(to top, rgba(12, 4, 24, 0.86) ${pct}%, rgba(12, 4, 24, 0.25) ${pct}%)`;
        ov.textContent = `${entry.cd.toFixed(1)}s`;
        btn.classList.add("charging");
        prevPlayerCdReady[entry.item] = false;
      } else {
        if (ov) ov.remove();
        btn.classList.remove("charging");
        if (!prevPlayerCdReady[entry.item]) {
          prevPlayerCdReady[entry.item] = true;
          btn.classList.remove("ready-pulse");
          void btn.offsetWidth; // trigger reflow for pulse
          btn.classList.add("ready-pulse");
        }
      }
    }
  }

  function resetJoystick() {
    joystickActive = false;
    joystickPointerId = null;
    joyX = 0;
    joyY = 0;
    if (joystickKnob) joystickKnob.style.transform = "translate(0px, 0px)";
  }

  function updateJoystickFromPointer(e) {
    if (!joystickZone || !joystickKnob) return;
    const rect = joystickZone.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = Math.max(24, rect.width * 0.34);
    let dx = e.clientX - cx;
    let dy = e.clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    joyX = dx / maxR;
    joyY = dy / maxR;
    joystickKnob.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  }

  if (joystickZone) {
    joystickZone.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      e.stopPropagation();
      audio.init();
      joystickActive = true;
      joystickPointerId = e.pointerId;
      joystickZone.setPointerCapture?.(e.pointerId);
      updateJoystickFromPointer(e);
    });
    joystickZone.addEventListener("pointermove", (e) => {
      if (!joystickActive || e.pointerId !== joystickPointerId) return;
      e.preventDefault();
      updateJoystickFromPointer(e);
    });
    const endJoy = (e) => {
      if (e.pointerId === joystickPointerId) resetJoystick();
    };
    joystickZone.addEventListener("pointerup", endJoy);
    joystickZone.addEventListener("pointercancel", endJoy);
  }

  function exitTeamBattle() {
    clearAutoRematch();
    clearBattleCountdown();
    battlePaused = false;
    battlePauseOverlay?.classList.add("hidden");
    resetJoystick();
    touchAimPointerId = null;
    if (onlineMode) disconnectOnline();
    battleMode = false;
    battleActive = false;
    fighters = [];
    thrownBombs = [];
    damageTexts = [];
    battleModeBtn.classList.remove("active");
    battleModeBtn.setAttribute("aria-pressed", "false");
    battleScoreboard.classList.add("hidden");
    document.body.classList.remove("in-battle");
    document.getElementById("colorBar")?.classList.remove("hidden");
    crackerDock.classList.remove("battle-lock");
    clearDockCooldownOverlays();
    rightMouseDown = false;
    killFeed.classList.add("hidden");
    killFeed.innerHTML = "";
    battleSetupOverlay.classList.add("hidden");
    battleHelpOverlay?.classList.add("hidden");
    battleEndOverlay.classList.add("hidden");
    personControls.classList.add("hidden");
    charPicker?.classList.add("hidden");
    showToast("Returned to Diwali Celebration!");
  }

  function updateBattleScoreboard() {
    const sTeam = fighters.filter((f) => f.team === "saffron");
    const cTeam = fighters.filter((f) => f.team === "cyan");
    const sAlive = sTeam.filter((f) => !f.dead).length;
    const cAlive = cTeam.filter((f) => !f.dead).length;
    saffronAliveEl.textContent = String(sAlive);
    cyanAliveEl.textContent = String(cAlive);

    // Big top HP bars (out of 200 HP per fighter!)
    const sMax = Math.max(1, sTeam.length * 200);
    const cMax = Math.max(1, cTeam.length * 200);
    const sHp = sTeam.reduce((sum, f) => sum + Math.max(0, Math.round(f.hp)), 0);
    const cHp = cTeam.reduce((sum, f) => sum + Math.max(0, Math.round(f.hp)), 0);
    const sPct = Math.round((sHp / sMax) * 100);
    const cPct = Math.round((cHp / cMax) * 100);
    if (saffronHpFill) saffronHpFill.style.width = `${sPct}%`;
    if (cyanHpFill) cyanHpFill.style.width = `${cPct}%`;
    if (saffronHpText) saffronHpText.textContent = `${sHp}/${sMax}`;
    if (cyanHpText) cyanHpText.textContent = `${cHp}/${cMax}`;

    if (battleActive && (sAlive === 0 || cAlive === 0)) {
      battleActive = false;
      const winnerTeam = sAlive > 0 ? "saffron" : "cyan";
      if (winnerTeam === "saffron") saffronWins++;
      else cyanWins++;

      const winningFighter = fighters.find((f) => f.team === winnerTeam && f.isPlayer)
        || fighters.find((f) => f.team === winnerTeam);
      const winnerName =
        battleTeamSize === 1 && winningFighter
          ? winningFighter.name
          : winnerTeam === "saffron"
            ? "ORANGE Team"
            : "BLUE Team";

      const isMatchFinished = saffronWins >= 2 || cyanWins >= 2;
      matchOver = isMatchFinished;
      const playerWon = winnerTeam === battlePlayerTeam;
      const scoreText = `${saffronWins} – ${cyanWins}`;
      updateSeriesUI();

      if (battleDurationText) {
        battleDurationText.textContent = isMatchFinished
          ? `Score: ${scoreText} • Time: ${formatClock(battleElapsed)}`
          : `Series Score: ${scoreText}`;
      }

      const rematchLabelEl = rematchBtn?.querySelector(".btn-text");
      let levelUpMsg = "";
      if (isMatchFinished) {
        const beforeRank = getRankInfo(battleProfile.wins);
        if (playerWon) {
          battleProfile.wins += 1;
          battleProfile.streak += 1;
          window.diwaliStudio?.recordEvent("wins", 1);
        } else {
          battleProfile.losses += 1;
          battleProfile.streak = 0;
        }
        saveBattleProfile();
        const afterRank = getRankInfo(battleProfile.wins);
        const leveledUp = playerWon && afterRank.level > beforeRank.level;
        const rankedUp = playerWon && afterRank.rank !== beforeRank.rank;
        const myFighter = fighters.find((f) => f.isPlayer);
        if (myFighter) myFighter.level = afterRank.level;

        const newlyUnlocked = leveledUp
          ? ARENA_DECORATIONS.find((d) => d.level === afterRank.level)
          : null;
        const themedUnlock = newlyUnlocked && (window.arenaThemes?.getLevel(battleArena, newlyUnlocked.level) || newlyUnlocked);
        const unlockNote = themedUnlock ? ` • Unlocked: ${themedUnlock.icon} ${themedUnlock.name}!` : "";

        if (rankedUp) {
          levelUpMsg = `🎉 RANK UP! ${beforeRank.icon} ${beforeRank.rank} → ${afterRank.icon} ${afterRank.rank} (Lv.${afterRank.level})${unlockNote}`;
        } else if (leveledUp) {
          levelUpMsg = `⭐ LEVEL UP! Level ${beforeRank.level} → Level ${afterRank.level} (${afterRank.icon} ${afterRank.rank})${unlockNote}`;
        } else if (playerWon && battleProfile.streak >= 2) {
          levelUpMsg = `🔥 ${battleProfile.streak} Win Streak! (${afterRank.isMax ? "MAX CHAMPION" : `${afterRank.progress}/2 wins to Lv.${afterRank.level + 1}`})`;
        }
        renderPlayerProfile();

        if (levelUpBanner) {
          if (levelUpMsg) {
            levelUpBanner.textContent = levelUpMsg;
            levelUpBanner.classList.remove("hidden-pane");
          } else {
            levelUpBanner.classList.add("hidden-pane");
          }
        }

        // 2-0 or 2-1 -> Match Over! Show winner's real name & ask if they want to play again!
        battleEndEmoji.textContent = playerWon ? "🏆🎆" : "🥇💥";
        battleEndTitle.textContent = `${winnerName} Wins! (${scoreText})`;
        battleEndSub.textContent =
          saffronWins === 2 && cyanWins === 0
            ? "2–0 Clean Sweep! ફરીથી રમવું છે? Want to play again?"
            : cyanWins === 2 && saffronWins === 0
              ? "2–0 Clean Sweep! ફરીથી રમવું છે? Want to play again?"
              : "Final Round Champion! ફરીથી રમવું છે? Want to play again?";
        if (rematchLabelEl) rematchLabelEl.textContent = "✅ Yes, Play Again!";
        if (autoRestartText) autoRestartText.textContent = "ફરી રમવા 'Yes, Play Again!' દબાવો અથવા Exit કરો.";
      } else {
        levelUpBanner?.classList.add("hidden-pane");
        // 1-0 or 1-1 -> Play next round automatically after 5 seconds!
        const isTiedFinal = saffronWins === 1 && cyanWins === 1;
        matchRound = saffronWins + cyanWins + 1;
        battleEndEmoji.textContent = isTiedFinal ? "🔥⚔️" : "🎯✨";
        battleEndTitle.textContent = isTiedFinal
          ? "1–1! FINAL ROUND!"
          : `${winnerName} Takes Round ${saffronWins + cyanWins}!`;
        battleEndSub.textContent = isTiedFinal
          ? "બંને 1-1 બરાબર! હવે અંતિમ નિર્ણાયક રાઉન્ડ!"
          : `First to 2 rounds wins! Current score: ${scoreText}`;
        if (rematchLabelEl) rematchLabelEl.textContent = isTiedFinal ? "🔥 Start Final Round" : "▶ Next Round";
      }

      spawnVictoryConfetti();
      if (battleEndShowTimer) clearTimeout(battleEndShowTimer);
      battleEndShowTimer = setTimeout(() => {
        battleEndShowTimer = null;
        if (!battleMode) return;
        audio.playEnterChime();
        if (levelUpMsg && isMatchFinished) audio.playRangoliPulse?.();
        if (isMatchFinished) {
          spawnTextFirework("HAPPY DIWALI", width * 0.45, height * 0.22, `★ ${winnerName} WINS ★`);
        }
        battleEndOverlay.classList.remove("hidden");
        if (!isMatchFinished) {
          startAutoRematchCountdown();
        }
      }, 950);
    }
  }

  function addDamagePopup(x, y, text, color = "#FF4D6D") {
    damageTexts.push({
      x: x + (Math.random() - 0.5) * 20,
      y,
      text,
      color,
      life: 1.05,
      maxLife: 1.05,
    });
  }

  function damageFighter(f, dmg, sourceX, sourceY, knockPower = 0, ignoreCooldown = false, attackerName = "", attackerTeam = null, weaponIcon = "💥") {
    if (f.dead) return;
    if (!ignoreCooldown && f.burnCooldown > 0) return;

    // In 2-Device Online Multiplayer, each player is authoritative over their OWN HP!
    // Remote opponent HP is updated strictly from their real device's "hp" / "move" packets (zero desync!).
    if (onlineMode && !f.isPlayer) {
      f.burnTimer = 0.25;
      return;
    }

    f.hp = Math.max(0, f.hp - dmg);
    f.burnTimer = 0.45;
    if (!ignoreCooldown) f.burnCooldown = 0.55;
    f.sootTimer = 3.2;
    updateBattleScoreboard(); // Immediately update top ORANGE / BLUE health bars on every hit!

    // Slow / stagger fighter after bomb or rocket hit (light & snappy on rocket, stronger on bomb!)
    const slowDur = dmg >= 45 ? 3.2 : dmg >= 25 ? 2.2 : dmg >= 15 ? 0.65 : 0.6;
    f.slowTimer = Math.max(f.slowTimer, slowDur);

    addDamagePopup(f.x, f.y - 68, `-${dmg}`, dmg >= 45 ? "#FFEA00" : dmg >= 22 ? "#FF6B35" : "#FF4D6D");

    const dir = f.x >= sourceX ? 1 : -1;
    if (knockPower > 0) {
      f.knockVx = dir * Math.min(knockPower, 220);
      // In Team Battle, keep alive fighters standing STRAIGHT upright (no crooked spinning!)
      f.knockSpin = 0;
      f.knockAngle = 0;
      if (!f.dead && knockPower >= 180) {
        f.knockVz = 0;
        f.knockZ = 0;
      }
    }

    for (let i = 0; i < 10; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 120;
      addParticle({
        x: f.x,
        y: f.y - 34,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        color: i % 2 === 0 ? "#FFF8D6" : "#FF6B35",
        size: 2.1,
        life: 0.25 + Math.random() * 0.2,
        gravity: 160,
      });
    }

    const killerLabel = attackerName || (attackerTeam === "cyan" ? "BLUE" : attackerTeam === "saffron" ? "ORANGE" : "BOMB");
    const isNowDead = f.hp <= 0;

    if (onlineMode && f.isPlayer) {
      sendNet({
        type: "hp",
        hp: f.hp,
        dmg,
        dead: isNowDead,
        koByText: isNowDead ? `KO by ${killerLabel} ${weaponIcon}` : "",
        attackerName: killerLabel,
        attackerTeam: attackerTeam || (f.team === "cyan" ? "saffron" : "cyan"),
        weaponIcon,
      });
      lastSentHp = f.hp;
    }

    if (isNowDead) {
      f.dead = true;
      f.ghostY = 0;
      f.knockVx = dir * Math.max(240, knockPower);
      f.knockVz = Math.max(330, knockPower * 0.8);
      f.knockZ = Math.max(f.knockZ, 6);
      f.knockSpin = dir * 9;
      f.koByText = `KO by ${killerLabel} ${weaponIcon}`;
      addKillFeed(killerLabel, attackerTeam || (f.team === "cyan" ? "saffron" : "cyan"), f.name, f.team, weaponIcon);
      audio.playCartoonKO();
      audio.playDeathVoice();
      addSmoke(f.x, f.y - 36, 34, dir * 30, -30, 0.38);
      updateBattleScoreboard();
    }
  }

  function applyBattleAreaDamage(x, y, radius, dmg, ownerTeam, knockPower = 0, allowSelfOrFriendly = false, ownerName = "", weaponIcon = "💥") {
    if (!battleMode || fighters.length === 0) return;
    for (const f of fighters) {
      if (f.dead) continue;
      if (!allowSelfOrFriendly && ownerTeam && f.team === ownerTeam) continue;
      const d = Math.hypot(f.x - x, f.y - y);
      if (d <= radius) {
        const falloff = Math.max(0.55, 1 - d / (radius * 1.4));
        const finalDmg = Math.max(4, Math.round(dmg * falloff));
        damageFighter(f, finalDmg, x, y, knockPower * falloff, true, ownerName, ownerTeam, weaponIcon);
      }
    }
  }

  function getNearestEnemy(fighter) {
    let best = null;
    let bestD = Infinity;
    for (const other of fighters) {
      if (other.dead || other.team === fighter.team) continue;
      const d = Math.hypot(other.x - fighter.x, other.y - fighter.y);
      if (d < bestD) {
        bestD = d;
        best = other;
      }
    }
    return best;
  }

  function clampBattleX(x, team) {
    const mid = width / 2;
    const wallPad = 34;
    if (team === "saffron") {
      if (x > mid - wallPad) {
        barrierFlash = Math.max(barrierFlash, 0.55);
        return mid - wallPad;
      }
      return Math.max(44, x);
    }
    if (x < mid + wallPad) {
      barrierFlash = Math.max(barrierFlash, 0.55);
      return mid + wallPad;
    }
    return Math.min(width - 44, x);
  }

  function throwBattleBomb(fighter, targetX, targetY, isBig = false) {
    const sx = fighter.x + fighter.facing * 20;
    const sy = fighter.y - 34;
    const tx = Math.max(50, Math.min(width - 50, targetX));
    const ty = clampGroundY(targetY);
    const dist = Math.hypot(tx - sx, ty - sy);
    // Clear, readable, dodgeable air-time gap so thrown bombs visibly arc across!
    const flightTime = isBig
      ? Math.max(1.25, Math.min(1.85, dist / 260))
      : Math.max(0.95, Math.min(1.55, dist / 300));
    const peakH = isBig
      ? Math.max(150, Math.min(280, dist * 0.5))
      : Math.max(120, Math.min(240, dist * 0.44));

    thrownBombs.push({
      sx,
      sy,
      tx,
      ty,
      x: sx,
      y: sy,
      age: 0,
      flightTime,
      peakH,
      isBig,
      ownerTeam: fighter.team,
      ownerName: fighter.name,
      rot: 0,
    });
    audio.playSparkleTick();
  }

  function getBattleAimTarget(player) {
    const rawX = pointerX > 0 ? pointerX : width * (player.team === "saffron" ? 0.75 : 0.25);
    const rawY = pointerY > horizonY ? pointerY : player.y;
    const clampedY = clampGroundY(rawY);
    // Magnetic aim assist snaps onto nearest enemy within 105 px while holding right-click!
    let bestEnemy = null;
    let bestDist = 105;
    for (const f of fighters) {
      if (f.dead || f.team === player.team) continue;
      const d = Math.hypot(f.x - rawX, f.y - 24 - clampedY);
      if (d < bestDist) {
        bestDist = d;
        bestEnemy = f;
      }
    }
    if (bestEnemy && rightMouseDown) {
      return { x: bestEnemy.x, y: bestEnemy.y - 8, locked: true, enemy: bestEnemy };
    }
    return { x: rawX, y: clampedY, locked: Boolean(bestEnemy), enemy: bestEnemy };
  }

  function fighterThrowCracker(fighter, itemType, targetX, targetY, fromRemote = false) {
    if (fighter.dead || !battleActive) return;

    // Respect charge / cooldown timers scaled to weapon damage!
    if (!fromRemote) {
      if (itemType === "bomb") {
        if (fighter.cdBomb > 0.05) {
          if (fighter.isPlayer) showToast(`💣 Bomb charging... ${fighter.cdBomb.toFixed(1)}s`, 1200);
          return;
        }
      } else if (itemType === "bigbomb") {
        if (fighter.cdBigBomb > 0.05) {
          if (fighter.isPlayer) showToast(`💥 Mahabomb charging... ${fighter.cdBigBomb.toFixed(1)}s`, 1200);
          return;
        }
      } else {
        if (fighter.rocketReloadTimer > 0.05) {
          if (fighter.isPlayer) showToast(`🚀 Reloading rockets... ${fighter.rocketReloadTimer.toFixed(1)}s`, 1200);
          return;
        }
        if (fighter.cdRocket > 0.05) {
          return;
        }
      }
    }

    fighter.lightAnim = 0.38;
    const dx = targetX - fighter.x;
    fighter.facing = dx >= 0 ? 1 : -1;

    const tx = Math.max(52, Math.min(width - 52, targetX));
    const ty = clampGroundY(targetY);

    // Relay player's shot to the 2nd device in online multiplayer!
    if (onlineMode && fighter.isPlayer && !fromRemote) {
      sendNet({
        type: "fire",
        item: itemType === "bomb" || itemType === "bigbomb" ? itemType : "rocket",
        ntx: tx / Math.max(1, width),
        nty: (ty - horizonY) / Math.max(1, height - horizonY),
      });
    }

    // STRICTLY Rocket, Bomb, or Big Bomb only in Battle Mode!
    if (itemType === "bomb") {
      fighter.cdBomb = WEAPON_COOLDOWNS.bomb;
      if (fighter.isPlayer && !fromRemote) audio.playYeLe(); // ONLY thrower hears it!
      throwBattleBomb(fighter, tx, ty, false);
    } else if (itemType === "bigbomb") {
      fighter.cdBigBomb = WEAPON_COOLDOWNS.bigbomb;
      if (fighter.isPlayer && !fromRemote) audio.playMahabombVoice(); // ONLY thrower hears it on Mahabomb!
      throwBattleBomb(fighter, tx, ty, true);
    } else {
      fighter.cdRocket = WEAPON_COOLDOWNS.rocket;
      if (fighter.isPlayer && !fromRemote) audio.playYeLe(); // ONLY thrower hears it!
      if (!fromRemote) {
        fighter.rocketsLeft = Math.max(0, fighter.rocketsLeft - 1);
        if (fighter.rocketsLeft === 0) {
          fighter.rocketReloadTimer = ROCKET_RELOAD_TIME;
          if (fighter.isPlayer) showToast("🚀 5 rockets used! Reloading 10s...", 2200);
        }
      }
      launchRocket(fighter.x + fighter.facing * 20, fighter.y - 26, tx, ty, fighter.team, true, fighter.name);
    }
  }

  function explodeFirework(x, y, palette, pattern = "chrysanthemum", ownerTeam = null, isCombat = false, ownerName = "") {
    const pal = palette || randomPalette();
    const isBig = !isCombat && (pattern === "willow" || pattern === "double");
    const count = isCombat ? 52 : isBig ? 145 : pattern === "ring" ? 96 : 118;
    const blastRadius = isBig ? 165 : 132;
    const maxScreenSpan = Math.max(width, height);

    if (isCombat) {
      // Crisp grounded nudge (65 knockPower) so rocket hits feel snappy and NEVER freeze movement!
      applyBattleAreaDamage(x, y, 118, 22, ownerTeam, 65, false, ownerName, "🚀");
    }

    if (enteredFestival) audio.playFireworkBurst(isCombat ? 0.8 : isBig ? 1.3 : 1.0);
    triggerSkyWash(x, y, isCombat ? 0.24 : isBig ? 0.56 : 0.44, hexToRgbString(pal[1]));
    shakeMag = Math.max(shakeMag, isCombat ? 2.4 : isBig ? 6.5 : 3.8);

    if (isCombat) {
      // Lightweight silky-60fps battle blast glow (no massive gradient stalls on phones/laptops!)
      addBurstLight(x, y, 280, pal[1], 0.42, 0.48);
      addBurstLight(x, y, 120, "#FFFFFF", 0.58, 0.22);
      addGroundGlow(x, y + 6, 220, pal[1], 0.34, 0.45);
      addShockwave(x, y, 118, pal[0], 3, 0.34);
    } else {
      // Extra-wide softer cinematic light spread illuminating the entire sky, skyline & courtyard!
      addBurstLight(x, y, Math.max(isBig ? 1120 : 900, maxScreenSpan * 0.85), pal[1], isBig ? 0.46 : 0.38, isBig ? 1.65 : 1.3);
      addBurstLight(x, y, isBig ? 600 : 460, pal[0], isBig ? 0.52 : 0.44, isBig ? 1.0 : 0.78);
      addBurstLight(x, y, isBig ? 280 : 220, "#FFFFFF", 0.68, 0.42);
      addGroundGlow(x, horizonY + 26, Math.max(isBig ? 960 : 760, width * 0.72), pal[1], isBig ? 0.4 : 0.32, 1.2);

      addShockwave(x, y, isBig ? 310 : 235, pal[0], 4.5, 0.68);
      addShockwave(x, y, isBig ? 210 : 160, pal[1], 3, 0.52);
    }
    addSmoke(x, y, isCombat ? 24 : 40, (Math.random() - 0.5) * 14, -12, 0.14);

    // Destroy any fanas (sky lantern) near the rocket blast!
    destroyLanternsNear(x, y, blastRadius);

    // Inner bright flash sparks
    for (let i = 0; i < 24; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 200;
      addParticle({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        color: "#FFFFFF",
        size: 3.6,
        life: 0.45 + Math.random() * 0.28,
        gravity: 30,
      });
    }

    for (let i = 0; i < count; i++) {
      const a = pattern === "ring"
        ? (i / count) * Math.PI * 2
        : Math.random() * Math.PI * 2;
      let spd;
      if (pattern === "ring") {
        spd = 310 + Math.random() * 26;
      } else if (pattern === "palm") {
        spd = 145 + Math.random() * 355;
      } else if (pattern === "willow") {
        spd = 125 + Math.random() * 320;
      } else {
        spd = 155 + Math.random() * 355;
      }

      const color = pattern === "willow"
        ? (i % 3 === 0 ? "#FFF8D6" : "#FFD166")
        : pal[i % pal.length];

      addParticle({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        color,
        size: pattern === "willow" ? 3.0 : 2.6 + Math.random() * 2.4,
        life: pattern === "willow" ? 2.0 + Math.random() * 1.0 : 1.25 + Math.random() * 0.8,
        gravity: pattern === "willow" ? 110 : 82,
        drag: pattern === "willow" ? 0.974 : 0.972,
        shape: pattern === "palm" ? "streak" : "circle",
        twinkle: Math.random() > 0.4,
      });
    }

    if (pattern === "double") {
      const corePal = randomPalette();
      for (let i = 0; i < 48; i++) {
        const a = (i / 48) * Math.PI * 2;
        const spd = 135 + Math.random() * 36;
        addParticle({
          x, y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          color: corePal[i % corePal.length],
          size: 3,
          life: 1.05 + Math.random() * 0.35,
          gravity: 55,
          drag: 0.972,
          shape: "star",
          twinkle: true,
        });
      }
    }
  }

  function igniteKothi(k) {
    if (k.lit) return;
    k.lit = true;
    k.idleHint = false;
    k.age = 0;
    audio.playKothiFountain(k.duration);
    incrementLit(1);
    window.diwaliStudio?.recordEvent("kothis", 1);
  }

  function igniteChakadi(c) {
    if (c.lit) return;
    c.lit = true;
    c.idleHint = false;
    c.age = 0;
    c.spinSpeed = 12;
    audio.playChakadiSpin(c.duration);
    incrementLit(1);
    window.diwaliStudio?.recordEvent("chakadis", 1);
  }

  function igniteBomb(b) {
    if (b.lit) return;
    b.lit = true;
    b.idleHint = false;
    b.age = 0;
    audio.playSparkleTick();
    incrementLit(1);
  }

  function igniteLadi(l) {
    if (l.lit) return;
    l.lit = true;
    l.idleHint = false;
    l.nextIndex = 0;
    l.popTimer = 0;
    incrementLit(1);
  }

  function triggerPersonBurn(sourceX, sourceY, label = "Ouch! 🔥 ગરમ!") {
    if (!personMode || person.burnCooldown > 0 || person.knockZ > 4) return;
    person.burnTimer = 0.72;
    person.burnCooldown = 1.15;
    person.sootTimer = 3.8;
    person.slowTimer = Math.max(person.slowTimer, 1.3);
    person.bubbleText = label;
    person.bubbleTimer = 1.35;

    // Gentle flinch away from the burning cracker
    const dir = person.x >= sourceX ? 1 : -1;
    person.facing = -dir;
    person.x = Math.max(44, Math.min(width - 44, person.x + dir * 24));

    // Playful singe sparks & smoke puff off the person
    addSmoke(person.x, person.y - 46, 22, dir * 18, -32, 0.34);
    for (let i = 0; i < 16; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 115;
      addParticle({
        x: person.x,
        y: person.y - 38,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 30,
        color: i % 3 === 0 ? "#FFFFFF" : i % 2 === 0 ? "#FF6B35" : "#FFD166",
        size: 2.2,
        life: 0.3 + Math.random() * 0.25,
        gravity: 160,
      });
    }
    audio.playSparkleTick();
  }

  function triggerPersonKnockback(bombX, bombY) {
    if (!personMode) return;
    const dx = person.x - bombX;
    const dy = person.y - bombY;
    const dist = Math.hypot(dx, dy);
    if (dist > 250) return;

    const power = Math.max(0.45, 1 - dist / 260);
    const dir = dx === 0 ? (Math.random() > 0.5 ? 1 : -1) : Math.sign(dx);

    person.targetX = null;
    person.targetY = null;
    person.autoLightOnArrive = false;
    person.knockVx = dir * (230 + power * 230);
    person.knockVz = 290 + power * 185;
    person.knockZ = Math.max(person.knockZ, 2);
    person.knockSpin = dir * (6.2 + power * 4.5);
    person.facing = -dir;
    person.burnTimer = 0.9;
    person.sootTimer = 4.8;
    person.slowTimer = Math.max(person.slowTimer, 2.5); // staggered after bomb hit — cannot run fast!
    person.bubbleText = "Whoa!! 💥";
    person.bubbleTimer = 1.9;

    addSmoke(person.x, person.y - 34, 28, dir * 40, -40, 0.36);
  }

  function detonateBigBomb(b) {
    audio.playBigBombBoom();
    shakeMag = Math.max(shakeMag, 38);
    hitstopTimer = 0.065; // crisp cinematic impact freeze-frame for massive weight!
    triggerSkyWash(b.x, b.y - 40, 0.78, "255, 165, 80");

    // Realistic glowing-ember scorch crater left on the marble courtyard
    scorchMarks.push({
      x: b.x,
      y: b.y + 2,
      radius: 115,
      life: 10.5,
      maxLife: 10.5,
    });

    // Huge full-screen multi-ring pressure wave & light spread!
    const span = Math.max(width, height);
    addBurstLight(b.x, b.y - 60, span * 1.45, "#FF5400", 0.56, 2.2);
    addBurstLight(b.x, b.y - 40, span * 0.92, "#FFD166", 0.68, 1.35);
    addBurstLight(b.x, b.y - 26, 480, "#FFFFFF", 0.9, 0.55);
    addShockwave(b.x, b.y, span * 0.95, "#FFF8D6", 12, 1.15);
    addShockwave(b.x, b.y, 720, "#FF8811", 8.5, 0.88);
    addShockwave(b.x, b.y, 480, "#FF006E", 5.5, 0.66);
    addGroundGlow(b.x, b.y + 4, span * 1.2, "#FF9F1C", 0.82, 2.2);

    // Towering mushroom smoke plume rising high + fast ground dust shock-wave left & right!
    for (let i = 0; i < 16; i++) {
      addSmoke(
        b.x + (Math.random() - 0.5) * 145,
        b.y - 18 - Math.random() * 115,
        46 + Math.random() * 54,
        (Math.random() - 0.5) * 125,
        -60 - Math.random() * 130,
        0.38
      );
    }
    for (let side of [-1, 1]) {
      for (let i = 0; i < 6; i++) {
        addSmoke(
          b.x + side * (25 + i * 24),
          b.y + 2,
          28 + Math.random() * 24,
          side * (160 + i * 48 + Math.random() * 45),
          -12 - Math.random() * 28,
          0.34
        );
      }
    }

    // Colossal screen-spanning fiery debris, streaks, embers & white-hot flashes
    const pal = ["#FFFFFF", "#FFF8D6", "#FFD166", "#FF8811", "#FF4D6D", "#FF006E"];
    for (let i = 0; i < 290; i++) {
      const a = -Math.PI + Math.random() * Math.PI * 1.22 - 0.11;
      const spd = 160 + Math.random() * 760;
      addParticle({
        x: b.x + (Math.random() - 0.5) * 18,
        y: b.y - 10,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 120,
        color: pal[i % pal.length],
        size: 2.8 + Math.random() * 4.2,
        life: 1.25 + Math.random() * 1.35,
        gravity: 270,
        drag: 0.972,
        shape: i % 5 === 0 ? "star" : "streak",
        twinkle: Math.random() > 0.55,
        groundBounce: true,
      });
    }

    for (let i = 0; i < 52; i++) {
      confetti.push({
        x: b.x + (Math.random() - 0.5) * 20,
        y: b.y,
        vx: (Math.random() - 0.5) * 680,
        vy: -240 - Math.random() * 410,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 20,
        w: 8 + Math.random() * 7,
        h: 5 + Math.random() * 5,
        color: i % 3 === 0 ? "#2B0B14" : i % 2 === 0 ? "#E63946" : "#FFD166",
        life: 2.1 + Math.random() * 1.3,
      });
    }

    // Destroy any nearby sky lanterns caught in the massive blast wave!
    destroyLanternsNear(b.x, b.y, 410);

    // Team Battle damage (Big Bomb hurts EVERYONE caught inside!)
    applyBattleAreaDamage(b.x, b.y, 320, 68, b.ownerTeam, 520, true, b.ownerName || "", "💥");

    // Realistic directional physics blast & tumble K.O. for Person Mode!
    if (personMode && !person.dead) {
      const dx = person.x - b.x;
      const dy = person.y - b.y;
      const dist = Math.hypot(dx, dy);
      if (dist <= 375) {
        const power = Math.max(0.5, 1 - dist / 410);
        const dir = dx === 0 ? (Math.random() > 0.5 ? 1 : -1) : Math.sign(dx);

        person.dead = true;
        person.ghostY = 0;
        person.moving = false;
        person.targetX = null;
        person.targetY = null;
        person.autoLightOnArrive = false;
        person.sootTimer = 999;
        person.burnTimer = 2.0;

        // Strong realistic shockwave impulse scaled by exact proximity
        person.knockVx = dir * (340 + power * 360);
        person.knockVz = 380 + power * 230;
        person.knockZ = 8;
        person.knockSpin = dir * (7.5 + power * 6.5);
        person.facing = -dir;
        person.bubbleText = "BOOM!! K.O. 💫";
        person.bubbleTimer = 4.2;

        // Dense shockwave ash burst, glowing embers & torn sparks where the person got blasted
        addSmoke(person.x, person.y - 44, 52, dir * 55, -45, 0.48);
        addBurstLight(person.x, person.y - 36, 280, "#FF8811", 0.58, 0.65);
        for (let i = 0; i < 48; i++) {
          const a = Math.random() * Math.PI * 2;
          const spd = 85 + Math.random() * 290;
          addParticle({
            x: person.x,
            y: person.y - 38,
            vx: Math.cos(a) * spd + dir * 90,
            vy: Math.sin(a) * spd - 65,
            color: i % 4 === 0 ? "#FFFFFF" : i % 2 === 0 ? "#FFF3B0" : "#FF5400",
            size: 2.6 + Math.random() * 2.2,
            life: 0.75 + Math.random() * 0.55,
            gravity: 210,
            shape: i % 3 === 0 ? "star" : "streak",
            groundBounce: true,
          });
        }

        // Scorched soot silhouette mark where they were hit
        scorchMarks.push({
          x: person.x,
          y: person.y + 2,
          radius: 46,
          life: 8.5,
          maxLife: 8.5,
        });

        setTimeout(() => {
          audio.playCartoonKO();
          audio.playDeathVoice();
          if (person.dead) koOverlay.classList.remove("hidden");
        }, 950);
      } else {
        // Distant safe blast wave still gives a dramatic tiny stumble & awe reaction
        const dir = dx >= 0 ? 1 : -1;
        person.x = Math.max(44, Math.min(width - 44, person.x + dir * 28));
        person.bubbleText = "Phew! 😅 બચી ગયા!";
        person.bubbleTimer = 2.2;
      }
    }
  }

  function respawnPerson() {
    person.dead = false;
    person.ghostY = 0;
    person.sootTimer = 0;
    person.burnTimer = 0;
    person.burnCooldown = 1.5;
    person.knockVx = 0;
    person.knockZ = 0;
    person.knockVz = 0;
    person.knockSpin = 0;
    person.knockAngle = 0;
    person.x = width * 0.44;
    person.y = clampGroundY(horizonY + (height - horizonY) * 0.56);
    person.bubbleText = "I'm back! ✨";
    person.bubbleTimer = 1.5;
    koOverlay.classList.add("hidden");
    audio.playRangoliPulse();
  }

  function detonateBomb(b) {
    if (b.isBig) {
      detonateBigBomb(b);
      return;
    }
    audio.playAtomBomb();
    shakeMag = Math.max(shakeMag, 18);
    triggerSkyWash(b.x, b.y - 30, 0.58, "255, 224, 140");
    triggerPersonKnockback(b.x, b.y);
    applyBattleAreaDamage(b.x, b.y, 195, 30, b.ownerTeam, 350, false, b.ownerName || "", "💣");

    // Wider, slightly softer explosive light spread!
    addBurstLight(b.x, b.y - 40, Math.max(1220, width * 1.0), "#FF9F1C", 0.5, 1.5);
    addBurstLight(b.x, b.y - 26, 620, "#FFF8D6", 0.62, 0.75);
    addBurstLight(b.x, b.y - 18, 320, "#FFFFFF", 0.72, 0.42);
    addShockwave(b.x, b.y, 410, "#FFF8D6", 7.5, 0.78);
    addShockwave(b.x, b.y, 285, "#FF9F1C", 5, 0.58);
    addGroundGlow(b.x, b.y + 4, Math.max(980, width * 0.8), "#FFD166", 0.62, 1.5);

    for (let i = 0; i < 6; i++) {
      addSmoke(
        b.x + (Math.random() - 0.5) * 68,
        b.y - 8 - Math.random() * 34,
        32 + Math.random() * 30,
        (Math.random() - 0.5) * 78,
        -35 - Math.random() * 58,
        0.3
      );
    }

    const pal = ["#FFFFFF", "#FFF3B0", "#FFD166", "#FF6B35", "#FF4D6D"];
    for (let i = 0; i < 140; i++) {
      const a = -Math.PI + Math.random() * Math.PI * 1.15 - 0.08;
      const spd = 120 + Math.random() * 460;
      addParticle({
        x: b.x,
        y: b.y - 4,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 70,
        color: pal[i % pal.length],
        size: 2.4 + Math.random() * 3.0,
        life: 0.85 + Math.random() * 0.85,
        gravity: 310,
        drag: 0.966,
        shape: i % 5 === 0 ? "star" : "streak",
        groundBounce: true,
      });
    }

    for (let i = 0; i < 26; i++) {
      confetti.push({
        x: b.x,
        y: b.y,
        vx: (Math.random() - 0.5) * 380,
        vy: -160 - Math.random() * 280,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 16,
        w: 6 + Math.random() * 5,
        h: 4 + Math.random() * 4,
        color: i % 2 === 0 ? "#2A9D8F" : "#E9C46A",
        life: 1.65 + Math.random() * 0.95,
      });
    }
  }

  function triggerRangoliWave() {
    audio.playRangoliPulse();
    incrementLit(1);
    rangoliRipples.push({ r: rangoliRadius * 0.2, maxR: rangoliRadius * 2.5, life: 1.1, maxLife: 1.1 });
    addGroundGlow(rangoliX, rangoliY, rangoliRadius * 2.4, "#FFD166", 0.5, 0.95);

    const petalColors = ["#FFD166", "#FF4D8D", "#FF9F1C", "#FFF3B0", "#4ECDC4"];
    for (let i = 0; i < 48; i++) {
      const a = (i / 48) * Math.PI * 2;
      const spd = 70 + Math.random() * 140;
      addParticle({
        x: rangoliX + Math.cos(a) * rangoliRadius * 0.3,
        y: rangoliY + Math.sin(a) * rangoliRadius * 0.14,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd * 0.48 - 70 - Math.random() * 60,
        color: petalColors[i % petalColors.length],
        size: 3 + Math.random() * 2.2,
        life: 1.0 + Math.random() * 0.5,
        gravity: 165,
        shape: "star",
        twinkle: true,
      });
    }
  }

  function emitFuljariSparks(x, y, count = 8) {
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 75 + Math.random() * 265;
      addParticle({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 24,
        color: i % 4 === 0 ? "#FFFFFF" : i % 3 === 0 ? "#FFF8D6" : "#FFD166",
        size: 2.2 + Math.random() * 2.0,
        life: 0.32 + Math.random() * 0.42,
        gravity: 210,
        drag: 0.952,
        shape: i % 2 === 0 ? "star" : "streak",
      });
    }
    if (time - lastSparkleSound > 0.085) {
      audio.playSparkleTick();
      lastSparkleSound = time;
    }
  }

  // --- Interaction hit testing & placement ---
  function tryIgniteExistingItem(x, y) {
    // Unlit Kothi
    for (const k of kothis) {
      if (!k.lit && Math.hypot(x - k.x, y - (k.y - 16)) < 34) {
        igniteKothi(k);
        showToast("કોઠી પ્રગટી! • Kothi erupting!");
        return true;
      }
    }
    // Unlit Chakadi
    for (const c of chakadis) {
      if (!c.lit && Math.hypot(x - c.x, y - c.y) < 32) {
        igniteChakadi(c);
        showToast("ચકડી ફરી રહી છે! • Chakadi spinning!");
        return true;
      }
    }
    // Unlit Atom Bomb
    for (const b of bombs) {
      if (!b.lit && Math.hypot(x - b.x, y - b.y) < 32) {
        igniteBomb(b);
        showToast("ધમાકો થવાની તૈયારી! • Fuse lit!");
        return true;
      }
    }
    // Unlit Ladi
    for (const l of ladis) {
      if (!l.lit && Math.hypot(x - l.x, y - l.y) < 42) {
        igniteLadi(l);
        showToast("લડી ફૂટી રહી છે! • Ladi crackling!");
        return true;
      }
    }
    // Unlit SkyShot Box
    for (const ss of skyshots) {
      if (!ss.lit && Math.hypot(x - ss.x, y - (ss.y - 12)) < 42) {
        igniteSkyShot(ss);
        return true;
      }
    }
    // Diya: tap unlit to light it, OR tap a LIT diya to paint its color!
    for (const d of diyas) {
      if (Math.hypot(x - d.x, y - d.y) < 26) {
        if (!d.lit) {
          d.lit = true;
          audio.playDiyaLight();
          incrementLit(1);
          window.diwaliStudio?.recordEvent("diyas", 1);
          for (let i = 0; i < 14; i++) {
            const a = Math.random() * Math.PI * 2;
            addParticle({
              x: d.x,
              y: d.y - 10,
              vx: Math.cos(a) * (18 + Math.random() * 35),
              vy: Math.sin(a) * 28 - 40,
              color: i % 2 === 0 ? "#FFF8D6" : "#FF9F1C",
              size: 2.2,
              life: 0.55 + Math.random() * 0.3,
              gravity: -20,
            });
          }
          return true;
        }
        // Already lit -> cycle painted festive color!
        d.paintIndex = ((d.paintIndex || 0) + 1) % DIYA_PAINTS.length;
        d.paintColor = DIYA_PAINTS[d.paintIndex];
        audio.playDiyaLight();
        window.diwaliStudio?.recordEvent("diyas", 1);
        showToast("🪔 Diya painted!", 1200);
        return true;
      }
    }
    // Central Rangoli pulse
    const rx = (x - rangoliX) / rangoliRadius;
    const ry = (y - rangoliY) / (rangoliRadius * 0.42);
    if (rx * rx + ry * ry < 0.85 && selectedItem !== "kothi" && selectedItem !== "chakadi" && selectedItem !== "bomb") {
      triggerRangoliWave();
      return true;
    }
    return false;
  }

  function getClosestUnlitItem(x, y, maxDist = 78) {
    let best = null;
    let bestDist = maxDist;
    const check = (item, type, label, oy = 0) => {
      if (item.lit || item.done) return;
      const d = Math.hypot(item.x - x, item.y + oy - y);
      if (d < bestDist) {
        bestDist = d;
        best = { item, type, label };
      }
    };
    kothis.forEach((k) => check(k, "kothi", "Space: Light કોઠી", -6));
    chakadis.forEach((c) => check(c, "chakadi", "Space: Light ચકડી"));
    bombs.forEach((b) => check(b, b.isBig ? "bigbomb" : "bomb", b.isBig ? "Space: Light મહા બોમ્બ!" : "Space: Light બોમ્બ"));
    ladis.forEach((l) => check(l, "ladi", "Space: Light લડી"));
    skyshots.forEach((ss) => check(ss, "skyshot", "Space: Fire સ્કાય શૉટ", -6));
    diyas.forEach((d) => check(d, "diya", "Space: Light દીવડો"));
    return best;
  }

  function personTriggerLight() {
    if (!enteredFestival) return;
    if (battleMode && battleActive) {
      const player = fighters.find((f) => f.isPlayer);
      if (player && !player.dead) {
        // Space aims at your live mouse target (or nearest enemy if pointer hasn't moved)
        const enemy = getNearestEnemy(player);
        const tx = pointerX > 0 ? pointerX : enemy ? enemy.x : player.x + player.facing * 260;
        const ty = pointerY > horizonY ? pointerY : enemy ? enemy.y : player.y;
        fighterThrowCracker(player, selectedItem, tx, ty);
      }
      return;
    }
    if (!personMode || person.dead) return;
    audio.init();
    person.lightAnim = 0.48;

    const handX = person.x + person.facing * 24;
    const handY = person.y - 22;

    // Spark burst from the incense/fuljari tip
    for (let i = 0; i < 14; i++) {
      const a = Math.random() * Math.PI * 2;
      const spd = 40 + Math.random() * 110;
      addParticle({
        x: handX,
        y: handY,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        color: i % 2 === 0 ? "#FFF8D6" : "#FF9F1C",
        size: 2.1,
        life: 0.25 + Math.random() * 0.2,
        gravity: 160,
        shape: "star",
      });
    }

    // 1. Ignite nearby unlit cracker or diya
    const target = getClosestUnlitItem(person.x, person.y, 84);
    if (target) {
      const { item, type } = target;
      person.facing = item.x >= person.x ? 1 : -1;
      if (type === "kothi") {
        igniteKothi(item);
        showToast("કોઠી પ્રગટી! • Kothi erupting!");
      } else if (type === "chakadi") {
        igniteChakadi(item);
        showToast("ચકડી ફરી રહી છે! • Chakadi spinning!");
      } else if (type === "bomb" || type === "bigbomb") {
        igniteBomb(item);
        person.hopBack = 0.42; // hop back away from the lit bomb!
        showToast(
          type === "bigbomb"
            ? "🚨 મહા બોમ્બ સળગ્યો! જલ્દી ભાગો! • RUN AWAY!!"
            : "ધમાકો! પાછા હટો! • Fuse lit — hopping back!"
        );
      } else if (type === "ladi") {
        igniteLadi(item);
        showToast("લડી ફૂટી રહી છે! • Ladi crackling!");
      } else if (type === "skyshot") {
        igniteSkyShot(item);
      } else if (type === "diya") {
        item.lit = true;
        audio.playDiyaLight();
        incrementLit(1);
        showToast("દીવડો પ્રગટ્યો! • Diya lit!");
      }
      return;
    }

    // 2. If standing on central Rangoli, pulse it!
    const rx = (person.x - rangoliX) / rangoliRadius;
    const ry = (person.y - rangoliY) / (rangoliRadius * 0.42);
    if (rx * rx + ry * ry < 0.85 && selectedItem !== "kothi" && selectedItem !== "chakadi" && selectedItem !== "bomb") {
      triggerRangoliWave();
      return;
    }

    // 3. Otherwise place & immediately light the selected dock cracker right beside feet!
    const placeX = Math.max(48, Math.min(width - 48, person.x + person.facing * 38));
    const placeY = clampGroundY(person.y + 4);
    if (selectedItem === "kothi") {
      const k = createKothiObj(placeX, placeY, true);
      kothis.push(k);
      audio.playKothiFountain(k.duration);
      incrementLit(1);
    } else if (selectedItem === "chakadi") {
      const c = createChakadiObj(placeX, placeY, true);
      c.spinSpeed = 12;
      chakadis.push(c);
      audio.playChakadiSpin(c.duration);
      incrementLit(1);
    } else if (selectedItem === "rocket") {
      launchRocket(placeX, placeY, placeX + (Math.random() - 0.5) * 140, height * (0.14 + Math.random() * 0.24));
    } else if (selectedItem === "skyshot") {
      const ss = createSkyShotObj(placeX, placeY, true);
      skyshots.push(ss);
      igniteSkyShot(ss);
    } else if (selectedItem === "ladi") {
      ladis.push(createLadiObj(placeX, placeY, true));
      incrementLit(1);
    } else if (selectedItem === "bomb") {
      bombs.push(createBombObj(placeX, placeY, true, false));
      audio.playSparkleTick();
      person.hopBack = 0.38;
      incrementLit(1);
    } else if (selectedItem === "bigbomb") {
      bombs.push(createBombObj(placeX, placeY, true, true));
      audio.playSparkleTick();
      person.hopBack = 0.45;
      incrementLit(1);
      showToast("🚨 મહા બોમ્બ સળગ્યો! જલ્દી ભાગો! • RUN AWAY!!", 2600);
    } else if (selectedItem === "lantern") {
      lanterns.push(createLanternObj(placeX, person.y - 34));
      audio.playLanternRelease();
      incrementLit(1);
    } else if (selectedItem === "diya") {
      diyas.push({ x: placeX, y: placeY, lit: true, phase: Math.random() * Math.PI * 2, seeded: false });
      audio.playDiyaLight();
      incrementLit(1);
    } else if (selectedItem === "fuljari") {
      emitFuljariSparks(handX, handY, 22);
      incrementLit(1);
    }
  }

  function handleCanvasTap(x, y) {
    if (!enteredFestival) return;

    // In Team Battle Mode, clicking throws the selected cracker right toward your click!
    if (battleMode && battleActive) {
      const player = fighters.find((f) => f.isPlayer);
      if (player && !player.dead) {
        fighterThrowCracker(player, selectedItem, x, y);
      }
      return;
    }

    // In Person Mode, clicking in the courtyard walks the person there & lights it!
    if (personMode && y >= horizonY - 8) {
      person.targetX = Math.max(40, Math.min(width - 40, x));
      person.targetY = clampGroundY(y);
      person.autoLightOnArrive = true;
      return;
    }

    // 1. Always allow touching existing unlit crackers or diyas to light them!
    if (tryIgniteExistingItem(x, y)) return;

    // 2. If user clicked in the sky while holding a ground item, launch a bonus sky rocket!
    const isSky = y < horizonY - 12;

    if (selectedItem === "fuljari") {
      emitFuljariSparks(x, y, 16);
      sparklerTrail.push({ x, y, life: 0.45 });
      incrementLit(1);
      return;
    }

    if (selectedItem === "lantern") {
      lanterns.push(createLanternObj(x, y));
      audio.playLanternRelease();
      incrementLit(1);
      return;
    }

    if (selectedItem === "skyshot") {
      const ss = createSkyShotObj(x, isSky ? horizonY + 26 : clampGroundY(y), true);
      skyshots.push(ss);
      igniteSkyShot(ss);
      return;
    }

    if (selectedItem === "rocket" || (isSky && selectedItem !== "diya")) {
      const targetX = isSky ? x : x + (Math.random() - 0.5) * 140;
      const targetY = isSky ? Math.max(55, y) : 80 + Math.random() * (horizonY * 0.5);
      const launchX = isSky ? width * (0.25 + Math.random() * 0.5) : x;
      const launchY = isSky ? horizonY + 12 : clampGroundY(y);
      launchRocket(launchX, launchY, targetX, targetY);
      return;
    }

    // Courtyard ground items
    const gy = clampGroundY(y);
    if (selectedItem === "kothi") {
      const k = createKothiObj(x, gy, true);
      kothis.push(k);
      audio.playKothiFountain(k.duration);
      incrementLit(1);
    } else if (selectedItem === "chakadi") {
      const c = createChakadiObj(x, gy, true);
      c.spinSpeed = 12;
      chakadis.push(c);
      audio.playChakadiSpin(c.duration);
      incrementLit(1);
    } else if (selectedItem === "ladi") {
      const l = createLadiObj(x, gy, true);
      ladis.push(l);
      incrementLit(1);
    } else if (selectedItem === "bomb") {
      const b = createBombObj(x, gy, true, false);
      bombs.push(b);
      audio.playSparkleTick();
      incrementLit(1);
    } else if (selectedItem === "bigbomb") {
      const b = createBombObj(x, gy, true, true);
      bombs.push(b);
      audio.playSparkleTick();
      incrementLit(1);
      showToast("🚨 મહા બોમ્બ! 2.2s માં ફૂટશે! • HUGE BOOM COMING!", 2600);
    } else if (selectedItem === "diya") {
      diyas.push({
        x,
        y: isSky ? horizonY + 14 : gy,
        lit: true,
        phase: Math.random() * Math.PI * 2,
        seeded: false,
      });
      audio.playDiyaLight();
      incrementLit(1);
    }
  }

  // --- Grand Finale Show ---
  function clearFinaleTimers() {
    finaleTimers.forEach((t) => clearTimeout(t));
    finaleTimers = [];
  }

  function startGrandFinale() {
    clearFinaleTimers();
    audio.init();
    celebrationBanner.classList.remove("hidden");
    showToast("🎆 મહા આતશબાજી શરૂ થઈ! • Grand Finale!", 4000);

    // Light all diyas immediately
    diyas.forEach((d) => { d.lit = true; });
    triggerRangoliWave();

    const schedule = (ms, fn) => {
      finaleTimers.push(setTimeout(fn, ms));
    };

    // Wave 1: Twin Kothis & Sky Rockets
    schedule(100, () => {
      kothis.push(createKothiObj(width * 0.2, horizonY + 55, true));
      kothis.push(createKothiObj(width * 0.8, horizonY + 55, true));
      audio.playKothiFountain(4.2);
      incrementLit(2);
    });
    schedule(400, () => launchRocket(width * 0.3, horizonY + 10, width * 0.28, height * 0.2));
    schedule(750, () => launchRocket(width * 0.7, horizonY + 10, width * 0.72, height * 0.22));
    schedule(1150, () => launchRocket(width * 0.5, horizonY + 10, width * 0.5, height * 0.16));

    // Wave 2: Triple Chakadis spinning together
    schedule(1800, () => {
      [0.28, 0.5, 0.72].forEach((rx) => {
        const c = createChakadiObj(width * rx, horizonY + (height - horizonY) * 0.54, true);
        c.spinSpeed = 14;
        chakadis.push(c);
      });
      audio.playChakadiSpin(4.5);
      incrementLit(3);
    });

    // Wave 3: Ladi + Lanterns + Rapid Rocket Barrage
    schedule(2600, () => {
      ladis.push(createLadiObj(width * 0.16, horizonY + (height - horizonY) * 0.44, true));
      ladis.push(createLadiObj(width * 0.84, horizonY + (height - horizonY) * 0.44, true));
      incrementLit(2);
    });

    for (let i = 0; i < 9; i++) {
      schedule(2900 + i * 480, () => {
        const tx = width * (0.14 + Math.random() * 0.72);
        const ty = height * (0.12 + Math.random() * 0.34);
        launchRocket(tx, horizonY + 10, tx + (Math.random() - 0.5) * 90, ty);
      });
    }

    schedule(4200, () => {
      for (let i = 0; i < 5; i++) {
        lanterns.push(createLanternObj(width * (0.15 + i * 0.17), horizonY - 10));
      }
      audio.playLanternRelease();
      incrementLit(5);
    });

    // Wave 4: Climax Golden Willow Sky + Twin Atom Bombs
    schedule(7400, () => {
      explodeFirework(width * 0.3, height * 0.22, PALETTES[0], "willow");
      explodeFirework(width * 0.7, height * 0.22, PALETTES[0], "willow");
      explodeFirework(width * 0.5, height * 0.15, PALETTES[1], "double");
      incrementLit(3);
    });
    schedule(8200, () => {
      explodeFirework(width * 0.22, height * 0.28, PALETTES[2], "double");
      explodeFirework(width * 0.78, height * 0.28, PALETTES[3], "double");
      explodeFirework(width * 0.5, height * 0.25, PALETTES[0], "willow");
      spawnTextFirework("HAPPY DIWALI", width * 0.5, height * 0.22);
      incrementLit(3);
    });

    schedule(10600, () => {
      celebrationBanner.classList.add("hidden");
    });
  }

  // --- Update Simulation ---
  function update(dt) {
    if (battleMode && battlePaused) return;
    time += dt;
    window.familyMilan?.update(dt);
    // Smooth animated transition between Night (0) and Sunset/Sanj (1)!
    const targetMix = window.diwaliSettings && window.diwaliSettings.timeMode === "sunset" ? 1 : 0;
    sunsetMix += (targetMix - sunsetMix) * Math.min(1, dt * 1.45);
    if (battleMode && battleActive) {
      battleElapsed += dt;
      if (matchClockEl) matchClockEl.textContent = formatClock(battleElapsed);
    }

    if (hitstopTimer > 0) {
      hitstopTimer = Math.max(0, hitstopTimer - dt);
      return;
    }

    if (barrierFlash > 0.01) barrierFlash = Math.max(0, barrierFlash - dt * 1.8);

    if (shakeMag > 0.1) shakeMag *= Math.pow(0.02, dt);
    else shakeMag = 0;

    if (skyFlash > 0.005) skyFlash *= Math.pow(0.06, dt);
    else skyFlash = 0;

    // Gentle ambient fireworks on the Entry screen so the website feels alive immediately!
    if (!enteredFestival) {
      idleShowTimer += dt;
      if (idleShowTimer > 1.7) {
        idleShowTimer = 0;
        const tx = width * (0.14 + Math.random() * 0.72);
        const ty = height * (0.14 + Math.random() * 0.34);
        explodeFirework(tx, ty, randomPalette(), ["chrysanthemum", "willow", "ring"][Math.floor(Math.random() * 3)]);
      }
    }

    // Update Team Battle Mode fighters (player control + smart AI!)
    if (battleMode && enteredFestival) {
      for (const f of fighters) {
        if (f.burnTimer > 0) f.burnTimer = Math.max(0, f.burnTimer - dt);
        if (f.burnCooldown > 0) f.burnCooldown = Math.max(0, f.burnCooldown - dt);
        if (f.sootTimer > 0) f.sootTimer = Math.max(0, f.sootTimer - dt);
        if (f.slowTimer > 0) f.slowTimer = Math.max(0, f.slowTimer - dt);
        if (f.lightAnim > 0) f.lightAnim = Math.max(0, f.lightAnim - dt);
        if (f.cdRocket > 0) f.cdRocket = Math.max(0, f.cdRocket - dt);
        if (f.rocketReloadTimer > 0) {
          f.rocketReloadTimer = Math.max(0, f.rocketReloadTimer - dt);
          if (f.rocketReloadTimer === 0 && f.rocketsLeft === 0) {
            f.rocketsLeft = ROCKET_CLIP_MAX;
          }
        }
        if (f.cdBomb > 0) f.cdBomb = Math.max(0, f.cdBomb - dt);
        if (f.cdBigBomb > 0) f.cdBigBomb = Math.max(0, f.cdBigBomb - dt);
        f.displayHp += (f.hp - f.displayHp) * Math.min(1, dt * 6);

        // Keep alive fighters strictly upright & straight at all times!
        if (!f.dead) {
          f.knockAngle = 0;
          f.knockSpin = 0;
          f.knockZ = 0;
        }

        // Physics knockback / tumble (alive fighters slide straight upright; only K.O. falls flat!)
        if (f.knockZ > 0 || Math.abs(f.knockVx) > 8) {
          f.x = clampBattleX(f.x + f.knockVx * dt, f.team);
          f.knockVx *= Math.pow(f.knockZ > 0 ? 0.52 : 0.04, dt);
          if (f.knockZ > 0) {
            f.knockZ += f.knockVz * dt;
            f.knockVz -= 980 * dt;
            if (f.dead) {
              f.knockAngle += f.knockSpin * dt;
              f.knockSpin *= Math.pow(0.68, dt);
            }
            if (f.knockZ <= 0) {
              f.knockZ = 0;
              if (Math.abs(f.knockVz) > 125) {
                f.knockVz = -f.knockVz * 0.34;
                f.knockSpin *= 0.45;
              } else {
                f.knockVz = 0;
                f.knockSpin = 0;
                f.knockAngle = f.dead ? Math.sign(f.facing || 1) * (Math.PI / 2) : 0;
              }
            }
            continue;
          }
          if (Math.abs(f.knockVx) <= 8) f.knockVx = 0;
        }

        if (f.dead) {
          f.ghostY = Math.min(80, f.ghostY + dt * 24);
          f.moving = false;
          continue;
        }

        // Slow factor right after getting hit (strong on bombs, snappy/light on rockets!)
        const speedMult = f.slowTimer > 1.8 ? 0.3 : f.slowTimer > 0.7 ? 0.48 : f.slowTimer > 0 ? 0.65 : 1;

        if (f.isPlayer) {
          let mx = joyX;
          let my = joyY;
          if (keysHeld.has("ArrowLeft") || keysHeld.has("KeyA")) mx -= 1;
          if (keysHeld.has("ArrowRight") || keysHeld.has("KeyD")) mx += 1;
          if (keysHeld.has("ArrowUp") || keysHeld.has("KeyW")) my -= 1;
          if (keysHeld.has("ArrowDown") || keysHeld.has("KeyS")) my += 1;
          const mag = Math.hypot(mx, my);
          if (mag > 0.08) {
            const norm = Math.min(1, mag);
            f.x = clampBattleX(f.x + (mx / mag) * 245 * norm * speedMult * dt, f.team);
            f.y = clampGroundY(f.y + (my / mag) * 180 * norm * speedMult * dt);
            f.facing = pointerX >= f.x ? 1 : -1;
            f.moving = true;
            f.walkPhase += dt * 11 * norm * speedMult;
          } else {
            f.moving = false;
            if (pointerX > 0) f.facing = pointerX >= f.x ? 1 : -1;
          }
        } else if (onlineMode) {
          // Ultra-smooth, low-lag interpolation for the opponent on the 2nd device!
          if (f.remoteTargetX !== undefined) {
            f.x += (f.remoteTargetX - f.x) * Math.min(1, dt * 18);
            f.y += (f.remoteTargetY - f.y) * Math.min(1, dt * 18);
            if (f.moving) f.walkPhase += dt * 11;
          }
        } else if (battleActive) {
          // Smart AI bot movement strictly on its own half, throwing ONLY rockets & bombs across!
          const enemy = getNearestEnemy(f);
          f.aiMoveTimer -= dt;
          if (f.aiMoveTimer <= 0) {
            f.aiMoveTimer = 0.85 + Math.random() * 1.1;
            const halfMin = f.team === "saffron" ? 64 : width / 2 + 64;
            const halfMax = f.team === "saffron" ? width / 2 - 64 : width - 64;
            f.aiTargetX = halfMin + Math.random() * Math.max(20, halfMax - halfMin);
            f.aiTargetY = clampGroundY(horizonY + 45 + Math.random() * (height - horizonY - 145));
          }
          const dx = f.aiTargetX - f.x;
          const dy = f.aiTargetY - f.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 18) {
            f.x = clampBattleX(f.x + (dx / dist) * 130 * speedMult * dt, f.team);
            f.y = clampGroundY(f.y + (dy / dist) * 100 * speedMult * dt);
            f.facing = enemy ? (enemy.x >= f.x ? 1 : -1) : dx >= 0 ? 1 : -1;
            f.moving = true;
            f.walkPhase += dt * 9 * speedMult;
          } else {
            f.moving = false;
            if (enemy) f.facing = enemy.x >= f.x ? 1 : -1;
          }

          f.aiAttackCd -= dt;
          if (f.aiAttackCd <= 0 && enemy) {
            // Weakened fair AI aim so shots are dodgeable & battles are fun!
            let weapon = null;
            if (f.cdBigBomb <= 0 && Math.random() < 0.22) {
              weapon = "bigbomb";
            } else if (f.cdBomb <= 0 && Math.random() < 0.45) {
              weapon = "bomb";
            } else if (f.rocketReloadTimer <= 0 && f.rocketsLeft > 0) {
              weapon = "rocket";
            }
            if (weapon) {
              const missX = (Math.random() - 0.5) * 260;
              const missY = (Math.random() - 0.5) * 136;
              fighterThrowCracker(f, weapon, enemy.x + missX, enemy.y + missY);
            }
            f.aiAttackCd = 2.4 + Math.random() * 1.9;
          }
        }
      }

      updateDockCooldownUI();
      // Live top HP bar sync every frame so ORANGE / BLUE health always updates smoothly in real time!
      {
        const sTeam = fighters.filter((f) => f.team === "saffron");
        const cTeam = fighters.filter((f) => f.team === "cyan");
        const sMax = Math.max(1, sTeam.length * 200);
        const cMax = Math.max(1, cTeam.length * 200);
        const sHp = sTeam.reduce((sum, f) => sum + Math.max(0, Math.round(f.hp)), 0);
        const cHp = cTeam.reduce((sum, f) => sum + Math.max(0, Math.round(f.hp)), 0);
        const sPct = Math.max(0, Math.min(100, Math.round((sHp / sMax) * 100)));
        const cPct = Math.max(0, Math.min(100, Math.round((cHp / cMax) * 100)));
        if (saffronHpFill) saffronHpFill.style.width = `${sPct}%`;
        if (cyanHpFill) cyanHpFill.style.width = `${cPct}%`;
        if (saffronHpText) saffronHpText.textContent = `${sHp}/${sMax}`;
        if (cyanHpText) cyanHpText.textContent = `${cHp}/${cMax}`;
        if (saffronAliveEl) saffronAliveEl.textContent = String(sTeam.filter((f) => !f.dead).length);
        if (cyanAliveEl) cyanAliveEl.textContent = String(cTeam.filter((f) => !f.dead).length);
      }

      // Send non-overlapping delta position + HP updates (eliminates mobile Wi-Fi lag!)
      if (onlineMode && battleActive && !moveInFlight) {
        netSyncTimer -= dt;
        if (netSyncTimer <= 0) {
          netSyncTimer = 0.04;
          const player = fighters.find((f) => f.isPlayer);
          if (player && !player.dead) {
            const nx = +(player.x / Math.max(1, width)).toFixed(4);
            const ny = +((player.y - horizonY) / Math.max(1, height - horizonY)).toFixed(4);
            const changed =
              Math.abs(nx - lastSentNx) > 0.002 ||
              Math.abs(ny - lastSentNy) > 0.002 ||
              player.moving !== lastSentMoving ||
              player.hp !== lastSentHp;
            if (changed) {
              lastSentNx = nx;
              lastSentNy = ny;
              lastSentMoving = player.moving;
              lastSentHp = player.hp;
              moveInFlight = true;
              sendNet({
                type: "move",
                nx,
                ny,
                hp: player.hp,
                facing: player.facing,
                moving: player.moving,
                name: player.name,
                level: player.level || 1,
                gender: player.gender,
              }).finally(() => {
                moveInFlight = false;
              });
            }
          }
        }
      }

      // Check burning cracker proximity damage ticks in Battle Mode
      for (const k of kothis) {
        if (!k.lit) continue;
        for (const f of fighters) {
          if (!f.dead && (!k.ownerTeam || f.team !== k.ownerTeam) && Math.hypot(f.x - k.x, f.y - k.y) < 78) {
            damageFighter(f, 6, k.x, k.y, 65, false, k.ownerName || "", k.ownerTeam, "🎆");
          }
        }
      }
      for (const c of chakadis) {
        if (!c.lit) continue;
        for (const f of fighters) {
          if (!f.dead && (!c.ownerTeam || f.team !== c.ownerTeam) && Math.hypot(f.x - c.x, f.y - c.y) < 78) {
            damageFighter(f, 7, c.x, c.y, 75, false, c.ownerName || "", c.ownerTeam, "🌀");
          }
        }
      }
    }

    // Update arcing thrown bombs flying over the invisible center barrier!
    for (let i = thrownBombs.length - 1; i >= 0; i--) {
      const tb = thrownBombs[i];
      tb.age += dt;
      const p = Math.min(1, tb.age / tb.flightTime);
      tb.x = tb.sx + (tb.tx - tb.sx) * p;
      tb.y = tb.sy + (tb.ty - tb.sy) * p - Math.sin(p * Math.PI) * tb.peakH;
      tb.rot += dt * 11 * (tb.tx >= tb.sx ? 1 : -1);

      if (Math.random() < 0.65) {
        addParticle({
          x: tb.x,
          y: tb.y - 8,
          vx: (Math.random() - 0.5) * 32,
          vy: -20 - Math.random() * 24,
          color: Math.random() > 0.35 ? "#FFD166" : "#FFFFFF",
          size: 2,
          life: 0.22 + Math.random() * 0.16,
          gravity: 140,
        });
      }

      if (p >= 1) {
        // Crash & EXPLODE immediately on impact at the aimed spot!
        const b = createBombObj(tb.tx, tb.ty, true, tb.isBig, tb.ownerTeam, tb.ownerName);
        detonateBomb(b);
        thrownBombs.splice(i, 1);
      }
    }

    // Update floating damage popups
    for (let i = damageTexts.length - 1; i >= 0; i--) {
      damageTexts[i].life -= dt;
      damageTexts[i].y -= 42 * dt;
      if (damageTexts[i].life <= 0) damageTexts.splice(i, 1);
    }

    // Update Person Mode character movement & sparkler hand
    if (personMode && enteredFestival) {
      if (person.burnTimer > 0) person.burnTimer = Math.max(0, person.burnTimer - dt);
      if (person.burnCooldown > 0) person.burnCooldown = Math.max(0, person.burnCooldown - dt);
      if (person.sootTimer > 0) person.sootTimer = Math.max(0, person.sootTimer - dt);
      if (person.slowTimer > 0) person.slowTimer = Math.max(0, person.slowTimer - dt);
      if (person.bubbleTimer > 0) person.bubbleTimer = Math.max(0, person.bubbleTimer - dt);

      // Airborne bomb knockback physics arc with realistic ground bounce & skid trail!
      if (person.knockZ > 0 || Math.abs(person.knockVx) > 8) {
        const hitWall = person.x <= 45 || person.x >= width - 45;
        if (hitWall) person.knockVx *= -0.45;
        person.x = Math.max(44, Math.min(width - 44, person.x + person.knockVx * dt));
        person.knockVx *= Math.pow(person.knockZ > 0 ? 0.52 : 0.14, dt);
        person.knockZ += person.knockVz * dt;
        person.knockVz -= 980 * dt;
        person.knockAngle += person.knockSpin * dt;
        person.knockSpin *= Math.pow(0.68, dt);

        // Realistic smoke & ember trail while hurled through the air
        if (Math.random() < 0.65) {
          addSmoke(person.x, person.y - person.knockZ - 24, 14, -person.knockVx * 0.12, -16, 0.24);
        }
        // Ground skid dust plume when sliding along the marble courtyard after landing
        if (person.knockZ <= 1 && Math.abs(person.knockVx) > 35 && Math.random() < 0.8) {
          addSmoke(person.x, person.y + 2, 16, -Math.sign(person.knockVx) * 35, -18, 0.3);
        }

        if (person.knockZ <= 0) {
          person.knockZ = 0;
          if (Math.abs(person.knockVz) > 125) {
            person.knockVz = -person.knockVz * 0.34;
            person.knockSpin *= 0.45;
            shakeMag = Math.max(shakeMag, 4.5);
            addSmoke(person.x, person.y + 2, 22, 0, -10, 0.28);
          } else {
            person.knockVz = 0;
            person.knockSpin = 0;
            if (person.dead) {
              person.knockAngle = Math.sign(person.facing || 1) * (Math.PI / 2);
            } else {
              person.knockAngle = 0;
            }
          }
        }
      } else if (person.dead) {
        // Gentle thin smoke wisps curling off the K.O.'d character & rising translucent spirit
        person.ghostY = Math.min(95, person.ghostY + dt * 26);
        person.moving = false;
        if (Math.random() < 0.08) {
          addSmoke(person.x + (Math.random() - 0.5) * 28, person.y - 10, 10, (Math.random() - 0.5) * 10, -28, 0.18);
        }
      } else {
        person.knockAngle *= Math.pow(0.01, dt);
        let mx = joyX;
        let my = joyY;
        if (keysHeld.has("ArrowLeft") || keysHeld.has("KeyA")) mx -= 1;
        if (keysHeld.has("ArrowRight") || keysHeld.has("KeyD")) mx += 1;
        if (keysHeld.has("ArrowUp") || keysHeld.has("KeyW")) my -= 1;
        if (keysHeld.has("ArrowDown") || keysHeld.has("KeyS")) my += 1;

        const magP = Math.hypot(mx, my);
        if (magP > 0.08) {
          person.targetX = null;
          person.targetY = null;
          person.autoLightOnArrive = false;
          const normP = Math.min(1, magP);
          mx /= magP;
          my /= magP;
          const pSpeedMult = person.slowTimer > 1.2 ? 0.34 : person.slowTimer > 0 ? 0.5 : 1;
          const spd = 230 * normP * pSpeedMult;
          person.x = Math.max(44, Math.min(width - 44, person.x + mx * spd * dt));
          person.y = clampGroundY(person.y + my * (spd * 0.72) * dt);
          if (mx < -0.1) person.facing = -1;
          else if (mx > 0.1) person.facing = 1;
          person.moving = true;
          person.walkPhase += dt * 10.5 * normP * pSpeedMult;
        } else if (person.targetX !== null && person.targetY !== null) {
          const dx = person.targetX - person.x;
          const dy = person.targetY - person.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 38) {
            const pSpeedMult = person.slowTimer > 1.2 ? 0.34 : person.slowTimer > 0 ? 0.5 : 1;
            const spd = 235 * pSpeedMult;
            person.x += (dx / dist) * spd * dt;
            person.y = clampGroundY(person.y + (dy / dist) * spd * 0.75 * dt);
            person.facing = dx >= 0 ? 1 : -1;
            person.moving = true;
            person.walkPhase += dt * 10.5 * pSpeedMult;
          } else {
            person.moving = false;
            person.targetX = null;
            person.targetY = null;
            if (person.autoLightOnArrive) {
              person.autoLightOnArrive = false;
              personTriggerLight();
            }
          }
        } else {
          person.moving = false;
        }
      }

      if (person.hopBack > 0) {
        person.hopBack = Math.max(0, person.hopBack - dt);
        person.x = Math.max(44, Math.min(width - 44, person.x - person.facing * 165 * dt));
      }

      if (person.lightAnim > 0) {
        person.lightAnim = Math.max(0, person.lightAnim - dt);
      }

      // Check proximity to actively burning crackers so the person gets singed!
      for (const k of kothis) {
        if (k.lit && Math.hypot(person.x - k.x, person.y - k.y) < 76) {
          triggerPersonBurn(k.x, k.y, "Ouch! 🔥 અરેરે!");
          break;
        }
      }
      if (person.burnCooldown <= 0) {
        for (const c of chakadis) {
          if (c.lit && Math.hypot(person.x - c.x, person.y - c.y) < 78) {
            triggerPersonBurn(c.x, c.y, "Hot!! 🔥 બળ્યું!");
            break;
          }
        }
      }
      if (person.burnCooldown <= 0) {
        for (const l of ladis) {
          if (l.lit && Math.hypot(person.x - l.x, person.y - l.y) < 74) {
            triggerPersonBurn(l.x, l.y, "Aahh! 🔥 ફૂટ્યું!");
            break;
          }
        }
      }

      // Subtle golden ember trail from the incense stick / sparkler in hand (scaled to larger person)
      const scaleP = 1.22 + ((person.y - horizonY) / Math.max(1, height - horizonY)) * 0.62;
      const reach = person.lightAnim > 0 ? 30 : 18;
      const hx = person.x + person.facing * reach * scaleP;
      const hy = person.y - person.knockZ - (person.lightAnim > 0 ? 22 : 34) * scaleP;
      if (Math.random() < 0.6) {
        addParticle({
          x: hx,
          y: hy,
          vx: (Math.random() - 0.5) * 32,
          vy: -16 - Math.random() * 26,
          color: Math.random() > 0.35 ? "#FFD166" : "#FFFFFF",
          size: 1.8 + Math.random() * 1.2,
          life: 0.28 + Math.random() * 0.24,
          gravity: 40,
        });
      }

      nearbyItem = getClosestUnlitItem(person.x, person.y, 92);
    } else {
      nearbyItem = null;
    }

    // Active Fuljari continuous trail while dragging
    if (enteredFestival && pointerDown && selectedItem === "fuljari") {
      emitFuljariSparks(pointerX, pointerY, 5);
      sparklerTrail.push({ x: pointerX, y: pointerY, life: 0.4 });
    }

    // Update sparkler trail
    for (let i = sparklerTrail.length - 1; i >= 0; i--) {
      sparklerTrail[i].life -= dt;
      if (sparklerTrail[i].life <= 0) sparklerTrail.splice(i, 1);
    }

    // Update rockets
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.age += dt;
      r.x += r.vx * dt + Math.sin(r.age * 28 + r.wobblePhase) * 28 * dt;
      r.y += r.vy * dt;
      if (!r.trail) r.trail = [];
      r.trail.push({ x: r.x, y: r.y });
      if (r.trail.length > 18) r.trail.shift();

      // Wide softer ascending glow spreading around rocket trail
      addBurstLight(r.x, r.y + 6, 250, r.palette[1], 0.24, 0.14);
      addGroundGlow(r.x, horizonY + 18, 340, r.palette[1], 0.12, 0.12);

      // Sparkling thrust tail
      for (let k = 0; k < 3; k++) {
        addParticle({
          x: r.x + (Math.random() - 0.5) * 4,
          y: r.y + 8,
          vx: (Math.random() - 0.5) * 26,
          vy: 48 + Math.random() * 48,
          color: k === 0 ? "#FFFFFF" : k === 1 ? "#FFF8D6" : "#FF9F1C",
          size: 2.6,
          life: 0.28 + Math.random() * 0.18,
          gravity: 50,
        });
      }

      // If rocket flies straight into a fanas, explode right next to it and destroy it!
      let directHitLantern = false;
      for (const ln of lanterns) {
        if (Math.hypot(ln.x - r.x, ln.y - r.y) < 34 * ln.scale) {
          directHitLantern = true;
          break;
        }
      }

      if (r.age >= r.duration || directHitLantern) {
        if (r.isSkyShot) {
          explodeSkyShotPanorama(r.x, r.y, r.palette, r.climax);
        } else {
          explodeFirework(r.x, r.y, r.palette, r.pattern, r.ownerTeam || null, Boolean(r.combatRocket), r.ownerName || "");
        }
        rockets.splice(i, 1);
      }
    }

    // Update SkyShot mortar boxes
    for (let i = skyshots.length - 1; i >= 0; i--) {
      const ss = skyshots[i];
      if (!ss.lit) continue;
      ss.shotTimer -= dt;
      if (ss.shotTimer <= 0 && ss.shotsFired < ss.totalShots) {
        fireSkyShotShell(ss, ss.shotsFired);
        ss.shotsFired++;
        ss.shotTimer = ss.shotsFired === ss.totalShots - 1 ? 0.68 : 0.42;
      }
      if (ss.shotsFired >= ss.totalShots) {
        ss.lit = false;
        ss.done = true;
      }
    }
    skyshots = skyshots.filter((ss) => !ss.done || skyshots.length < 3);

    // Update slow-growing luminous light cracks across the sky
    for (let i = lightningBolts.length - 1; i >= 0; i--) {
      const lb = lightningBolts[i];
      lb.age += dt;
      if (lb.age >= 0 && lb.age <= lb.growDuration) {
        lb.sparkTimer -= dt;
        if (lb.sparkTimer <= 0) {
          lb.sparkTimer = 0.06;
          const progress = Math.min(1, lb.age / lb.growDuration);
          const idx = Math.min(lb.points.length - 1, Math.floor(progress * (lb.points.length - 1)));
          const pt = lb.points[idx];
          // Tiny delicate crackling sparks twinkling at the advancing tip of each light thread
          addParticle({
            x: pt.x,
            y: pt.y,
            vx: (Math.random() - 0.5) * 32,
            vy: (Math.random() - 0.5) * 32 + 12,
            color: Math.random() > 0.4 ? lb.color : "#FFF8D6",
            size: 1.7 + Math.random() * 1.4,
            life: 0.42 + Math.random() * 0.35,
            gravity: 30,
            twinkle: true,
          });
        }
      }
      if (lb.age > lb.growDuration + lb.fadeDuration) {
        lightningBolts.splice(i, 1);
      }
    }

    // Update slowly blooming rainbow sky waves
    for (let i = rainbowWaves.length - 1; i >= 0; i--) {
      const rw = rainbowWaves[i];
      rw.age += dt;
      const total = rw.fadeIn + rw.hold + rw.fadeOut;
      if (rw.age >= total) {
        rainbowWaves.splice(i, 1);
      }
    }

    // Update shimmering "HAPPY DIWALI" firework text sparks
    for (let i = textSparks.length - 1; i >= 0; i--) {
      const sp = textSparks[i];
      sp.age += dt;
      const total = sp.formTime + sp.holdTime + sp.fallTime;
      if (sp.age >= total) {
        textSparks.splice(i, 1);
        continue;
      }
      if (sp.age < sp.formTime) {
        // Smooth ease-out burst from explosion center into exact letter position
        const ease = 1 - Math.pow(1 - Math.min(1, dt * 7.5), 2);
        sp.x += (sp.tx - sp.x) * ease;
        sp.y += (sp.ty - sp.y) * ease;
      } else if (sp.age < sp.formTime + sp.holdTime) {
        // Gentle shimmer breathing in place forming crisp readable letters
        sp.x = sp.tx + Math.sin(time * 2.5 + sp.phase) * 0.9;
        sp.y = sp.ty + Math.cos(time * 2.1 + sp.phase) * 0.9;
      } else {
        // Softly drift downward like falling golden stardust embers
        sp.vy += 42 * dt;
        sp.vx += Math.sin(time * 3 + sp.phase) * 8 * dt;
        sp.x += sp.vx * dt;
        sp.y += sp.vy * dt;
      }
    }

    // Update Kothis (Flower Pots / Anar)
    for (let i = kothis.length - 1; i >= 0; i--) {
      const k = kothis[i];
      if (!k.lit) continue;
      k.age += dt;
      const p = k.age / k.duration;
      const intensity = Math.sin(Math.min(1, p) * Math.PI);
      const power = (0.35 + intensity * 1.15) * k.scale;

      const nozzleX = k.x;
      const nozzleY = k.y - 30 * k.scale;
      const spawnCount = Math.max(4, Math.floor(14 * power));

      for (let s = 0; s < spawnCount; s++) {
        // Wide graceful fan spread for Kothi fountain!
        const spread = (Math.random() - 0.5) * (0.95 + intensity * 0.45);
        const speed = (220 + Math.random() * 310) * power;
        const color = s % 5 === 0 ? "#FFFFFF" : k.palette[s % k.palette.length];
        addParticle({
          x: nozzleX + (Math.random() - 0.5) * 6,
          y: nozzleY,
          vx: Math.sin(spread) * speed,
          vy: -Math.cos(spread) * speed,
          color,
          size: 1.7 + Math.random() * 2.0,
          life: 0.78 + Math.random() * 0.78,
          gravity: 265,
          drag: 0.992,
          shape: s % 3 === 0 ? "streak" : "circle",
          twinkle: Math.random() > 0.6,
          groundBounce: true,
        });
      }

      // Softer, wider light spread specifically dialed down for Kothi
      addGroundGlow(k.x, k.y + 4, 480 + intensity * 320, k.palette[1], 0.26 + intensity * 0.14, 0.24);
      addBurstLight(nozzleX, nozzleY - 70, 410 + intensity * 300, k.palette[0], 0.14 + intensity * 0.1, 0.14);
      triggerSkyWash(nozzleX, nozzleY - 120, 0.05 + intensity * 0.06, hexToRgbString(k.palette[1]));

      if (Math.random() < 0.22) {
        addSmoke(nozzleX + (Math.random() - 0.5) * 14, nozzleY - 22, 16, (Math.random() - 0.5) * 20, -38, 0.12);
      }

      if (k.age >= k.duration) {
        k.lit = false;
        k.done = true;
      }
    }

    // Update Chakadis (Ground Spinners)
    for (let i = chakadis.length - 1; i >= 0; i--) {
      const c = chakadis[i];
      if (!c.lit) continue;
      c.age += dt;
      const p = c.age / c.duration;
      const ramp = p < 0.22 ? 0.5 + p * 3.8 : p > 0.72 ? Math.max(0.15, (1 - p) * 3.5) : 1.35;
      c.spinSpeed = 16 * ramp;
      c.angle += c.spinSpeed * dt;

      // Slight dancing drift inside courtyard bounds
      c.x = Math.max(55, Math.min(width - 55, c.x + c.driftVx * dt * Math.min(1, ramp)));
      c.y = clampGroundY(c.y + c.driftVy * dt * Math.min(1, ramp));
      if (Math.random() < dt * 1.4) {
        c.driftVx = (Math.random() - 0.5) * 44;
        c.driftVy = (Math.random() - 0.5) * 14;
      }

      // Tangential spiral sparks flung horizontally in 3D perspective oval
      const arms = 2;
      for (let a = 0; a < arms; a++) {
        const theta = c.angle + a * Math.PI;
        const rx = Math.cos(theta) * 18;
        const ry = Math.sin(theta) * 8;
        const tx = -Math.sin(theta);
        const ty = Math.cos(theta) * 0.42;
        for (let s = 0; s < 6; s++) {
          const spd = (175 + Math.random() * 215) * Math.max(0.48, ramp);
          const jitter = (Math.random() - 0.5) * 0.45;
          addParticle({
            x: c.x + rx,
            y: c.y + ry,
            vx: (tx + jitter) * spd,
            vy: (ty - 0.28 - Math.random() * 0.22) * spd,
            color: s === 0 ? "#FFFFFF" : c.palette[(s + a) % c.palette.length],
            size: 1.8 + Math.random() * 1.8,
            life: 0.48 + Math.random() * 0.48,
            gravity: 205,
            drag: 0.968,
            shape: "streak",
            groundBounce: true,
          });
        }
      }

      addGroundGlow(c.x, c.y + 2, 430 + ramp * 240, c.palette[2], 0.38, 0.22);
      addBurstLight(c.x, c.y - 12, 360 + ramp * 210, c.palette[1], 0.24, 0.14);
      triggerSkyWash(c.x, c.y - 30, 0.06 + ramp * 0.06, hexToRgbString(c.palette[1]));

      if (c.age >= c.duration) {
        addShockwave(c.x, c.y, 48, c.palette[0], 2.5, 0.28);
        c.lit = false;
        c.done = true;
      }
    }

    // Update Ladis (Garland Crackers)
    for (let i = ladis.length - 1; i >= 0; i--) {
      const l = ladis[i];
      if (!l.lit) continue;
      l.popTimer -= dt;
      if (l.popTimer <= 0 && l.nextIndex < l.crackers.length) {
        const cr = l.crackers[l.nextIndex];
        cr.popped = true;
        const px = l.x + cr.ox;
        const py = l.y + cr.oy;
        audio.playLadiPop();
        shakeMag = Math.max(shakeMag, 3.2);
        triggerSkyWash(px, py - 20, 0.22, "255, 224, 130");
        addGroundGlow(px, py, 420, "#FFF3B0", 0.58, 0.32);
        addBurstLight(px, py - 18, 390, "#FFD166", 0.44, 0.24);
        addSmoke(px, py - 6, 12, (Math.random() - 0.5) * 36, -32 - Math.random() * 24, 0.2);

        for (let s = 0; s < 16; s++) {
          const a = Math.random() * Math.PI * 2;
          const spd = 75 + Math.random() * 215;
          addParticle({
            x: px, y: py,
            vx: Math.cos(a) * spd,
            vy: Math.sin(a) * spd - 62,
            color: s % 3 === 0 ? "#FFFFFF" : s % 2 === 0 ? "#FFD166" : "#FF6B35",
            size: 2.1,
            life: 0.28 + Math.random() * 0.28,
            gravity: 250,
          });
        }

        confetti.push({
          x: px, y: py,
          vx: (Math.random() - 0.5) * 260,
          vy: -85 - Math.random() * 190,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 18,
          w: 7, h: 3.5,
          color: "#E63946",
          life: 1.2 + Math.random() * 0.75,
        });

        l.nextIndex++;
        l.popTimer = 0.06 + Math.random() * 0.075;
        if (battleMode && l.nextIndex % 4 === 0) {
          applyBattleAreaDamage(px, py, 86, 10, l.ownerTeam, 95, false, l.ownerName || "", "🧨");
        }
      }
      if (l.nextIndex >= l.crackers.length) {
        l.done = true;
      }
    }

    // Update Atom Bombs
    for (let i = bombs.length - 1; i >= 0; i--) {
      const b = bombs[i];
      if (!b.lit) continue;
      b.age += dt;
      const fuseProgress = Math.min(1, b.age / b.fuseTime);
      const fx = b.x + 16 * (1 - fuseProgress * 0.75);
      const fy = b.y - 18 - (1 - fuseProgress) * 10;

      for (let s = 0; s < 3; s++) {
        addParticle({
          x: fx, y: fy,
          vx: (Math.random() - 0.5) * 75,
          vy: -40 - Math.random() * 85,
          color: s === 0 ? "#FFFFFF" : "#FFD166",
          size: 2,
          life: 0.18 + Math.random() * 0.16,
          gravity: 240,
        });
      }

      if (b.age >= b.fuseTime) {
        detonateBomb(b);
        bombs.splice(i, 1);
      }
    }

    // Remove finished non-idle ground items gently after a moment
    kothis = kothis.filter((k) => !k.done || kothis.length < 4);
    chakadis = chakadis.filter((c) => !c.done || chakadis.length < 4);
    ladis = ladis.filter((l) => !l.done);

    // Update gently drifting clouds & courtyard fireflies
    for (const cl of clouds) {
      cl.x += cl.vx * dt;
      if (cl.x > width + 180) cl.x = -180;
    }
    for (const ff of fireflies) {
      ff.x += ff.vx * dt;
      ff.y = ff.baseY + Math.sin(time * ff.speed + ff.phase) * 14;
      if (ff.x < -10) ff.x = width + 10;
      if (ff.x > width + 10) ff.x = -10;
    }

    // Update Sky Lanterns
    for (let i = lanterns.length - 1; i >= 0; i--) {
      const ln = lanterns[i];
      ln.y += ln.vy * dt;
      ln.x = ln.baseX + Math.sin(time * ln.swayFreq + ln.phase) * ln.swayAmp;
      if (ln.y < -80) {
        ln.y = horizonY + 10;
        ln.baseX = width * (0.1 + Math.random() * 0.8);
      }
    }

    // Update Particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.prevX = p.x;
      p.prevY = p.y;
      p.life -= dt;
      if (p.life <= 0) {
        particles.splice(i, 1);
        continue;
      }
      p.vx *= Math.pow(p.drag, dt * 60);
      p.vy *= Math.pow(p.drag, dt * 60);
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      if (p.groundBounce && p.y > height - 20) {
        p.y = height - 20;
        p.vy *= -0.35;
        p.vx *= 0.72;
      }
    }

    // Update Shockwaves
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.life -= dt;
      const t = 1 - sw.life / sw.maxLife;
      sw.r = 6 + (sw.maxRadius - 6) * (1 - Math.pow(1 - t, 3));
      if (sw.life <= 0) shockwaves.splice(i, 1);
    }

    // Update Smoke
    for (let i = smokePuffs.length - 1; i >= 0; i--) {
      const s = smokePuffs[i];
      s.life -= dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      s.size += dt * 16;
      if (s.life <= 0) smokePuffs.splice(i, 1);
    }

    // Update Confetti
    for (let i = confetti.length - 1; i >= 0; i--) {
      const cf = confetti[i];
      cf.life -= dt;
      cf.x += cf.vx * dt;
      cf.y += cf.vy * dt;
      cf.vy += 320 * dt;
      cf.rot += cf.vrot * dt;
      if (cf.life <= 0 || cf.y > height + 20) confetti.splice(i, 1);
    }

    // Update Ground Glows
    for (let i = groundGlows.length - 1; i >= 0; i--) {
      groundGlows[i].life -= dt;
      if (groundGlows[i].life <= 0) groundGlows.splice(i, 1);
    }

    // Update cooling crater scorch marks
    for (let i = scorchMarks.length - 1; i >= 0; i--) {
      scorchMarks[i].life -= dt;
      if (scorchMarks[i].life <= 0) scorchMarks.splice(i, 1);
    }

    // Update Big Volumetric Burst Lights
    for (let i = burstLights.length - 1; i >= 0; i--) {
      burstLights[i].life -= dt;
      if (burstLights[i].life <= 0) burstLights.splice(i, 1);
    }

    // Update Rangoli Ripples
    for (let i = rangoliRipples.length - 1; i >= 0; i--) {
      const rr = rangoliRipples[i];
      rr.life -= dt;
      const t = 1 - rr.life / rr.maxLife;
      rr.r = rangoliRadius * 0.25 + (rr.maxR - rangoliRadius * 0.25) * (1 - Math.pow(1 - t, 2.5));
      if (rr.life <= 0) rangoliRipples.splice(i, 1);
    }
  }

  // --- Rendering ---
  function drawSkyAndBackdrop() {
    const arenaKey = getArenaKey();
    const isVillage = arenaKey === "village";
    const isRiverfront = arenaKey === "riverfront";
    const lerpC = (a, b, t) => Math.round(a + (b - a) * t);
    const mixRgb = (c1, c2, t) =>
      `rgb(${lerpC(c1[0], c2[0], t)}, ${lerpC(c1[1], c2[1], t)}, ${lerpC(c1[2], c2[2], t)})`;

    // Each map & level has its own distinct sky colour theme (blending smoothly Night <-> Sunset)!
    const useLevelMood = battleMode || isBattlePreviewOpen();
    const levelMood = useLevelMood
      ? window.arenaThemes?.getSkyMood(arenaKey, getArenaLevel(arenaKey))
      : null;
    const grad = ctx.createLinearGradient(0, 0, 0, horizonY + 34);
    if (levelMood) {
      grad.addColorStop(0, mixRgb(levelMood.top, [32, 24, 68], sunsetMix * 0.55));
      grad.addColorStop(0.5, mixRgb(levelMood.mid, [118, 48, 78], sunsetMix * 0.55));
      grad.addColorStop(1, mixRgb(levelMood.horizon, [242, 162, 82], sunsetMix * 0.55));
    } else if (isVillage) {
      // Warm saffron-amber & indigo evening sky over Gujarati village
      grad.addColorStop(0, mixRgb([12, 8, 28], [42, 24, 64], sunsetMix));
      grad.addColorStop(0.38, mixRgb([38, 14, 34], [122, 48, 56], sunsetMix));
      grad.addColorStop(0.7, mixRgb([78, 28, 28], [208, 96, 48], sunsetMix));
      grad.addColorStop(0.92, mixRgb([118, 48, 26], [244, 162, 68], sunsetMix));
      grad.addColorStop(1, mixRgb([146, 68, 32], [250, 210, 118], sunsetMix));
    } else if (isRiverfront) {
      // Crisp deep sapphire, peacock teal & silver moonlight sky over Riverfront Ghat
      grad.addColorStop(0, mixRgb([2, 8, 22], [18, 32, 68], sunsetMix));
      grad.addColorStop(0.4, mixRgb([6, 24, 52], [32, 68, 108], sunsetMix));
      grad.addColorStop(0.74, mixRgb([10, 48, 78], [58, 118, 142], sunsetMix));
      grad.addColorStop(0.94, mixRgb([18, 76, 102], [128, 178, 192], sunsetMix));
      grad.addColorStop(1, mixRgb([28, 104, 122], [188, 216, 214], sunsetMix));
    } else {
      // Royal midnight purple & gold amethyst sky for Royal Palace
      grad.addColorStop(0, mixRgb([3, 1, 13], [30, 26, 74], sunsetMix));
      grad.addColorStop(0.38, mixRgb([11, 4, 36], [90, 42, 94], sunsetMix));
      grad.addColorStop(0.7, mixRgb([28, 11, 59], [192, 86, 64], sunsetMix));
      grad.addColorStop(0.92, mixRgb([56, 18, 66], [242, 153, 74], sunsetMix));
      grad.addColorStop(1, mixRgb([87, 29, 60], [247, 200, 115], sunsetMix));
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, horizonY + 34);

    // Map-matched atmospheric horizon haze
    const haze = ctx.createLinearGradient(0, horizonY - 120, 0, horizonY + 26);
    if (levelMood) {
      haze.addColorStop(0, `rgba(${levelMood.haze}, 0)`);
      haze.addColorStop(0.68, `rgba(${levelMood.haze}, 0.16)`);
      haze.addColorStop(1, `rgba(${levelMood.haze}, 0.30)`);
    } else if (isRiverfront) {
      haze.addColorStop(0, "rgba(78, 205, 196, 0)");
      haze.addColorStop(0.7, "rgba(56, 196, 212, 0.14)");
      haze.addColorStop(1, "rgba(128, 232, 224, 0.24)");
    } else if (isVillage) {
      haze.addColorStop(0, "rgba(255, 160, 50, 0)");
      haze.addColorStop(0.7, "rgba(255, 136, 42, 0.18)");
      haze.addColorStop(1, "rgba(255, 196, 86, 0.28)");
    } else {
      haze.addColorStop(0, "rgba(255, 130, 70, 0)");
      haze.addColorStop(0.7, "rgba(255, 118, 62, 0.14)");
      haze.addColorStop(1, "rgba(255, 168, 78, 0.24)");
    }
    ctx.fillStyle = haze;
    ctx.fillRect(0, horizonY - 120, width, 146);

    // Dynamic radial sky illumination spreading outward from the exact cracker blast!
    if (skyFlash > 0.01) {
      const fx = skyFlashX || width * 0.5;
      const fy = skyFlashY || horizonY * 0.45;
      const spreadR = Math.max(width, height) * 0.95;
      const sf = ctx.createRadialGradient(fx, fy, 10, fx, fy, spreadR);
      sf.addColorStop(0, `rgba(${skyFlashColor}, ${Math.min(0.72, skyFlash * 0.78).toFixed(3)})`);
      sf.addColorStop(0.42, `rgba(${skyFlashColor}, ${(skyFlash * 0.36).toFixed(3)})`);
      sf.addColorStop(1, `rgba(${skyFlashColor}, ${(skyFlash * 0.12).toFixed(3)})`);
      ctx.fillStyle = sf;
      ctx.fillRect(0, 0, width, height);
    }

    // Twinkling multi-tinted stars with delicate cross-sparkle on brightest stars
    for (const s of stars) {
      const tw = 0.35 + 0.65 * Math.sin(time * s.speed + s.phase);
      ctx.fillStyle = `rgba(${s.rgb}, ${tw.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
      if (s.cross && tw > 0.72) {
        const len = s.r * 3.8 * tw;
        ctx.strokeStyle = `rgba(${s.rgb}, ${(tw * 0.55).toFixed(3)})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(s.x - len, s.y);
        ctx.lineTo(s.x + len, s.y);
        ctx.moveTo(s.x, s.y - len);
        ctx.lineTo(s.x, s.y + len);
        ctx.stroke();
      }
    }

    // Soft drifting translucent night clouds illuminated by fireworks & moonlight
    for (const cl of clouds) {
      for (const pf of cl.puffs) {
        const cx = cl.x + pf.ox;
        const cy = cl.y + pf.oy;
        const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, pf.r);
        if (skyFlash > 0.08) {
          cg.addColorStop(0, `rgba(${skyFlashColor}, ${(cl.alpha + skyFlash * 0.18).toFixed(3)})`);
        } else {
          cg.addColorStop(0, `rgba(195, 165, 225, ${cl.alpha.toFixed(3)})`);
        }
        cg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.arc(cx, cy, pf.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Slowly expanding, dreamy multicolor illumination blooming across the whole sky!
    if (rainbowWaves.length > 0) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      const maxR = Math.max(width, height) * 1.15;
      for (const rw of rainbowWaves) {
        let env = 0;
        if (rw.age < rw.fadeIn) {
          const p = rw.age / rw.fadeIn;
          env = p * p * (3 - 2 * p);
        } else if (rw.age < rw.fadeIn + rw.hold) {
          env = 1;
        } else {
          const p = Math.min(1, (rw.age - rw.fadeIn - rw.hold) / rw.fadeOut);
          env = 1 - p * p * (3 - 2 * p);
        }

        const spread = maxR * (0.2 + 0.8 * Math.min(1, rw.age / (rw.fadeIn * 1.15)));
        const rg = ctx.createRadialGradient(rw.x, rw.y, 12, rw.x, rw.y, spread);
        rg.addColorStop(0, hexToRgba(rw.colors[1], env * rw.maxAlpha * 0.95));
        rg.addColorStop(0.28, hexToRgba(rw.colors[0], env * rw.maxAlpha * 0.72));
        rg.addColorStop(0.56, hexToRgba(rw.colors[3], env * rw.maxAlpha * 0.52));
        rg.addColorStop(0.8, hexToRgba(rw.colors[2], env * rw.maxAlpha * 0.34));
        rg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = rg;
        ctx.fillRect(0, 0, width, horizonY + 26);

        const ribbon = ctx.createLinearGradient(0, horizonY * 0.1, width, horizonY);
        rw.colors.slice(0, 6).forEach((col, idx) => {
          ribbon.addColorStop(idx / 5, hexToRgba(col, env * rw.maxAlpha * 0.42));
        });
        ctx.fillStyle = ribbon;
        ctx.fillRect(0, 0, width, horizonY + 18);
      }
      ctx.restore();
    }

    // Smoothly rising moon / setting sun between Night and Sunset!
    const moonX = width * 0.90;
    const nightMoonY = Math.max(82, horizonY * 0.19);
    const sunsetSunY = horizonY - 36;
    const moonY = nightMoonY + (sunsetSunY - nightMoonY) * sunsetMix;
    const nightMoonR = Math.max(24, Math.min(42, width * 0.035));
    const sunsetSunR = Math.max(40, Math.min(64, width * 0.052));
    const moonR = nightMoonR + (sunsetSunR - nightMoonR) * sunsetMix;
    const halo = ctx.createRadialGradient(moonX, moonY, moonR * 0.5, moonX, moonY, moonR * 5.2);
    halo.addColorStop(0, "rgba(255, 240, 185, 0.42)");
    halo.addColorStop(0.32, "rgba(255, 200, 105, 0.18)");
    halo.addColorStop(0.7, "rgba(255, 145, 72, 0.06)");
    halo.addColorStop(1, "rgba(255, 179, 71, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 5.2, 0, Math.PI * 2);
    ctx.fill();

    const moonFill = ctx.createRadialGradient(moonX - moonR * 0.25, moonY - moonR * 0.25, 2, moonX, moonY, moonR);
    moonFill.addColorStop(0, "#FFFFF4");
    moonFill.addColorStop(0.68, "#FFE9A8");
    moonFill.addColorStop(1, "#F2B84B");
    ctx.fillStyle = moonFill;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();

    // Subtle soft lunar craters
    ctx.fillStyle = "rgba(195, 140, 62, 0.14)";
    ctx.beginPath();
    ctx.arc(moonX - moonR * 0.28, moonY - moonR * 0.14, moonR * 0.22, 0, Math.PI * 2);
    ctx.arc(moonX + moonR * 0.24, moonY + moonR * 0.18, moonR * 0.18, 0, Math.PI * 2);
    ctx.arc(moonX + moonR * 0.08, moonY - moonR * 0.34, moonR * 0.12, 0, Math.PI * 2);
    ctx.fill();

    // Floating Sky Lanterns (kandils)
    for (const ln of lanterns) {
      drawLantern(ln);
    }

    // In Battle / Setup preview, each level renders its own complete standalone theme!
    if (battleMode || isBattlePreviewOpen()) {
      return;
    }

    // Map-specific background skyline: Riverfront Bridge / Village Houses / Royal Palace!
    if (isRiverfront) {
      // Distant illuminated city silhouette across the river
      for (const fb of farBuildings) {
        const topY = horizonY - Math.max(30, fb.h * 0.72) - 24;
        ctx.fillStyle = "#082036";
        ctx.fillRect(fb.x, topY, fb.w, fb.h + 24);
        // Subtle turquoise & pearl city lights across the river
        for (let wx = fb.x + 8; wx < fb.x + fb.w - 6; wx += 14) {
          const tw = 0.5 + 0.5 * Math.sin(time * 2.5 + wx * 0.17);
          ctx.fillStyle = wx % 28 === 0
            ? `rgba(128, 237, 230, ${(0.55 * tw).toFixed(2)})`
            : `rgba(255, 224, 150, ${(0.55 * tw).toFixed(2)})`;
          ctx.fillRect(wx, topY + 10, 3, 4);
        }
      }

      // Grand illuminated Arched Riverfront Bridge (Sabarmati-style festive span!)
      const bridgeY = horizonY - 46;
      const arches = Math.max(4, Math.floor(width / 170));
      const archW = width / arches;
      ctx.fillStyle = "#0B2942";
      ctx.fillRect(0, bridgeY, width, 10);
      // Glowing cyan-gold LED bridge deck strip
      const deckGrad = ctx.createLinearGradient(0, bridgeY, width, bridgeY);
      deckGrad.addColorStop(0, "rgba(78, 205, 196, 0.85)");
      deckGrad.addColorStop(0.5, "rgba(255, 232, 163, 0.95)");
      deckGrad.addColorStop(1, "rgba(78, 205, 196, 0.85)");
      ctx.fillStyle = deckGrad;
      ctx.fillRect(0, bridgeY - 2, width, 2.5);

      for (let ai = 0; ai < arches; ai++) {
        const ax = ai * archW;
        const acx = ax + archW * 0.5;
        ctx.strokeStyle = "rgba(120, 232, 228, 0.72)";
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.arc(acx, bridgeY + 4, archW * 0.42, Math.PI, 0);
        ctx.stroke();

        // Bridge pillars descending to the river
        ctx.fillStyle = "#092238";
        ctx.fillRect(ax - 5, bridgeY + 4, 10, 44);
        // Subtle vertical turquoise light accent on pillar
        ctx.fillStyle = "rgba(110, 232, 226, 0.52)";
        ctx.fillRect(ax - 1, bridgeY + 8, 2, 34);
      }

      // Gently rippling moonlit river ribbon right along the horizon!
      const riverTop = horizonY - 28;
      const rGrad = ctx.createLinearGradient(0, riverTop, 0, horizonY + 8);
      rGrad.addColorStop(0, "#0A3352");
      rGrad.addColorStop(0.55, "#0D4D6E");
      rGrad.addColorStop(1, "#0B3A54");
      ctx.fillStyle = rGrad;
      ctx.fillRect(0, riverTop, width, 34);

      // Animated shimmering water ripples
      ctx.strokeStyle = "rgba(155, 240, 240, 0.28)";
      ctx.lineWidth = 1.2;
      for (let ri = 0; ri < 14; ri++) {
        const ry = riverTop + 4 + (ri % 4) * 6;
        const rx = ((ri * 137 + time * (16 + (ri % 3) * 7)) % (width + 80)) - 40;
        const rw = 24 + (ri % 4) * 10;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.quadraticCurveTo(rx + rw * 0.5, ry + Math.sin(time * 3 + ri) * 1.6, rx + rw, ry);
        ctx.stroke();
      }

      // Gently gliding glowing floating water diyas across the river!
      const floatCount = Math.max(8, Math.floor(width / 120));
      for (let fi = 0; fi < floatCount; fi++) {
        const fx = ((fi * (width / floatCount) + time * (10 + (fi % 3) * 4)) % (width + 60)) - 30;
        const fy = riverTop + 10 + (fi % 3) * 6 + Math.sin(time * 2.2 + fi) * 1.4;
        const fl = 0.72 + 0.28 * Math.sin(time * 6.5 + fi * 1.7);
        ctx.fillStyle = `rgba(255, 200, 96, ${(0.28 * fl).toFixed(2)})`;
        ctx.beginPath();
        ctx.ellipse(fx, fy + 2, 11, 4.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#C85A32";
        ctx.beginPath();
        ctx.ellipse(fx, fy + 2, 4.8, 2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFF3B0";
        ctx.beginPath();
        ctx.arc(fx, fy - 1, 2 * fl + 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    // Far misty royal palace silhouette layer (depth)
    for (const fb of farBuildings) {
      const topY = horizonY - fb.h;
      ctx.fillStyle = "#1E0C34";
      ctx.fillRect(fb.x, topY, fb.w, fb.h + 8);
      if (fb.hasDome) {
        const cx = fb.x + fb.w * 0.5;
        const dr = Math.min(fb.w * 0.32, 34);
        ctx.beginPath();
        ctx.arc(cx, topY, dr, Math.PI, 0);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx - 3, topY - dr + 2);
        ctx.lineTo(cx, topY - dr - 20);
        ctx.lineTo(cx + 3, topY - dr + 2);
        ctx.fill();
      }
      if (fb.hasMinaret) {
        ctx.fillRect(fb.x + 6, topY - 28, 7, 30);
        ctx.fillRect(fb.x + fb.w - 13, topY - 28, 7, 30);
      }
    }

    // Foreground ornate Haveli/Palace OR cozy Gujarati Village/Gaam skyline!
    for (let bi = 0; bi < buildings.length; bi++) {
      const b = buildings[bi];
      const topY = horizonY - b.h;
      if (isVillage) {
        // Sloped tiled village house (gaam nu ghar) with glowing Diwali lights, windows & mandir
        const wallH = Math.min(58, b.h * 0.88);
        const wallTop = horizonY - wallH;
        const wallColors = ["#4A2721", "#3D2129", "#522E20", "#382126"];
        ctx.fillStyle = wallColors[bi % wallColors.length];
        ctx.fillRect(b.x + 3, wallTop, b.w - 6, wallH + 6);

        // Warm ochre plaster trim band at bottom (otlo base)
        ctx.fillStyle = "rgba(218, 152, 86, 0.24)";
        ctx.fillRect(b.x + 3, horizonY - 8, b.w - 6, 8);

        // Sloped clay naliya roof
        const roofPeakX = b.x + b.w * 0.5;
        const roofPeakY = wallTop - 24;
        const roofGrad = ctx.createLinearGradient(0, roofPeakY, 0, wallTop + 2);
        roofGrad.addColorStop(0, "#8E3A26");
        roofGrad.addColorStop(1, "#4E1C18");
        ctx.fillStyle = roofGrad;
        ctx.beginPath();
        ctx.moveTo(b.x - 5, wallTop + 3);
        ctx.lineTo(roofPeakX, roofPeakY);
        ctx.lineTo(b.x + b.w + 5, wallTop + 3);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "rgba(255, 209, 102, 0.42)";
        ctx.lineWidth = 1.3;
        ctx.stroke();

        // Clay tile ridges along sloped roof
        ctx.strokeStyle = "rgba(35, 10, 10, 0.35)";
        ctx.lineWidth = 1;
        for (let r = 1; r <= 3; r++) {
          const t = r / 4;
          const ry = roofPeakY + (wallTop + 3 - roofPeakY) * t;
          const rxL = roofPeakX - (roofPeakX - (b.x - 5)) * t;
          const rxR = roofPeakX + (b.x + b.w + 5 - roofPeakX) * t;
          ctx.beginPath();
          ctx.moveTo(rxL, ry);
          ctx.lineTo(rxR, ry);
          ctx.stroke();
        }

        // Festive Diwali lights draped across roof edges & horizontal eave!
        const bulbColors = ["#FFD166", "#FF5D8F", "#FF9F1C", "#4ECDC4", "#FFF3B0"];
        const eaveCount = Math.max(5, Math.floor(b.w / 14));
        ctx.strokeStyle = "rgba(255, 220, 130, 0.32)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(b.x - 3, wallTop + 4);
        ctx.quadraticCurveTo(roofPeakX, wallTop + 10, b.x + b.w + 3, wallTop + 4);
        ctx.stroke();
        for (let li = 0; li <= eaveCount; li++) {
          const t = li / eaveCount;
          const lx = b.x - 2 + (b.w + 4) * t;
          const ly = wallTop + 4 + Math.sin(t * Math.PI) * 5.5;
          const tw = 0.65 + 0.35 * Math.sin(time * 4.5 + li * 1.1 + bi * 1.7);
          const col = bulbColors[(li + bi) % bulbColors.length];
          ctx.fillStyle = hexToRgba(col, 0.24 * tw);
          ctx.beginPath();
          ctx.arc(lx, ly, 5.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = hexToRgba(col, 0.95 * tw);
          ctx.beginPath();
          ctx.arc(lx, ly, 1.9, 0, Math.PI * 2);
          ctx.fill();
        }

        // Roof-slope warm fairy lights
        for (let si = 1; si <= 3; si++) {
          const st = si / 4;
          const tw = 0.65 + 0.35 * Math.sin(time * 3.8 + si + bi);
          const pLx = b.x - 3 + (roofPeakX - (b.x - 3)) * st;
          const pLy = wallTop + 2 + (roofPeakY - (wallTop + 2)) * st;
          const pRx = b.x + b.w + 3 + (roofPeakX - (b.x + b.w + 3)) * st;
          const pRy = pLy;
          ctx.fillStyle = `rgba(255, 226, 130, ${(0.92 * tw).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(pLx, pLy, 1.6, 0, Math.PI * 2);
          ctx.arc(pRx, pRy, 1.6, 0, Math.PI * 2);
          ctx.fill();
        }

        // Small glowing shuttered windows (bari) on both sides of the doorway
        const winY = wallTop + wallH * 0.36;
        const winOffsets = b.w > 66 ? [-0.26, 0.26] : [-0.24];
        for (const off of winOffsets) {
          const wx = roofPeakX + b.w * off;
          const wf = 0.72 + 0.28 * Math.sin(time * 2.8 + wx * 0.2);
          ctx.fillStyle = `rgba(255, 196, 86, ${(0.22 * wf).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(wx, winY + 4, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = `rgba(255, 214, 118, ${(0.88 * wf).toFixed(2)})`;
          ctx.fillRect(wx - 4, winY, 8, 9);
          ctx.strokeStyle = "#3A1914";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(wx, winY);
          ctx.lineTo(wx, winY + 9);
          ctx.stroke();
        }

        // Small village temple (mandir) with glowing kalash, lights & fluttering saffron flag
        if (bi === 2) {
          const tx = b.x + b.w * 0.5;
          const wave = Math.sin(time * 3.4) * 2.6;
          ctx.fillStyle = "#5C2A24";
          ctx.fillRect(tx - 20, horizonY - 64, 40, 68);
          ctx.fillStyle = "#8B3626";
          ctx.beginPath();
          ctx.moveTo(tx - 25, horizonY - 64);
          ctx.lineTo(tx, horizonY - 108);
          ctx.lineTo(tx + 25, horizonY - 64);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = "#FFD166";
          ctx.lineWidth = 1.8;
          ctx.stroke();
          // Golden kalash & flagpole
          ctx.beginPath();
          ctx.moveTo(tx, horizonY - 108);
          ctx.lineTo(tx, horizonY - 130);
          ctx.stroke();
          ctx.fillStyle = "#FFD166";
          ctx.beginPath();
          ctx.arc(tx, horizonY - 109, 3.8, 0, Math.PI * 2);
          ctx.fill();
          // Fluttering saffron dhaja (temple flag)
          ctx.fillStyle = "#FF6B35";
          ctx.beginPath();
          ctx.moveTo(tx, horizonY - 129);
          ctx.quadraticCurveTo(tx + 8, horizonY - 125 + wave, tx + 17, horizonY - 122 + wave);
          ctx.lineTo(tx, horizonY - 116);
          ctx.closePath();
          ctx.fill();
          // Glowing temple arch doorway
          ctx.fillStyle = "rgba(255, 224, 130, 0.92)";
          ctx.beginPath();
          ctx.arc(tx, horizonY - 18, 8, Math.PI, 0);
          ctx.lineTo(tx + 8, horizonY);
          ctx.lineTo(tx - 8, horizonY);
          ctx.closePath();
          ctx.fill();
        }

        // Occasional lush gently swaying neem tree between huts
        if (bi % 3 === 0) {
          const tx = b.x + b.w - 2;
          const leafSway = Math.sin(time * 1.1 + bi) * 2.4;
          ctx.fillStyle = "#261510";
          ctx.fillRect(tx - 3.5, horizonY - 48, 7, 50);
          ctx.fillStyle = sunsetMix > 0.5 ? "#356643" : "#1B4230";
          ctx.beginPath();
          ctx.arc(tx + leafSway, horizonY - 56, 23, 0, Math.PI * 2);
          ctx.arc(tx - 15 + leafSway * 0.7, horizonY - 45, 15, 0, Math.PI * 2);
          ctx.arc(tx + 15 + leafSway * 0.7, horizonY - 45, 15, 0, Math.PI * 2);
          ctx.fill();
        }

        // Hanging warm brass kandil lantern & arched glowing doorway
        const kSway = Math.sin(time * 1.5 + bi * 1.3) * 2.2;
        const lx = roofPeakX + kSway;
        ctx.fillStyle = "rgba(255, 200, 90, 0.25)";
        ctx.beginPath();
        ctx.arc(lx, wallTop + 12, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = bi % 2 === 0 ? "#FFD166" : "#FF6B6B";
        ctx.beginPath();
        ctx.arc(lx, wallTop + 12, 3.6, 0, Math.PI * 2);
        ctx.fill();

        const dw = 12;
        ctx.fillStyle = "rgba(255, 206, 108, 0.85)";
        ctx.beginPath();
        ctx.arc(roofPeakX, horizonY - 14, dw / 2, Math.PI, 0);
        ctx.lineTo(roofPeakX + dw / 2, horizonY);
        ctx.lineTo(roofPeakX - dw / 2, horizonY);
        ctx.closePath();
        ctx.fill();
        continue;
      }

      const bg = ctx.createLinearGradient(0, topY, 0, horizonY);
      bg.addColorStop(0, "#170929");
      bg.addColorStop(1, "#0D0419");
      ctx.fillStyle = bg;
      ctx.fillRect(b.x, topY, b.w, b.h + 6);

      // Decorative scalloped parapet crenelations
      ctx.fillStyle = "#1E0C32";
      const merlons = Math.max(3, Math.floor(b.w / 14));
      const mw = b.w / merlons;
      for (let m = 0; m < merlons; m++) {
        ctx.beginPath();
        ctx.arc(b.x + m * mw + mw * 0.5, topY, mw * 0.36, Math.PI, 0);
        ctx.fill();
      }

      if (b.hasDome) {
        const cx = b.x + b.w * 0.5;
        const dr = Math.min(b.w * 0.35, 30);
        ctx.fillStyle = "#150726";
        ctx.beginPath();
        ctx.arc(cx, topY, dr, Math.PI, 0);
        ctx.fill();
        if (b.hasSpire) {
          ctx.beginPath();
          ctx.moveTo(cx - 4, topY - dr + 2);
          ctx.lineTo(cx, topY - dr - 18);
          ctx.lineTo(cx + 4, topY - dr + 2);
          ctx.fill();
        }
      }

      // Dynamic rooftop light rim whenever crackers light up the sky!
      if (skyFlash > 0.04 || rainbowWaves.length > 0) {
        const bCenter = b.x + b.w * 0.5;
        const distFactor = Math.max(0.28, 1 - Math.abs(bCenter - (skyFlashX || width * 0.5)) / (width * 0.92));
        const rimAlpha = Math.min(0.85, (skyFlash * 0.95 + (rainbowWaves.length > 0 ? 0.25 : 0)) * distFactor);
        ctx.strokeStyle = `rgba(${skyFlashColor}, ${rimAlpha.toFixed(3)})`;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(b.x, topY);
        ctx.lineTo(b.x + b.w, topY);
        ctx.stroke();
      }

      // Tiny twinkling fairy lights draped across haveli roofline
      const lightStep = 14;
      for (let lx = b.x + 7; lx < b.x + b.w - 4; lx += lightStep) {
        const drop = Math.sin(((lx - b.x) / b.w) * Math.PI) * 5;
        const tw = 0.55 + 0.45 * Math.sin(time * 4 + lx * 0.25);
        ctx.fillStyle = `rgba(255, 224, 125, ${tw.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(lx, topY + 2 + drop, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Warm arched palace windows with gentle glow halo
      for (const w of b.windows) {
        if (!w.lit) continue;
        const wx = b.x + w.rx * b.w;
        const wy = topY + w.ry * b.h;
        const flicker = 0.68 + 0.32 * Math.sin(time * 3.2 + wx * 0.3);
        ctx.fillStyle = `rgba(${w.tint}, ${(0.16 * flicker).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(wx, wy + 1, 9, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${w.tint}, ${(0.78 * flicker).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(wx, wy, 3.4, Math.PI, 0);
        ctx.lineTo(wx + 3.4, wy + 6);
        ctx.lineTo(wx - 3.4, wy + 6);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  // Gently swaying Gujarati village marigold & mango-leaf toran across the chowk backdrop
  function drawVillageToran() {
    const spans = Math.max(4, Math.min(7, Math.floor(width / 220)));
    const segW = width / spans;
    const poleTopY = horizonY - 56;
    const poleBaseY = horizonY + 8;

    ctx.save();
    // Wooden carved village poles supporting the toran
    for (let i = 0; i <= spans; i++) {
      const px = i * segW;
      ctx.fillStyle = "#3E1F14";
      ctx.fillRect(px - 3, poleTopY, 6, poleBaseY - poleTopY);
      ctx.fillStyle = "#FFD166";
      ctx.beginPath();
      ctx.arc(px, poleTopY, 4.2, 0, Math.PI * 2);
      ctx.fill();
      // Glowing warm lantern hanging near each pole on edge/alternate posts
      if (i === 0 || i === spans || i % 2 === 0) {
        const lSway = Math.sin(time * 1.15 + i * 1.4) * 3.5;
        const ly = poleTopY + 18;
        ctx.strokeStyle = "rgba(255, 209, 102, 0.55)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px, poleTopY + 4);
        ctx.lineTo(px + lSway, ly - 5);
        ctx.stroke();
        ctx.fillStyle = "rgba(255, 196, 86, 0.28)";
        ctx.beginPath();
        ctx.arc(px + lSway, ly, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFE599";
        ctx.beginPath();
        ctx.arc(px + lSway, ly, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Swaying marigold (galgota) + mango-leaf (asopalav) toran garlands
    for (let i = 0; i < spans; i++) {
      const x1 = i * segW;
      const x2 = (i + 1) * segW;
      const sway = Math.sin(time * 1.1 + i * 0.9) * 5.2;
      const sag = 22 + Math.sin(time * 0.85 + i) * 2.5;
      const cx = (x1 + x2) * 0.5 + sway;
      const cy = poleTopY + sag;

      // Golden cord
      ctx.strokeStyle = "rgba(255, 214, 102, 0.62)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x1, poleTopY + 2);
      ctx.quadraticCurveTo(cx, cy, x2, poleTopY + 2);
      ctx.stroke();

      // Leaves, marigold flowers & tiny swaying tassels along the curve
      const items = 11;
      for (let k = 1; k < items; k++) {
        const t = k / items;
        const inv = 1 - t;
        const gx = inv * inv * x1 + 2 * inv * t * cx + t * t * x2;
        const gy = inv * inv * (poleTopY + 2) + 2 * inv * t * cy + t * t * (poleTopY + 2);
        const leafSway = Math.sin(time * 1.65 + k * 0.7 + i) * 2.4;

        // Asopalav mango leaf every other spot
        if (k % 2 === 1) {
          ctx.fillStyle = "#2E7D32";
          ctx.beginPath();
          ctx.moveTo(gx, gy);
          ctx.quadraticCurveTo(gx - 3.5 + leafSway, gy + 7, gx + leafSway * 1.3, gy + 13);
          ctx.quadraticCurveTo(gx + 3.5 + leafSway, gy + 7, gx, gy);
          ctx.fill();
        }
        // Bright marigold flower bead (saffron / yellow-gold)
        ctx.fillStyle = k % 2 === 0 ? "#FF8C1A" : "#FFD43B";
        ctx.beginPath();
        ctx.arc(gx, gy + 1, k % 2 === 0 ? 3.8 : 3.2, 0, Math.PI * 2);
        ctx.fill();

        // Center hanging festive bell tassel
        if (k === Math.floor(items / 2)) {
          ctx.strokeStyle = "rgba(255, 209, 102, 0.72)";
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(gx, gy + 4);
          ctx.lineTo(gx + leafSway * 1.8, gy + 17);
          ctx.stroke();
          ctx.fillStyle = "#E63946";
          ctx.beginPath();
          ctx.arc(gx + leafSway * 1.8, gy + 19, 3.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#FFD166";
          ctx.beginPath();
          ctx.arc(gx + leafSway * 1.8, gy + 19, 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
    ctx.restore();
  }

  // Level-Up Unlockable Arena Decorations (Levels 2–9) drawn behind fighters!
  function drawArenaUnlocks() {
    const lv = getArenaLevel();
    if (lv < 2) return;
    ctx.save();

    // Lv 8: Royal Glow — twin soft pulsing aurora beams rising behind arena sides
    if (lv >= 8) {
      const pulse = 0.7 + 0.3 * Math.sin(time * 1.6);
      const arenaKey = getArenaKey();
      const c1 = arenaKey === "riverfront" ? "rgba(78, 232, 224," : arenaKey === "village" ? "rgba(255, 174, 52," : "rgba(199, 125, 255,";
      const c2 = arenaKey === "riverfront" ? "rgba(160, 240, 255," : "rgba(255, 214, 102,";
      for (const side of [0.16, 0.84]) {
        const bx = width * side;
        const bg = ctx.createLinearGradient(bx, 0, bx, horizonY + 20);
        bg.addColorStop(0, "rgba(0,0,0,0)");
        bg.addColorStop(0.55, `${side < 0.5 ? c1 : c2} ${(0.12 * pulse).toFixed(3)})`);
        bg.addColorStop(1, `${side < 0.5 ? c1 : c2} ${(0.22 * pulse).toFixed(3)})`);
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(bx - 22, horizonY + 12);
        ctx.lineTo(bx - 78, 0);
        ctx.lineTo(bx + 78, 0);
        ctx.lineTo(bx + 22, horizonY + 12);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Lv 7: Sky Canopy — glowing arched golden festival fairy-light canopy across the horizon
    if (lv >= 7) {
      const canopyY = Math.max(46, horizonY * 0.42);
      ctx.strokeStyle = "rgba(255, 214, 102, 0.36)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, canopyY + 28);
      ctx.quadraticCurveTo(width * 0.5, canopyY - 26, width, canopyY + 28);
      ctx.stroke();
      const bulbs = Math.max(14, Math.floor(width / 56));
      const bCols = ["#FFD166", "#FF5D8F", "#4ECDC4", "#FFF3B0"];
      for (let i = 1; i < bulbs; i++) {
        const t = i / bulbs;
        const inv = 1 - t;
        const x = width * t;
        const y = inv * inv * (canopyY + 28) + 2 * inv * t * (canopyY - 26) + t * t * (canopyY + 28);
        const tw = 0.65 + 0.35 * Math.sin(time * 4.2 + i * 0.9);
        const col = bCols[i % bCols.length];
        ctx.fillStyle = hexToRgba(col, 0.25 * tw);
        ctx.beginPath();
        ctx.arc(x, y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = hexToRgba(col, 0.95 * tw);
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Lv 2: Side Torans — festive hanging marigold drapes on left & right arena edges
    if (lv >= 2) {
      for (const isLeft of [true, false]) {
        const anchorX = isLeft ? 0 : width;
        const innerX = isLeft ? Math.min(130, width * 0.16) : width - Math.min(130, width * 0.16);
        const sway = Math.sin(time * 1.4 + (isLeft ? 0 : 1.7)) * 4;
        const topY = horizonY - 82;
        ctx.strokeStyle = "rgba(255, 209, 102, 0.6)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(anchorX, topY - 12);
        ctx.quadraticCurveTo((anchorX + innerX) * 0.5 + sway, topY + 24, innerX, topY + 6);
        ctx.stroke();
        for (let k = 1; k <= 6; k++) {
          const t = k / 7;
          const inv = 1 - t;
          const gx = inv * inv * anchorX + 2 * inv * t * ((anchorX + innerX) * 0.5 + sway) + t * t * innerX;
          const gy = inv * inv * (topY - 12) + 2 * inv * t * (topY + 24) + t * t * (topY + 6);
          ctx.fillStyle = k % 2 === 0 ? "#FF8C1A" : "#FFD43B";
          ctx.beginPath();
          ctx.arc(gx, gy, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Lv 3: Hanging Kandils — swaying geometric diamond star lanterns in upper corners
    if (lv >= 3) {
      const kSpots = [
        { x: Math.max(58, width * 0.08), len: 42, col: "#FF4D8D" },
        { x: Math.min(width - 58, width * 0.92), len: 42, col: "#4ECDC4" },
      ];
      kSpots.forEach((k, idx) => {
        const sway = Math.sin(time * 1.25 + idx * 2.1) * 6;
        const kx = k.x + sway;
        const ky = Math.max(76, horizonY * 0.34);
        ctx.strokeStyle = "rgba(255, 209, 102, 0.55)";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(k.x, 0);
        ctx.lineTo(kx, ky - 14);
        ctx.stroke();
        const glow = ctx.createRadialGradient(kx, ky, 2, kx, ky, 32);
        glow.addColorStop(0, hexToRgba(k.col, 0.42));
        glow.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(kx, ky, 32, 0, Math.PI * 2);
        ctx.fill();
        // Diamond kandil body
        ctx.fillStyle = k.col;
        ctx.strokeStyle = "#FFF3B0";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(kx, ky - 15);
        ctx.lineTo(kx + 12, ky);
        ctx.lineTo(kx, ky + 15);
        ctx.lineTo(kx - 12, ky);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        // Tassel
        ctx.strokeStyle = "#FFD166";
        ctx.beginPath();
        ctx.moveTo(kx, ky + 15);
        ctx.lineTo(kx + sway * 0.4, ky + 28);
        ctx.stroke();
      });
    }

    // Lv 4: Petal Shower — softly drifting marigold & rose petals across the arena
    if (lv >= 4) {
      const pCols = ["#FF8C1A", "#FF4D8D", "#FFD43B", "#FFB703"];
      for (let i = 0; i < 16; i++) {
        const py = ((time * (22 + (i % 4) * 5) + i * 53) % (height - 40));
        const px = ((i * 97 + Math.sin(time * 0.9 + i * 1.4) * 34) % width + width) % width;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(time * 1.1 + i);
        ctx.fillStyle = hexToRgba(pCols[i % pCols.length], 0.68);
        ctx.beginPath();
        ctx.ellipse(0, 0, 4.2, 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    // Lv 5: Rangoli Halo — rotating celestial golden sparkle ring around central rangoli
    if (lv >= 5) {
      ctx.save();
      ctx.translate(rangoliX, rangoliY);
      ctx.scale(1, 0.38);
      ctx.rotate(time * 0.28);
      ctx.strokeStyle = "rgba(255, 224, 130, 0.58)";
      ctx.lineWidth = 2.4;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, rangoliRadius * 1.32, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const sx = Math.cos(a) * rangoliRadius * 1.32;
        const sy = Math.sin(a) * rangoliRadius * 1.32;
        ctx.fillStyle = "#FFF3B0";
        ctx.beginPath();
        ctx.arc(sx, sy, 4.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Lv 6: Corner Sparklers — gentle golden crackling sparkler fountains at both corners
    if (lv >= 6) {
      for (const sx of [Math.max(40, width * 0.05), Math.min(width - 40, width * 0.95)]) {
        const sy = height - 96;
        ctx.fillStyle = "#8D4E2A";
        ctx.beginPath();
        ctx.moveTo(sx - 9, sy + 16);
        ctx.lineTo(sx, sy);
        ctx.lineTo(sx + 9, sy + 16);
        ctx.closePath();
        ctx.fill();
        for (let k = 0; k < 7; k++) {
          const p = ((time * 1.8 + k * 0.23 + sx * 0.01) % 1);
          const ang = -Math.PI * 0.5 + (Math.sin(k * 2.7 + sx) * 0.42);
          const dist = p * 54;
          const px = sx + Math.cos(ang) * dist;
          const py = sy + Math.sin(ang) * dist + p * p * 18;
          ctx.fillStyle = hexToRgba(k % 2 === 0 ? "#FFF3B0" : "#FF9F1C", (1 - p) * 0.9);
          ctx.beginPath();
          ctx.arc(px, py, 2.4 * (1 - p * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }

    // Lv 9: Champion Crown — radiant floating golden crown above the central rangoli!
    if (lv >= 9) {
      const cx = rangoliX;
      const cy = rangoliY - rangoliRadius * 0.52 + Math.sin(time * 2.1) * 5;
      const aura = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34);
      aura.addColorStop(0, "rgba(255, 224, 102, 0.45)");
      aura.addColorStop(1, "rgba(255, 190, 40, 0)");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFD166";
      ctx.strokeStyle = "#FFF8D6";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - 14, cy + 8);
      ctx.lineTo(cx - 16, cy - 6);
      ctx.lineTo(cx - 6, cy + 1);
      ctx.lineTo(cx, cy - 11);
      ctx.lineTo(cx + 6, cy + 1);
      ctx.lineTo(cx + 16, cy - 6);
      ctx.lineTo(cx + 14, cy + 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawCourtyard() {
    const arenaKey = getArenaKey();
    const isVillage = arenaKey === "village";
    const isRiverfront = arenaKey === "riverfront";
    const useLevelMood = battleMode || isBattlePreviewOpen();
    const groundMood = useLevelMood ? window.arenaThemes?.getGroundMood(arenaKey, getArenaLevel()) : null;

    if (groundMood) {
      // Every level has its own distinct courtyard colour palette matching its standalone theme!
      const lg = ctx.createLinearGradient(0, horizonY, 0, height);
      lg.addColorStop(0, groundMood[0]);
      lg.addColorStop(0.52, groundMood[1]);
      lg.addColorStop(1, groundMood[2]);
      ctx.fillStyle = lg;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      const levelInfo = window.arenaThemes?.getLevel(arenaKey, getArenaLevel());
      const accentCol = levelInfo?.accent || "#FFD166";
      const edge = ctx.createLinearGradient(0, horizonY, width, horizonY);
      edge.addColorStop(0, hexToRgba(accentCol, 0.25));
      edge.addColorStop(0.5, hexToRgba(accentCol, 0.82));
      edge.addColorStop(1, hexToRgba(accentCol, 0.25));
      ctx.fillStyle = edge;
      ctx.fillRect(0, horizonY - 2, width, 4);

      // Subtle map-matched floor geometry
      ctx.strokeStyle = hexToRgba(accentCol, 0.13);
      ctx.lineWidth = 1.1;
      if (isVillage) {
        for (const mult of [1.45, 2.05, 2.8]) {
          ctx.beginPath();
          ctx.ellipse(rangoliX, rangoliY, rangoliRadius * mult, rangoliRadius * mult * 0.36, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (isRiverfront) {
        for (let s = 1; s <= 5; s++) {
          const sy = horizonY + s * 18 + s * s * 6;
          if (sy > height) break;
          ctx.beginPath(); ctx.moveTo(0, sy); ctx.lineTo(width, sy); ctx.stroke();
        }
      } else {
        for (let i = 0; i <= 12; i++) {
          const topX = width * (i / 12);
          const botX = rangoliX + (topX - rangoliX) * 2.15;
          ctx.beginPath(); ctx.moveTo(topX, horizonY); ctx.lineTo(botX, height); ctx.stroke();
        }
      }
      // Subtle glowing edge lamps along the arena border
      const edgeCount = Math.max(6, Math.floor(width / 150));
      for (let ei = 0; ei <= edgeCount; ei++) {
        const ex = 40 + ((width - 80) * ei) / edgeCount;
        const fl = 0.72 + 0.28 * Math.sin(time * 5.2 + ei * 1.6);
        ctx.fillStyle = hexToRgba(accentCol, 0.22 * fl);
        ctx.beginPath(); ctx.arc(ex, horizonY + 6, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FFF8D6";
        ctx.beginPath(); ctx.arc(ex, horizonY + 5, 2.4 * fl + 0.5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (isVillage) {
      // Gently swaying background marigold & mango-leaf toran across the village chowk
      drawVillageToran();

      // Warm earthen terracotta Gujarati gaam no chowk courtyard
      const vg = ctx.createLinearGradient(0, horizonY, 0, height);
      vg.addColorStop(0, "#4B261C");
      vg.addColorStop(0.28, "#361B17");
      vg.addColorStop(0.7, "#211013");
      vg.addColorStop(1, "#12070A");
      ctx.fillStyle = vg;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      // Warm glowing otlo border edge along the houses
      const vLedge = ctx.createLinearGradient(0, horizonY, width, horizonY);
      vLedge.addColorStop(0, "rgba(255, 190, 96, 0.25)");
      vLedge.addColorStop(0.5, "rgba(255, 224, 130, 0.78)");
      vLedge.addColorStop(1, "rgba(255, 190, 96, 0.25)");
      ctx.fillStyle = vLedge;
      ctx.fillRect(0, horizonY - 2, width, 4);

      // Warm circular flagstone chowk rings radiating from the center rangoli
      ctx.strokeStyle = "rgba(255, 208, 128, 0.13)";
      ctx.lineWidth = 1.2;
      for (const mult of [1.45, 2.05, 2.8]) {
        ctx.beginPath();
        ctx.ellipse(rangoliX, rangoliY, rangoliRadius * mult, rangoliRadius * mult * 0.36, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Subtle radial stone seams
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(rangoliX + Math.cos(a) * rangoliRadius * 1.15, rangoliY + Math.sin(a) * rangoliRadius * 0.44);
        ctx.lineTo(rangoliX + Math.cos(a) * width * 0.65, rangoliY + Math.sin(a) * height * 0.55);
        ctx.stroke();
      }

      // Cozy row of tiny glowing clay diyas lining the village chowk otlo
      const edgeDiyas = Math.max(7, Math.floor(width / 135));
      for (let di = 0; di <= edgeDiyas; di++) {
        const dx = 36 + ((width - 72) * di) / edgeDiyas;
        const dy = horizonY + 8;
        const fl = 0.72 + 0.28 * Math.sin(time * 7 + di * 1.9);
        ctx.fillStyle = `rgba(255, 190, 75, ${(0.24 * fl).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(dx, dy - 2, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#B84A27";
        ctx.beginPath();
        ctx.ellipse(dx, dy + 2, 6, 2.6, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFF3B0";
        ctx.beginPath();
        ctx.arc(dx, dy - 2, 2.2 * fl + 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (isRiverfront) {
      // Cool sapphire-slate sandstone Riverfront Ghat promenade
      const rfg = ctx.createLinearGradient(0, horizonY, 0, height);
      rfg.addColorStop(0, "#0E334A");
      rfg.addColorStop(0.28, "#0A253A");
      rfg.addColorStop(0.7, "#071829");
      rfg.addColorStop(1, "#040E1A");
      ctx.fillStyle = rfg;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      // Glowing turquoise-silver balustrade railing beside the river
      const rfLedge = ctx.createLinearGradient(0, horizonY, width, horizonY);
      rfLedge.addColorStop(0, "rgba(78, 205, 196, 0.3)");
      rfLedge.addColorStop(0.5, "rgba(184, 248, 244, 0.8)");
      rfLedge.addColorStop(1, "rgba(78, 205, 196, 0.3)");
      ctx.fillStyle = rfLedge;
      ctx.fillRect(0, horizonY - 2, width, 4);

      // Ghat stone steps horizontal sheen lines + subtle silver reflection
      ctx.strokeStyle = "rgba(128, 232, 224, 0.14)";
      ctx.lineWidth = 1.2;
      for (let s = 1; s <= 5; s++) {
        const sy = horizonY + s * 18 + s * s * 6;
        if (sy > height) break;
        ctx.beginPath();
        ctx.moveTo(0, sy);
        ctx.lineTo(width, sy);
        ctx.stroke();
      }
      // Subtle animated water-reflection shimmer across the promenade
      const rWave = ctx.createRadialGradient(width * 0.5, horizonY + 42, 10, width * 0.5, horizonY + 42, width * 0.45);
      rWave.addColorStop(0, `rgba(78, 224, 216, ${(0.1 + 0.04 * Math.sin(time * 2.2)).toFixed(3)})`);
      rWave.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rWave;
      ctx.fillRect(0, horizonY, width, 160);

      // Glowing glass lanterns along the Riverfront promenade railing
      const lamps = Math.max(6, Math.floor(width / 160));
      for (let li = 0; li <= lamps; li++) {
        const lx = 44 + ((width - 88) * li) / lamps;
        const fl = 0.78 + 0.22 * Math.sin(time * 3.1 + li * 1.4);
        ctx.fillStyle = `rgba(110, 238, 232, ${(0.22 * fl).toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(lx, horizonY + 4, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#E0FBFC";
        ctx.beginPath();
        ctx.arc(lx, horizonY + 2, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Rich polished royal marble courtyard terrace
      const g = ctx.createLinearGradient(0, horizonY, 0, height);
      g.addColorStop(0, "#2C1232");
      g.addColorStop(0.25, "#1E0C2A");
      g.addColorStop(0.68, "#12061E");
      g.addColorStop(1, "#080212");
      ctx.fillStyle = g;
      ctx.fillRect(0, horizonY, width, height - horizonY);

      // Soft shimmering reflection of the golden moon & skyline on polished terrace floor
      const moonReflX = width * 0.82;
      const moonRefl = ctx.createRadialGradient(moonReflX, horizonY + 55, 6, moonReflX, horizonY + 55, 190);
      moonRefl.addColorStop(0, "rgba(255, 224, 150, 0.14)");
      moonRefl.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = moonRefl;
      ctx.save();
      ctx.translate(moonReflX, horizonY + 55);
      ctx.scale(1.2, 0.45);
      ctx.beginPath();
      ctx.arc(0, 0, 190, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Ornate carved golden brass terrace railing edge
      const ledge = ctx.createLinearGradient(0, horizonY, width, horizonY);
      ledge.addColorStop(0, "rgba(255, 209, 102, 0.14)");
      ledge.addColorStop(0.5, "rgba(255, 232, 163, 0.62)");
      ledge.addColorStop(1, "rgba(255, 209, 102, 0.14)");
      ctx.fillStyle = ledge;
      ctx.fillRect(0, horizonY - 2, width, 4);
      ctx.fillStyle = "rgba(255, 159, 28, 0.18)";
      ctx.fillRect(0, horizonY + 2, width, 12);

      // Perspective brass-inlaid marble floor tiles
      ctx.strokeStyle = "rgba(255, 209, 102, 0.085)";
      ctx.lineWidth = 1;
      const cols = 12;
      for (let i = 0; i <= cols; i++) {
        const topX = width * (i / cols);
        const botX = rangoliX + (topX - rangoliX) * 2.15;
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(botX, height);
        ctx.stroke();
      }
      for (let r = 1; r <= 4; r++) {
        const ry = horizonY + Math.pow(r / 4, 1.55) * (height - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, ry);
        ctx.lineTo(width, ry);
        ctx.stroke();
      }
    }

    if (battleMode && battleArena === 'palace') window.drawRoyalMarbleInlay?.(ctx, width, height, horizonY, rangoliX);

    // Grand Central Multi-Layer Lotus Rangoli
    drawRangoli();

    // Non-battle celebration mode keeps extra global decorations
    if (!battleMode && !isBattlePreviewOpen()) {
      drawArenaUnlocks();
    }

    // Subtle dark clarity veil during Team Battle so fighters, names & projectiles stand out clearly!
    if (battleMode) {
      ctx.save();
      const skyVeil = isVillage ? "rgba(10, 5, 16, 0.22)" : isRiverfront ? "rgba(2, 10, 22, 0.24)" : "rgba(4, 2, 12, 0.34)";
      const groundVeil = isVillage ? "rgba(10, 5, 16, 0.12)" : isRiverfront ? "rgba(2, 10, 22, 0.14)" : "rgba(4, 2, 12, 0.22)";
      ctx.fillStyle = skyVeil;
      ctx.fillRect(0, 0, width, horizonY);
      ctx.fillStyle = groundVeil;
      ctx.fillRect(0, horizonY, width, height - horizonY);
      ctx.restore();
    }

    // Invisible-style energy center barrier line during Team Battle Mode (shimmers when bumped!)
    if (battleMode) {
      ctx.save();
      const midX = width / 2;
      const barAlpha = 0.22 + barrierFlash * 0.68;
      if (barrierFlash > 0.05) {
        const wg = ctx.createLinearGradient(midX - 24, 0, midX + 24, 0);
        wg.addColorStop(0, "rgba(255, 232, 163, 0)");
        wg.addColorStop(0.5, `rgba(255, 232, 163, ${(barrierFlash * 0.36).toFixed(2)})`);
        wg.addColorStop(1, "rgba(255, 232, 163, 0)");
        ctx.fillStyle = wg;
        ctx.fillRect(midX - 24, horizonY + 8, 48, height - horizonY - 90);
      }
      ctx.strokeStyle = `rgba(255, 232, 163, ${barAlpha.toFixed(2)})`;
      ctx.lineWidth = barrierFlash > 0.05 ? 3 : 2;
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(midX, horizonY + 12);
      ctx.lineTo(midX, height - 88);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = "800 12px 'Outfit', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "rgba(255, 165, 50, 0.72)";
      ctx.fillText("ORANGE SIDE", width * 0.25, horizonY + 46);
      ctx.fillStyle = "rgba(78, 205, 196, 0.72)";
      ctx.fillText("BLUE SIDE", width * 0.75, horizonY + 46);
      ctx.restore();
    }

    // Realistic cooling crater scorch marks on the courtyard from Big Bombs
    for (const sm of scorchMarks) {
      const t = Math.max(0, sm.life / sm.maxLife);
      ctx.save();
      ctx.translate(sm.x, sm.y);
      ctx.scale(1, 0.36);
      const cg = ctx.createRadialGradient(0, 0, sm.radius * 0.08, 0, 0, sm.radius);
      cg.addColorStop(0, `rgba(18, 10, 10, ${(0.78 * Math.min(1, t * 2)).toFixed(3)})`);
      cg.addColorStop(0.55, `rgba(38, 18, 14, ${(0.45 * Math.min(1, t * 2)).toFixed(3)})`);
      cg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(0, 0, sm.radius, 0, Math.PI * 2);
      ctx.fill();

      // Cooling orange glowing embers inside fresh crater
      if (t > 0.32) {
        const emberA = (t - 0.32) * 0.72 * (0.75 + 0.25 * Math.sin(time * 9 + sm.x));
        const eg = ctx.createRadialGradient(0, 0, 2, 0, 0, sm.radius * 0.45);
        eg.addColorStop(0, `rgba(255, 115, 25, ${emberA.toFixed(3)})`);
        eg.addColorStop(0.6, `rgba(220, 40, 15, ${(emberA * 0.4).toFixed(3)})`);
        eg.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = eg;
        ctx.beginPath();
        ctx.arc(0, 0, sm.radius * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Dynamic ground reflection light pools from crackers
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    for (const gl of groundGlows) {
      const a = (gl.life / gl.maxLife) * gl.alpha;
      const rg = ctx.createRadialGradient(gl.x, gl.y, 4, gl.x, gl.y, gl.radius);
      rg.addColorStop(0, hexToRgba(gl.color, a));
      rg.addColorStop(0.55, hexToRgba(gl.color, a * 0.35));
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.save();
      ctx.translate(gl.x, gl.y);
      ctx.scale(1, 0.42);
      ctx.beginPath();
      ctx.arc(0, 0, gl.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();

    // Gentle map-matched ambient particles (gold shimmer / warm fireflies / pearl water mist)
    const ambKey = getArenaKey();
    for (const ff of fireflies) {
      const tw = 0.25 + 0.75 * Math.sin(time * ff.speed * 1.6 + ff.phase);
      const fg = ctx.createRadialGradient(ff.x, ff.y, 0.5, ff.x, ff.y, ff.r * 5);
      if (ambKey === "riverfront") {
        fg.addColorStop(0, `rgba(148, 248, 242, ${(0.82 * tw).toFixed(2)})`);
        fg.addColorStop(1, "rgba(40, 180, 210, 0)");
      } else if (ambKey === "palace") {
        fg.addColorStop(0, `rgba(244, 198, 255, ${(0.8 * tw).toFixed(2)})`);
        fg.addColorStop(1, "rgba(199, 125, 255, 0)");
      } else {
        fg.addColorStop(0, `rgba(255, 232, 130, ${(0.85 * tw).toFixed(2)})`);
        fg.addColorStop(1, "rgba(255, 160, 40, 0)");
      }
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.arc(ff.x, ff.y, ff.r * 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawRangoli() {
    const isVillage = isVillageScene();
    const rScale = battleMode && battleArena === "palace" ? 1.4 : isVillage ? 1.16 : 1.0;
    ctx.save();
    ctx.translate(rangoliX, rangoliY);
    ctx.scale(rScale, 0.38 * rScale);

    const pulse = 1 + Math.sin(time * 1.8) * 0.025;
    ctx.scale(pulse, pulse);

    if (battleMode && battleArena === 'palace') window.drawRoyalRangoliBorder?.(ctx, rangoliRadius);

    // Rich warm ambient aura beneath the mandala
    const rg = ctx.createRadialGradient(0, 0, rangoliRadius * 0.08, 0, 0, rangoliRadius * 1.32);
    rg.addColorStop(0, isVillage ? "rgba(255, 226, 120, 0.52)" : "rgba(255, 218, 120, 0.38)");
    rg.addColorStop(0.5, isVillage ? "rgba(255, 77, 141, 0.28)" : "rgba(255, 77, 141, 0.2)");
    rg.addColorStop(0.8, isVillage ? "rgba(0, 224, 180, 0.14)" : "rgba(78, 205, 196, 0.08)");
    rg.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(0, 0, rangoliRadius * 1.32, 0, Math.PI * 2);
    ctx.fill();

    // Scalloped white rice-flour dot border ring
    const dots = 32;
    ctx.fillStyle = "rgba(255, 248, 230, 0.72)";
    for (let i = 0; i < dots; i++) {
      const a = (i / dots) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * rangoliRadius * 1.04, Math.sin(a) * rangoliRadius * 1.04, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Fine gold ring outline
    ctx.strokeStyle = "rgba(255, 214, 112, 0.52)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, rangoliRadius * 0.96, 0, Math.PI * 2);
    ctx.stroke();

    // Designer Rangoli color palettes (changeable live with 🎨 Rangoli button!)
    const RANGOLI_THEMES = [
      ["rgba(255, 115, 42, 0.65)", "rgba(235, 58, 128, 0.62)", "rgba(255, 214, 102, 0.72)", "rgba(56, 212, 198, 0.64)", "#FFF3B0", "#FF4D8D"],
      ["rgba(0, 180, 216, 0.68)", "rgba(78, 205, 196, 0.64)", "rgba(255, 209, 102, 0.76)", "rgba(112, 224, 0, 0.62)", "#E0FBFC", "#FFD166"],
      ["rgba(199, 125, 255, 0.68)", "rgba(255, 77, 141, 0.65)", "rgba(255, 243, 176, 0.75)", "rgba(157, 78, 221, 0.66)", "#FFF3B0", "#FF70A6"],
      ["rgba(255, 209, 102, 0.72)", "rgba(255, 107, 53, 0.68)", "rgba(255, 243, 176, 0.78)", "rgba(230, 57, 70, 0.64)", "#FFFFFF", "#FF9F1C"],
      ["rgba(56, 176, 0, 0.68)", "rgba(230, 57, 70, 0.66)", "rgba(255, 209, 102, 0.76)", "rgba(255, 159, 28, 0.66)", "#FFF3B0", "#70E000"],
    ];
    const arenaKey = getArenaKey();
    const mapDefaultTheme = arenaKey === "riverfront" ? 1 : arenaKey === "palace" ? 2 : 0;
    const themeIdx = (window.diwaliSettings?.rangoliTheme || 0) === 0 ? mapDefaultTheme : window.diwaliSettings.rangoliTheme;
    const lvTheme = (battleMode || isBattlePreviewOpen()) ? window.arenaThemes?.getLevel(arenaKey, getArenaLevel()) : null;
    const rt = lvTheme?.rangoli
      ? [hexToRgba(lvTheme.rangoli[0], 0.72), hexToRgba(lvTheme.rangoli[1], 0.7), hexToRgba(lvTheme.rangoli[2], 0.76), hexToRgba(lvTheme.rangoli[3], 0.68), "#FFF3B0", lvTheme.rangoli[1]]
      : RANGOLI_THEMES[themeIdx % RANGOLI_THEMES.length];

    // Outer 16-petal ring
    const petals = 16;
    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.rotate((i / petals) * Math.PI * 2 + time * 0.032);
      ctx.fillStyle = i % 2 === 0 ? rt[0] : rt[1];
      ctx.strokeStyle = "rgba(255, 242, 195, 0.68)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(rangoliRadius * 0.42, -rangoliRadius * 0.22, rangoliRadius * 0.93, 0);
      ctx.quadraticCurveTo(rangoliRadius * 0.42, rangoliRadius * 0.22, 0, 0);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Middle 12-petal star layer
    for (let i = 0; i < 12; i++) {
      ctx.save();
      ctx.rotate((i / 12) * Math.PI * 2 - time * 0.045);
      ctx.fillStyle = i % 2 === 0 ? rt[2] : rt[3];
      ctx.strokeStyle = "rgba(255, 252, 224, 0.55)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(rangoliRadius * 0.28, -rangoliRadius * 0.17, rangoliRadius * 0.64, 0);
      ctx.quadraticCurveTo(rangoliRadius * 0.28, rangoliRadius * 0.17, 0, 0);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Inner 8-petal lotus core
    for (let i = 0; i < 8; i++) {
      ctx.save();
      ctx.rotate((i / 8) * Math.PI * 2 + time * 0.07);
      ctx.fillStyle = i % 2 === 0 ? rt[4] : rt[5];
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(rangoliRadius * 0.16, -rangoliRadius * 0.11, rangoliRadius * 0.32, 0);
      ctx.quadraticCurveTo(rangoliRadius * 0.16, rangoliRadius * 0.11, 0, 0);
      ctx.fill();
      ctx.restore();
    }

    // Glowing central brass jewel
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(0, 0, rangoliRadius * 0.11, 0, Math.PI * 2);
    ctx.fill();

    // Expanding rangoli ripple waves
    for (const rr of rangoliRipples) {
      const alpha = rr.life / rr.maxLife;
      ctx.strokeStyle = `rgba(255, 232, 163, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 4 * alpha;
      ctx.beginPath();
      ctx.arc(0, 0, rr.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawLantern(ln) {
    ctx.save();
    ctx.translate(ln.x, ln.y);
    ctx.scale(ln.scale, ln.scale);

    const glow = ctx.createRadialGradient(0, 4, 2, 0, 4, 48);
    glow.addColorStop(0, `hsla(${ln.hue}, 100%, 72%, 0.45)`);
    glow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 4, 48, 0, Math.PI * 2);
    ctx.fill();

    // Paper lantern body with delicate vertical bamboo ribs
    const bodyGrad = ctx.createLinearGradient(0, -18, 0, 18);
    bodyGrad.addColorStop(0, `hsla(${ln.hue - 10}, 92%, 48%, 0.92)`);
    bodyGrad.addColorStop(0.62, `hsla(${ln.hue + 10}, 100%, 62%, 0.95)`);
    bodyGrad.addColorStop(1, "#FFF9DE");
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-12, -16);
    ctx.quadraticCurveTo(-19, -2, -11, 16);
    ctx.lineTo(11, 16);
    ctx.quadraticCurveTo(19, -2, 12, -16);
    ctx.quadraticCurveTo(0, -24, -12, -16);
    ctx.fill();

    // Subtle translucent rib lines
    ctx.strokeStyle = "rgba(155, 45, 22, 0.24)";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(-6, -18);
    ctx.quadraticCurveTo(-8, 0, -5, 16);
    ctx.moveTo(6, -18);
    ctx.quadraticCurveTo(8, 0, 5, 16);
    ctx.stroke();

    // Bottom rim
    ctx.fillStyle = "#FFF3B0";
    ctx.beginPath();
    ctx.ellipse(0, 16, 10, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Flickering inner flame dot
    const flick = 0.8 + 0.25 * Math.sin(time * 9 + ln.phase);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(0, 12, 3 * flick, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawDiya(d) {
    ctx.save();
    ctx.translate(d.x, d.y);

    if (d.lit) {
      const flick = 0.9 + 0.14 * Math.sin(time * 11 + d.phase);
      // Warm ground halo
      const halo = ctx.createRadialGradient(0, -6, 2, 0, -6, 44 * flick);
      halo.addColorStop(0, "rgba(255, 200, 90, 0.42)");
      halo.addColorStop(0.55, "rgba(255, 110, 30, 0.14)");
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, -6, 44 * flick, 0, Math.PI * 2);
      ctx.fill();
    }

    // Terracotta bowl (supports Diya Painting color!)
    ctx.fillStyle = d.paintColor || "#9B3D1F";
    ctx.strokeStyle = "#FFD166";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-13, 0);
    ctx.quadraticCurveTo(-11, 10, 0, 10);
    ctx.quadraticCurveTo(11, 10, 13, 0);
    ctx.quadraticCurveTo(0, -4, -13, 0);
    ctx.fill();
    ctx.stroke();

    // Oil sheen
    ctx.fillStyle = d.lit ? "#E9963A" : "#4A2218";
    ctx.beginPath();
    ctx.ellipse(0, 0, 10, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    if (d.lit) {
      const sway = Math.sin(time * 12 + d.phase) * 1.4;
      const fh = 15 + Math.sin(time * 15 + d.phase) * 2;
      // Outer orange flame
      ctx.fillStyle = "#FF8C00";
      ctx.beginPath();
      ctx.moveTo(0, -1);
      ctx.quadraticCurveTo(-6, -fh * 0.45, sway, -fh);
      ctx.quadraticCurveTo(6, -fh * 0.45, 0, -1);
      ctx.fill();

      // Inner bright core
      ctx.fillStyle = "#FFF8D6";
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.quadraticCurveTo(-3, -fh * 0.35, sway * 0.5, -fh * 0.68);
      ctx.quadraticCurveTo(3, -fh * 0.35, 0, -2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawKothi(k) {
    ctx.save();
    ctx.translate(k.x, k.y);
    ctx.scale(k.scale, k.scale);

    // Subtle pulsing invite ring if unlit
    if (k.idleHint) {
      const p = 0.5 + 0.5 * Math.sin(time * 4);
      ctx.strokeStyle = `rgba(255, 209, 102, ${(0.25 + p * 0.45).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 2, 22 + p * 7, 9 + p * 3, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Terracotta cone body
    const cg = ctx.createLinearGradient(-16, 0, 16, 0);
    cg.addColorStop(0, "#7C1D1B");
    cg.addColorStop(0.5, "#D94E2A");
    cg.addColorStop(1, "#6A1618");
    ctx.fillStyle = cg;
    ctx.strokeStyle = "#FFD166";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-16, 2);
    ctx.lineTo(-4, -30);
    ctx.lineTo(4, -30);
    ctx.lineTo(16, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Decorative festive stripes
    ctx.strokeStyle = "#FFE8A3";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-11, -10);
    ctx.lineTo(11, -10);
    ctx.moveTo(-8, -19);
    ctx.lineTo(8, -19);
    ctx.stroke();

    // Hot nozzle glow while erupting (softer for Kothi)
    if (k.lit) {
      const p = Math.sin(Math.min(1, k.age / k.duration) * Math.PI);
      const r = 42 + p * 34;
      const g = ctx.createRadialGradient(0, -30, 2, 0, -30, r);
      g.addColorStop(0, "rgba(255, 255, 255, 0.8)");
      g.addColorStop(0.24, "rgba(255, 243, 176, 0.5)");
      g.addColorStop(0.58, hexToRgba(k.palette[1], 0.3));
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, -30, r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (k.idleHint) {
      drawMiniTag(0, -40, "Tap કોઠી");
    }

    ctx.restore();
  }

  function drawChakadi(c) {
    ctx.save();
    ctx.translate(c.x, c.y);

    if (c.idleHint) {
      const p = 0.5 + 0.5 * Math.sin(time * 4.2);
      ctx.strokeStyle = `rgba(78, 205, 196, ${(0.25 + p * 0.45).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 24 + p * 7, 10 + p * 3, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Perspective oval disk on ground
    ctx.save();
    ctx.scale(1, 0.45);
    ctx.rotate(c.angle);

    if (c.lit) {
      const rg = ctx.createRadialGradient(0, 0, 4, 0, 0, 74);
      rg.addColorStop(0, "rgba(255, 255, 255, 0.82)");
      rg.addColorStop(0.3, "rgba(255, 243, 176, 0.52)");
      rg.addColorStop(0.6, hexToRgba(c.palette[1], 0.36));
      rg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.arc(0, 0, 74, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#FF9F1C";
    ctx.strokeStyle = "#FFE8A3";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Spiral lines
    ctx.strokeStyle = "#9B1D20";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let t = 0; t < 16; t++) {
      const rad = 2 + t * 0.9;
      const a = t * 0.65;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (t === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    ctx.fillStyle = "#FFF3B0";
    ctx.beginPath();
    ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (c.idleHint) {
      drawMiniTag(0, -18, "Tap ચકડી");
    }

    ctx.restore();
  }

  function drawBomb(b) {
    ctx.save();
    ctx.translate(b.x, b.y);
    const scale = b.isBig ? 1.55 : 1;

    if (b.idleHint) {
      const p = 0.5 + 0.5 * Math.sin(time * 4.5);
      ctx.strokeStyle = b.isBig
        ? `rgba(255, 65, 65, ${(0.35 + p * 0.55).toFixed(2)})`
        : `rgba(255, 107, 53, ${(0.25 + p * 0.5).toFixed(2)})`;
      ctx.lineWidth = b.isBig ? 2.6 : 2;
      ctx.beginPath();
      ctx.ellipse(0, 4, (22 + p * 7) * scale, (9 + p * 3) * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Dramatic countdown danger zone ring when lit!
    if (b.lit) {
      const prog = Math.min(1, b.age / b.fuseTime);
      const pulse = Math.sin(b.age * (b.isBig ? 20 + prog * 28 : 28)) * 0.5 + 0.5;
      if (b.isBig) {
        // Giant warning radius ring showing where Person Mode gets K.O.'d!
        ctx.strokeStyle = `rgba(255, 60, 50, ${(0.32 + pulse * 0.5).toFixed(2)})`;
        ctx.lineWidth = 3;
        ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.ellipse(0, 4, 375, 375 * 0.36, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.strokeStyle = `rgba(255, 90, 45, ${(0.4 + pulse * 0.55).toFixed(2)})`;
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.ellipse(0, 3, (24 + pulse * 14) * scale, (10 + pulse * 6) * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.save();
    ctx.scale(scale, scale);

    // Bomb body (normal green sutli bomb OR giant crimson-obsidian Big Bomb!)
    if (b.isBig) {
      const bg = ctx.createRadialGradient(-4, -9, 2, 0, -4, 17);
      bg.addColorStop(0, "#FF4D6D");
      bg.addColorStop(0.55, "#9B1D20");
      bg.addColorStop(1, "#2A0A14");
      ctx.fillStyle = bg;
      ctx.strokeStyle = "#FFD166";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, -4, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#FFF3B0";
      ctx.font = "900 13px 'Outfit', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("!", 0, -3);
    } else {
      ctx.fillStyle = "#2A9D8F";
      ctx.strokeStyle = "#E9C46A";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -4, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "rgba(233, 196, 106, 0.72)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-11, -10);
      ctx.lineTo(11, 2);
      ctx.moveTo(-11, 2);
      ctx.lineTo(11, -10);
      ctx.stroke();
    }

    // Fuse
    const fuseLen = b.lit ? Math.max(0.18, 1 - b.age / b.fuseTime) : 1;
    ctx.strokeStyle = "#F4D35E";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(2, -17);
    ctx.quadraticCurveTo(10, -24, 2 + 14 * fuseLen, -20 - 8 * fuseLen);
    ctx.stroke();

    ctx.restore();

    if (b.idleHint) {
      drawMiniTag(0, b.isBig ? -54 : -34, b.isBig ? "Tap મહા બોમ્બ" : "Tap બોમ્બ");
    } else if (b.lit && b.isBig) {
      drawMiniTag(0, -56, "🚨 RUN! ભાગો!");
    }

    ctx.restore();
  }

  function drawLadi(l) {
    ctx.save();
    ctx.translate(l.x, l.y);

    if (l.idleHint) {
      const p = 0.5 + 0.5 * Math.sin(time * 3.8);
      ctx.strokeStyle = `rgba(255, 77, 109, ${(0.25 + p * 0.45).toFixed(2)})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 44 + p * 6, 15 + p * 2, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Center gold fuse cord
    ctx.strokeStyle = "#FFD166";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-36, 0);
    ctx.lineTo(36, 0);
    ctx.stroke();

    for (const cr of l.crackers) {
      if (cr.popped) continue;
      ctx.save();
      ctx.translate(cr.ox, cr.oy);
      ctx.rotate(cr.rot);
      ctx.fillStyle = "#E63946";
      ctx.fillRect(-5, -2.5, 10, 5);
      ctx.fillStyle = "#FFD166";
      ctx.fillRect(-1.5, -2.5, 3, 5);
      ctx.restore();
    }

    if (l.idleHint) {
      drawMiniTag(0, -20, "Tap લડી");
    }

    ctx.restore();
  }

  function drawMiniTag(x, y, text) {
    ctx.save();
    ctx.font = "600 11px 'Noto Sans Gujarati', 'Outfit', sans-serif";
    const w = ctx.measureText(text).width + 14;
    ctx.fillStyle = "rgba(18, 7, 36, 0.82)";
    ctx.strokeStyle = "rgba(255, 209, 102, 0.65)";
    ctx.lineWidth = 1;
    roundRect(ctx, x - w / 2, y - 10, w, 19, 9);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#FFF3B0";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, x, y - 0.5);
    ctx.restore();
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function drawSkyShotBox(ss) {
    ctx.save();
    ctx.translate(ss.x, ss.y);

    if (ss.idleHint) {
      const p = 0.5 + 0.5 * Math.sin(time * 4.1);
      ctx.strokeStyle = `rgba(199, 125, 255, ${(0.3 + p * 0.5).toFixed(2)})`;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 4, 30 + p * 8, 11 + p * 3, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Colorful mortar tubes on top
    const tubeColors = ["#FF4D8D", "#4ECDC4", "#FFD166"];
    [-11, 0, 11].forEach((tx, idx) => {
      ctx.fillStyle = tubeColors[idx];
      ctx.fillRect(tx - 4, -22, 8, 12);
    });

    // Ornate festive SkyShot box body
    const bg = ctx.createLinearGradient(-22, -12, 22, 6);
    bg.addColorStop(0, "#7B2CBF");
    bg.addColorStop(0.5, "#E63946");
    bg.addColorStop(1, "#FF9F1C");
    ctx.fillStyle = bg;
    ctx.strokeStyle = "#FFE8A3";
    ctx.lineWidth = 1.6;
    roundRect(ctx, -22, -12, 44, 18, 4);
    ctx.fill();
    ctx.stroke();

    // Decorative gold star band
    ctx.strokeStyle = "#FFF3B0";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.moveTo(-17, -3);
    ctx.lineTo(17, -3);
    ctx.stroke();
    ctx.setLineDash([]);

    if (ss.idleHint) {
      drawMiniTag(0, -34, "Tap સ્કાય શૉટ");
    }

    ctx.restore();
  }

  function drawThrownBombs() {
    for (const tb of thrownBombs) {
      const p = Math.min(1, tb.age / tb.flightTime);
      // Subtle ground landing ring & growing shadow so players can read & dodge incoming bombs!
      const ringR = tb.isBig ? 96 : 56;
      const ringColor = tb.isBig ? "rgba(255, 70, 70," : "rgba(255, 209, 102,";
      ctx.save();
      ctx.strokeStyle = `${ringColor} ${(0.22 + p * 0.5).toFixed(2)})`;
      ctx.lineWidth = tb.isBig ? 2.4 : 1.8;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.ellipse(tb.tx, tb.ty, ringR * (1 - p * 0.15), ringR * 0.38 * (1 - p * 0.15), 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Ground shadow moving under the soaring bomb
      const shadowScale = 0.45 + p * 0.55;
      ctx.fillStyle = `rgba(0, 0, 0, ${(0.25 + p * 0.32).toFixed(2)})`;
      ctx.beginPath();
      ctx.ellipse(tb.x, tb.ty, (tb.isBig ? 18 : 12) * shadowScale, (tb.isBig ? 7 : 5) * shadowScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(tb.x, tb.y);
      ctx.rotate(tb.rot);
      const s = tb.isBig ? 1.38 : 0.96;
      ctx.scale(s, s);

      ctx.fillStyle = tb.isBig ? "#9B1D20" : "#2A9D8F";
      ctx.strokeStyle = "#FFD166";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "#F4D35E";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(2, -11);
      ctx.lineTo(9, -18);
      ctx.stroke();

      ctx.fillStyle = "#FFF8D6";
      ctx.beginPath();
      ctx.arc(9, -18, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function drawBattleAimCrosshair() {
    // Show Aim Assist ONLY while holding Right Mouse Button during Battle Mode!
    if (!battleMode || !battleActive || !rightMouseDown || pointerX <= 0) return;
    const player = fighters.find((f) => f.isPlayer);
    if (!player || player.dead) return;

    const aim = getBattleAimTarget(player);
    const tx = aim.x;
    const ty = aim.y;
    const sx = player.x + player.facing * 20;
    const sy = player.y - 32;
    const isBomb = selectedItem === "bomb" || selectedItem === "bigbomb";
    const activeCd =
      selectedItem === "bigbomb"
        ? player.cdBigBomb
        : selectedItem === "bomb"
          ? player.cdBomb
          : player.rocketReloadTimer;
    const isCharging = activeCd > 0.05;
    const color = isCharging ? "#9CA3AF" : aim.locked ? "#FF4D6D" : player.team === "cyan" ? "#4ECDC4" : "#FFD166";

    ctx.save();
    // Smooth aiming assist trajectory curve from player to target
    ctx.strokeStyle = hexToRgba(color, 0.72);
    ctx.lineWidth = 2.6;
    ctx.setLineDash([8, 7]);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    if (isBomb) {
      const dist = Math.hypot(tx - sx, ty - sy);
      const midX = (sx + tx) * 0.5;
      const arcH = selectedItem === "bigbomb"
        ? Math.max(150, Math.min(280, dist * 0.5))
        : Math.max(120, Math.min(240, dist * 0.44));
      const midY = Math.min(sy, ty) - arcH;
      ctx.quadraticCurveTo(midX, midY, tx, ty);
    } else {
      ctx.lineTo(tx, ty);
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Impact blast zone preview ring so player sees exact crash area!
    const blastR = selectedItem === "bigbomb" ? 110 : isBomb ? 68 : 48;
    ctx.fillStyle = hexToRgba(color, 0.14);
    ctx.strokeStyle = hexToRgba(color, 0.5);
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(tx, ty, blastR, blastR * 0.42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Crisp target crosshair ring
    const r = aim.locked ? 24 + Math.sin(time * 14) * 3 : 20;
    ctx.strokeStyle = color;
    ctx.lineWidth = aim.locked ? 3 : 2.2;
    ctx.beginPath();
    ctx.arc(tx, ty, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(tx - r - 8, ty);
    ctx.lineTo(tx - 6, ty);
    ctx.moveTo(tx + 6, ty);
    ctx.lineTo(tx + r + 8, ty);
    ctx.moveTo(tx, ty - r - 8);
    ctx.lineTo(tx, ty - 6);
    ctx.moveTo(tx, ty + 6);
    ctx.lineTo(tx, ty + r + 8);
    ctx.stroke();

    ctx.font = "800 10px 'Outfit', sans-serif";
    ctx.textAlign = "center";
    ctx.fillStyle = "#FFF3B0";
    ctx.fillText(
      isCharging
        ? `CHARGING ${activeCd.toFixed(1)}s`
        : aim.locked
          ? "LOCKED 🎯"
          : "RELEASE TO FIRE",
      tx,
      ty - r - 12
    );
    ctx.restore();
  }

  function drawRockets() {
    for (const r of rockets) {
      // Smooth luminous comet trail arcing behind every rocket
      if (r.trail && r.trail.length > 1) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.lineCap = "round";
        for (let i = 1; i < r.trail.length; i++) {
          const t = i / r.trail.length;
          ctx.strokeStyle = hexToRgba(r.palette[1], t * 0.55);
          ctx.lineWidth = t * (r.isSkyShot ? 5.2 : 3.6);
          ctx.beginPath();
          ctx.moveTo(r.trail[i - 1].x, r.trail[i - 1].y);
          ctx.lineTo(r.trail[i].x, r.trail[i].y);
          ctx.stroke();
        }
        ctx.restore();
      }

      const ang = Math.atan2(r.vy, r.vx) + Math.PI / 2;
      ctx.save();
      ctx.translate(r.x, r.y);
      ctx.rotate(ang);

      // Wooden stick
      ctx.strokeStyle = "#C9A227";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, 6);
      ctx.lineTo(0, 22);
      ctx.stroke();

      // Body
      ctx.fillStyle = r.palette[1];
      ctx.fillRect(-3.5, -6, 7, 13);

      // Cone
      ctx.fillStyle = "#FF4D6D";
      ctx.beginPath();
      ctx.moveTo(-5, -6);
      ctx.lineTo(0, -14);
      ctx.lineTo(5, -6);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }
  }

  function drawParticlesAndEffects() {
    // Smoke puffs first (soft translucent backdrop)
    for (const s of smokePuffs) {
      const a = (s.life / s.maxLife) * s.alpha;
      ctx.fillStyle = `rgba(210, 195, 225, ${Math.max(0, a).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Additive luminous light blooms, sparks & bursts
    ctx.save();
    ctx.globalCompositeOperation = "lighter";

    // Big radial atmospheric light effects from burning & exploding crackers
    for (const bl of burstLights) {
      const t = Math.max(0, bl.life / bl.maxLife);
      const a = t * t * bl.alpha;
      const r = bl.radius * (0.85 + (1 - t) * 0.25);
      const bg = ctx.createRadialGradient(bl.x, bl.y, 4, bl.x, bl.y, r);
      bg.addColorStop(0, hexToRgba(bl.color, a));
      bg.addColorStop(0.35, hexToRgba(bl.color, a * 0.45));
      bg.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(bl.x, bl.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Slowly growing glowing filigree crackle threads across the sky (never harsh/breaking!)
    for (const lb of lightningBolts) {
      if (lb.age < 0 || lb.points.length < 2) continue;
      const growP = Math.min(1, lb.age / lb.growDuration);
      const easeGrow = 1 - Math.pow(1 - growP, 2.2);
      const fadeP = lb.age > lb.growDuration
        ? Math.max(0, 1 - (lb.age - lb.growDuration) / lb.fadeDuration)
        : 1;
      const a = fadeP * (0.55 + 0.45 * growP);

      const exactIdx = easeGrow * (lb.points.length - 1);
      const fullCount = Math.floor(exactIdx);
      const frac = exactIdx - fullCount;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const tracePath = () => {
        ctx.beginPath();
        ctx.moveTo(lb.points[0].x, lb.points[0].y);
        for (let i = 1; i <= fullCount; i++) {
          ctx.lineTo(lb.points[i].x, lb.points[i].y);
        }
        if (fullCount < lb.points.length - 1) {
          const p0 = lb.points[fullCount];
          const p1 = lb.points[fullCount + 1];
          ctx.lineTo(p0.x + (p1.x - p0.x) * frac, p0.y + (p1.y - p0.y) * frac);
        }
      };

      // Soft wide glowing aura
      tracePath();
      ctx.strokeStyle = hexToRgba(lb.color, a * 0.34);
      ctx.lineWidth = lb.width * 5.2;
      ctx.stroke();

      // Delicate luminous golden-white thread
      tracePath();
      ctx.strokeStyle = hexToRgba("#FFF8D6", a * 0.72);
      ctx.lineWidth = lb.width;
      ctx.stroke();

      // Glowing advancing crackle bead at the tip while slowly spreading
      if (growP < 0.99) {
        const tipX = fullCount < lb.points.length - 1
          ? lb.points[fullCount].x + (lb.points[fullCount + 1].x - lb.points[fullCount].x) * frac
          : lb.points[lb.points.length - 1].x;
        const tipY = fullCount < lb.points.length - 1
          ? lb.points[fullCount].y + (lb.points[fullCount + 1].y - lb.points[fullCount].y) * frac
          : lb.points[lb.points.length - 1].y;
        const tipG = ctx.createRadialGradient(tipX, tipY, 1, tipX, tipY, 16);
        tipG.addColorStop(0, `rgba(255, 255, 255, ${(a * 0.9).toFixed(3)})`);
        tipG.addColorStop(0.5, hexToRgba(lb.color, a * 0.45));
        tipG.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = tipG;
        ctx.beginPath();
        ctx.arc(tipX, tipY, 16, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (const sw of shockwaves) {
      const a = sw.life / sw.maxLife;
      ctx.strokeStyle = hexToRgba(sw.color, a * 0.72);
      ctx.lineWidth = sw.lineWidth * a;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    for (const p of particles) {
      let a = Math.max(0, p.life / p.maxLife);
      if (p.twinkle && Math.random() > 0.65) a *= 0.45;

      if (p.shape === "streak") {
        ctx.strokeStyle = hexToRgba(p.color, a);
        ctx.lineWidth = p.size * 0.9;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(p.prevX, p.prevY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();
      } else if (p.shape === "star") {
        ctx.fillStyle = hexToRgba(p.color, a);
        ctx.save();
        ctx.translate(p.x, p.y);
        const r = p.size * (0.7 + a * 0.7);
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.6);
        ctx.lineTo(r * 0.45, -r * 0.45);
        ctx.lineTo(r * 1.6, 0);
        ctx.lineTo(r * 0.45, r * 0.45);
        ctx.lineTo(0, r * 1.6);
        ctx.lineTo(-r * 0.45, r * 0.45);
        ctx.lineTo(-r * 1.6, 0);
        ctx.lineTo(-r * 0.45, -r * 0.45);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else {
        // Wider, softer light halo (capped alpha so many fireworks never wash screen white!)
        const haloR = p.size * (2.6 + a * 2.0);
        ctx.fillStyle = hexToRgba(p.color, a * 0.13);
        ctx.beginPath();
        ctx.arc(p.x, p.y, haloR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = hexToRgba(p.color, a);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.55 + a * 0.72), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Shimmering "HAPPY DIWALI" firework sparks written in the sky!
    for (const sp of textSparks) {
      let a = 1;
      if (sp.age > sp.formTime + sp.holdTime) {
        a = Math.max(0, 1 - (sp.age - sp.formTime - sp.holdTime) / sp.fallTime);
      }
      const tw = 0.68 + 0.32 * Math.sin(time * 10 + sp.phase);
      const alpha = a * tw;

      // Soft glowing halo
      ctx.fillStyle = hexToRgba(sp.color, alpha * 0.32);
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.size * 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Crisp incandescent core
      ctx.fillStyle = hexToRgba(sp.age < sp.formTime + 0.2 ? "#FFFFFF" : sp.color, alpha);
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
      ctx.fill();
    }

    // Active handheld Fuljari sparkler stick glow
    if (enteredFestival && selectedItem === "fuljari" && (pointerDown || sparklerTrail.length > 0)) {
      if (sparklerTrail.length > 1) {
        ctx.lineCap = "round";
        for (let i = 1; i < sparklerTrail.length; i++) {
          const prev = sparklerTrail[i - 1];
          const curr = sparklerTrail[i];
          const a = Math.max(0, curr.life / 0.4);
          ctx.strokeStyle = `rgba(255, 224, 130, ${(a * 0.7).toFixed(3)})`;
          ctx.lineWidth = 4 * a;
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();
        }
      }
      if (pointerDown) {
        ctx.restore();
        ctx.save();
        // Metallic wire handle
        ctx.strokeStyle = "#CBD2E0";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(pointerX - 42, pointerY + 46);
        ctx.lineTo(pointerX, pointerY);
        ctx.stroke();
        // Wider, softer light spread at Fuljari tip
        ctx.globalCompositeOperation = "lighter";
        const tipOuter = ctx.createRadialGradient(pointerX, pointerY, 4, pointerX, pointerY, 265);
        tipOuter.addColorStop(0, "rgba(255, 248, 214, 0.54)");
        tipOuter.addColorStop(0.28, "rgba(255, 195, 70, 0.28)");
        tipOuter.addColorStop(0.65, "rgba(255, 140, 30, 0.1)");
        tipOuter.addColorStop(1, "rgba(255, 120, 20, 0)");
        ctx.fillStyle = tipOuter;
        ctx.beginPath();
        ctx.arc(pointerX, pointerY, 265, 0, Math.PI * 2);
        ctx.fill();

        const tipGlow = ctx.createRadialGradient(pointerX, pointerY, 1, pointerX, pointerY, 34);
        tipGlow.addColorStop(0, "rgba(255, 255, 255, 0.9)");
        tipGlow.addColorStop(0.38, "rgba(255, 232, 150, 0.68)");
        tipGlow.addColorStop(1, "rgba(255, 140, 20, 0)");
        ctx.fillStyle = tipGlow;
        ctx.beginPath();
        ctx.arc(pointerX, pointerY, 34, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();

    // Confetti paper scraps (normal blending)
    for (const cf of confetti) {
      ctx.save();
      ctx.translate(cf.x, cf.y);
      ctx.rotate(cf.rot);
      ctx.globalAlpha = Math.max(0, Math.min(1, cf.life));
      ctx.fillStyle = cf.color;
      ctx.fillRect(-cf.w / 2, -cf.h / 2, cf.w, cf.h);
      ctx.restore();
    }
  }

  function hexToRgba(hex, alpha) {
    if (!hex.startsWith("#")) return hex;
    const h = hex.replace("#", "");
    const bigint = parseInt(h, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
  }

  function drawFighter(f) {
    const pScale = 1.05 + ((f.y - horizonY) / Math.max(1, height - horizonY)) * 0.42;
    const bounce = f.moving ? Math.abs(Math.sin(f.walkPhase)) * 4.5 : Math.sin(time * 2.5 + f.x) * 1.1;
    const swing = f.moving ? Math.sin(f.walkPhase) * 8 : 0;
    const reaching = f.lightAnim > 0;
    const isBurned = f.burnTimer > 0;
    const isSaffron = f.team === "saffron";
    const teamColor = isSaffron ? "#FF9F1C" : "#4ECDC4";
    const kurtaTop = isSaffron ? "#FF9F1C" : "#00B4D8";
    const kurtaMid = isSaffron ? "#FF6B35" : "#0077B6";
    const kurtaBot = isSaffron ? "#9B1D20" : "#023E8A";

    ctx.save();
    ctx.translate(f.x + (isBurned ? Math.sin(time * 55) * 2.5 : 0), f.y);

    // Team indicator ring under feet
    ctx.strokeStyle = f.isPlayer ? "#FFF3B0" : teamColor;
    ctx.lineWidth = f.isPlayer ? 2.8 : 1.8;
    ctx.beginPath();
    ctx.ellipse(0, 2, 22 * pScale, 8.5 * pScale, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Shadow
    const sScale = Math.max(0.45, 1 - f.knockZ / 220);
    ctx.fillStyle = `rgba(0, 0, 0, ${(0.44 * sScale).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(0, 2, 15 * pScale * sScale, 5.5 * pScale * sScale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(0, -f.knockZ - bounce);
    const isGirl = f.gender === "girl";
    if (window.drawRealisticPerson) {
      window.drawRealisticPerson(ctx, {
        time,
        phase: f.walkPhase,
        moving: f.moving,
        style: isGirl ? "lehenga" : "kurta",
        topColor: isGirl ? (isSaffron ? "#FF4D8D" : "#7B2CBF") : kurtaTop,
        midColor: isGirl ? (isSaffron ? "#FF9F1C" : "#4ECDC4") : kurtaMid,
        botColor: isGirl ? (isSaffron ? "#C9184A" : "#0077B6") : kurtaBot,
        accentColor: f.isPlayer ? "#FFF3B0" : "#FFD166",
        scarfColor: isSaffron ? "#E63946" : "#90F1EF",
        pantColor: "#FFF3D6",
        gajra: isGirl,
        bindi: isGirl,
        shawl: !isGirl,
        headbandColor: isGirl ? null : teamColor,
        burned: isBurned,
        sootAlpha: f.sootTimer > 0 ? Math.min(0.5, f.sootTimer / 2.2) : 0,
        dead: f.dead,
        surprised: isBurned || f.knockZ > 4,
        airborne: f.knockZ > 2,
        reaching,
        sparkler: true,
        sparklerGlow: false,
        facing: f.facing,
        scale: pScale,
        tilt: Math.abs(f.knockAngle) > 0.01 ? f.knockAngle : 0,
      });
    }
    ctx.restore();

    // 100% Health Bar & label above every fighter!
    if (!f.dead) {
      const barW = 54;
      const barH = 7;
      const bx = -barW / 2;
      const by = -f.knockZ - 76 * pScale;

      ctx.font = "700 10px 'Outfit', sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = f.isPlayer ? "#FFF3B0" : teamColor;
      const fighterLabel = f.isPlayer
        ? `★ ${f.name} • Lv.${f.level || 1} (${Math.round(f.hp)})`
        : onlineMode
          ? `${f.name} • Lv.${f.level || 1} (${Math.round(f.hp)})`
          : `${f.name} (${Math.round(f.hp)})`;
      ctx.fillText(fighterLabel, 0, by - 5);

      ctx.fillStyle = "rgba(10, 6, 18, 0.85)";
      roundRect(ctx, bx - 1, by - 1, barW + 2, barH + 2, 4);
      ctx.fill();

      // Smooth trailing damage flash bar
      const dPct = Math.max(0, f.displayHp / f.maxHp);
      if (dPct > f.hp / f.maxHp) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
        roundRect(ctx, bx, by, barW * dPct, barH, 3);
        ctx.fill();
      }

      const pct = Math.max(0, f.hp / f.maxHp);
      ctx.fillStyle = pct > 0.55 ? "#4ADE80" : pct > 0.25 ? "#FBBF24" : "#F87171";
      if (pct > 0) {
        roundRect(ctx, bx, by, barW * pct, barH, 3);
        ctx.fill();
      }

      // Show "SLOW" indicator & tiny dizzy stars when staggered by a bomb/rocket hit!
      if (f.slowTimer > 0.05) {
        ctx.font = "800 9px 'Outfit', sans-serif";
        ctx.fillStyle = "#FDE047";
        ctx.fillText(`SLOW ${f.slowTimer.toFixed(1)}s`, 0, by - 16);
        for (let i = 0; i < 2; i++) {
          const a = time * 6 + i * Math.PI;
          ctx.fillStyle = "#FFE066";
          ctx.font = "10px serif";
          ctx.fillText("✦", Math.cos(a) * 16 - 4, -f.knockZ - 54 * pScale + Math.sin(a) * 5);
        }
      }
    } else if (f.knockZ <= 1) {
      for (let i = 0; i < 3; i++) {
        const a = time * 4 + (i * Math.PI * 2) / 3;
        ctx.fillStyle = "#FFE066";
        ctx.font = "12px serif";
        ctx.fillText("✦", Math.cos(a) * 18 - 5, -28 + Math.sin(a) * 6);
      }
      if (f.koByText) {
        drawMiniTag(0, -48, f.koByText);
      }
    }

    ctx.restore();
  }

  function drawSinglePersonSprite(drawX, drawY, gender, isPartner = false) {
    const isGirl = gender === "girl";
    const pScale = 1.22 + ((drawY - horizonY) / Math.max(1, height - horizonY)) * 0.62;
    const bounce = person.moving ? Math.abs(Math.sin(person.walkPhase + (isPartner ? 0.8 : 0))) * 4.5 : Math.sin(time * 2.4 + (isPartner ? 1 : 0)) * 1.2;
    const hopLift = person.hopBack > 0 ? Math.sin((person.hopBack / 0.38) * Math.PI) * 16 : 0;
    const swing = person.moving ? Math.sin(person.walkPhase + (isPartner ? 0.8 : 0)) * 8 : 0;
    const reaching = person.lightAnim > 0;
    const isBurned = person.burnTimer > 0;
    const hasSoot = person.sootTimer > 0;
    const burnShake = isBurned ? Math.sin(time * 55) * 3 : 0;

    ctx.save();
    ctx.translate(drawX + burnShake, drawY);

    // Warm ground glow around character from their sparkler stick
    const aura = ctx.createRadialGradient(person.facing * 14, -2, 2, 0, 0, 56 * pScale);
    aura.addColorStop(0, isBurned ? "rgba(255, 95, 35, 0.42)" : isGirl ? "rgba(255, 110, 175, 0.28)" : "rgba(255, 209, 102, 0.28)");
    aura.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = aura;
    ctx.save();
    ctx.scale(1, 0.42);
    ctx.beginPath();
    ctx.arc(0, 0, 56 * pScale, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Soft ground shadow (shrinks when tossed into the air by a bomb!)
    const shadowScale = Math.max(0.45, 1 - person.knockZ / 220);
    ctx.fillStyle = `rgba(0, 0, 0, ${(0.46 * shadowScale).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(0, 2, 16 * pScale * shadowScale, 6 * pScale * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lift and gently rotate when thrown off by an atom bomb!
    ctx.translate(0, -person.knockZ - bounce - hopLift);
    if (window.drawRealisticPerson) {
      window.drawRealisticPerson(ctx, {
        time,
        phase: person.walkPhase + (isPartner ? 0.8 : 0),
        moving: person.moving,
        style: isGirl ? "lehenga" : "kurta",
        topColor: isGirl ? "#FF4D8D" : "#FF9F1C",
        midColor: isGirl ? "#C9184A" : "#FF6B35",
        botColor: isGirl ? "#7B2CBF" : "#C83E25",
        accentColor: "#FFE599",
        scarfColor: isGirl ? "#4ECDC4" : "#E63946",
        pantColor: hasSoot ? "#C4B5A2" : "#FFF3D6",
        gajra: isGirl,
        bindi: isGirl,
        shawl: !isGirl,
        burned: isBurned,
        sootAlpha: hasSoot ? Math.min(0.6, person.sootTimer / 2.2) : 0,
        dead: !isPartner && person.dead,
        surprised: isBurned || person.knockZ > 4,
        airborne: person.knockZ > 2,
        reaching,
        sparkler: true,
        sparklerGlow: true,
        facing: person.facing,
        scale: pScale,
        tilt: !isPartner && Math.abs(person.knockAngle) > 0.01 ? person.knockAngle : 0,
      });
    }
    ctx.restore();
  }

  function drawPerson() {
    if (!personMode || !enteredFestival) return;
    const pScale = 1.22 + ((person.y - horizonY) / Math.max(1, height - horizonY)) * 0.62;

    // Prompt ring over nearest unlit cracker
    if (nearbyItem && person.knockZ < 4) {
      const it = nearbyItem.item;
      const pulse = 0.5 + 0.5 * Math.sin(time * 7);
      ctx.save();
      ctx.strokeStyle = `rgba(255, 232, 140, ${(0.5 + pulse * 0.45).toFixed(2)})`;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(it.x, it.y + 2, 26 + pulse * 6, 10 + pulse * 3, 0, 0, Math.PI * 2);
      ctx.stroke();
      drawMiniTag(it.x, it.y - 46, nearbyItem.label);
      ctx.restore();
    }

    // Draw Boy, Girl, OR Both side-by-side celebrating Diwali together!
    if (personCharMode === "both") {
      drawSinglePersonSprite(person.x - person.facing * 42, person.y - 4, "boy", true);
      drawSinglePersonSprite(person.x + person.facing * 12, person.y + 2, "girl", false);
    } else {
      drawSinglePersonSprite(person.x, person.y, personCharMode, false);
    }

    // Show custom character name neatly in Walk / Person Mode too!
    if (customPlayerName && !person.dead) {
      drawMiniTag(person.x, person.y - person.knockZ - 60 * pScale, customPlayerName);
    }

    // Floating funny reaction speech bubble ("Ouch! 🔥", "Whoa!! 💥")
    if (person.bubbleTimer > 0 && person.bubbleText) {
      drawMiniTag(person.x, person.y - person.knockZ - (person.dead ? 38 : 64) * pScale, person.bubbleText);
    }

    // Cartoon dizzy spinning stars & playful little translucent spirit rising on K.O.
    if (person.dead && person.knockZ <= 1) {
      ctx.save();
      for (let i = 0; i < 3; i++) {
        const a = time * 4.2 + (i * Math.PI * 2) / 3;
        const sx = person.x + Math.cos(a) * 24;
        const sy = person.y - 36 + Math.sin(a) * 8;
        ctx.fillStyle = "#FFE066";
        ctx.font = "14px serif";
        ctx.fillText("✦", sx - 6, sy + 5);
      }
      const ga = Math.max(0, 0.52 - person.ghostY / 210);
      if (ga > 0.04) {
        const gx = person.x + Math.sin(time * 3) * 6;
        const gy = person.y - 44 - person.ghostY;
        ctx.fillStyle = `rgba(255, 248, 224, ${ga.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(gx, gy, 13, Math.PI, 0);
        ctx.lineTo(gx + 13, gy + 16);
        ctx.lineTo(gx + 5, gy + 11);
        ctx.lineTo(gx, gy + 16);
        ctx.lineTo(gx - 5, gy + 11);
        ctx.lineTo(gx - 13, gy + 16);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 214, 102, ${(ga * 1.4).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(gx, gy - 18, 9, 3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function render() {
    ctx.save();
    if (shakeMag > 0.2) {
      ctx.translate((Math.random() - 0.5) * shakeMag, (Math.random() - 0.5) * shakeMag);
    }

    drawSkyAndBackdrop();
    drawCourtyard();
    if (battleMode || isBattlePreviewOpen()) {
      window.arenaThemes?.draw(ctx, width, horizonY, battleArena, getArenaLevel(), time);
    }

    // Draw ground items sorted by depth (y)
    const drawList = [
      ...diyas.map((o) => ({ y: o.y, fn: () => drawDiya(o) })),
      ...ladis.map((o) => ({ y: o.y, fn: () => drawLadi(o) })),
      ...chakadis.map((o) => ({ y: o.y, fn: () => drawChakadi(o) })),
      ...kothis.map((o) => ({ y: o.y, fn: () => drawKothi(o) })),
      ...skyshots.map((o) => ({ y: o.y, fn: () => drawSkyShotBox(o) })),
      ...bombs.map((o) => ({ y: o.y, fn: () => drawBomb(o) })),
      ...(personMode ? [{ y: person.y + 1, fn: drawPerson }] : []),
      ...(battleMode ? fighters.map((f) => ({ y: f.y + 1, fn: () => drawFighter(f) })) : []),
    ].sort((a, b) => a.y - b.y);

    for (const item of drawList) {
      item.fn();
    }

    drawRockets();
    drawThrownBombs();
    window.familyMilan?.draw(ctx);
    drawParticlesAndEffects();
    drawBattleAimCrosshair();

    // Floating battle damage numbers ("-22", "-65")
    for (const dtTxt of damageTexts) {
      const a = Math.max(0, dtTxt.life / dtTxt.maxLife);
      ctx.save();
      ctx.font = "900 18px 'Outfit', sans-serif";
      ctx.textAlign = "center";
      ctx.strokeStyle = `rgba(0, 0, 0, ${(a * 0.85).toFixed(2)})`;
      ctx.lineWidth = 4;
      ctx.strokeText(dtTxt.text, dtTxt.x, dtTxt.y);
      ctx.fillStyle = hexToRgba(dtTxt.color, a);
      ctx.fillText(dtTxt.text, dtTxt.x, dtTxt.y);
      ctx.restore();
    }

    ctx.restore();
  }

  function loop(now) {
    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  // --- UI Event Wiring ---
  enterBtn.addEventListener("click", () => {
    audio.init();
    audio.playEnterChime();
    enteredFestival = true;
    entryOverlay.classList.add("leaving");
    hudTop.classList.remove("hidden");
    crackerDock.classList.remove("hidden");
    showToast("Touch pre-placed કોઠી / ચકડી or tap Walk to celebrate!", 4500);

    // Welcoming mini burst when stepping inside the festival
    setTimeout(() => launchRocket(width * 0.26, horizonY + 12, width * 0.24, height * 0.24), 180);
    setTimeout(() => launchRocket(width * 0.74, horizonY + 12, width * 0.76, height * 0.22), 380);
    setTimeout(() => triggerRangoliWave(), 260);
  });

  dockButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedItem = btn.dataset.item;
      dockButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-checked", String(active));
      });
      showToast(ITEM_HINTS[selectedItem] || "", 3200);
    });
  });

  finaleBtn.addEventListener("click", startGrandFinale);

  function positionCharPickerLeftOfWalk() {
    if (!charPicker || !personModeBtn) return;
    const rect = personModeBtn.getBoundingClientRect();
    if (rect.width === 0) return;
    const pickerW = charPicker.offsetWidth || 230;
    const topPx = Math.round(rect.bottom + 8);
    // Align cleanly on the left side of the Walk button, clamped inside viewport!
    const leftPx = Math.max(12, Math.min(window.innerWidth - pickerW - 12, Math.round(rect.left - pickerW + rect.width * 0.45)));
    charPicker.style.top = `${topPx}px`;
    charPicker.style.left = `${leftPx}px`;
    charPicker.style.right = "auto";
  }

  personModeBtn?.addEventListener("click", () => {
    if (battleMode) exitTeamBattle();
    personMode = !personMode;
    personModeBtn?.classList.toggle("active", personMode);
    personModeBtn?.setAttribute("aria-pressed", String(personMode));
    personControls.classList.toggle("hidden", !personMode);
    if (personMode) {
      charBtns.forEach((b) => b.classList.toggle("active", b.dataset.char === personCharMode));
      charPicker?.classList.remove("hidden");
      requestAnimationFrame(positionCharPickerLeftOfWalk);
      person.dead = false;
      person.ghostY = 0;
      koOverlay.classList.add("hidden");
      person.x = width * 0.44;
      person.y = clampGroundY(horizonY + (height - horizonY) * 0.56);
      person.targetX = null;
      person.targetY = null;
      showToast("🚶 Pick Boy / Girl / Both! Arrow Keys = Walk • Space = Light", 4000);
    } else {
      charPicker?.classList.add("hidden");
      koOverlay.classList.add("hidden");
      keysHeld.clear();
      showToast("Person Mode OFF — tap anywhere to fire crackers!");
    }
  });

  charBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = btn.dataset.char || "boy";
      if (battleMode) exitTeamBattle();

      personMode = true;
      personCharMode = chosen;
      charBtns.forEach((b) => b.classList.toggle("active", b === btn));
      personControls.classList.remove("hidden");
      // Immediately close picker once user makes their choice!
      charPicker?.classList.add("hidden");
      showToast(
        personCharMode === "girl"
          ? "👧 Girl active! Arrow Keys = Walk • Space = Light"
          : personCharMode === "both"
            ? "👫 Boy & Girl together! Arrow Keys = Walk • Space = Light"
            : "👦 Boy active! Arrow Keys = Walk • Space = Light",
        2400
      );
    });
  });

  battleCharBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      battlePlayerChar = btn.dataset.bchar || "boy";
      battleCharBtns.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  personLightBtn.addEventListener("click", personTriggerLight);
  respawnBtn.addEventListener("click", respawnPerson);

  // Team Battle Mode setup & controls
  battleModeBtn.addEventListener("click", () => {
    if (battleMode) {
      exitTeamBattle();
    } else {
      renderPlayerProfile();
      battleSetupOverlay.classList.remove("hidden");
    }
  });
  cancelBattleBtn.addEventListener("click", () => {
    battleSetupOverlay.classList.add("hidden");
    battleHelpOverlay?.classList.add("hidden");
  });
  exitBattleBtn.addEventListener("click", exitTeamBattle);
  closeBattleEndBtn.addEventListener("click", exitTeamBattle);

  // Pause & How to Play buttons
  battlePauseBtn?.addEventListener("click", () => {
    if (!battleMode) return;
    battlePaused = true;
    battlePauseOverlay?.classList.remove("hidden");
  });
  resumeBattleBtn?.addEventListener("click", () => {
    battlePaused = false;
    battlePauseOverlay?.classList.add("hidden");
  });
  restartBattleBtn?.addEventListener("click", () => {
    battlePaused = false;
    battlePauseOverlay?.classList.add("hidden");
    if (onlineMode) {
      netRoundId++;
      saffronWins = 0;
      cyanWins = 0;
      matchRound = 1;
      matchOver = false;
      sendNet({ type: "rematch", roundId: netRoundId, resetSeries: true, saffronWins: 0, cyanWins: 0, matchRound: 1 });
      startTeamBattle(true, true);
    } else {
      startTeamBattle(false, true);
    }
  });
  pauseExitBattleBtn?.addEventListener("click", exitTeamBattle);

  battleHelpBtn?.addEventListener("click", () => {
    if (!battleHelpOverlay) return;
    battleHelpOverlay.classList.remove("help-side");
    battleHelpOverlay.classList.toggle("hidden");
  });
  setupHelpBtn?.addEventListener("click", () => {
    if (!battleHelpOverlay) return;
    battleHelpOverlay.classList.add("help-side");
    battleHelpOverlay.classList.toggle("hidden");
  });
  closeBattleHelpBtn?.addEventListener("click", () => battleHelpOverlay?.classList.add("hidden"));
  startBattleBtn.addEventListener("click", () => startTeamBattle(false, true));
  rematchBtn.addEventListener("click", () => {
    const reset = matchOver;
    if (onlineMode) {
      netRoundId++;
      if (reset) {
        saffronWins = 0;
        cyanWins = 0;
        matchRound = 1;
        matchOver = false;
      }
      sendNet({
        type: "rematch",
        roundId: netRoundId,
        resetSeries: reset,
        saffronWins,
        cyanWins,
        matchRound,
      });
      startTeamBattle(true, reset);
    } else {
      startTeamBattle(false, reset);
    }
  });

  modeChoiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = btn.dataset.mode;
      modeChoiceBtns.forEach((b) => b.classList.toggle("active", b === btn));
      botSetupPane.classList.toggle("hidden-pane", m !== "bot");
      multiSetupPane.classList.toggle("hidden-pane", m !== "multi");
    });
  });

  hostRoomBtn.addEventListener("click", hostOnlineRoom);
  joinRoomBtn.addEventListener("click", joinOnlineRoom);
  cancelMultiBtn.addEventListener("click", () => {
    disconnectOnline();
    battleSetupOverlay.classList.add("hidden");
  });

  teamChoiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      battlePlayerTeam = btn.dataset.team;
      teamChoiceBtns.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  sizeChoiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      battleTeamSize = Number(btn.dataset.size) || 2;
      sizeChoiceBtns.forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  arenaChoiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.arena;
      battleArena = VALID_ARENAS.includes(val) ? val : "village";
      try { localStorage.setItem("diwali_battle_arena_v1", battleArena); } catch {}
      arenaChoiceBtns.forEach((b) => b.classList.toggle("active", b === btn));
      const msg =
        battleArena === "riverfront"
          ? "🌊 Riverfront Ghat Arena Selected!"
          : battleArena === "palace"
            ? "🏰 Royal Palace Arena Selected!"
            : "🏘️ Gujarati Village Arena Selected!";
      renderPlayerProfile();
      showToast(msg);
    });
  });

  const dirKeyMap = {
    up: "ArrowUp",
    down: "ArrowDown",
    left: "ArrowLeft",
    right: "ArrowRight",
  };
  padBtns.forEach((btn) => {
    const code = dirKeyMap[btn.dataset.dir];
    const press = (e) => {
      e.preventDefault();
      keysHeld.add(code);
    };
    const release = () => keysHeld.delete(code);
    btn.addEventListener("pointerdown", press);
    btn.addEventListener("pointerup", release);
    btn.addEventListener("pointerleave", release);
    btn.addEventListener("pointercancel", release);
  });

  window.addEventListener("keydown", (e) => {
    if (!enteredFestival) return;

    // Quick number hotkeys: 1 = Rocket, 2 = Bomb, 3 = Mahabomb (Big Bomb)
    const hotkeyMap = {
      Digit1: "rocket",
      Numpad1: "rocket",
      Digit2: "bomb",
      Numpad2: "bomb",
      Digit3: "bigbomb",
      Numpad3: "bigbomb",
    };
    const mappedItem = hotkeyMap[e.code];
    if (mappedItem && !e.repeat) {
      selectedItem = mappedItem;
      dockButtons.forEach((b) => {
        const active = b.dataset.item === mappedItem;
        b.classList.toggle("active", active);
        b.setAttribute("aria-checked", String(active));
      });
      showToast(
        mappedItem === "rocket"
          ? "1: 🚀 Rocket selected!"
          : mappedItem === "bomb"
            ? "2: 💣 Bomb selected!"
            : "3: 💥 Mahabomb selected!",
        1400
      );
      return;
    }

    if (!personMode && !battleMode) return;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
      e.preventDefault();
    }
    keysHeld.add(e.code);
    if ((e.code === "Space" || e.code === "Enter" || e.code === "KeyE") && !e.repeat) {
      if (battleMode) {
        if (battleActive) {
          personTriggerLight();
        } else if (!battleEndOverlay.classList.contains("hidden")) {
          if (onlineMode) {
            const reset = matchOver;
            netRoundId++;
            if (reset) {
              saffronWins = 0;
              cyanWins = 0;
              matchRound = 1;
              matchOver = false;
            }
            sendNet({
              type: "rematch",
              roundId: netRoundId,
              resetSeries: reset,
              saffronWins,
              cyanWins,
              matchRound,
            });
            startTeamBattle(true, reset);
          } else {
            startTeamBattle(false, matchOver);
          }
        }
      } else if (person.dead) {
        respawnPerson();
      } else {
        personTriggerLight();
      }
    }
  });

  window.addEventListener("keyup", (e) => {
    keysHeld.delete(e.code);
  });

  lightDiyasBtn.addEventListener("click", () => {
    audio.init();
    let count = 0;
    diyas.forEach((d) => {
      if (!d.lit) {
        d.lit = true;
        count++;
      }
    });
    audio.playRangoliPulse();
    triggerRangoliWave();
    if (count > 0) incrementLit(count);
    showToast("બધા દીવડા પ્રગટાવાયા! • All courtyard diyas illuminated!");
  });

  soundBtn.addEventListener("click", () => {
    const next = !audio.enabled;
    audio.setEnabled(next);
    soundBtn.setAttribute("aria-pressed", String(next));
    soundIcon.textContent = next ? "🔊" : "🔇";
  });

  clearBtn.addEventListener("click", () => {
    clearFinaleTimers();
    celebrationBanner.classList.add("hidden");
    particles = [];
    shockwaves = [];
    smokePuffs = [];
    confetti = [];
    rockets = [];
    groundGlows = [];
    burstLights = [];
    lightningBolts = [];
    rainbowWaves = [];
    textSparks = [];
    scorchMarks = [];
    if (person.dead) {
      person.dead = false;
      person.ghostY = 0;
      person.knockAngle = 0;
      person.sootTimer = 0;
      koOverlay.classList.add("hidden");
    }
    seedCourtyardScene();
    showToast("Courtyard reset — fresh crackers ready!");
  });

  // Pointer events (Mouse + Right-Click Aim Assist + Multi-touch friendly)
  canvas.addEventListener("contextmenu", (e) => {
    if (battleMode) e.preventDefault();
  });

  canvas.addEventListener("pointerdown", (e) => {
    if (!enteredFestival) return;
    audio.init();
    const rect = canvas.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;

    if (window.familyMilan?.active && !battleMode && window.familyMilan.handleTap(pointerX, pointerY)) {
      return;
    }

    // Right-click hold activates Aim Assist in Team Battle Mode!
    if (e.button === 2 && battleMode && battleActive) {
      rightMouseDown = true;
      return;
    }

    // Mobile Touch: touch & drag anywhere on canvas to aim with Aim Assist, lift finger to FIRE!
    if (e.pointerType === "touch" && battleMode && battleActive) {
      touchAimPointerId = e.pointerId;
      rightMouseDown = true;
      canvas.setPointerCapture?.(e.pointerId);
      return;
    }

    pointerDown = true;
    if (battleMode && battleActive && rightMouseDown) {
      const player = fighters.find((f) => f.isPlayer);
      if (player && !player.dead) {
        const aim = getBattleAimTarget(player);
        fighterThrowCracker(player, selectedItem, aim.x, aim.y);
      }
      return;
    }
    handleCanvasTap(pointerX, pointerY);
  });

  canvas.addEventListener("pointermove", (e) => {
    const rect = canvas.getBoundingClientRect();
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;
  });

  const endPointer = (e) => {
    const isTouchFire = e && touchAimPointerId !== null && e.pointerId === touchAimPointerId;
    if ((e && e.button === 2 && rightMouseDown) || isTouchFire) {
      if (battleMode && battleActive) {
        const player = fighters.find((f) => f.isPlayer);
        if (player && !player.dead) {
          const aim = getBattleAimTarget(player);
          fighterThrowCracker(player, selectedItem, aim.x, aim.y);
        }
      }
      rightMouseDown = false;
      if (isTouchFire) touchAimPointerId = null;
    }
    pointerDown = false;
  };
  window.addEventListener("pointerup", endPointer);
  window.addEventListener("pointercancel", endPointer);
  window.addEventListener("resize", resize);

  // Expose clean helpers for Personalized Wish sky firework & Rangoli designer pulse
  window.diwaliFX = {
    fireWish(name) {
      audio.init();
      const tx = width * 0.45;
      const ty = height * 0.22;
      spawnRainbowWave(tx, ty, ["#FF4D8D", "#FFD166", "#4ECDC4", "#C77DFF", "#70E000", "#FFF3B0"], true);
      spawnTextFirework("HAPPY DIWALI", tx, ty, name ? `★ ${name} ★` : "");
      audio.playSkyShotBurst(true);
    },
    pulseRangoli() {
      triggerRangoliWave();
    },
  };

  // Bind PUBG-style room voice chat controls (Mic / Speaker / Push-to-Talk V)
  window.roomVoiceChat?.bindUI({
    wrap: document.getElementById("voiceControls"),
    micBtn: document.getElementById("voiceMicBtn"),
    spkBtn: document.getElementById("voiceSpkBtn"),
    onToast: (txt, ms) => showToast(txt, ms || 2400),
  });

  // Bind Diwali Family Get-Together mode (Hug, Share Sweets & Celebrate together!)
  window.familyMilan?.bindUI({
    btn: document.getElementById("familyModeBtn"),
    bar: document.getElementById("familyBar"),
    hugBtn: document.getElementById("famHugBtn"),
    sweetBtn: document.getElementById("famSweetBtn"),
    celebrateBtn: document.getElementById("famCelebrateBtn"),
    closeBtn: document.getElementById("famCloseBtn"),
    onToast: (txt, ms) => showToast(txt, ms || 2400),
    onChime: () => audio.playEnterChime(),
  });

  // Start!
  renderPlayerProfile();
  resize();
  window.familyMilan?.setLayout({ width, height, horizonY, rangoliX, rangoliY, rangoliR: rangoliRadius });
  requestAnimationFrame(loop);
})();
