/**
 * Diwali Studio Features Module:
 * Achievements, Daily Challenges, Firework Gallery, Greeting Card Maker,
 * Screenshot Saver, Festival Music, GU/HI/EN Language Switcher,
 * Color Selector, Sunset/Night Toggle, Village/Palace Toggle, First-Time Tutorial.
 */
(() => {
  const LS_KEY = "shubh_diwali_studio_v1";
  const todayStr = new Date().toISOString().slice(0, 10);

  const COLOR_MAP = {
    auto: null,
    gold: ["#FFF8D6", "#FFD166", "#FF9F1C", "#FFEA7A"],
    rose: ["#FFE5EC", "#FF4D8D", "#C9184A", "#FFD166"],
    cyan: ["#E0FBFC", "#4ECDC4", "#00F5D4", "#90E0EF"],
    purple: ["#F3E8FF", "#C77DFF", "#9D4EDD", "#FF70A6"],
    emerald: ["#E9FFDB", "#70E000", "#38B000", "#FFD166"],
    tricolor: ["#FF9933", "#FFFFFF", "#138808", "#FFD166"],
  };

  const I18N = {
    gu: {
      label: "GU",
      battleBtn: "યુદ્ધ",
      familyBtn: "પરિવાર",
      famHug: "🤗 ગળે મળો",
      famSweet: "🍬 મીઠાઈ ખાવ",
      famCelebrate: "✨ ઉજવણી",
      personBtn: "વ્યક્તિ",
      finaleBtn: "આતશબાજી",
      wishBtn: "શુભેચ્છા",
      studioBtn: "સ્ટુડિયો",
      diyasBtn: "દીવડા",
      snapBtn: "ફોટો",
      musicBtn: "સંગીત",
      nightMode: "🌙 રાત",
      sunsetMode: "🌅 સાંજ",
      palaceBg: "🏰 મહેલ",
      villageBg: "🏘️ ગામ",
      charBoy: "👦 છોકરો",
      charGirl: "👧 છોકરી",
      charBoth: "👫 બંને",
      greetTitle: "શુભ દિવાળી!",
      greetMsg: "આ દિવાળી તમારા જીવનમાં ખુશી, સમૃદ્ધિ અને અનંત પ્રકાશ લાવે!",
      wishTitle: "💌 વ્યક્તિગત દિવાળી શુભેચ્છા",
      wishToPh: "નામ (દા.ત. રવિ, પ્રિયા, પરિવાર)",
      wishFromPh: "તમારું નામ",
      wishMsgPh: "તમારો દિવાળી સંદેશ (વૈકલ્પિક)...",
      wishFireBtn: "🎆 આકાશમાં નામ ફોડો!",
      wishSaveBtn: "📸 કાર્ડ PNG સાચવો",
      sbOrange: "કેસરી",
      sbBlue: "વાદળી",
      pauseTitle: "⏸ વિરામ",
      pauseSub: "યુદ્ધ થોભ્યું છે. વિકલ્પ પસંદ કરો:",
      resumeBtn: "▶ ચાલુ રાખો",
      restartBtn: "🔄 ફરી શરૂ કરો",
      exitBtn: "✕ બહાર નીકળો",
      exitPlainBtn: "બહાર",
      helpTitle: "❓ કેવી રીતે રમવું",
      helpPcMove: "PC હલનચલન: Arrow Keys અથવા W A S D",
      helpPcAim: "PC નિશાન & ફાયર: Right-Click દબાવીને રાખો, છોડો એટલે ફાયર! (1/2/3 હથિયાર બદલો)",
      helpMobMove: "મોબાઈલ હલનચલન: ડાબી બાજુનું ગોલ્ડ Joystick",
      helpMobFire: "મોબાઈલ ફાયર: સ્ક્રીન પર આંગળી ખેંચીને નિશાન લો અથવા 🔥 Fire દબાવો!",
      helpCharge: "ચાર્જ: 5 રોકેટ (10s રિલોડ) • બોમ્બ (3.5s) • મહાબોમ્બ (8.5s)",
      gotItBtn: "બરાબર!",
      setupTitle: "⚔️ ટીમ યુદ્ધ",
      setupDesc: "બધા પાસે 200 હેલ્થ (HP) છે. સામેની ટીમને હરાવો!",
      nameLabel: "તમારું નામ",
      namePh: "નામ લખો (દા.ત. રાહુલ, પ્રિયા)",
      profProgress: "લેવલ પ્રગતિ",
      profPlayer: "પ્લેયર",
      profLevel: "લેવલ",
      profRank: "રેન્ક",
      profStreak: "સ્ટ્રીક",
      profWins: "જીતેલા મેચ",
      profNext: "આગલું લેવલ",
      profMoreWin: "વધુ જીત",
      profMaxRank: "મહત્તમ રેન્ક",
      profMaxTitle: "👑 અલ્ટીમેટ ચેમ્પિયન!",
      profAutoTheme: "ઓટો થીમ",
      profMaxTheme: "🏆 બધી થીમ અનલોક!",
      arenaLabel: "એરેના ડિઝાઇન",
      arenaPalace: "🏰 રાજમહેલ",
      arenaVillage: "🏘️ ગુજરાતી ગામ",
      arenaRiverfront: "🌊 રિવરફ્રન્ટ ઘાટ",
      modeLabel: "મોડ",
      modeBot: "🤖 બોટ સાથે",
      modeMulti: "🌐 2-ડિવાઇસ ઓનલાઇન",
      teamLabel: "તમારી ટીમ પસંદ કરો",
      teamOrange: "🟠 કેસરી ટીમ",
      teamBlue: "🔵 વાદળી ટીમ",
      charLabel: "પાત્ર પસંદ કરો",
      sizeLabel: "ટીમનું કદ (3માંથી 2 રાઉન્ડ)",
      controlsHint: "1 = રોકેટ • 2 = બોમ્બ • 3 = મહાબોમ્બ • Right-Click = એમ અસિસ્ટ",
      startBtn: "⚔️ શરૂ કરો",
      cancelBtn: "રદ કરો",
      hostRoomBtn: "🏠 રૂમ બનાવો (કેસરી)",
      orJoin: "અથવા મિત્ર સાથે જોડાઓ",
      joinCodePh: "4-અંકનો કોડ",
      joinRoomBtn: "જોડાઓ (વાદળી)",
      roomWifiHint: "બંને ડિવાઇસ એક જ Wi-Fi પર હોવા જોઈએ!",
      roomCodeLabel: "આ કોડ તમારા બીજા ડિવાઇસમાં નાખો:",
      rematchBtn: "🔄 ફરી રમો",
      koTitle: "બૂમ! K.O.!",
      koSub: "મહા બોમ્બ ફૂટી ગયો!",
      respawnBtn: "✨ ફરી ઊભા થાઓ",
      tutTitle: "🪔 ઝડપી માર્ગદર્શિકા",
      tut1: "કોઠી, ચકડી, રોકેટ અને સ્કાય શૉટ ફોડવા ગમે ત્યાં ટૅપ કરો",
      tut2: "સળગતા દીવડાનો રંગ બદલવા તેના પર ફરી ટૅપ કરો!",
      tut3: "નીચેથી ફટાકડાના રંગ અને રાત/સાંજ • મહેલ/ગામ બદલો",
      tut4: "યુદ્ધ રમો (1/2/3 કી, Right-Click/Drag એમ અસિસ્ટ, 2-ડિવાઇસ Wi-Fi!)",
      tutCloseBtn: "સમજાઈ ગયું! 🎉",
    },
    hi: {
      label: "HI",
      battleBtn: "युद्ध",
      familyBtn: "परिवार",
      famHug: "🤗 गले मिलो",
      famSweet: "🍬 मिठाई खाएँ",
      famCelebrate: "✨ उत्सव",
      personBtn: "व्यक्ति",
      finaleBtn: "आतिशबाजी",
      wishBtn: "शुभकामना",
      studioBtn: "स्टूडियो",
      diyasBtn: "दीये",
      snapBtn: "फोटो",
      musicBtn: "संगीत",
      nightMode: "🌙 रात",
      sunsetMode: "🌅 शाम",
      palaceBg: "🏰 महल",
      villageBg: "🏘️ गाँव",
      charBoy: "👦 लड़का",
      charGirl: "👧 लड़की",
      charBoth: "👫 दोनों",
      greetTitle: "शुभ दीपावली!",
      greetMsg: "यह दीपावली आपके जीवन में खुशियां, सुख-समृद्धि और उजाला लेकर आए!",
      wishTitle: "💌 व्यक्तिगत दिवाली शुभकामना",
      wishToPh: "नाम (जैसे रवि, प्रिया, परिवार)",
      wishFromPh: "आपका नाम",
      wishMsgPh: "आपका दिवाली संदेश (वैकल्पिक)...",
      wishFireBtn: "🎆 आसमान में नाम छोड़ें!",
      wishSaveBtn: "📸 कार्ड PNG सेव करें",
      sbOrange: "केसरिया",
      sbBlue: "नीला",
      pauseTitle: "⏸ रुका हुआ",
      pauseSub: "युद्ध रुका है। विकल्प चुनें:",
      resumeBtn: "▶ जारी रखें",
      restartBtn: "🔄 फिर शुरू करें",
      exitBtn: "✕ बाहर निकलें",
      exitPlainBtn: "बाहर",
      helpTitle: "❓ कैसे खेलें",
      helpPcMove: "PC चाल: Arrow Keys या W A S D",
      helpPcAim: "PC निशाना & फायर: Right-Click दबाएँ, छोड़ें तो फायर! (1/2/3 हथियार बदलें)",
      helpMobMove: "मोबाइल चाल: बाईं ओर गोल्ड Joystick",
      helpMobFire: "मोबाइल फायर: स्क्रीन पर उँगली खींचकर निशाना लगाएँ या 🔥 Fire दबाएँ!",
      helpCharge: "चार्ज: 5 रॉकेट (10s रीलोड) • बम (3.5s) • महाबम (8.5s)",
      gotItBtn: "समझ गया!",
      setupTitle: "⚔️ टीम युद्ध",
      setupDesc: "सभी के पास 200 हेल्थ (HP) है। सामने वाली टीम को हराएँ!",
      nameLabel: "आपका नाम",
      namePh: "नाम लिखें (जैसे राहुल, प्रिया)",
      profProgress: "लेवल प्रगति",
      profPlayer: "खिलाड़ी",
      profLevel: "लेवल",
      profRank: "रैंक",
      profStreak: "स्ट्रीक",
      profWins: "जीते मैच",
      profNext: "अगला लेवल",
      profMoreWin: "और जीत",
      profMaxRank: "अधिकतम रैंक",
      profMaxTitle: "👑 अल्टीमेट चैंपियन!",
      profAutoTheme: "ऑटो थीम",
      profMaxTheme: "🏆 सभी थीम अनलॉक!",
      arenaLabel: "एरेना डिज़ाइन",
      arenaPalace: "🏰 राजमहल",
      arenaVillage: "🏘️ गुजराती गाँव",
      arenaRiverfront: "🌊 रिवरफ्रंट घाट",
      modeLabel: "मोड",
      modeBot: "🤖 बॉट के साथ",
      modeMulti: "🌐 2-डिवाइस ऑनलाइन",
      teamLabel: "अपनी टीम चुनें",
      teamOrange: "🟠 केसरिया टीम",
      teamBlue: "🔵 नीली टीम",
      charLabel: "पात्र चुनें",
      sizeLabel: "टीम आकार (3 में से 2 राउंड)",
      controlsHint: "1 = रॉकेट • 2 = बम • 3 = महाबम • Right-Click = एम असिस्ट",
      startBtn: "⚔️ शुरू करें",
      cancelBtn: "रद्द करें",
      hostRoomBtn: "🏠 रूम बनाएँ (केसरिया)",
      orJoin: "या दोस्त से जुड़ें",
      joinCodePh: "4-अंक कोड",
      joinRoomBtn: "जुड़ें (नीला)",
      roomWifiHint: "दोनों डिवाइस एक ही Wi-Fi पर होने चाहिए!",
      roomCodeLabel: "यह कोड अपने दूसरे डिवाइस में डालें:",
      rematchBtn: "🔄 फिर खेलें",
      koTitle: "बूम! K.O.!",
      koSub: "महाबम फट गया!",
      respawnBtn: "✨ फिर खड़े हों",
      tutTitle: "🪔 त्वरित गाइड",
      tut1: "कोठी, चकड़ी, रॉकेट और स्काईशॉट चलाने के लिए कहीं भी टैप करें",
      tut2: "जलते दीये का रंग बदलने के लिए उस पर फिर टैप करें!",
      tut3: "नीचे से पटाखे के रंग और रात/शाम • महल/गाँव बदलें",
      tut4: "युद्ध खेलें (1/2/3 की, Right-Click/Drag एम असिस्ट, 2-डिवाइस Wi-Fi!)",
      tutCloseBtn: "समझ गया! 🎉",
    },
    en: {
      label: "EN",
      battleBtn: "Battle",
      familyBtn: "Family",
      famHug: "🤗 Hug",
      famSweet: "🍬 Share Sweets",
      famCelebrate: "✨ Celebrate",
      personBtn: "Walk",
      finaleBtn: "Finale",
      wishBtn: "Wish",
      studioBtn: "Studio",
      diyasBtn: "Diyas",
      snapBtn: "Snap",
      musicBtn: "Music",
      nightMode: "🌙 Night",
      sunsetMode: "🌅 Sunset",
      palaceBg: "🏰 Palace",
      villageBg: "🏘️ Village",
      charBoy: "👦 Boy",
      charGirl: "👧 Girl",
      charBoth: "👫 Both",
      greetTitle: "Happy Diwali!",
      greetMsg: "May your life shine bright with happiness, peace, and endless light!",
      wishTitle: "💌 Personalized Diwali Wish",
      wishToPh: "Name (e.g. Ravi, Priya, Family)",
      wishFromPh: "From (Your Name)",
      wishMsgPh: "Custom Diwali message (optional)...",
      wishFireBtn: "🎆 Fire Name in Sky!",
      wishSaveBtn: "📸 Save Card PNG",
      sbOrange: "ORANGE",
      sbBlue: "BLUE",
      pauseTitle: "⏸ Paused",
      pauseSub: "Battle is paused. Choose an option:",
      resumeBtn: "▶ Resume",
      restartBtn: "🔄 Restart",
      exitBtn: "✕ Exit",
      exitPlainBtn: "Exit",
      helpTitle: "❓ How to Play",
      helpPcMove: "PC Move: Arrow Keys or W A S D",
      helpPcAim: "PC Aim & Fire: Hold Right-Click to aim assist, release to shoot! (Keys 1/2/3 switch weapons)",
      helpMobMove: "Mobile Move: Left-thumb gold Joystick",
      helpMobFire: "Mobile Fire: Drag finger on screen to aim & lift to fire — or tap 🔥 Fire!",
      helpCharge: "Charge: 5 Rockets (10s reload) • Bomb (3.5s) • Mahabomb (8.5s)",
      gotItBtn: "Got it!",
      setupTitle: "⚔️ Team Battle",
      setupDesc: "Everyone has 200 HP. Defeat the enemy team!",
      nameLabel: "Character Name",
      namePh: "Enter name (e.g. Rahul, Priya)",
      profProgress: "Level Progress",
      profPlayer: "Player",
      profLevel: "Level",
      profRank: "Rank",
      profStreak: "Streak",
      profWins: "Matches Won",
      profNext: "Next Level",
      profMoreWin: "more win",
      profMaxRank: "MAX RANK",
      profMaxTitle: "👑 Ultimate Champion!",
      profAutoTheme: "Auto Theme",
      profMaxTheme: "🏆 Max Theme Unlocked!",
      arenaLabel: "Arena Design",
      arenaPalace: "🏰 Royal Palace",
      arenaVillage: "🏘️ Gujarati Village",
      arenaRiverfront: "🌊 Riverfront Ghat",
      modeLabel: "Mode",
      modeBot: "🤖 vs Bot",
      modeMulti: "🌐 2-Device Online",
      teamLabel: "Pick Team",
      teamOrange: "🟠 Orange Team",
      teamBlue: "🔵 Blue Team",
      charLabel: "Character",
      sizeLabel: "Team Size (Best of 3 Rounds)",
      controlsHint: "1 = Rocket • 2 = Bomb • 3 = Mahabomb • Right-Click = Aim Assist",
      startBtn: "⚔️ Start",
      cancelBtn: "Cancel",
      hostRoomBtn: "🏠 Create Room (Orange)",
      orJoin: "OR JOIN FRIEND",
      joinCodePh: "4-digit code",
      joinRoomBtn: "Join (Blue)",
      roomWifiHint: "Both devices must be on the same Wi-Fi!",
      roomCodeLabel: "Share this code on your 2nd device:",
      rematchBtn: "🔄 Rematch",
      koTitle: "BOOM! K.O.!",
      koSub: "You got blasted by the Big Bomb!",
      respawnBtn: "✨ Respawn",
      tutTitle: "🪔 Quick Guide",
      tut1: "Tap anywhere to fire Kothi, Chakadi, Rocket & SkyShot",
      tut2: "Tap a lit Diya again to paint its color!",
      tut3: "Pick firework colors & Sunset/Night • Village/Palace above the dock",
      tut4: "Try Battle (keys 1/2/3, Right-Click/Drag Aim Assist, 2-Device Wi-Fi!)",
      tutCloseBtn: "Got it! 🎉",
    },
  };

  const BADGES = [
    { id: "rockets10", icon: "🚀", name: "Rocket Master", desc: "Fire 10 rockets", stat: "rockets", goal: 10 },
    { id: "kothis5", icon: "🎆", name: "Kothi King", desc: "Erupt 5 kothis", stat: "kothis", goal: 5 },
    { id: "chakadis5", icon: "🌀", name: "Chakadi Spinner", desc: "Spin 5 chakadis", stat: "chakadis", goal: 5 },
    { id: "skyshots2", icon: "🌈", name: "SkyShot Star", desc: "Fire 2 SkyShots", stat: "skyshots", goal: 2 },
    { id: "diyas8", icon: "🪔", name: "Diya Artist", desc: "Light/paint 8 diyas", stat: "diyas", goal: 8 },
    { id: "lanterns3", icon: "🔥", name: "Lantern Hunter", desc: "Blast 3 fanas", stat: "lanternsHit", goal: 3 },
    { id: "card1", icon: "💌", name: "Wish Maker", desc: "Save a greeting card", stat: "cards", goal: 1 },
    { id: "battleWin1", icon: "🏆", name: "Battle Champion", desc: "Win 1 Team Battle", stat: "wins", goal: 1 },
  ];

  const GALLERY_ITEMS = [
    { item: "kothi", icon: "🎆", name: "કોઠી • Kothi", desc: "Tall golden & colorful fountain." },
    { item: "chakadi", icon: "🌀", name: "ચકડી • Chakadi", desc: "Fast spinning spiral ground wheel." },
    { item: "rocket", icon: "🚀", name: "રોકેટ • Rocket", desc: "Whistling comet bursting in the sky." },
    { item: "skyshot", icon: "🌈", name: "સ્કાય શૉટ • SkyShot", desc: "Slow rainbow cracks + HAPPY DIWALI!" },
    { item: "fuljari", icon: "✨", name: "ફૂલઝડી • Fuljari", desc: "Drag to paint golden star sparks." },
    { item: "ladi", icon: "🧨", name: "લડી • Ladi", desc: "Rapid-fire popping cracker garland." },
    { item: "bomb", icon: "💣", name: "ધમાકો • Bomb", desc: "Punchy boom with shockwave." },
    { item: "bigbomb", icon: "💥", name: "મહા બોમ્બ • Big Bomb", desc: "Huge blast + crater & K.O.!" },
    { item: "lantern", icon: "🏮", name: "ફાનસ • Lantern", desc: "Glowing floating sky kandil." },
    { item: "diya", icon: "🪔", name: "દીવડો • Diya", desc: "Tap lit diya to paint its color!" },
  ];

  function loadState() {
    try {
      const raw = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
      return {
        stats: raw.stats || { rockets: 0, kothis: 0, chakadis: 0, skyshots: 0, diyas: 0, lanternsHit: 0, cards: 0, wins: 0 },
        unlocked: raw.unlocked || {},
        dailyDate: raw.dailyDate === todayStr ? todayStr : todayStr,
        daily: raw.dailyDate === todayStr && raw.daily ? raw.daily : { rockets: 0, kothis: 0, skyshots: 0, diyas: 0 },
        lang: raw.lang || "gu",
        tutorialSeen: Boolean(raw.tutorialSeen),
      };
    } catch {
      return {
        stats: { rockets: 0, kothis: 0, chakadis: 0, skyshots: 0, diyas: 0, lanternsHit: 0, cards: 0, wins: 0 },
        unlocked: {},
        dailyDate: todayStr,
        daily: { rockets: 0, kothis: 0, skyshots: 0, diyas: 0 },
        lang: "gu",
        tutorialSeen: false,
      };
    }
  }

  const state = loadState();
  function saveState() {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(state));
    } catch {}
  }

  // Shared live scene settings read by app.js
  window.diwaliSettings = {
    paletteKey: "auto",
    getPalette() {
      return COLOR_MAP[this.paletteKey] || null;
    },
    timeMode: "night", // "night" | "sunset"
    bgStyle: "palace", // "palace" | "village"
    rangoliTheme: 0, // 0..4 designer rangoli themes
    lang: state.lang,
  };

  // DOM refs
  const studioBtn = document.getElementById("studioBtn");
  const studioOverlay = document.getElementById("studioOverlay");
  const closeStudioBtn = document.getElementById("closeStudioBtn");
  const studioTabs = Array.from(document.querySelectorAll(".studio-tab"));
  const badgeGrid = document.getElementById("badgeGrid");
  const challengeList = document.getElementById("challengeList");
  const galleryGrid = document.getElementById("galleryGrid");
  const colorBar = document.getElementById("colorBar");
  const colorSwatches = Array.from(document.querySelectorAll(".color-swatch"));
  const timeToggleBtn = document.getElementById("timeToggleBtn");
  const bgToggleBtn = document.getElementById("bgToggleBtn");
  const screenshotBtn = document.getElementById("screenshotBtn");
  const musicBtn = document.getElementById("musicBtn");
  const musicIcon = document.getElementById("musicIcon");
  const langBtn = document.getElementById("langBtn");
  const langLabel = document.getElementById("langLabel");
  const tutorialOverlay = document.getElementById("tutorialOverlay");
  const closeTutorialBtn = document.getElementById("closeTutorialBtn");
  const enterBtn = document.getElementById("enterBtn");
  const hintToast = document.getElementById("hintToast");

  // Greeting maker refs
  const greetToInput = document.getElementById("greetToInput");
  const greetFromInput = document.getElementById("greetFromInput");
  const greetMsgInput = document.getElementById("greetMsgInput");
  const gpTitle = document.getElementById("gpTitle");
  const gpTo = document.getElementById("gpTo");
  const gpMsg = document.getElementById("gpMsg");
  const gpFrom = document.getElementById("gpFrom");
  const downloadCardBtn = document.getElementById("downloadCardBtn");
  const copyWishBtn = document.getElementById("copyWishBtn");

  let miniToastTimer = null;
  function toast(msg, ms = 2800) {
    if (!hintToast) return;
    hintToast.textContent = msg;
    hintToast.classList.remove("hidden");
    clearTimeout(miniToastTimer);
    miniToastTimer = setTimeout(() => hintToast.classList.add("hidden"), ms);
  }

  function recordEvent(statKey, amount = 1) {
    if (!statKey) return;
    state.stats[statKey] = (state.stats[statKey] || 0) + amount;
    if (state.daily[statKey] !== undefined) {
      state.daily[statKey] = (state.daily[statKey] || 0) + amount;
    }

    for (const b of BADGES) {
      if (b.stat === statKey && !state.unlocked[b.id] && state.stats[statKey] >= b.goal) {
        state.unlocked[b.id] = true;
        toast(`🏆 Badge Unlocked: ${b.icon} ${b.name}!`, 3600);
        if (window.festivalAudio) window.festivalAudio.playRangoliPulse();
      }
    }
    saveState();
    if (studioOverlay && !studioOverlay.classList.contains("hidden")) {
      renderBadges();
      renderChallenges();
    }
  }

  window.diwaliStudio = { recordEvent };

  function renderBadges() {
    if (!badgeGrid) return;
    badgeGrid.innerHTML = BADGES.map((b) => {
      const val = state.stats[b.stat] || 0;
      const done = Boolean(state.unlocked[b.id]) || val >= b.goal;
      return `<div class="badge-card ${done ? "unlocked" : "locked"}">
        <div class="badge-icon">${b.icon}</div>
        <div class="badge-name">${b.name}</div>
        <div class="badge-desc">${b.desc} (${Math.min(val, b.goal)}/${b.goal})</div>
      </div>`;
    }).join("");
  }

  function renderChallenges() {
    if (!challengeList) return;
    const missions = [
      { key: "rockets", icon: "🚀", title: "Fire 10 Rockets Today", goal: 10 },
      { key: "kothis", icon: "🎆", title: "Light 3 Kothis Today", goal: 3 },
      { key: "diyas", icon: "🪔", title: "Light or Paint 5 Diyas", goal: 5 },
      { key: "skyshots", icon: "🌈", title: "Launch 1 SkyShot Show", goal: 1 },
    ];
    challengeList.innerHTML = missions.map((m) => {
      const val = state.daily[m.key] || 0;
      const pct = Math.min(100, Math.round((val / m.goal) * 100));
      const done = val >= m.goal;
      return `<div class="challenge-row ${done ? "done" : ""}">
        <div class="challenge-top">
          <span>${m.icon} ${m.title}</span>
          <span>${Math.min(val, m.goal)}/${m.goal} ${done ? "✅" : ""}</span>
        </div>
        <div class="challenge-bar"><div class="challenge-fill" style="width:${pct}%"></div></div>
      </div>`;
    }).join("");
  }

  function renderGallery() {
    if (!galleryGrid) return;
    galleryGrid.innerHTML = GALLERY_ITEMS.map((g) => `
      <div class="gallery-card">
        <div class="badge-icon">${g.icon}</div>
        <div class="badge-name">${g.name}</div>
        <div class="badge-desc">${g.desc}</div>
        <button class="gallery-try-btn" data-try="${g.item}" type="button">Try Now →</button>
      </div>
    `).join("");

    galleryGrid.querySelectorAll(".gallery-try-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetDock = document.querySelector(`.dock-item[data-item="${btn.dataset.try}"]`);
        if (targetDock) targetDock.click();
        studioOverlay.classList.add("hidden");
      });
    });
  }

  function syncSceneLabels() {
    const dict = I18N[state.lang] || I18N.gu;
    if (timeToggleBtn) {
      timeToggleBtn.textContent = window.diwaliSettings.timeMode === "night" ? dict.nightMode : dict.sunsetMode;
    }
    if (bgToggleBtn) {
      bgToggleBtn.textContent = window.diwaliSettings.bgStyle === "palace" ? dict.palaceBg : dict.villageBg;
    }
  }

  window.diwaliT = (key) => {
    const dict = I18N[state.lang] || I18N.gu;
    return dict[key] ?? I18N.en[key] ?? key;
  };

  function applyLang(lang) {
    const dict = I18N[lang] || I18N.gu;
    state.lang = lang;
    window.diwaliSettings.lang = lang;
    if (langLabel) langLabel.textContent = dict.label;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const k = el.getAttribute("data-i18n-placeholder");
      if (dict[k]) el.setAttribute("placeholder", dict[k]);
    });
    syncSceneLabels();
    if (gpTitle) gpTitle.textContent = dict.greetTitle;
    if (!greetMsgInput || !greetMsgInput.value.trim()) {
      if (gpMsg) gpMsg.textContent = dict.greetMsg;
    }
    if (typeof updateWishPreview === "function") updateWishPreview();
    if (typeof window.onDiwaliLangChange === "function") window.onDiwaliLangChange(lang);
    saveState();
  }

  function updateGreetingPreview() {
    const dict = I18N[state.lang] || I18N.gu;
    const to = (greetToInput?.value || "").trim() || "Friend";
    const from = (greetFromInput?.value || "").trim() || "Your Friend";
    const msg = (greetMsgInput?.value || "").trim() || dict.greetMsg;
    if (gpTitle) gpTitle.textContent = dict.greetTitle;
    if (gpTo) gpTo.textContent = `Dear ${to},`;
    if (gpMsg) gpMsg.textContent = msg;
    if (gpFrom) gpFrom.textContent = `— ${from}`;
  }

  function saveGreetingCardPNG() {
    const dict = I18N[state.lang] || I18N.gu;
    const to = (greetToInput?.value || "").trim() || "Friend";
    const from = (greetFromInput?.value || "").trim() || "Your Friend";
    const msg = (greetMsgInput?.value || "").trim() || dict.greetMsg;

    const c = document.createElement("canvas");
    c.width = 900;
    c.height = 520;
    const cx = c.getContext("2d");

    const bg = cx.createRadialGradient(450, 120, 40, 450, 260, 560);
    bg.addColorStop(0, "#4c1568");
    bg.addColorStop(0.65, "#19072d");
    bg.addColorStop(1, "#070212");
    cx.fillStyle = bg;
    cx.fillRect(0, 0, c.width, c.height);

    // Gold border frame
    cx.strokeStyle = "#FFD166";
    cx.lineWidth = 6;
    cx.strokeRect(24, 24, c.width - 48, c.height - 48);
    cx.strokeStyle = "rgba(255,232,163,0.4)";
    cx.lineWidth = 2;
    cx.strokeRect(36, 36, c.width - 72, c.height - 72);

    // Subtle glowing stars
    for (let i = 0; i < 48; i++) {
      cx.fillStyle = `rgba(255,232,163,${(0.3 + Math.random() * 0.6).toFixed(2)})`;
      cx.beginPath();
      cx.arc(60 + Math.random() * 780, 55 + Math.random() * 410, 1 + Math.random() * 2.5, 0, Math.PI * 2);
      cx.fill();
    }

    cx.textAlign = "center";
    cx.fillStyle = "#FFD166";
    cx.font = "bold 56px 'Noto Sans Gujarati', 'Outfit', sans-serif";
    cx.fillText("🪔  " + dict.greetTitle + "  🪔", 450, 148);

    cx.fillStyle = "#FFE8A3";
    cx.font = "600 30px 'Outfit', sans-serif";
    cx.fillText(`Dear ${to},`, 450, 224);

    // Wrap message cleanly
    cx.fillStyle = "#FFF8E7";
    cx.font = "500 25px 'Noto Sans Gujarati', 'Outfit', sans-serif";
    const words = msg.split(/\s+/);
    let line = "";
    let y = 285;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (cx.measureText(test).width > 700) {
        cx.fillText(line, 450, y);
        line = w;
        y += 36;
      } else {
        line = test;
      }
    }
    if (line) cx.fillText(line, 450, y);

    cx.fillStyle = "#4ECDC4";
    cx.font = "700 28px 'Outfit', sans-serif";
    cx.fillText(`— ${from}`, 450, 438);

    const a = document.createElement("a");
    a.download = `diwali-wish-${to.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "friend"}.png`;
    a.href = c.toDataURL("image/png");
    a.click();
    recordEvent("cards", 1);
    toast("💌 Greeting card saved!");
  }

  function saveCanvasScreenshot() {
    const src = document.getElementById("festivalCanvas");
    if (!src) return;
    const out = document.createElement("canvas");
    out.width = src.width;
    out.height = src.height;
    const octx = out.getContext("2d");
    octx.drawImage(src, 0, 0);

    // Small tasteful festive watermark in bottom-right
    octx.save();
    octx.font = `700 ${Math.max(18, Math.round(out.width * 0.018))}px 'Outfit', sans-serif`;
    octx.textAlign = "right";
    octx.fillStyle = "rgba(0,0,0,0.55)";
    octx.fillText("🪔 Shubh Diwali • Happy Diwali!", out.width - 26, out.height - 24);
    octx.fillStyle = "#FFD166";
    octx.fillText("🪔 Shubh Diwali • Happy Diwali!", out.width - 28, out.height - 26);
    octx.restore();

    const a = document.createElement("a");
    a.download = `shubh-diwali-${Date.now()}.png`;
    a.href = out.toDataURL("image/png");
    a.click();
    toast("📸 Celebration screenshot saved!");
  }

  // Event wiring
  if (enterBtn) {
    enterBtn.addEventListener("click", () => {
      if (colorBar) colorBar.classList.remove("hidden");
      if (!state.tutorialSeen && tutorialOverlay) {
        setTimeout(() => tutorialOverlay.classList.remove("hidden"), 450);
      }
    });
  }

  if (closeTutorialBtn) {
    closeTutorialBtn.addEventListener("click", () => {
      state.tutorialSeen = true;
      saveState();
      tutorialOverlay.classList.add("hidden");
    });
  }

  if (studioBtn) {
    studioBtn.addEventListener("click", () => {
      renderBadges();
      renderChallenges();
      renderGallery();
      updateGreetingPreview();
      studioOverlay.classList.remove("hidden");
    });
  }
  if (closeStudioBtn) {
    closeStudioBtn.addEventListener("click", () => studioOverlay.classList.add("hidden"));
  }
  if (studioOverlay) {
    studioOverlay.addEventListener("click", (e) => {
      if (e.target === studioOverlay) studioOverlay.classList.add("hidden");
    });
  }

  studioTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const id = tab.dataset.tab;
      studioTabs.forEach((t) => t.classList.toggle("active", t === tab));
      document.querySelectorAll(".studio-pane").forEach((p) => p.classList.toggle("active", p.id === `pane-${id}`));
    });
  });

  colorSwatches.forEach((sw) => {
    sw.addEventListener("click", () => {
      colorSwatches.forEach((s) => s.classList.toggle("active", s === sw));
      window.diwaliSettings.paletteKey = sw.dataset.palette;
      toast(`🎨 Firework Color: ${sw.title}`, 1600);
    });
  });

  if (timeToggleBtn) {
    timeToggleBtn.addEventListener("click", () => {
      window.diwaliSettings.timeMode = window.diwaliSettings.timeMode === "night" ? "sunset" : "night";
      syncSceneLabels();
      toast(window.diwaliSettings.timeMode === "night" ? "🌙 Midnight Sky" : "🌅 Golden Evening / Sanj", 1800);
    });
  }

  if (bgToggleBtn) {
    bgToggleBtn.addEventListener("click", () => {
      window.diwaliSettings.bgStyle = window.diwaliSettings.bgStyle === "palace" ? "village" : "palace";
      syncSceneLabels();
      toast(window.diwaliSettings.bgStyle === "palace" ? "🏰 Royal Haveli Skyline" : "🏘️ Gujarati Village / Gaam", 1800);
    });
  }

  if (screenshotBtn) screenshotBtn.addEventListener("click", saveCanvasScreenshot);

  const musicBar = document.getElementById("musicBar");
  const musicTrackNum = document.getElementById("musicTrackNum");
  const musicTrackName = document.getElementById("musicTrackName");
  const prevTrackBtn = document.getElementById("prevTrackBtn");
  const nextTrackBtn = document.getElementById("nextTrackBtn");
  const addMp3Btn = document.getElementById("addMp3Btn");
  const mp3FileInput = document.getElementById("mp3FileInput");
  const stopMusicBtn = document.getElementById("stopMusicBtn");

  const ytBarPlayBtn = document.getElementById("ytBarPlayBtn");
  const prevYtBtn = document.getElementById("prevYtBtn");
  const nextYtBtn = document.getElementById("nextYtBtn");
  const apbTrackName = document.getElementById("apbTrackName");
  const musicVolSlider = document.getElementById("musicVolSlider");

  function syncMusicUI(track, playing, total = 0) {
    if (musicBtn) musicBtn.setAttribute("aria-pressed", String(playing));
    if (musicIcon) musicIcon.textContent = playing ? "🎶" : "🎵";
    if (ytBarPlayBtn) ytBarPlayBtn.textContent = playing ? "⏸" : "▶";
    if (musicBar) musicBar.classList.toggle("hidden", !playing && total === 0);
    if (track && total > 0) {
      if (musicTrackNum) musicTrackNum.textContent = `${track.id}/${total}`;
      if (musicTrackName) musicTrackName.textContent = track.name;
      if (apbTrackName) apbTrackName.textContent = playing ? `🎶 ${track.name}` : track.name;
    } else {
      if (musicTrackNum) musicTrackNum.textContent = "0/0";
      if (musicTrackName) musicTrackName.textContent = "Tap ＋ to add MP3";
      if (apbTrackName) apbTrackName.textContent = "No song • Tap ＋ MP3";
    }
  }

  if (window.festivalAudio && typeof window.festivalAudio.onTrackChange === "function") {
    window.festivalAudio.onTrackChange((track, playing, total) => {
      syncMusicUI(track, playing, total);
    });
  }

  if (addMp3Btn && mp3FileInput) {
    addMp3Btn.addEventListener("click", () => mp3FileInput.click());
    mp3FileInput.addEventListener("change", () => {
      if (!mp3FileInput.files || mp3FileInput.files.length === 0) return;
      window.festivalAudio?.setCustomMp3Files(mp3FileInput.files);
      toast(`🎶 Loaded ${mp3FileInput.files.length} MP3 song(s)! Repeating`, 2400);
    });
  }

  // Current default song removed — player controls ready for user's own MP3 songs!
  function applyMusicVolume() {
    const vol = musicVolSlider ? Number(musicVolSlider.value) / 100 : 0.7;
    window.festivalAudio?.setMusicVolume?.(vol);
  }
  applyMusicVolume();

  if (musicVolSlider) {
    musicVolSlider.addEventListener("input", applyMusicVolume);
  }

  async function toggleCustomMusic() {
    const fa = window.festivalAudio;
    if (!fa || fa.getPlaylist().length === 0) {
      toast("🎵 No song loaded — tap ＋ to add your MP3!", 2400);
      return;
    }
    applyMusicVolume();
    const playing = await fa.toggleMusic();
    syncMusicUI(fa.getCurrentTrack(), playing, fa.getPlaylist().length);
  }

  if (ytBarPlayBtn) {
    ytBarPlayBtn.addEventListener("click", toggleCustomMusic);
  }
  if (prevYtBtn) {
    prevYtBtn.addEventListener("click", async () => {
      const fa = window.festivalAudio;
      if (!fa || fa.getPlaylist().length === 0) {
        toast("🎵 No song loaded — tap ＋ to add your MP3!", 2200);
        return;
      }
      const tr = await fa.prevTrack();
      if (tr) syncMusicUI(tr, fa.musicPlaying, fa.getPlaylist().length);
    });
  }
  if (nextYtBtn) {
    nextYtBtn.addEventListener("click", async () => {
      const fa = window.festivalAudio;
      if (!fa || fa.getPlaylist().length === 0) {
        toast("🎵 No song loaded — tap ＋ to add your MP3!", 2200);
        return;
      }
      const tr = await fa.nextTrack();
      if (tr) syncMusicUI(tr, fa.musicPlaying, fa.getPlaylist().length);
    });
  }

  if (musicBtn) {
    musicBtn.addEventListener("click", toggleCustomMusic);
  }

  if (prevTrackBtn) {
    prevTrackBtn.addEventListener("click", async () => {
      if (!window.festivalAudio) return;
      const tr = await window.festivalAudio.prevTrack();
      if (tr) syncMusicUI(tr, window.festivalAudio.musicPlaying, window.festivalAudio.getPlaylist().length);
    });
  }

  if (nextTrackBtn) {
    nextTrackBtn.addEventListener("click", async () => {
      if (!window.festivalAudio) return;
      const tr = await window.festivalAudio.nextTrack();
      if (tr) syncMusicUI(tr, window.festivalAudio.musicPlaying, window.festivalAudio.getPlaylist().length);
    });
  }

  if (stopMusicBtn) {
    stopMusicBtn.addEventListener("click", () => {
      window.festivalAudio?.stopMusic();
      if (musicBar) musicBar.classList.add("hidden");
      if (musicBtn) musicBtn.setAttribute("aria-pressed", "false");
      if (musicIcon) musicIcon.textContent = "🎵";
    });
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const order = ["gu", "hi", "en"];
      const next = order[(order.indexOf(state.lang) + 1) % order.length];
      applyLang(next);
      toast(`🌐 Language: ${next.toUpperCase()}`, 1400);
    });
  }

  [greetToInput, greetFromInput, greetMsgInput].forEach((el) => {
    if (el) el.addEventListener("input", updateGreetingPreview);
  });
  if (downloadCardBtn) downloadCardBtn.addEventListener("click", saveGreetingCardPNG);
  if (copyWishBtn) {
    copyWishBtn.addEventListener("click", () => {
      const text = `${gpTitle?.textContent}\n${gpTo?.textContent}\n${gpMsg?.textContent}\n${gpFrom?.textContent}`;
      navigator.clipboard?.writeText(text).then(
        () => toast("📋 Wish copied!"),
        () => toast("📋 Ready to copy from preview!")
      );
    });
  }

  // --- Personalized Wish Modal, Rangoli Designer, Mobile Expandable Menu & Playlist ---
  const wishModalBtn = document.getElementById("wishModalBtn");
  const wishOverlay = document.getElementById("wishOverlay");
  const closeWishBtn = document.getElementById("closeWishBtn");
  const wishToInput = document.getElementById("wishToInput");
  const wishFromInput = document.getElementById("wishFromInput");
  const wishMsgInput = document.getElementById("wishMsgInput");
  const wpTitle = document.getElementById("wpTitle");
  const wpTo = document.getElementById("wpTo");
  const wpMsg = document.getElementById("wpMsg");
  const wpFrom = document.getElementById("wpFrom");
  const launchWishSkyBtn = document.getElementById("launchWishSkyBtn");
  const saveWishPngBtn = document.getElementById("saveWishPngBtn");
  const rangoliDesignBtn = document.getElementById("rangoliDesignBtn");
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const hudActions = document.getElementById("hudActions");
  const addPlaylistBtn = document.getElementById("addPlaylistBtn");

  const RANGOLI_NAMES = ["Marigold Lotus", "Peacock Teal", "Royal Violet", "Surya Gold", "Emerald Ruby"];
  if (rangoliDesignBtn) {
    rangoliDesignBtn.addEventListener("click", () => {
      window.diwaliSettings.rangoliTheme = (window.diwaliSettings.rangoliTheme + 1) % RANGOLI_NAMES.length;
      window.diwaliFX?.pulseRangoli();
      toast(`🎨 Rangoli: ${RANGOLI_NAMES[window.diwaliSettings.rangoliTheme]}`, 1800);
    });
  }

  if (mobileMenuToggle && hudActions) {
    mobileMenuToggle.addEventListener("click", () => {
      const open = hudActions.classList.toggle("expanded");
      mobileMenuToggle.setAttribute("aria-expanded", String(open));
      mobileMenuToggle.textContent = open ? "✕ Close" : "☰ Menu";
    });
    hudActions.querySelectorAll("button").forEach((b) => {
      b.addEventListener("click", () => {
        if (window.innerWidth <= 720) {
          hudActions.classList.remove("expanded");
          mobileMenuToggle.setAttribute("aria-expanded", "false");
          mobileMenuToggle.textContent = "☰ Menu";
        }
      });
    });
  }

  if (addPlaylistBtn && mp3FileInput) {
    addPlaylistBtn.addEventListener("click", () => {
      mp3FileInput.click();
    });
  }

  function updateWishPreview() {
    const dict = I18N[state.lang] || I18N.gu;
    const to = (wishToInput?.value || "").trim() || "Friend";
    const from = (wishFromInput?.value || "").trim() || "Your Friend";
    const msg = (wishMsgInput?.value || "").trim() || dict.greetMsg;
    if (wpTitle) wpTitle.textContent = dict.greetTitle;
    if (wpTo) wpTo.textContent = `Dear ${to},`;
    if (wpMsg) wpMsg.textContent = msg;
    if (wpFrom) wpFrom.textContent = `— ${from}`;
  }

  if (wishModalBtn) {
    wishModalBtn.addEventListener("click", () => {
      updateWishPreview();
      wishOverlay?.classList.remove("hidden");
    });
  }
  if (closeWishBtn) closeWishBtn.addEventListener("click", () => wishOverlay?.classList.add("hidden"));
  if (wishOverlay) {
    wishOverlay.addEventListener("click", (e) => {
      if (e.target === wishOverlay) wishOverlay.classList.add("hidden");
    });
  }
  [wishToInput, wishFromInput, wishMsgInput].forEach((el) => el?.addEventListener("input", updateWishPreview));

  if (launchWishSkyBtn) {
    launchWishSkyBtn.addEventListener("click", () => {
      const name = (wishToInput?.value || "").trim() || "FRIENDS";
      wishOverlay?.classList.add("hidden");
      window.diwaliFX?.fireWish(name);
      toast(`✨ HAPPY DIWALI ${name}!`, 4000);
    });
  }

  if (saveWishPngBtn) {
    saveWishPngBtn.addEventListener("click", () => {
      if (greetToInput && wishToInput) greetToInput.value = wishToInput.value;
      if (greetFromInput && wishFromInput) greetFromInput.value = wishFromInput.value;
      if (greetMsgInput && wishMsgInput) greetMsgInput.value = wishMsgInput.value;
      saveGreetingCardPNG();
    });
  }

  // Initialize
  applyLang(state.lang);
  renderBadges();
  renderChallenges();
  renderGallery();
  updateGreetingPreview();
})();
