/* HJK Smart Prep — © 2027 H. Jashwin (HJK YouTube Channel). All Rights Reserved. */
function startApp() {
  const OWNER_EMAIL = "hjkyoutubechannel@gmail.com";
  const BOARD_KEY = "hjk_front_scoreboard";
  const LAST_KEY = "hjk_last_quiz_result";
  const MED_KEY = "hjk_medium";

  const THEMES = [
    { a1: "#f5c542", a2: "#38bdf8", a3: "#8b5cf6" },
    { a1: "#22d3ee", a2: "#3b82f6", a3: "#10b981" },
    { a1: "#fb7185", a2: "#f59e0b", a3: "#a855f7" },
    { a1: "#34d399", a2: "#06b6d4", a3: "#6366f1" }
  ];
  try {
    const visitCount = Number(localStorage.getItem("hjk_visit_count") || "0") + 1;
    localStorage.setItem("hjk_visit_count", String(visitCount));
    const theme = THEMES[visitCount % THEMES.length];
    document.documentElement.style.setProperty("--accent-1", theme.a1);
    document.documentElement.style.setProperty("--accent-2", theme.a2);
    document.documentElement.style.setProperty("--accent-3", theme.a3);
  } catch (_) {}

  const UI_TEXT = {
    en: {
      heroTitle: "1st Standard to 12th Standard — Samacheer Kalvi One-Words & Quiz Hub",
      heroDesc: "Complete Tamil Nadu State Board (Samacheer Kalvi) hub from 1st Standard to 12th Standard, including all 11th and 12th groups. Practice Book-Back One-Words quizzes, add Book Inside One-Words quizzes chapter by chapter as you go, and access 1-Word Question Papers.",
      pill1: "1st–12th All Groups", pill2: "Book-Back One-Words", pill3: "Book Inside One-Words", pill4: "1-Word Question Papers", pill5: "Voice Search",
      placeholder: "Search subject, chapter, one-word...",
      stdSuffix: "Standard Subjects",
      classesLine: "Classes (1st–12th):",
      bookBack: "Book-Back 1-Words Quiz", inside: "Book Inside 1-Words Quiz", papers: "1-Word Question Papers", book: "Book / Notes Link",
      ready: "Quiz Ready", soon: "Coming Soon",
      drawerReady: "Choose Book Inside 1-Words Quiz to pick Term & Chapter:", drawerSoon: "Chapters & quizzes for this subject can be added anytime in SUBJECT_CHAPTERS.",
      term1: "1st Term", term2: "2nd Term", term3: "3rd Term",
      selectChapter: "Select Chapter / Lesson",
      chapterHint: "Tap a ready chapter to start its quiz",
      footAboutTitle: "About Portal", footLine1: "Samacheer Kalvi • 1st Standard to 12th Standard (All Groups)", footLine2: "Book-Back One-Words • Book Inside One-Words • Question Papers",
      boardTitle: "Completed Quiz Scoreboard", clearBoard: "Clear",
      thLesson: "Chapter / Lesson", thMed: "Medium", thScore: "Score", thAcc: "Accuracy",
      lblLatest: "Latest Score", lblBest: "Best Accuracy", lblCount: "Completed",
      botName: "HJK Study Bot",
      welcomeBot: "All the best for your quiz! Ready to begin?",
      startBtn: "Start Quiz",
      promptBot: "All the best! Read carefully and pick the right option.",
      happyBot: "Super! Great answer! Keep going!",
      sadBot: "Better luck next time! Review the explanation below.",
      nextBtn: "Next →", boardBtn: "View Scoreboard",
      okLabel: "Super! Correct Answer", badLabel: "Better luck next time",
      rightLabel: "Correct Answer", whyWrong: "Why your choice was wrong", exp: "Explanation",
      winBot: (c, t, p) => `Super! You scored ${c}/${t} (${p}%). Outstanding work!`,
      loseBot: (c, t, p) => `Better luck next time! You scored ${c}/${t} (${p}%). Retry wrong ones to improve!`,
      closeBtn: "Submit / Close", retryBtn: "Retry Wrong Questions Only", restartBtn: "Restart Full Quiz",
      closedMsg: "Quiz submitted and your score has been updated on the front scoreboard.",
      noQuiz: "Questions for this term/chapter haven't been added yet. Add them in SUBJECT_CHAPTERS.",
      firefoxMic: "Firefox desktop does not support built-in Voice Search. Use Chrome or Edge, or type above.",
      localMic: "Mic needs HTTPS or localhost (WampServer). If opened as file://, Chrome/Edge may block it.",
      tour: [
        { target: "#mediumSwitch", msg: "Step 1: Please select English Medium or தமிழ் மீடியம் first to continue." },
        { target: "#searchTourTarget", msg: "Step 2: Type a subject or tap 🎤 inside the search bar to search by voice." },
        { target: "#classStrip", msg: "Step 3: Pick any class from 1st Standard to 12th Standard (or use the bottom class bar)." },
        { target: "#subjectGrid", msg: "Step 4: Tap any subject card in your selected class & group to open its quiz options." },
        { target: "#quizTypes", msg: "Step 5: Pick Book Inside 1-Words Quiz to open Term 1 / Term 2 / Term 3." },
        { target: "#lessonPanel", msg: "Step 6: Pick a term & tap any ready chapter to start its quiz." },
        { target: "#hjkBotToggle", msg: "Step 7: HJK Bot is here. Ask it any question you have about lessons, quizzes or this website." }
      ]
    },
    ta: {
      heroTitle: "1-ஆம் வகுப்பு முதல் 12-ஆம் வகுப்பு வரை — சமச்சீர் கல்வி One-Words & Quiz தளம்",
      heroDesc: "11-ஆம் மற்றும் 12-ஆம் வகுப்பின் அனைத்துப் பிரிவுகள் (Groups) உட்பட, 1-ஆம் வகுப்பு முதல் 12-ஆம் வகுப்பு வரையிலான தமிழ்நாடு சமச்சீர் கல்வித் தளம். Book-Back One-Words பயிற்சி, ஃப்ரீ டைமில் சேர்க்கும் Book Inside One-Words Quiz மற்றும் 1-Word Question Papers அனைத்தும் இங்கே.",
      pill1: "1–12 அனைத்துப் பிரிவுகள்", pill2: "Book-Back One-Words", pill3: "Book Inside One-Words", pill4: "1-Word Question Papers", pill5: "குரல் தேடல்",
      placeholder: "பாடம், அத்தியாயம், one-word தேடுங்கள்...",
      stdSuffix: "ஆம் வகுப்பு பாடங்கள்",
      classesLine: "வகுப்புகள் (1st–12th):",
      bookBack: "Book-Back 1-Words Quiz", inside: "Book Inside 1-Words Quiz", papers: "1-Word Question Papers", book: "புத்தகம் / குறிப்புகள்",
      ready: "Quiz தயார்", soon: "Coming Soon",
      drawerReady: "பருவம் மற்றும் பாடத்தைத் தேர்ந்தெடுக்க Book Inside 1-Words Quiz-ஐத் தொடுங்கள்:", drawerSoon: "இந்தப் பாடத்திற்கான அத்தியாயங்களை SUBJECT_CHAPTERS-இல் எப்போது வேண்டுமானாலும் சேர்க்கலாம்.",
      term1: "முதல் பருவம் (Term 1)", term2: "இரண்டாம் பருவம் (Term 2)", term3: "மூன்றாம் பருவம் (Term 3)",
      selectChapter: "அத்தியாயம் / பாடத்தைத் தேர்ந்தெடுக்கவும்",
      chapterHint: "தயாராக உள்ள அத்தியாயத்தைத் தொட்டு Quiz தொடங்கவும்",
      footAboutTitle: "தளத்தைப் பற்றி", footLine1: "சமச்சீர் கல்வி • 1-ஆம் வகுப்பு முதல் 12-ஆம் வகுப்பு வரை (அனைத்துப் பிரிவுகள்)", footLine2: "Book-Back One-Words • Book Inside One-Words • Question Papers",
      boardTitle: "முடிக்கப்பட்ட வினாடி வினா மதிப்பெண் பட்டியல்", clearBoard: "அழி",
      thLesson: "அத்தியாயம் / பாடம்", thMed: "மீடியம்", thScore: "மதிப்பெண்", thAcc: "துல்லியம்",
      lblLatest: "சமீபத்திய மதிப்பெண்", lblBest: "சிறந்த துல்லியம்", lblCount: "முடித்தவை",
      botName: "எச்ஜேகே கல்வி ரோபோ",
      welcomeBot: "உங்கள் வினாடி வினாவிற்கு வாழ்த்துகள்! தொடங்கத் தயாரா?",
      startBtn: "வினாடி வினாவைத் தொடங்கு",
      promptBot: "வாழ்த்துகள்! வினாவை நன்கு படித்து சரியான விடையைத் தேர்ந்தெடுக்கவும்.",
      happyBot: "சூப்பர்! அருமையான விடை! தொடர்ந்து முயற்சியுங்கள்!",
      sadBot: "அடுத்த முறை இன்னும் சிறப்பாகச் செய்யலாம்! கீழே உள்ள விளக்கத்தைப் படிக்கவும்.",
      nextBtn: "அடுத்து →", boardBtn: "மதிப்பெண் பட்டியல்",
      okLabel: "சூப்பர்! சரியான விடை", badLabel: "அடுத்த முறை சிறப்பாக முயற்சிக்கவும்",
      rightLabel: "சரியான விடை", whyWrong: "நீங்கள் தேர்ந்தெடுத்த விடை ஏன் தவறு", exp: "விளக்கம்",
      winBot: (c, t, p) => `சூப்பர்! நீங்கள் ${t}-க்கு ${c} (${p}%) மதிப்பெண் பெற்றுள்ளீர்கள்!`,
      loseBot: (c, t, p) => `அடுத்த முறை இன்னும் சிறப்பாகச் செய்யலாம்! நீங்கள் ${t}-க்கு ${c} (${p}%) பெற்றுள்ளீர்கள்.`,
      closeBtn: "சமர்ப்பி / மூடு", retryBtn: "தவறான வினாக்களை மட்டும் மீண்டும் முயற்சி", restartBtn: "முழு வினாடி வினாவையும் மீண்டும் தொடங்கு",
      closedMsg: "வினாடி வினா சமர்ப்பிக்கப்பட்டது; உங்கள் மதிப்பெண் முகப்புப் பட்டியலில் சேர்க்கப்பட்டுள்ளது.",
      noQuiz: "இந்தப் பருவம்/பாடத்திற்கான வினாக்கள் இன்னும் சேர்க்கப்படவில்லை. SUBJECT_CHAPTERS-இல் சேர்க்கவும்.",
      firefoxMic: "Firefox-ல் உள்ளமைக்கப்பட்ட Voice Search இல்லை. Chrome/Edge பயன்படுத்தவும் அல்லது டைப் செய்யவும்.",
      localMic: "Mic-க்கு HTTPS அல்லது localhost (WampServer) தேவை. file:// ஆகத் திறந்தால் சில பிரவுசர்கள் தடுக்கும்.",
      tour: [
        { target: "#mediumSwitch", msg: "படி 1: தொடர முதலில் English Medium அல்லது தமிழ் மீடியம் கட்டாயம் தேர்ந்தெடுக்கவும்." },
        { target: "#searchTourTarget", msg: "படி 2: பாடத்தை டைப் செய்யலாம் அல்லது 🎤 மைக் மூலம் குரலில் தேடலாம்." },
        { target: "#classStrip", msg: "படி 3: 1st முதல் 12th வரை எந்த வகுப்பையும் தேர்ந்தெடுக்கலாம்." },
        { target: "#subjectGrid", msg: "படி 4: தேர்ந்தெடுத்த வகுப்பு/பிரிவில் உள்ள எந்தப் பாட அட்டையையும் தொட்டுத் திறக்கலாம்." },
        { target: "#quizTypes", msg: "படி 5: Book Inside 1-Words Quiz தொட்டு Term 1 / Term 2 / Term 3 தேர்ந்தெடுக்கவும்." },
        { target: "#lessonPanel", msg: "படி 6: பருவம் தேர்ந்தெடுத்து பாடத்தைத் தொடங்குங்கள்." },
        { target: "#hjkBotToggle", msg: "படி 7: இங்கே HJK Bot உள்ளது. பாடம், Quiz அல்லது இந்த வெப்சைட் பற்றி உங்கள் கேள்வியைக் கேட்கலாம்." }
      ]
    }
  };

  function makeQ(id, qEn, qTa, opts, correctIdx, expEn, expTa) {
    const options = opts.map(([en, ta, whyEn, whyTa]) => ({
      text: { en, ta },
      whyWrong: { en: whyEn, ta: whyTa }
    }));
    return {
      id,
      q: { en: qEn, ta: qTa },
      options,
      correctText: { en: opts[correctIdx][0], ta: opts[correctIdx][1] },
      explanation: { en: expEn, ta: expTa }
    };
  }

  const CLASSES_DESC = ["12th","11th","10th","9th","8th","7th","6th","5th","4th","3rd","2nd","1st"];
  const CLASSES_ASC  = [...CLASSES_DESC].reverse();

  const SUBJECTS_BY_MED = {
    en: {
      junior: ["Tamil", "English", "Mathematics", "Environmental Science"],
      senior: ["Accountancy","Bio-Botany","Bio-Zoology","Biology","Botany","Business Maths","Chemistry","Commerce","Computer Applications","Computer Science","Economics","English","History","Physics","Statistics","Tamil","Zoology"]
    },
    ta: {
      junior: ["தமிழ்", "ஆங்கிலம்", "கணிதம்", "சூழ்நிலையியல்"],
      senior: ["புள்ளியியல்","கணக்குப்பதிவியல்","தாவரவியல்","விலங்கியல்","உயிரியல்","தூய தாவரவியல்","வணிகக் கணிதம்","வேதியியல்","வணிகவியல்","கணினிப் பயன்பாடுகள்","கணினி அறிவியல்","பொருளாதாரம்","ஆங்கிலம்","வரலாறு","இயற்பியல்","தமிழ்","தூய விலங்கியல்"]
    }
  };

  const CONFIG = window.HJK_CONFIG || {};
  const API_URL = String(CONFIG.API_URL || "").trim();
  // With a backend: titles and counts from manifest.js, questions fetched on demand
  function chaptersFromManifest(m) {
    const banks = {};
    Object.entries(m.banks).forEach(([id, list]) => {
      banks[id] = list.map((c, i) => Object.assign({}, c, { bank: id, i, bookBack: { length: c.bookBack }, inside: { length: c.inside } }));
    });
    const S = {};
    Object.entries(m.keys).forEach(([key, id]) => { S[key] = banks[id]; });
    return S;
  }
  const SUBJECT_CHAPTERS = API_URL ? chaptersFromManifest(window.HJK_MANIFEST) : window.HJK_SUBJECTS.buildChapters(window);

  async function api(params) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch(API_URL + "?" + new URLSearchParams(params), { signal: ctrl.signal });
      const out = await res.json();
      if (!out.ok) throw new Error(out.error);
      return out;
    } finally { clearTimeout(timer); }
  }
  const bankCache = new Map();
  async function loadBank(ch, kind) {
    if (!API_URL) return ch[kind] || [];
    if (!ch[kind].length) return [];
    const key = [ch.bank, ch.i, kind].join(":");
    if (!bankCache.has(key)) bankCache.set(key, (await api({ action: "chapter", id: ch.bank, i: ch.i, kind })).questions);
    return bankCache.get(key);
  }
  let quizRequest = 0;
  async function openChapter(ch, kind, label, lang) {
    const ticket = ++quizRequest;
    if (!ch) return runGlassQuiz(null, label, lang);
    const body = document.getElementById("quizBody");
    document.getElementById("quizTitle").textContent = label;
    body.innerHTML = `<p role="status" style="color:var(--muted);">${medium === "ta" ? "வினாக்கள் ஏற்றப்படுகின்றன…" : "Loading questions…"}</p>`;
    quizModal.classList.add("open"); quizModal.style.display = "flex";
    try {
      const bank = await loadBank(ch, kind);
      if (ticket === quizRequest && quizModal.classList.contains("open")) runGlassQuiz(bank, label, lang);
    } catch (_) {
      if (ticket !== quizRequest) return;
      body.innerHTML = `<p role="alert" style="line-height:1.6;">${medium === "ta" ? "வினாக்களை ஏற்ற முடியவில்லை. இணையத்தைச் சரிபார்க்கவும்." : "Could not load the questions. Check your internet."}</p><button type="button" class="glass-btn primary-btn" id="qReload" style="margin-top:0.75rem;">${medium === "ta" ? "மீண்டும் முயற்சி" : "Try again"}</button>`;
      document.getElementById("qReload").onclick = () => openChapter(ch, kind, label, lang);
    }
  }

  let medium = (localStorage.getItem(MED_KEY) === "ta") ? "ta" : "en";
  let mediumChosen = false;
  let activeClass = "12th";
  let activeSubject = "";
  let activeCategory = "inside";
  let activeTerm = 1;
  let tourIndex = 0;
  let tourScrollTimer = null;

  const searchInput = document.getElementById("searchInput");
  const subjectsSection = document.getElementById("subjectsSection");
  const drawer = document.getElementById("drawer");
  const termBar = document.getElementById("termBar");
  const lessonPanel = document.getElementById("lessonPanel");
  const quizModal = document.getElementById("quizModal");
  const statusNote = document.getElementById("statusNote");
  const tourLayer = document.getElementById("tourLayer");
  const tourSpotlight = document.getElementById("tourSpotlight");
  const tourTooltip = document.getElementById("tourTooltip");
  const tourArrow = document.getElementById("tourArrow");
  const mediumSwitch = document.getElementById("mediumSwitch");
  const mediumSideToast = document.getElementById("mediumSideToast");

  function isPrimaryJunior(cls) { return cls === "1st"; }
  function isTamilSubjectName(sub) { return /^(tamil|தமிழ்)$/i.test(String(sub || "").trim()); }
  function isEnglishSubjectName(sub) { return /^(english|ஆங்கிலம்)$/i.test(String(sub || "").trim()); }

  // 12th Biology holds two parts: Bio-Botany and Bio-Zoology
  const BIO = { en: { main: "Biology", parts: ["Bio-Botany", "Bio-Zoology"] }, ta: { main: "உயிரியல்", parts: ["தாவரவியல்", "விலங்கியல்"] } };
  const bioLabels = { en: ["Bio-Botany", "Bio-Zoology"], ta: ["பயோ-பாட்டனி (தாவரவியல்)", "பயோ-சுவாலஜி (விலங்கியல்)"] };
  const hasQuiz = sub => (getChaptersFor(medium, activeClass, sub) || []).some(c => (c.bookBack && c.bookBack.length) || (c.inside && c.inside.length));
  function renderBioPicker(subjectName) {
    const picker = document.getElementById("bioPicker"), types = document.getElementById("quizTypes");
    const bio = BIO[medium];
    const inBio = activeClass === "12th" && (subjectName === bio.main || bio.parts.includes(subjectName));
    picker.style.display = inBio ? "" : "none";
    types.style.display = inBio && subjectName === bio.main ? "none" : "";
    picker.innerHTML = !inBio ? "" : bio.parts.map((part, i) => {
      const t = UI_TEXT[medium], ready = hasQuiz(part);
      return `<button type="button" class="action-btn${part === subjectName ? " active" : ""}" data-bio="${part}"><span>${bioLabels[medium][i]}</span><span style="color:${ready ? "#4ade80" : "#94a3b8"};font-size:0.75rem;">${ready ? "● " + t.ready : "○ " + t.soon}</span></button>`;
    }).join("");
  }

  // 10th Social Science and Science open into parts. A lesson's part comes from its title ("History 1: …").
  // Science titles without that prefix are placed by lesson number.
  const PARTS_10 = {
    social: [
      { en: "History", ta: "வரலாறு" }, { en: "Geography", ta: "புவியியல்" },
      { en: "Civics", ta: "குடிமையியல்" }, { en: "Economics", ta: "பொருளியல்" }
    ],
    science: [
      { en: "Physics", ta: "இயற்பியல்", from: 1, to: 6 }, { en: "Chemistry", ta: "வேதியியல்", from: 7, to: 11 },
      { en: "Biology", ta: "உயிரியல்", from: 12, to: 22 },
      { en: "Visual Communication", ta: "காட்சித் தொடர்பு", from: 23, to: 23 }
    ]
  };
  let activePart = null;
  function parts10(sub) {
    if (activeClass !== "10th") return null;
    if (sub === "Social Science" || sub === "சமூக அறிவியல்") return PARTS_10.social;
    if (sub === "Science" || sub === "அறிவியல்") return PARTS_10.science;
    return null;
  }
  function inPart(ch, part) {
    const titles = [ch.en, ch.ta].map(v => String(v || "").trim());
    const named = p => titles.some(v => v.startsWith(p.en) || v.startsWith(p.ta));
    if (named(part)) return true;
    if (PARTS_10.science.some(named) || !part.from) return false;
    return ch.num >= part.from && ch.num <= part.to;
  }
  const partChapters = (sub, part) => (getChaptersFor(medium, activeClass, sub) || []).filter(c => inPart(c, part));
  function renderPartPicker(subjectName) {
    const parts = parts10(subjectName);
    if (!parts) return;
    const picker = document.getElementById("bioPicker"), t = UI_TEXT[medium];
    picker.style.display = "";
    document.getElementById("quizTypes").style.display = activePart ? "" : "none";
    picker.innerHTML = parts.map((part, i) => {
      const ready = partChapters(subjectName, part).some(c => (c.bookBack && c.bookBack.length) || (c.inside && c.inside.length));
      return `<button type="button" class="action-btn${part === activePart ? " active" : ""}" data-part="${i}"><span>${part[medium]}</span><span style="color:${ready ? "#4ade80" : "#94a3b8"};font-size:0.75rem;">${ready ? "● " + t.ready : "○ " + t.soon}</span></button>`;
    }).join("");
  }

  const VOLUMES = { "Mathematics": ["1–6", "7–12"], "Chemistry": ["1–7", "8–15"], "Physics": ["1–5", "6–11"] };
  const TA_NAMES = { "கணிதம்": "Mathematics", "வேதியியல்": "Chemistry", "இயற்பியல்": "Physics" };
  let mathVol = 0;
  function isMath12() { return activeClass === "12th" && !!VOLUMES[TA_NAMES[activeSubject] || activeSubject]; }
  function renderMath12(chapters, t) {
    const ta = medium === "ta", vol = ta ? "தொகுதி" : "Volume";
    const btn = (attr, ready, top, title) => `<button type="button" class="lesson-btn ${ready ? "ready" : "soon"}" ${attr}><div class="lesson-top"><span style="color:var(--accent-1);">${top}</span><span style="color:${ready ? "#4ade80" : "#94a3b8"};">${ready ? "● " + t.ready : "○ " + t.soon}</span></div><strong style="font-size: 0.875rem;line-height:1.35;">${title}</strong></button>`;
    if (!mathVol) return `<div class="vol-row">` + [1, 2].map(v => {
      const ready = chapters.some(c => Number(c.vol) === v && c.bookBack && c.bookBack.length);
      return `<button type="button" class="action-btn vol-chip" data-vol="${v}"><span>${vol} ${v}</span><span style="color:${ready ? "#4ade80" : "#94a3b8"};font-size:0.75rem;">${ready ? "● " + t.ready : "○ " + t.soon}</span></button>`;
    }).join("") + `</div>`;
    const lessons = chapters.filter(c => Number(c.vol) === mathVol).map(c =>
      btn(`data-ch-i="${chapters.indexOf(c)}"`, c.bookBack && c.bookBack.length, `${ta ? "பாடம்" : "Lesson"} ${c.num}`, c[medium])).join("");
    return `<button type="button" class="glass-btn vol-chip vol-back" data-vol="0">← ${vol} ${mathVol}</button>`
      + (lessons || `<p style="color:var(--muted);font-size: 0.8438rem;grid-column:1/-1;">${t.soon}</p>`);
  }

  function showVolume(v) {
    const from = mathVol;
    mathVol = v;
    renderLessonList("bookBack");
    const next = document.querySelector(v ? "#lessonGrid .vol-back" : `#lessonGrid [data-vol="${from}"]`);
    if (next) next.focus({ preventScroll: true });
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    lessonPanel.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: "start" });
  }

  function getContentLangForSubject(sub) {
    if (activeClass === "12th" && /^(commerce|வணிகவியல்)$/i.test(String(sub || "").trim())) return medium;
    if (medium === "ta" && isTamilSubjectName(sub) && activeTerm === 3) return "en";
    if (isEnglishSubjectName(sub)) return "en";
    if (isTamilSubjectName(sub)) return "ta";
    return medium;
  }

  function getChaptersFor(med, cls, sub) {
    const direct = SUBJECT_CHAPTERS[`${med}|${cls}|${sub}`];
    if (direct) return direct;
    const alt = med === "ta" ? "en" : "ta";
    const map = {
      "Tamil": "தமிழ்", "தமிழ்": "Tamil",
      "English": "ஆங்கிலம்", "ஆங்கிலம்": "English",
      "Mathematics": "கணிதம்", "கணிதம்": "Mathematics",
      "Environmental Science": "சூழ்நிலையியல்", "சூழ்நிலையியல்": "Environmental Science",
      "Commerce": "வணிகவியல்", "வணிகவியல்": "Commerce",
      "Science": "அறிவியல்", "அறிவியல்": "Science",
      "Social Science": "சமூக அறிவியல்", "சமூக அறிவியல்": "Social Science"
    };
    const altSub = map[sub];
    return altSub ? (SUBJECT_CHAPTERS[`${alt}|${cls}|${altSub}`] || null) : null;
  }

  function getBoardList() {
    try { return JSON.parse(localStorage.getItem(BOARD_KEY) || "[]"); } catch (_) { return []; }
  }

  function recordScore(entry) {
    const list = getBoardList();
    list.unshift(entry);
    localStorage.setItem(BOARD_KEY, JSON.stringify(list.slice(0, 20)));
    localStorage.setItem(LAST_KEY, JSON.stringify(entry));
    renderScoreboard();
  }

  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function renderScoreboard() {
    const panel = document.getElementById("frontScoreboard");
    const list = getBoardList();
    if (!list.length) { panel.classList.remove("open"); return; }
    panel.classList.add("open");
    const t = UI_TEXT[medium];
    const latest = list[0];
    const best = Math.max(...list.map(x => Number(x.pct) || 0));
    document.getElementById("boardSummary").innerHTML = `
      <div class="score-box"><strong>${esc(latest.correct)}/${esc(latest.total)}</strong><span>${t.lblLatest}</span></div>
      <div class="score-box"><strong>${best}%</strong><span>${t.lblBest}</span></div>
      <div class="score-box"><strong>${list.length}</strong><span>${t.lblCount}</span></div>
    `;
    document.getElementById("boardRows").innerHTML = list.map(r => `
      <tr>
        <td>${esc(r.lesson)}</td>
        <td>${r.medium === "ta" ? "தமிழ்" : "English"}</td>
        <td><strong>${esc(r.correct)}/${esc(r.total)}</strong></td>
        <td>${esc(r.pct)}%</td>
      </tr>
    `).join("");
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  let confettiId = null;
  function launchConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const colors = ["#38bdf8", "#4ade80", "#fbbf24", "#f472b6", "#c084fc"];
    const pieces = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height - canvas.height,
      w: Math.random() * 9 + 5, h: Math.random() * 5 + 4,
      color: colors[Math.floor(Math.random() * colors.length)], speed: Math.random() * 3.5 + 2
    }));
    let frames = 0;
    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => { p.y += p.speed; ctx.fillStyle = p.color; ctx.fillRect(p.x, p.y, p.w, p.h); });
      if (++frames < 190) confettiId = requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    draw();
  }
  function stopConfetti() {
    if (confettiId) cancelAnimationFrame(confettiId);
    const c = document.getElementById("confettiCanvas");
    if (c) c.getContext("2d").clearRect(0, 0, c.width, c.height);
  }

  function openSubjectDrawer(subjectName) {
    const t = UI_TEXT[medium];
    activeSubject = subjectName;
    const junior1st = isPrimaryJunior(activeClass);
    document.querySelector('[data-quiz="bookBack"]').style.display = junior1st ? "none" : "flex";
    document.getElementById("linkPapers").style.display = junior1st ? "none" : "flex";
    document.getElementById("linkBook").style.display = junior1st ? "none" : "flex";

    const chapters = getChaptersFor(medium, activeClass, activeSubject);
    const hasAny = Array.isArray(chapters) && chapters.length > 0;
    document.getElementById("drawerTitle").textContent = `${activeClass} — ${activeSubject}`;
    document.getElementById("drawerSub").textContent = hasAny ? t.drawerReady : t.drawerSoon;
    termBar.style.display = "none";
    lessonPanel.classList.remove("open");
    activePart = null;
    renderBioPicker(subjectName);
    renderPartPicker(subjectName);
    const parts = parts10(subjectName);
    if (parts) document.getElementById("drawerSub").textContent = (medium === "ta" ? "பிரிவைத் தேர்ந்தெடுக்கவும்: " : "Choose a part: ") + parts.map(p => p[medium]).join(", ");
    if (activeClass === "12th" && subjectName === BIO[medium].main) document.getElementById("drawerSub").textContent = medium === "ta" ? "பிரிவைத் தேர்ந்தெடுக்கவும்" : "Choose Bio-Botany or Bio-Zoology";
    drawer.classList.add("open");
  }

  function renderTermBar() {
    const t = UI_TEXT[medium];
    termBar.style.display = "flex";
    termBar.innerHTML = [1, 2, 3].map(num => {
      const label = num === 1 ? t.term1 : (num === 2 ? t.term2 : t.term3);
      return `<button type="button" class="term-btn${activeTerm === num ? " active" : ""}" data-term="${num}">${label}</button>`;
    }).join("");
  }

  function renderLessonList(kind, termNum = activeTerm) {
    activeCategory = kind;
    activeTerm = termNum;
    const t = UI_TEXT[medium];
    const junior1st = isPrimaryJunior(activeClass);
    const allChapters = getChaptersFor(medium, activeClass, activeSubject) || [];
    const chapters = junior1st ? allChapters.filter(c => (c.term || 1) === activeTerm) : activePart ? allChapters.filter(c => inPart(c, activePart)) : allChapters;

    const grid = document.getElementById("lessonGrid");
    const heading = document.getElementById("lessonPanelHeading");
    const hint = document.getElementById("lessonPanelHint");
    const contentLang = getContentLangForSubject(activeSubject);

    if (junior1st) renderTermBar();
    else termBar.style.display = "none";

    const catTitle = kind === "inside" ? t.inside : t.bookBack;
    const termTag = junior1st ? ` • Term ${activeTerm}` : "";
    heading.textContent = `${activeClass} ${activePart ? activePart[medium] : activeSubject}${termTag} — ${catTitle} (${t.selectChapter})`;

    if (!chapters.length) {
      hint.textContent = "";
      grid.innerHTML = `<p style="color:var(--muted);font-size: 0.8438rem;grid-column:1/-1;">${t.noQuiz}</p>`;
      lessonPanel.classList.add("open");
      return;
    }

    hint.textContent = t.chapterHint;
    grid.classList.toggle("vol-mode", isMath12() && kind === "bookBack");
    if (isMath12() && kind === "bookBack") { grid.innerHTML = renderMath12(chapters, t); lessonPanel.classList.add("open"); return; }
    grid.innerHTML = chapters.map((ch, pos) => {
      const num = activePart ? pos + 1 : ch.num;
      const bank = ch[kind];
      const isReady = !!(bank && bank.length);
      const chPrefix = (medium === "ta" && isTamilSubjectName(activeSubject) && (ch.term || 1) === 3)
        ? `பாடம் ${num}`
        : (contentLang === "ta" ? `பாடம் ${num}` : `Lesson ${num}`);
      const titleText = (medium === "ta" && isTamilSubjectName(activeSubject) && (ch.term || 1) === 3)
        ? ch.ta
        : activePart ? String(ch[contentLang]).replace(new RegExp(`^(${activePart.en}|${activePart.ta})[^:]*:\\s*`), "") : ch[contentLang];
      return `
        <button type="button" class="lesson-btn ${isReady ? "ready" : "soon"}" data-ch-i="${allChapters.indexOf(ch)}">
          <div class="lesson-top">
            <span style="color:var(--accent-1);">${chPrefix}</span>
            <span style="color:${isReady ? "#4ade80" : "#94a3b8"};">${isReady ? "● " + t.ready : "○ " + t.soon}</span>
          </div>
          <strong style="font-size: 0.875rem;line-height:1.35;">${titleText}</strong>
        </button>
      `;
    }).join("");
    lessonPanel.classList.add("open");
  }

  // ===== Report a question (Google Form) =====
  const REPORT_FORM_ACTION = "https://docs.google.com/forms/d/e/1FAIpQLScvInL2IQDK6eF_D2tAkXGarHyPQTdueUkswauDlm4f5veLBA/formResponse";
  const REPORT_ENTRIES = { lesson: "entry.1322429211", question: "entry.458049923", shownAnswer: "entry.383342786", suggestedAnswer: "entry.304336030" };
  async function sendQuestionReport(data) {
    const body = new URLSearchParams();
    Object.entries(REPORT_ENTRIES).forEach(([field, entry]) => body.append(entry, data[field] ?? ""));
    try { await fetch(REPORT_FORM_ACTION, { method: "POST", mode: "no-cors", body }); return true; }
    catch (err) { console.error("Report send failed:", err); return false; }
  }

	 const REPORT_TEXT = {
    en: { note: 'If any answer is wrong, please let me know using “Report this question”.', btn: '🚩 Report this question',
          ask: 'Which answer do you think is correct?', extra: 'Comment (optional)', send: 'Send report', pick: 'Please choose an answer.',
          sending: 'Sending…', sent: 'Report sent. Thank you!', fail: 'Could not send. Check your internet and try again.', setup: 'Reporting is not set up yet.' },
    ta: { note: 'ஏதாவது விடை தவறாக இருந்தால், “இந்த வினாவைப் புகாரளி” மூலம் எனக்குத் தெரிவியுங்கள்.', btn: '🚩 இந்த வினாவைப் புகாரளி',
          ask: 'எது சரியான விடை என்று நினைக்கிறீர்கள்?', extra: 'கருத்து (விருப்பம்)', send: 'புகாரை அனுப்பு', pick: 'ஒரு விடையைத் தேர்ந்தெடுக்கவும்.',
          sending: 'அனுப்புகிறது…', sent: 'புகார் அனுப்பப்பட்டது. நன்றி!', fail: 'அனுப்ப முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயலவும்.', setup: 'புகார் வசதி இன்னும் அமைக்கப்படவில்லை.' }
  };

  function plainText(html) {
    const d = document.createElement('div');
    d.innerHTML = String(html).replace(/(border-bottom:1px solid">[\s\S]*?<\/span>)/g, '$1/').replace(/<sup>/g, '^').replace(/<sub[^>]*>/g, '_');
    return d.textContent.replace(/\s+/g, ' ').trim();
  }

  function runGlassQuiz(bank, lessonLabel, contentLangOverride = null) {
    const botUI = UI_TEXT[medium];
    const contentLang = contentLangOverride || medium;
    const body = document.getElementById("quizBody");
    document.getElementById("quizTitle").textContent = lessonLabel;
    stopConfetti();

    if (!bank || !bank.length) {
      body.innerHTML = `<p style="color:var(--muted);line-height:1.6;">${botUI.noQuiz}</p>`;
      quizModal.classList.add("open"); quizModal.style.display = "flex";
      return;
    }

    const LETTERS = contentLang === "ta" ? ["அ", "ஆ", "இ", "ஈ"] : ["A", "B", "C", "D"];
    let mode = "welcome";
    let session = [];
    let idx = 0;
    let answers = [];
    let saved = false;

    function startSession(source) {
      stopConfetti();
      saved = false;
      session = shuffle(source).map(q => ({ raw: q, opts: q.fixed ? q.options : shuffle(q.options) }));
      idx = 0;
      answers = new Array(session.length).fill(null);
      mode = "quiz";
      draw();
    }

    function botBox(emoji, msg, mood = "") {
      return `<div class="q-bot ${mood}"><div class="q-avatar">${emoji}</div><div><div style="font-size: 0.6875rem;font-weight:800;color:var(--accent-2);">${botUI.botName}</div><div style="font-size: 0.9062rem;font-weight:600;margin-top: 2px;">${msg}</div></div></div>`;
    }

    function draw() {
      if (mode === "welcome") {
        body.innerHTML = `${botBox("🤖", botUI.welcomeBot)}<div style="text-align:center;padding: 1.125rem 0;"><button type="button" class="glass-btn primary-btn" id="qStartBtn">${botUI.startBtn}</button></div><div style="text-align:center;font-size:0.8125rem;color:var(--muted);line-height:1.5;">${REPORT_TEXT[medium].note}</div>`;
        document.getElementById("qStartBtn").onclick = () => startSession(bank);
        return;
      }
      if (mode === "quiz") {
        const item = session[idx];
        const ans = answers[idx];
        const score = answers.filter(x => x && x.ok).length;
        const bot = !ans ? botBox("🤖", botUI.promptBot) : (ans.ok ? botBox("🤩", botUI.happyBot, "happy") : botBox("😅", botUI.sadBot, "sad"));
        const optsHtml = item.opts.map((o, i) => {
          let cls = "q-opt";
          if (ans) {
            if (o.text.en === item.raw.correctText.en) cls += " correct";
            else if (o.text.en === ans.chosenEn && !ans.ok) cls += " wrong";
          }
          return `<button type="button" class="${cls}" ${ans ? "disabled" : ""} data-i="${i}"><strong>${LETTERS[i]}.</strong> ${o.text[contentLang]}</button>`;
        }).join("");

        const isLast = idx === session.length - 1;
        const nextLabel = isLast ? botUI.boardBtn : botUI.nextBtn;

        let fbRow = "";
        if (ans) {
          const chosenObj = item.opts.find(o => o.text.en === ans.chosenEn);
          const why = ans.ok ? "" : `<div><strong>${botUI.whyWrong}:</strong> ${chosenObj ? chosenObj.whyWrong[medium] : ""}</div>`;
          fbRow = `
            <div class="q-fb-row">
              <div class="q-fb ${ans.ok ? "ok" : "bad"}">
                <div><strong>${ans.ok ? botUI.okLabel : botUI.badLabel}</strong> — ${botUI.rightLabel}: <strong>${item.raw.correctText[contentLang]}</strong></div>
                ${why}
                <div style="margin-top: 0.3125rem;"><strong>${botUI.exp}:</strong> ${item.raw.explanation[medium]}</div>
              </div>
            </div>`;
        }

        body.innerHTML = `
          <div style="display:flex;justify-content:space-between;font-size: 0.8125rem;color:var(--muted);"><span>${idx + 1} / ${session.length}</span><span>Score: <strong>${score}</strong></span></div>
          ${bot}
          <div style="font-size: 1.125rem;font-weight:700;line-height:1.45;">${item.raw.q[contentLang]}</div>
          <div>${optsHtml}</div>
          ${fbRow}
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.75rem;margin-top:0.75rem;flex-wrap:wrap;">
            <button type="button" class="glass-btn" id="qReportBtn">${REPORT_TEXT[medium].btn}</button>
            ${ans ? `<button type="button" class="glass-btn primary-btn" id="qNextBtn" style="margin-left:auto;">${nextLabel}</button>` : ""}
          </div>
          <div id="qReportPanel" hidden style="margin-top:0.75rem;padding:0.75rem;border:1px solid var(--muted);border-radius:0.75rem;"></div>`;

        body.querySelectorAll(".q-opt").forEach(btn => {
          btn.onclick = () => {
            if (answers[idx]) return;
            const chosen = item.opts[Number(btn.dataset.i)];
            answers[idx] = { raw: item.raw, chosenEn: chosen.text.en, ok: chosen.text.en === item.raw.correctText.en };
            draw();
          };
        });
        const reportBtn = document.getElementById("qReportBtn");
        reportBtn.onclick = () => {
          const R = REPORT_TEXT[medium];
          const panel = document.getElementById("qReportPanel");
          if (!panel.hidden) { panel.hidden = true; return; }
          panel.innerHTML = `<div style="font-weight:700;margin-bottom:0.5rem;">${R.ask}</div>
            ${item.opts.map((o, i) => `<label style="display:flex;gap:0.5rem;align-items:center;margin:0.375rem 0;"><input type="radio" name="qReportAns" value="${i}"><span><strong>${LETTERS[i]}.</strong> ${o.text[contentLang]}</span></label>`).join("")}
            <textarea id="qReportNote" rows="2" maxlength="300" placeholder="${R.extra}" style="width:100%;box-sizing:border-box;margin:0.5rem 0;"></textarea>
            <button type="button" class="glass-btn primary-btn" id="qReportSend">${R.send}</button>
            <div id="qReportMsg" role="status" style="margin-top:0.5rem;"></div>`;
          panel.hidden = false;
          panel.scrollIntoView({ block: "nearest" });
          document.getElementById("qReportSend").onclick = async (e) => {
            const send = e.currentTarget;
            const msg = document.getElementById("qReportMsg");
            const picked = panel.querySelector('input[name="qReportAns"]:checked');
            if (!picked) { msg.textContent = R.pick; return; }
            const describe = o => o ? `(${"abcd"[item.raw.options.indexOf(o)]}) ${plainText(o.text[contentLang])}` : "-";
            send.disabled = true;
            msg.textContent = R.sending;
            try {
            const ok = await sendQuestionReport({
        lesson: lessonLabel,
        question: plainText(item.raw.q[contentLang]),
        shownAnswer: describe(item.raw.options.find(o => o.text.en === item.raw.correctText.en)),
        suggestedAnswer: describe(item.opts[Number(picked.value)]) + (document.getElementById("qReportNote").value.trim() ? " | " + document.getElementById("qReportNote").value.trim() : "")
      });
      msg.textContent = ok ? R.sent : R.fail;
              if (!ok) send.disabled = false;
            } catch (err) {
              msg.textContent = R.fail;
              send.disabled = false;
            }
          };
        };
        const nextBtn = document.getElementById("qNextBtn");
        if (nextBtn) {
          nextBtn.onclick = () => {
            if (isLast) { mode = "board"; draw(); } else { idx++; draw(); }
          };
        }
        return;
      }
      if (mode === "board") {
        const total = answers.length;
        const correct = answers.filter(x => x && x.ok).length;
        const wrong = total - correct;
        const pct = Math.round((correct / total) * 100);
        const wrongItems = answers.filter(x => x && !x.ok).map(x => x.raw);
        if (!saved) {
          saved = true;
          recordScore({ lesson: lessonLabel, medium, correct, wrong, total, pct, completedAt: new Date().toISOString() });
        }
        const win = pct >= 60;
        if (win) launchConfetti();
        body.innerHTML = `
          ${win ? botBox("🥳", botUI.winBot(correct, total, pct), "happy") : botBox("😔", botUI.loseBot(correct, total, pct), "sad")}
          <div class="q-stats">
            <div class="q-stat"><strong>${correct}/${total}</strong><span>Score</span></div>
            <div class="q-stat"><strong style="color:#4ade80;">${correct}</strong><span>Correct</span></div>
            <div class="q-stat"><strong style="color:#f87171;">${wrong}</strong><span>Wrong</span></div>
          </div>
          <div class="q-actions">
            <button type="button" class="glass-btn" id="qCloseBtn">${botUI.closeBtn}</button>
            <button type="button" class="glass-btn" id="qRetryBtn" ${wrongItems.length ? "" : "disabled"}>${botUI.retryBtn} (${wrongItems.length})</button>
            <button type="button" class="glass-btn primary-btn" id="qRestartBtn">${botUI.restartBtn}</button>
          </div>`;
        document.getElementById("qCloseBtn").onclick = () => {
          stopConfetti();
          quizModal.classList.remove("open");
          quizModal.style.display = "none";
        };
        document.getElementById("qRetryBtn").onclick = () => { if (wrongItems.length) startSession(wrongItems); };
        document.getElementById("qRestartBtn").onclick = () => startSession(bank);
        return;
      }
      stopConfetti();
      body.innerHTML = `${botBox("👋", botUI.closedMsg, "happy")}`;
    }

    draw();
    quizModal.classList.add("open"); quizModal.style.display = "flex";
  }

  window.addEventListener("message", (ev) => {
    if (ev.origin === location.origin && ev.data && ev.data.type === "HJK_QUIZ_COMPLETED" && ev.data.payload) {
      recordScore(ev.data.payload);
    }
  });

  function prepareTourTarget(targetSelector) {
    if (targetSelector === "#quizTypes") {
      if (!activeSubject) openSubjectDrawer(medium === "ta" ? "வணிகவியல்" : "Commerce");
      else drawer.classList.add("open");
    }
    if (targetSelector === "#lessonPanel") {
      if (!activeSubject) openSubjectDrawer(medium === "ta" ? "வணிகவியல்" : "Commerce");
      else drawer.classList.add("open");
      renderLessonList(isPrimaryJunior(activeClass) ? "inside" : (activeCategory || "bookBack"), activeTerm);
    }
  }

  function paintSpotlightOnly() {
    const steps = UI_TEXT[medium].tour;
    const step = steps[tourIndex];
    let el = document.querySelector(step.target);
    if (!el || el.style.display === "none") el = document.querySelector("header");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pad = 6;
    const left = Math.max(4, rect.left - pad);
    const top = Math.max(4, rect.top - pad);
    const width = Math.min(window.innerWidth - 8, rect.width + pad * 2);
    const height = Math.max(36, rect.height + pad * 2);

    tourSpotlight.style.left = left + "px";
    tourSpotlight.style.top = top + "px";
    tourSpotlight.style.width = width + "px";
    tourSpotlight.style.height = height + "px";

    document.getElementById("tourMeta").textContent = `STEP ${tourIndex + 1} / ${steps.length}`;
    document.getElementById("tourMsg").textContent = step.msg;
    const tourNextBtn = document.getElementById("tourNextBtn");
    const tourSkipBtn = document.getElementById("tourSkipBtn");
    if (tourNextBtn) tourNextBtn.disabled = (tourIndex === 0 && !mediumChosen);
    if (tourSkipBtn) tourSkipBtn.disabled = (tourIndex === 0 && !mediumChosen);

    const uiScale = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
    const tooltipW = Math.min(360 * uiScale, window.innerWidth - 24);
    const tooltipLeft = Math.max(12, Math.min(rect.left, window.innerWidth - tooltipW - 12));
    tourTooltip.style.left = tooltipLeft + "px";
    tourTooltip.style.width = tooltipW + "px";

    const headerHeight = (document.querySelector("header")?.getBoundingClientRect().height || 72) + 12;
    const bottomSafe = window.innerHeight - 96 * uiScale;
    const tooltipH = tourTooltip.offsetHeight || 165;

    if (rect.bottom + tooltipH + 18 <= bottomSafe) {
      tourTooltip.style.top = (rect.bottom + 14) + "px";
      tourTooltip.style.bottom = "auto";
      tourArrow.className = "tour-arrow top";
      tourArrow.style.left = Math.max(18, Math.min(rect.left - tooltipLeft + 24, tooltipW - 36)) + "px";
    } else if (rect.top - tooltipH - 18 >= headerHeight) {
      tourTooltip.style.top = (rect.top - tooltipH - 14) + "px";
      tourTooltip.style.bottom = "auto";
      tourArrow.className = "tour-arrow bottom";
      tourArrow.style.left = Math.max(18, Math.min(rect.left - tooltipLeft + 24, tooltipW - 36)) + "px";
    } else {
      tourTooltip.style.top = Math.max(headerHeight, Math.min(bottomSafe - tooltipH, (window.innerHeight - tooltipH) / 2)) + "px";
      tourTooltip.style.bottom = "auto";
      tourArrow.className = "tour-arrow top";
      tourArrow.style.left = "28px";
    }
  }

  function restartTourGlow() {
    const btn = document.getElementById("tourNextBtn");
    btn.classList.remove("tour-glow");
    void btn.offsetWidth; // reflow so the animation starts again from the beginning
    btn.classList.add("tour-glow");
  }

  function positionTourStep() {
    restartTourGlow();
    const steps = UI_TEXT[medium].tour;
    const step = steps[tourIndex];
    prepareTourTarget(step.target);
    let el = document.querySelector(step.target);
    if (!el || el.style.display === "none") el = document.querySelector("header");
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const headerH = (document.querySelector("header")?.getBoundingClientRect().height || 72) + 16;
    const outOfView = rect.top < headerH || rect.bottom > window.innerHeight - 190;
    if (outOfView) el.scrollIntoView({ behavior: "smooth", block: "center" });
    requestAnimationFrame(paintSpotlightOnly);
    clearTimeout(tourScrollTimer);
    tourScrollTimer = setTimeout(paintSpotlightOnly, 380);
  }

  const TOAST_VISIBLE_MS = 10000;
  let toastHideTimer = null;
  let toastShowTimer = null;

  function hideTourToast() {
    clearTimeout(toastShowTimer);
    clearTimeout(toastHideTimer);
    mediumSideToast.classList.remove("show");
  }
  function showTourToast() {
    hideTourToast();
    document.getElementById("mediumToastText").textContent = medium === "ta"
      ? "தமிழ் மீடியம் தேர்வு செய்யப்பட்டது. அடுத்து பேஜை Refresh செய்தால் மட்டுமே மீண்டும் மாற்ற முடியும்."
      : "English Medium selected. Refresh the page to switch medium again.";
    mediumSideToast.classList.add("show");
    toastHideTimer = setTimeout(hideTourToast, TOAST_VISIBLE_MS);
  }
  document.getElementById("mediumToastClose").addEventListener("click", hideTourToast);

  function startTour() {
    hideTourToast();
    tourIndex = 0;
    tourLayer.classList.add("active");
    tourLayer.setAttribute("aria-hidden", "false");
    setTimeout(positionTourStep, 90);
  }
  function stopTour(showNotice) {
    clearTimeout(tourScrollTimer);
    tourLayer.classList.remove("active");
    tourLayer.setAttribute("aria-hidden", "true");
    window.scrollTo({ top: 0, behavior: "smooth" });
    hideTourToast();
    if (showNotice) toastShowTimer = setTimeout(showTourToast, 400);
  }

  function renderClasses() {
    document.getElementById("classStrip").innerHTML = CLASSES_DESC.map(cls =>
      `<button type="button" class="chip${cls === activeClass ? " active" : ""}" data-class="${cls}">${cls}</button>`
    ).join("");
    document.getElementById("bottomClassLine").innerHTML = CLASSES_ASC.map(cls =>
      `<button type="button" class="line-link${cls === activeClass ? " active" : ""}" data-class="${cls}">${cls}</button>`
    ).join("");
  }

  function renderSubjects() {
    const t = UI_TEXT[medium];
    const q = searchInput.value.trim().toLowerCase();
    const group = (activeClass === "12th" || activeClass === "11th") ? "senior" : "junior";
    const base = activeClass === "10th" ? SUBJECTS_BY_MED[medium][group].map(s => s === "Environmental Science" ? "Science" : (s === "சூழ்நிலையியல்" ? "அறிவியல்" : s)).concat(medium === "ta" ? "சமூக அறிவியல்" : "Social Science") : SUBJECTS_BY_MED[medium][group];
    const list = base.flatMap(s => activeClass === "12th" && (s === "History" || s === "வரலாறு") ? [s, medium === "ta" ? "கணிதம்" : "Mathematics"] : [s]).filter(s => !(activeClass === "12th" && BIO[medium].parts.includes(s))).filter(s => s.toLowerCase().includes(q) || (activeClass === "12th" && s === BIO[medium].main && BIO[medium].parts.concat(bioLabels[medium]).some(p => p.toLowerCase().includes(q))));
    document.getElementById("subjectGrid").innerHTML = list.map(sub => {
      const chapters = getChaptersFor(medium, activeClass, sub);
      const hasAnyQuiz = (Array.isArray(chapters) && chapters.some(c => (c.bookBack && c.bookBack.length) || (c.inside && c.inside.length))) || (activeClass === "12th" && sub === BIO[medium].main && BIO[medium].parts.some(hasQuiz));
      return `
        <div class="card" data-subject="${encodeURIComponent(sub)}">
          <div class="card-top">
            <span class="sub-badge">${activeClass}</span>
            <span style="font-size: 0.6875rem;color:${hasAnyQuiz ? "#4ade80" : "#94a3b8"};">${hasAnyQuiz ? "● " + t.ready : "○ " + t.soon}</span>
          </div>
          <strong>${sub}</strong>
          <small>${isPrimaryJunior(activeClass) ? "Inside Quiz • Term 1–3" : "Book-Back • Inside Quiz • Papers"}</small>
        </div>
      `;
    }).join("");
    document.getElementById("countText").textContent = `${list.length} (${medium.toUpperCase()})`;
  }

  function syncUI() {
    const t = UI_TEXT[medium];
    document.documentElement.lang = medium;
    try { localStorage.setItem(MED_KEY, medium); } catch (_) {}
    document.querySelectorAll(".med-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.medium === medium));
    document.getElementById("heroTitle").textContent = t.heroTitle;
    document.getElementById("heroDesc").textContent = t.heroDesc;
    document.getElementById("pill1").textContent = t.pill1;
    document.getElementById("pill2").textContent = t.pill2;
    document.getElementById("pill3").textContent = t.pill3;
    document.getElementById("pill4").textContent = t.pill4;
    document.getElementById("pill5").textContent = t.pill5;
    searchInput.placeholder = t.placeholder;
    document.getElementById("gridTitle").textContent = `${activeClass} ${t.stdSuffix}`;
    document.getElementById("lblClassesLine").textContent = t.classesLine;
    document.getElementById("lblBookBack").textContent = t.bookBack;
    document.getElementById("lblInside").textContent = t.inside;
    document.getElementById("lblPapers").textContent = t.papers;
    document.getElementById("lblBook").textContent = t.book;
    document.getElementById("footAboutTitle").textContent = t.footAboutTitle;
    document.getElementById("footAboutLine1").textContent = t.footLine1;
    document.getElementById("footAboutLine2").textContent = t.footLine2;
    document.getElementById("boardTitle").textContent = t.boardTitle;
    document.getElementById("clearBoardBtn").textContent = t.clearBoard;
    document.getElementById("thLesson").textContent = t.thLesson;
    document.getElementById("thMed").textContent = t.thMed;
    document.getElementById("thScore").textContent = t.thScore;
    document.getElementById("thAcc").textContent = t.thAcc;
    renderClasses();
    renderSubjects();
    renderScoreboard();
    syncExitReviewMedium();
    if (tourLayer.classList.contains("active")) positionTourStep();
  }

  // Paste your Apps Script web app URL (ends with /exec) between the quotes
  const UPLOAD_URL = "https://script.google.com/macros/s/AKfycbwLeXmxJYfP8aPXc7Z2WP3Uw-OJh2ugQTz0UqICk9tUzsEunLrkB9D5IOpd5DswLvPy/exec";
  async function uploadToDrive(files, sender, say) {
    const list = Array.from(files);
    if (!UPLOAD_URL) return say("Upload is not set up yet. Please email the file to " + OWNER_EMAIL);
    if (list.some(f => f.size > 30 * 1024 * 1024)) return say("Each file must be under 30 MB.");
    try {
      for (const f of list) {
        say("Uploading " + f.name.replace(/</g, "&lt;") + " ...");
        const data = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result.split(",")[1]); r.onerror = rej; r.readAsDataURL(f); });
        const out = await (await fetch(UPLOAD_URL, { method: "POST", body: JSON.stringify({ name: f.name, type: f.type, sender, data }) })).json();
        if (!out.ok) throw new Error(out.error);
      }
      say("✅ Sent successfully. Thank you!");
    } catch (e) { say("Could not upload: " + String(e.message || e).replace(/</g, "&lt;")); }
  }

  // ===== Question paper upload (Google Form) =====
// File upload கேள்வி உள்ள Google Form-இன் link-ஐ கீழே உள்ள '' -க்குள் ஒட்டவும்.
const UPLOAD_FORM_LINK = '';

if (UPLOAD_FORM_LINK) {
// The form takes the files, so the file pickers on this page are not needed
const botPicker = document.getElementById("botFileInput").closest("label");
botPicker.style.display = "none";
document.getElementById("botFileSendBtn").textContent = "📤 Upload File";
document.addEventListener("click", (e) => {
if (!e.target.closest('[data-action="open-upload"], #botFileSendBtn')) return;
e.preventDefault();
e.stopImmediatePropagation();
window.open(UPLOAD_FORM_LINK, "_blank", "noopener");
}, true);
}

        let selectedRating = 0;
  const exitReviewModal = document.getElementById("exitReviewModal");
  const EXIT_REVIEW_TEXT = {
    en: {
      title: "🙏 Thank you for visiting our Web Page!",
      desc: "If you liked it, please leave a 5-Star Rating and Review (typing optional). Reviews appear on the website after the owner approves them.",
      starPrompt: "Select 1 to 5 stars",
      rated: (n) => `You rated: ${n} / 5 ★`,
      placeholder: "Optional: Type which feature you liked or any feedback...",
      submitBtn: "Submit Review",
      needStar: "Please select 1 to 5 stars!",
      savedMsg: "Thank you! Your review will appear after approval.",
      listTitle: "Student Reviews", writeBtn: "★ Write a Review", loading: "Loading reviews…", loadFail: "Reviews could not be loaded right now.", anon: "Student",
      summary: (n, a) => `${a} ★ average from ${n} review(s)`, sending: "Sending…", notReady: "Public reviews are not switched on yet.", sendFail: "Could not send. Please try again.",
      errors: { blocked: "Please remove links, phone numbers, email addresses or rude words.", duplicate: "This review was already sent.", busy: "Too many reviews just now. Try again in a few minutes." },
      uploadTitle: "📤 Upload Files / Question Papers",
      uploadDesc: "If you have any files or question papers, please use the <strong>📤 Upload File</strong> button at the top to upload them.",
      stayBtn: "Stay on Page",
      exitBtn: "Exit Website",
      statsEmpty: "Be the first to rate this website!",
    },
    ta: {
      title: "🙏 எங்கள் வலைப்பக்கத்திற்கு வருகை தந்தமைக்கு நன்றி!",
      desc: "உங்களுக்கு பிடித்திருந்தால் 5-Star Rating மற்றும் Review கொடுங்கள் (typing optional). உரிமையாளர் அனுமதித்த பிறகு Review வெப்சைட்டில் காட்டப்படும்.",
      starPrompt: "1 முதல் 5 ஸ்டார் வரை தேர்ந்தெடுக்கவும்",
      rated: (n) => `நீங்கள் வழங்கியது: ${n} / 5 ★`,
      placeholder: "Optional: எந்த feature பிடித்தது அல்லது ஏதாவது குறை இருந்தால் டைப் செய்யவும்...",
      submitBtn: "Review சமர்ப்பி",
      needStar: "1 முதல் 5 ஸ்டார் வரை தேர்ந்தெடுக்கவும்!",
      savedMsg: "நன்றி! அனுமதிக்குப் பிறகு உங்கள் Review காட்டப்படும்.",
      listTitle: "மாணவர் Reviews", writeBtn: "★ Review எழுதுங்கள்", loading: "Reviews ஏற்றப்படுகின்றன…", loadFail: "இப்போது Reviews-ஐ ஏற்ற முடியவில்லை.", anon: "மாணவர்",
      summary: (n, a) => `${n} Reviews • சராசரி ${a} ★`, sending: "அனுப்புகிறது…", notReady: "Public Reviews இன்னும் தொடங்கப்படவில்லை.", sendFail: "அனுப்ப முடியவில்லை. மீண்டும் முயலவும்.",
      errors: { blocked: "Link, phone number, email அல்லது தகாத சொற்களை நீக்கவும்.", duplicate: "இந்த Review ஏற்கனவே அனுப்பப்பட்டது.", busy: "இப்போது அதிக Reviews வருகின்றன. சில நிமிடங்களில் முயலவும்." },
      uploadTitle: "📤 Upload Files / வினாத்தாள்கள்",
      uploadDesc: "நீங்கள் ஏதாவது ஃபைல்ஸ் அல்லது வினாத்தாள்கள் வைத்திருந்தால், மேலே உள்ள <strong>📤 Upload File</strong> பட்டன் மூலம் பதிவேற்றம் செய்யலாம்.",
      stayBtn: "Stay / பக்கத்தில் இரு",
      exitBtn: "Exit / வெளியேறு",
      statsEmpty: "இந்த வெப்சைட்டிற்கு முதல் Review-ஐ நீங்களே கொடுங்கள்!",
    }
  };

  let publicData = null;   // approved reviews from the server
  let reviewsFailed = false;

  function renderReviews() {
    const section = document.getElementById("reviewsSection");
    const stats = document.getElementById("siteReviewStats");
    stats.style.display = API_URL && publicData && publicData.total ? "" : "none";
    if (!API_URL) { section.hidden = true; return; }
    section.hidden = false;
    const t = EXIT_REVIEW_TEXT[medium] || EXIT_REVIEW_TEXT.en;
    document.getElementById("reviewsTitle").textContent = t.listTitle;
    document.getElementById("writeReviewBtn").textContent = t.writeBtn;
    const summary = document.getElementById("reviewsSummary");
    const list = document.getElementById("reviewsList");
    list.textContent = "";
    if (!publicData) { summary.textContent = reviewsFailed ? t.loadFail : t.loading; return; }
    if (!publicData.total) { summary.textContent = t.statsEmpty; return; }
    summary.textContent = t.summary(publicData.total, publicData.average);
    stats.textContent = summary.textContent;
    publicData.reviews.forEach(r => {
      // textContent only: review text is never treated as HTML
      const card = document.createElement("article");
      card.className = "review-card";
      const stars = document.createElement("b");
      const n = Math.max(1, Math.min(5, Number(r.rating) || 1));
      stars.textContent = "★".repeat(n) + "☆".repeat(5 - n);
      stars.setAttribute("aria-label", n + " / 5");
      stars.setAttribute("role", "img");
      const who = document.createElement("small");
      who.textContent = "  " + (r.name || t.anon) + " • " + new Date(r.date).toLocaleDateString(medium === "ta" ? "ta-IN" : "en-IN");
      const text = document.createElement("p");
      text.textContent = r.comment || "";
      card.append(stars, who, text);
      list.appendChild(card);
    });
  }

  async function loadReviews() {
    if (!API_URL) return renderReviews();
    renderReviews();
    try { publicData = await api({ action: "reviews" }); reviewsFailed = false; }
    catch (_) { reviewsFailed = true; }
    renderReviews();
  }

  function syncExitReviewMedium() {
    const t = EXIT_REVIEW_TEXT[medium] || EXIT_REVIEW_TEXT.en;
    document.getElementById("exitReviewTitle").textContent = t.title;
    document.getElementById("exitReviewDesc").innerHTML = t.desc;
    document.getElementById("starLabel").textContent = selectedRating ? t.rated(selectedRating) : t.starPrompt;
    document.getElementById("reviewText").placeholder = t.placeholder;
    document.getElementById("submitReviewBtn").textContent = t.submitBtn;
    document.getElementById("exitUploadTitle").textContent = t.uploadTitle;
    document.getElementById("exitUploadDesc").innerHTML = t.uploadDesc;
    document.getElementById("exitStayBtn").textContent = t.stayBtn;
    document.getElementById("exitLeaveBtn").textContent = t.exitBtn;
    renderReviews();
  }

  function openExitReviewModal() {
    syncExitReviewMedium();
    exitReviewModal.classList.add("open");
    exitReviewModal.style.display = "flex";
  }

  document.querySelectorAll("#reviewStars .star-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedRating = Number(btn.dataset.star);
      document.querySelectorAll("#reviewStars .star-btn").forEach(s => s.classList.toggle("lit", Number(s.dataset.star) <= selectedRating));
      const t = EXIT_REVIEW_TEXT[medium] || EXIT_REVIEW_TEXT.en;
      document.getElementById("starLabel").textContent = t.rated(selectedRating);
    });
  });

  document.getElementById("submitReviewBtn").addEventListener("click", async () => {
    const t = EXIT_REVIEW_TEXT[medium] || EXIT_REVIEW_TEXT.en;
    const button = document.getElementById("submitReviewBtn");
    const msg = document.getElementById("reviewStatusMsg");
    const say = (text, ok) => { msg.style.color = ok ? "#4ade80" : "#fb923c"; msg.textContent = text; };
    if (!selectedRating) return say(t.needStar);
    if (!API_URL) return say(t.notReady);
    button.disabled = true;
    say(t.sending, true);
    try {
      // A plain string body avoids a CORS preflight, which Apps Script cannot answer
      const res = await fetch(API_URL, { method: "POST", body: JSON.stringify({
        action: "review", rating: selectedRating,
        name: document.getElementById("reviewName").value,
        comment: document.getElementById("reviewText").value,
        website: document.getElementById("reviewWebsite").value
      }) });
      const out = await res.json();
      if (out.ok) { document.getElementById("reviewText").value = ""; say(t.savedMsg, true); }
      else say(t.errors[out.error] || t.sendFail);
    } catch (_) { say(t.sendFail); }
    button.disabled = false;
  });

  document.getElementById("exitLeaveBtn").addEventListener("click", () => {
    exitReviewModal.classList.remove("open");
    exitReviewModal.style.display = "none";
    exitPromptShown = true;
    try {
      history.go(-2);
      setTimeout(() => { window.close(); }, 150);
    } catch (_) {
      window.history.back();
    }
  });

  const uploadModal = document.getElementById("uploadModal");
  document.getElementById("dashSendFileBtn").addEventListener("click", () => {
    const files = document.getElementById("dashFileInput").files;
    const sender = document.getElementById("dashSenderName").value.trim() || "User";
    if (!files || !files.length) {
      document.getElementById("dashFileStatus").style.color = "#fb923c";
      document.getElementById("dashFileStatus").textContent = "File / Photo தேர்ந்தெடுக்கவும்.";
      return;
    }
    uploadToDrive(files, sender, m => { document.getElementById("dashFileStatus").textContent = m; });
  });

  let exitPromptShown = false;
  try {
    history.pushState({ hjkGuard: true }, "", location.href);
    window.addEventListener("popstate", () => {
      if (quizModal.classList.contains("open")) {
        stopConfetti();
        quizModal.classList.remove("open");
        quizModal.style.display = "none";
        history.pushState({ hjkGuard: true }, "", location.href);
        return;
      }
      if (!exitPromptShown) {
        exitPromptShown = true;
        openExitReviewModal();
        history.pushState({ hjkGuard: true }, "", location.href);
      }
    });
  } catch (_) {}

  const botWindow = document.getElementById("hjkBotWindow");
  const botMessages = document.getElementById("botMessages");
  const botTextInput = document.getElementById("botTextInput");

  const L = (en, ta) => medium === "ta" ? ta : en;
  const MUTE_KEY = "hjk_bot_muted";
  let botMuted = false;
  try { botMuted = sessionStorage.getItem(MUTE_KEY) === "1"; } catch (_) {}
  const synth = window.speechSynthesis;
  let botVoices = synth ? synth.getVoices() : [];
  if (synth) synth.onvoiceschanged = () => { botVoices = synth.getVoices(); };

  function botPickVoice(lang) {
    const list = botVoices.filter(v => v.lang.toLowerCase().startsWith(lang));
    const female = /female|pallavi|neerja|heera|veena|lekha|vani|samantha|zira|aria|jenny|sonia|swara|google (uk english female|us english|தமிழ்)/i;
    return list.find(v => female.test(v.name) && /in$/i.test(v.lang)) || list.find(v => female.test(v.name)) || list.find(v => /in$/i.test(v.lang)) || list[0];
  }

  function botStopVoice() { if (synth) synth.cancel(); }

  function botSpeak(el) {
    if (botMuted || !synth || !botWindow.classList.contains("open")) return;
    const copy = el.cloneNode(true);
    copy.querySelectorAll("button, small").forEach(n => n.remove());
    copy.querySelectorAll("br").forEach(n => n.replaceWith(". "));
    const text = copy.textContent.replace(/[\p{Extended_Pictographic}\uFE0F]/gu, "").replace(/\s+/g, " ").trim();
    if (!text) return;
    const lang = /[\u0B80-\u0BFF]/.test(text) ? "ta" : "en";
    const voice = botPickVoice(lang);
    // short pieces: some browsers cut off long speech
    (text.match(/[^.!?]{1,160}(?:[.!?]+|\s|$)|\S+/g) || [text]).forEach(part => {
      const u = new SpeechSynthesisUtterance(part);
      u.lang = lang === "ta" ? "ta-IN" : "en-IN";
      if (voice) u.voice = voice;
      u.rate = 0.95;
      u.pitch = 1.1;
      synth.speak(u);
    });
  }

  function botMuteLabel() {
    const b = document.getElementById("botMuteBtn");
    b.textContent = botMuted ? "🔇" : "🔊";
    b.title = botMuted ? L("Turn voice on", "குரலை இயக்கு") : L("Mute voice", "குரலை நிறுத்து");
    b.setAttribute("aria-label", b.title);
  }
  document.getElementById("botMuteBtn").addEventListener("click", () => {
    botMuted = !botMuted;
    try { sessionStorage.setItem(MUTE_KEY, botMuted ? "1" : "0"); } catch (_) {}
    if (botMuted) botStopVoice();
    botMuteLabel();
  });
  botMuteLabel();

  const botGreeting = () => L("Hello! I am <strong>HJK Bot</strong> 🤖. Type or tap the mic and ask for <em>12th</em>, a lesson name or a question.", "வணக்கம்! நான் <strong>HJK Bot</strong> 🤖. <em>12th</em>, பாடத்தின் பெயர் அல்லது கேள்வியை டைப் செய்யுங்கள், அல்லது மைக்கில் பேசுங்கள்.");

  function addBotMsg(html, sender = "bot") {
    const div = document.createElement("div");
    div.className = `bot-msg ${sender}`;
    div.innerHTML = html;
    botMessages.appendChild(div);
    botMessages.scrollTop = botMessages.scrollHeight;
    if (sender === "bot") botSpeak(div);
  }

  addBotMsg(botGreeting());

  document.getElementById("hjkBotToggle").addEventListener("click", () => { if (botWindow.classList.toggle("open")) botSpeak(botMessages.lastElementChild); else botStopVoice(); });
  document.getElementById("hjkBotClose").addEventListener("click", () => { botWindow.classList.remove("open"); botStopVoice(); });

  document.getElementById("botFileInput").addEventListener("change", (e) => {
    const lbl = document.getElementById("botFileLabel");
    if (e.target.files && e.target.files.length) {
      lbl.style.display = "block";
      lbl.textContent = `Selected: ${Array.from(e.target.files).map(f => f.name).join(", ")}`;
    }
  });

  document.getElementById("botFileSendBtn").addEventListener("click", () => {
    const files = document.getElementById("botFileInput").files;
    if (!files || !files.length) {
      addBotMsg(L("⚠️ First tap <strong>Choose File</strong> and select a file.", "⚠️ முதலில் <strong>Choose File</strong> கிளிக் செய்து கோப்பைத் தேர்ந்தெடுக்கவும்."));
      return;
    }
    uploadToDrive(files, "HJK Bot user", m => addBotMsg(L(m, m.replace("Uploading", "பதிவேற்றுகிறது:").replace("✅ Sent successfully. Thank you!", "✅ அனுப்பப்பட்டது. நன்றி!").replace("Could not upload:", "பதிவேற்ற முடியவில்லை:").replace("Each file must be under 30 MB.", "ஒவ்வொரு கோப்பும் 30 MB-க்குள் இருக்க வேண்டும்."))));
  });

  function botWords(t) { return String(t || "").toLowerCase().split(/[^\p{L}\p{M}\p{N}]+/u).filter(Boolean); }

  const BOT_SUBJECTS = [
    [/computer\s*app\w*|\bca\b|கணினிப்? ?பயன்பாடு\S*/, ["Computer Applications"]],
    [/computer\s*sci\w*|\bcs\b|கணினி ?அறிவியல்/, ["Computer Science"]],
    [/business\s*math\w*|வணிகக் ?கணிதம்/, ["Business Maths"]],
    [/account\w*|கணக்குப் ?பதிவியல்/, ["Accountancy"]],
    [/commerce|வணிகவியல்/, ["Commerce"]],
    [/economics|பொருளாதாரம்|பொருளியல்/, ["Economics"]],
    [/bio[\s-]*botany|பயோ[\s-]*பாட்டனி/, ["Bio-Botany"]],
    [/bio[\s-]*zoology|பயோ[\s-]*சுவாலஜி/, ["Bio-Zoology"]],
    [/botany|தாவரவியல்/, ["Botany", "Bio-Botany"]],
    [/zoology|விலங்கியல்/, ["Zoology", "Bio-Zoology"]],
    [/biology|உயிரியல்/, ["Bio-Botany", "Bio-Zoology"]],
    [/chemistry|வேதியியல்/, ["Chemistry"]],
    [/statistics|புள்ளியியல்/, ["Statistics"]],
    [/physics|இயற்பியல்/, ["Physics"]],
    [/history|வரலாறு/, ["History"]],
    [/math\w*|கணிதம்|கணக்கு/, ["Mathematics"]],
    [/\bevs\b|environmental(\s*science)?|சூழ்நிலையியல்/, ["Environmental Science"]],
    [/social(\s*science)?|சமூக ?அறிவியல்/, ["Social Science"]],
    [/science|அறிவியல்/, ["Science"]],
    [/english|ஆங்கிலம்/, ["English"]],
    [/tamil|தமிழ்/, ["Tamil"]]
  ];
  const BOT_TA_EN = { "சூழ்நிலையியல்":"Environmental Science","புள்ளியியல்":"Statistics","தமிழ்":"Tamil","ஆங்கிலம்":"English","கணிதம்":"Mathematics","அறிவியல்":"Science","சமூக அறிவியல்":"Social Science","கணக்குப்பதிவியல்":"Accountancy","தாவரவியல்":"Bio-Botany","விலங்கியல்":"Bio-Zoology","தூய தாவரவியல்":"Botany","தூய விலங்கியல்":"Zoology","வணிகக் கணிதம்":"Business Maths","வேதியியல்":"Chemistry","வணிகவியல்":"Commerce","கணினிப் பயன்பாடுகள்":"Computer Applications","கணினி அறிவியல்":"Computer Science","பொருளாதாரம்":"Economics","வரலாறு":"History","இயற்பியல்":"Physics" };
  const BOT_STOP = new Set("a an the of in on to and or for is are was what which who how where why define i me my we you please pls can want need show give open start take tell about quiz test lesson lessons chapter unit subject subjects std standard class th medium book back one word words question questions answer all la ku venum vennum pannu pannunga kudu iruka irukka என்ன எது யார் பற்றி பாடம் பாடங்கள் வகுப்பு வினா விடை வேணும் வேண்டும் காட்டு காட்டுங்க தொடங்கு குவிஸ் கேள்வி எனக்கு இருக்கா என்றால்".split(" "));

  function botCatalog(med) {
    const seen = new Set(), out = [];
    Object.entries(SUBJECT_CHAPTERS).sort(([a]) => a.startsWith(med + "|") ? -1 : 1).forEach(([key, list]) => {
      const [m, cls, name] = key.split("|");
      if (cls !== "1st" && cls !== "10th" && cls !== "12th") return;
      const sub = BOT_TA_EN[name] || name;
      const id = cls + "|" + sub;
      if (seen.has(id)) return;
      const lang = sub === "Tamil" ? "ta" : sub === "English" ? "en" : m;
      const rows = (list || []).map(ch => {
        const kind = ch.bookBack && ch.bookBack.length ? "bookBack" : "inside";
        const bank = ch[kind] || [];
        const vol = ch.vol ? `Vol ${ch.vol} • ` : cls === "1st" ? `Term ${ch.term} • ` : "";
        return { cls, sub, ch, kind, bank, lang, title: ch[lang] || ch.en || ch.ta || "", label: `${cls} ${sub} • ${vol}${ch.num}. ${ch[lang] || ch.en || ch.ta}` };
      }).filter(r => r.bank.length);
      if (rows.length) { seen.add(id); out.push(...rows); }
    });
    return out;
  }

  function botButtons(heading, items) {
    addBotMsg(`<div class="bot-quiz-card"><b>${heading}</b></div>`);
    const box = botMessages.lastElementChild.firstElementChild;
    items.forEach(([text, run]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "glass-btn primary-btn";
      b.style.cssText = "width:100%;margin-top:6px;text-align:left;";
      b.textContent = text;
      b.onclick = e => { e.stopPropagation(); botStopVoice(); run(); };
      box.appendChild(b);
    });
    botMessages.scrollTop = botMessages.lastElementChild.offsetTop;
  }

  const botLessons = (heading, rows) => botButtons(heading, rows.map(r => [`🚀 ${r.label}`, () => openChapter(r.ch, r.kind, r.label, r.lang)]));

  function botClassMenu(cls, rows) {
    const subs = [...new Set(rows.map(r => r.sub))].sort();
    botButtons(L(`${cls}: ${subs.length} subjects. Tap one:`, `${cls}: ${subs.length} பாடங்கள். ஒன்றைத் தொடுங்கள்:`), subs.map(s => {
      const list = rows.filter(r => r.sub === s);
      return [`📘 ${s} (${list.length})`, () => botLessons(L(`${cls} ${s}: tap a lesson to start the quiz.`, `${cls} ${s}: Quiz தொடங்க பாடத்தைத் தொடுங்கள்.`), list)];
    }));
  }

  function botHelp(q) {
    const has = r => r.test(q);
    const how = has(/how|where|எப்படி|எங்க|eppadi|epdi|enga/);
    if (has(/^\s*(hi+|hello|hey|vanakkam|வணக்கம்)[\s!.]*$/)) return L("Hello! Type <b>12th</b>, <b>10th Science</b> or a lesson name.", "வணக்கம்! <b>12th</b>, <b>10th Science</b> அல்லது பாடத்தின் பெயரை டைப் செய்யுங்கள்.");
    if (has(/owner|who (made|created|built)|who are you|your name|about (you|this (site|website))|உன்ன?ைப் பற்றி|உன் ?ஓனர்|உரிமையாளர்|யார் (உருவாக்|செய்த)|நீ யார்|un owner|nee yaar/))
      return L("I am <b>HJK Bot</b> 🤖. The owner of <b>HJK Smart Prep</b> is <b>Jashwin</b> (HJK YouTube Channel).<br>Contact: hjkyoutubechannel@gmail.com<br><a href=\"https://www.youtube.com/channel/UC8XMe4TjWAwdzMBVrYn0aqw\" target=\"_blank\" rel=\"noopener\">YouTube Channel</a>", "நான் <b>HJK Bot</b> 🤖. இந்த <b>HJK Smart Prep</b> தளத்தின் உரிமையாளர் <b>Jashwin</b> (HJK YouTube Channel).<br>தொடர்புக்கு: hjkyoutubechannel@gmail.com<br><a href=\"https://www.youtube.com/channel/UC8XMe4TjWAwdzMBVrYn0aqw\" target=\"_blank\" rel=\"noopener\">YouTube Channel</a>");
    if (has(/upload|அப்லோட்|அனுப்ப|பதிவேற்ற|anuppu/) || (how && has(/send|question paper|வினாத்தாள்/)))
      return L("<b>To send a question paper or photo:</b><br>1. Tap <b>📤 Upload File</b>.<br>2. Type your name.<br>3. Choose a PDF or photo.<br>4. Tap <b>Upload</b>.", "<b>Question paper / photo அனுப்ப:</b><br>1. <b>📤 Upload File</b> பட்டனைத் தொடுங்கள்.<br>2. உங்கள் பெயரை டைப் செய்யுங்கள்.<br>3. PDF அல்லது Photo-வைத் தேர்ந்தெடுங்கள்.<br>4. <b>Upload</b> தொடுங்கள்.");
    if (has(/report|wrong|mistake|தவறு|தப்பு|புகார்/))
      return L("<b>To report a wrong question:</b><br>1. Tap <b>🚩 Report this question</b> below it.<br>2. Choose the correct answer.<br>3. Tap <b>Send report</b>.", "<b>தவறான வினாவைப் புகாரளிக்க:</b><br>1. வினாவின் கீழே <b>🚩 Report this question</b> தொடுங்கள்.<br>2. சரியான விடையைத் தேர்ந்தெடுங்கள்.<br>3. <b>Send report</b> தொடுங்கள்.");
    if ((how || has(/click|கிளிக்/)) && has(/volume|\bvol\b|வால்யூம்|தொகுதி/))
      return L("<b>To open Volume 1 / 2 (12th Maths, Chemistry, Physics):</b><br>1. Choose your medium.<br>2. Tap <b>12th</b>.<br>3. Tap the subject.<br>4. Tap <b>Book-Back</b>.<br>5. Tap <b>Volume 1</b> or <b>Volume 2</b>, then the lesson.", "<b>Volume 1 / 2 திறக்க (12th Maths, Chemistry, Physics):</b><br>1. Medium தேர்ந்தெடுங்கள்.<br>2. <b>12th</b> தொடுங்கள்.<br>3. பாடத்தைத் தொடுங்கள்.<br>4. <b>Book-Back</b> தொடுங்கள்.<br>5. <b>Volume 1</b> அல்லது <b>Volume 2</b> தொட்டு, lesson-ஐத் தேர்ந்தெடுங்கள்.");
    if (how && has(/medium|மீடியம்/)) return L("Tap <b>English Medium</b> or <b>தமிழ் மீடியம்</b> at the top.", "மேலே உள்ள <b>English Medium</b> அல்லது <b>தமிழ் மீடியம்</b> பட்டனைத் தொடுங்கள். அல்லது என்னிடம் <b>12th physics tamil medium</b> என்று கேளுங்கள்.");
    if (how && has(/quiz|வினா|குவிஸ்|website|site|use/))
      return L("<b>To open a quiz:</b><br>1. Choose your medium.<br>2. Tap your class.<br>3. Tap the subject.<br>4. Choose Book-Back and tap a lesson.", "<b>Quiz திறக்க:</b><br>1. Medium தேர்ந்தெடுங்கள்.<br>2. வகுப்பைத் தொடுங்கள்.<br>3. பாடத்தைத் தொடுங்கள்.<br>4. Book-Back தேர்ந்தெடுத்து lesson-ஐத் தொடுங்கள்.");
    return "";
  }

  function botNear(a, b) {
    if (a === b || (a.length > 3 && b.startsWith(a))) return true;
    if (a.length < 5 || Math.abs(a.length - b.length) > 1) return false;
    let i = 0; while (a[i] === b[i]) i++;
    return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
  }

  const notFound = () => addBotMsg(L("I could not find this in my Book-Back questions. Try a class and subject with key words, for example <b>12th physics coulomb</b>.", "இது Book-Back வினாக்களில் கிடைக்கவில்லை. வகுப்பு, பாடம் மற்றும் முக்கியச் சொற்களுடன் முயற்சி செய்யுங்கள். உதாரணம்: <b>12th physics coulomb</b>."));

  function showAnswer(row, q, answer, explanation) {
    addBotMsg(`<small>${row.label}</small><br><b>${q}</b><br>✅ ${answer}<br>${explanation || ""}`);
    botLessons(L("Quiz for this lesson:", "இந்தப் பாடத்தின் Quiz:"), [row]);
  }

  async function answerQuestion(keys, rows, scoped) {
    if (keys.length === 1 && keys[0].length <= 3) return notFound();
    if (!API_URL) {
      let best = null;
      rows.forEach(r => r.bank.forEach(item => {
        const text = botWords(plainText((item.q && item.q[r.lang]) || ""));
        const words = new Set(text.concat(botWords(plainText((item.correctText && item.correctText[r.lang]) || ""))));
        const n = keys.filter(k => words.has(k)).length;
        const score = n / keys.length + n / (text.length + 10);
        if (n / keys.length >= 0.75 && (!best || score > best.score)) best = { item, r, score };
      }));
      if (!best) return notFound();
      const { item, r } = best;
      return showAnswer(r, item.q[r.lang], item.correctText[r.lang], item.explanation && item.explanation[r.lang]);
    }
    // With a backend the questions live on the server, which searches the named subject
    const ids = [...new Set(rows.map(r => r.ch.bank))];
    if (!scoped || !ids.length || ids.length > 4) return notFound();
    try {
      const { hit } = await api({ action: "search", ids: ids.join(","), q: keys.join(" "), lang: rows[0].lang });
      const row = hit && rows.find(r => r.ch.bank === hit.id && r.ch.i === hit.i);
      if (row) showAnswer(row, hit.q, hit.answer, hit.explanation); else notFound();
    } catch (_) {
      addBotMsg(L("I could not reach the question bank. Please try again.", "வினா வங்கியை அணுக முடியவில்லை. மீண்டும் முயற்சிக்கவும்."));
    }
  }

  function botSearch(raw) {
    let q = raw, med = medium;
    q = q.replace(/(english|ஆங்கில)\s*(medium|மீடியம்|வழி)/g, () => { med = "en"; return " "; })
         .replace(/(tamil|தமிழ்)\s*(medium|மீடியம்|வழி)/g, () => { med = "ta"; return " "; });
    let vol = 0, num = 0, cls = "", term = 0;
    q = q.replace(/(?:term|பருவம்)\s*([123])|([123])\s*(?:st|nd|rd)?\s*term/, (_, a, b) => { term = +(a || b); return " "; })
         .replace(/(?<![\p{N}])1\s*-?\s*(st|std|standard|ஆம்)(?![\p{L}])|first\s*(std|standard)|ஒன்றாம்/u, () => { cls = "1st"; return " "; });
    q = q.replace(/(?:volume|vol|வால்யூம்|தொகுதி)\s*([12])/, (_, n) => { vol = +n; return " "; })
         .replace(/(?:lesson|chapter|unit|பாடம்)\s*(\d{1,2})/, (_, n) => { num = +n; return " "; })
         .replace(/(?<![\p{N}])(10|12)\s*-?\s*(th|std|standard|ஆம்|த்|வது)?(?![\p{L}\p{N}])|twelfth|டுவெல்த்|tenth|டென்த்/u, (m, n) => { cls = (n === "10" || /tenth|டென்த்/.test(m)) ? "10th" : "12th"; return " "; });
    let subs = null;
    const found = BOT_SUBJECTS.find(([re]) => re.test(q));
    const all = botCatalog(med);
    const scope = r => (!cls || r.cls === cls) && (!vol || Number(r.ch.vol) === vol) && (!num || r.ch.num === num) && (!term || r.ch.term === term);
    const keys = botWords(found ? q.replace(found[0], " ") : q).filter(w => w.length > 1 && !BOT_STOP.has(w));
    if (found) subs = found[1];
    const rows = all.filter(r => scope(r) && (!subs || subs.includes(r.sub)));

    if (keys.length) {
      // 1) lesson name (checked in both mediums' titles)
      const hits = (subs ? rows : all.filter(scope)).filter(r => {
        const title = botWords(`${r.ch.en || ""} ${r.ch.ta || ""}`);
        return keys.every(k => title.some(t => botNear(k, t)));
      });
      if (hits.length) { botLessons(hits.length === 1 ? L("Here it is. Start the quiz.", "இதோ, Quiz தொடங்கலாம்.") : L(`${hits.length} lessons found.`, `${hits.length} பாடங்கள் கிடைத்தன.`), hits.slice(0, 12)); return true; }
      // 2) a book-back question
      answerQuestion(keys, rows, !!(subs || cls));
      return true;
    }
    if (!rows.length) return false;
    if (subs || num || vol || term) { botLessons(L("Tap a lesson to start the quiz.", "Quiz தொடங்க பாடத்தைத் தொடுங்கள்."), rows); return true; }
    if (cls) { botClassMenu(cls, rows); return true; }
    return false;
  }

  function handleBotQuery(rawQuery) {
    const text = rawQuery.trim();
    if (!text) return;
    botStopVoice();
    const safe = text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
    addBotMsg(safe, "user");
    botTextInput.value = "";
    const q = text.toLowerCase();
    const help = botHelp(q);
    if (help) return addBotMsg(help);
    if (botSearch(q)) return;
    addBotMsg(L("I could not find this in my 10th / 12th Book-Back questions. Try <b>12th</b>, a lesson name or key words from the question.", "இது என் 10th / 12th Book-Back வினாக்களில் கிடைக்கவில்லை. <b>12th</b>, பாடத்தின் பெயர் அல்லது வினாவின் முக்கியச் சொற்களை முயற்சி செய்யுங்கள்."));
  }

const botMicBtn = document.getElementById("botMicBtn");
  let botRec = null;
  botMicBtn.addEventListener("click", () => {
    if (botRec) return botRec.stop();
    const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Rec) return addBotMsg(L("This browser has no mic typing. Please use Chrome, or type.", "இந்த browser-ல் மைக் வேலை செய்யாது. Chrome பயன்படுத்துங்கள் அல்லது டைப் செய்யுங்கள்."));
    botStopVoice();
    const rec = new Rec();
    rec.lang = L("en-IN", "ta-IN");
    rec.onresult = ev => handleBotQuery(ev.results[0][0].transcript);
    rec.onerror = () => addBotMsg(L("I could not hear you. Allow the mic and try again.", "கேட்கவில்லை. மைக் அனுமதி கொடுத்து மீண்டும் முயற்சிக்கவும்."));
    rec.onend = () => { botRec = null; botMicBtn.textContent = "🎤"; };
    try { rec.start(); botRec = rec; botMicBtn.textContent = "🔴"; } catch (_) {}
  });
  document.addEventListener("click", e => {
    if (!e.target.closest(".med-btn")) return;
    setTimeout(() => { botStopVoice(); botMuteLabel(); addBotMsg(botGreeting()); }, 0);
  });

  document.getElementById("botSendBtn").addEventListener("click", () => handleBotQuery(botTextInput.value));
  botTextInput.addEventListener("keydown", (e) => { if (e.key === "Enter") handleBotQuery(botTextInput.value); });

  document.addEventListener("click", (e) => {
    const medBtn = e.target.closest(".med-btn");
    if (medBtn) {
      medium = medBtn.dataset.medium;
      mediumChosen = true;
      activeSubject = ""; drawer.classList.remove("open"); lessonPanel.classList.remove("open");
      syncUI();
      if (!(tourLayer.classList.contains("active") && tourIndex === 0)) {
        mediumSwitch.style.display = "none";
      }
      return;
    }

    const clsBtn = e.target.closest("[data-class]");
    if (clsBtn) {
      activeClass = clsBtn.dataset.class; activeSubject = ""; drawer.classList.remove("open"); lessonPanel.classList.remove("open"); syncUI();
      if (subjectsSection) subjectsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const card = e.target.closest(".card[data-subject]");
    if (card) { openSubjectDrawer(decodeURIComponent(card.dataset.subject)); drawer.scrollIntoView({ behavior: "smooth", block: "nearest" }); return; }

    const volBtn = e.target.closest("[data-vol]");
    if (volBtn) { showVolume(Number(volBtn.dataset.vol)); return; }

    const bioBtn = e.target.closest("[data-bio]");
    if (bioBtn) {
      openSubjectDrawer(bioBtn.dataset.bio);
      document.querySelectorAll("[data-quiz]").forEach(b => b.classList.toggle("active", b.dataset.quiz === "bookBack"));
      renderLessonList("bookBack", activeTerm || 1);
      lessonPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    const partBtn = e.target.closest("[data-part]");
    if (partBtn) {
      activePart = parts10(activeSubject)[Number(partBtn.dataset.part)];
      renderPartPicker(activeSubject);
      document.querySelectorAll("[data-quiz]").forEach(b => b.classList.toggle("active", b.dataset.quiz === "bookBack"));
      renderLessonList("bookBack", activeTerm || 1);
      lessonPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    const quizBtn = e.target.closest("[data-quiz]");
    if (quizBtn) mathVol = 0;
    if (quizBtn) {
      document.querySelectorAll("[data-quiz]").forEach(b => b.classList.remove("active"));
      quizBtn.classList.add("active");
      renderLessonList(quizBtn.dataset.quiz, activeTerm || 1);
      lessonPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      return;
    }

    const termBtn = e.target.closest(".term-btn[data-term]");
    if (termBtn) { renderLessonList("inside", Number(termBtn.dataset.term)); return; }

    const lessonBtn = e.target.closest(".lesson-btn[data-ch-i]");
    if (lessonBtn) {
      const chapters = getChaptersFor(medium, activeClass, activeSubject) || [];
      const ch = chapters[Number(lessonBtn.dataset.chI)];
      const chTerm = (ch && ch.term) || 1;
      activeTerm = chTerm;
      const contentLang = getContentLangForSubject(activeSubject);
      const label = ch ? `${activeClass} ${activeSubject} • ${ch.vol ? `${medium === "ta" ? "தொகுதி" : "Volume"} ${ch.vol}` : activeClass === "12th" ? `${medium === "ta" ? "பாடம்" : "Lesson"} ${ch.num}` : `Term ${chTerm}`}: ${ch[contentLang]}` : `${activeClass} ${activeSubject}`;
      openChapter(ch, activeCategory, label, contentLang);
      return;
    }

    const actionEl = e.target.closest("[data-action]");
    if (actionEl) {
      const act = actionEl.dataset.action;
      const total = UI_TEXT[medium].tour.length;
      // Drop sticky focus after a tap or click; keyboard users (detail 0) keep their place
      if (/^(next|prev)-tour$/.test(act) && e.detail > 0) actionEl.blur();
      if (act === "open-tour") startTour();
      if (act === "skip-tour") { if (tourIndex === 0 && !mediumChosen) return; if (mediumChosen) mediumSwitch.style.display = "none"; stopTour(mediumChosen); }
      if (act === "next-tour") {
        if (tourIndex === 0 && !mediumChosen) return;
        if (tourIndex === 0 && mediumChosen) mediumSwitch.style.display = "none";
        if (tourIndex < total - 1) { tourIndex++; positionTourStep(); } else stopTour(true);
      }
      if (act === "prev-tour") { if (tourIndex > 0) { tourIndex--; positionTourStep(); } }
      if (act === "close-drawer") { activeSubject = ""; drawer.classList.remove("open"); lessonPanel.classList.remove("open"); }
      if (act === "clear-board") { localStorage.removeItem(BOARD_KEY); localStorage.removeItem(LAST_KEY); renderScoreboard(); }
      if (act === "close-quiz") { quizRequest++; stopConfetti(); quizModal.classList.remove("open"); quizModal.style.display = "none"; }
      if (act === "open-review") openExitReviewModal();
      if (act === "open-upload") { uploadModal.classList.add("open"); uploadModal.style.display = "flex"; }
      if (act === "close-upload") { uploadModal.classList.remove("open"); uploadModal.style.display = "none"; }
      if (act === "close-exit-review") { exitReviewModal.classList.remove("open"); exitReviewModal.style.display = "none"; }
      return;
    }

    if (e.target === quizModal) { quizRequest++; stopConfetti(); quizModal.classList.remove("open"); quizModal.style.display = "none"; }
    if (e.target === uploadModal) { uploadModal.classList.remove("open"); uploadModal.style.display = "none"; }
    if (e.target === exitReviewModal) { exitReviewModal.classList.remove("open"); exitReviewModal.style.display = "none"; }
  });

  window.addEventListener("resize", () => { if (tourLayer.classList.contains("active")) paintSpotlightOnly(); });
  window.addEventListener("scroll", () => { if (tourLayer.classList.contains("active")) paintSpotlightOnly(); }, { passive: true });
  searchInput.addEventListener("input", renderSubjects);

  const micBtn = document.getElementById("micBtn");
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const isFirefox = /firefox/i.test(navigator.userAgent);
  const isLocalOrSecure = location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1";
  micBtn.addEventListener("click", () => {
    const t = UI_TEXT[medium];
    if (!SpeechRec || isFirefox) { statusNote.textContent = t.firefoxMic; return; }
    if (!isLocalOrSecure) statusNote.textContent = t.localMic;
    try {
      const rec = new SpeechRec();
      rec.lang = medium === "ta" ? "ta-IN" : "en-IN";
      rec.interimResults = true;
      micBtn.classList.add("listening");
      statusNote.textContent = medium === "ta" ? "கேட்கிறது (தமிழ்)..." : "Listening (English)...";
      rec.onresult = (ev) => { searchInput.value = Array.from(ev.results).map(r => r[0].transcript).join(" "); renderSubjects(); };
      rec.onerror = (ev) => { micBtn.classList.remove("listening"); statusNote.textContent = `Mic error: ${ev.error || "permission denied"}`; };
      rec.onend = () => { micBtn.classList.remove("listening"); statusNote.textContent = ""; };
      rec.start();
    } catch (_) { micBtn.classList.remove("listening"); statusNote.textContent = "Mic could not start."; }
  });

  // Deterrents only: they discourage casual copying, not DevTools
  ["copy", "contextmenu", "dragstart"].forEach(type => document.getElementById("quizBody").addEventListener(type, e => {
    if (!e.target.closest || !e.target.closest("input, textarea")) e.preventDefault();
  }));
  console.info("© 2027 H. Jashwin (HJK YouTube Channel). All Rights Reserved.");

  syncUI();
  loadReviews();
  setTimeout(startTour, 650);
}

/* Start: with a backend, run at once. Without one, load the local quiz files first. */
(function () {
  const useApi = window.HJK_CONFIG && String(window.HJK_CONFIG.API_URL || "").trim() && window.HJK_MANIFEST;
  if (useApi) return startApp();
  if (window.HJK_CONFIG) window.HJK_CONFIG.API_URL = "";
  let left = window.HJK_SUBJECTS.DATA_FILES.length;
  window.HJK_SUBJECTS.DATA_FILES.forEach(file => {
    const s = document.createElement("script");
    s.src = "./" + file;
    s.async = false; // keep file order
    s.onload = s.onerror = () => { if (--left === 0) startApp(); };
    document.body.appendChild(s);
  });
})();
