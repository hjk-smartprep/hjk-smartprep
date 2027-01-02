/* HJK Smart Prep — maps quiz data files to subjects.
   Used by the website (while no backend is set) and by tools/build-bank.js.
   © 2027 H. Jashwin. All Rights Reserved. */
(function (root) {
  const DATA_FILES = [
    "tamil_1", "english_1", "maths_1", "evs_1",
    "statistics_12_en", "statistics_12_ta", "commerce_12_en", "commerce_12_ta",
    "economics_12_en", "economics_12_ta", "compapp_12_en", "compapp_12_ta",
    "compsci_12_en", "compsci_12_ta", "accountancy_12_en", "accountancy_12_ta",
    "maths_12_vol1_en", "maths_12_vol1_ta", "maths_12_vol2_en", "maths_12_vol2_ta",
    "tamil_12", "business_maths_12_en", "business_maths_12_ta",
    "chemistry_12_en", "chemistry_12_ta", "chemistry_12_vol2_en", "chemistry_12_vol2_ta",
    "physics_12_vol1_en", "physics_12_vol1_ta", "physics_12_vol2_en", "physics_12_vol2_ta",
    "history_12_en", "history_12_ta", "tamil_10", "english_12", "english_10",
    "zoology_12_en", "zoology_12_ta", "maths_10_en", "maths_10_ta",
    "botany_12_en", "botany_12_ta",
    "botany_pure_12_en", "botany_pure_12_ta", "english_11",
    "tamil_11", "social_10_en", "social_10_ta"
    // Add a name here (without .js) when the file exists, for example:
    // "science_10_en", "science_10_ta",
    // "botany_pure_12_en", "botany_pure_12_ta", "pure_zoology_12_en", "pure_zoology_12_ta"
  ].map(n => n + ".js");

  function buildChapters(w) {
    const S = {};
    const list = x => x || [];
    const add = (cls, en, ta, listEn, listTa) => { S[`en|${cls}|${en}`] = list(listEn); S[`ta|${cls}|${ta}`] = list(listTa); };
    const asVol = (l, v) => list(l).map(c => Object.assign({}, c, { vol: c.vol || v, bookBack: c.bookBack || [] }));
    const oneBook = l => list(l).map(({ vol, ...c }) => c);
    // 10th Tamil: show every question under Book-Back, one button per lesson
    const allInBookBack = l => {
      const map = new Map();
      list(l).forEach(c => {
        const key = (c.term || 1) + "|" + (c.ta || c.en || c.num);
        if (!map.has(key)) map.set(key, Object.assign({}, c, { bookBack: [], inside: [] }));
        map.get(key).bookBack.push(...(c.bookBack || []), ...(c.inside || []));
      });
      return Array.from(map.values());
    };

    // 12th
    add("12th", "Commerce", "வணிகவியல்", w.COMMERCE_12_EN, w.COMMERCE_12_TA);
    add("12th", "Tamil", "தமிழ்", w.TAMIL_12, w.TAMIL_12);
    add("12th", "English", "ஆங்கிலம்", w.ENGLISH_12, w.ENGLISH_12);
    add("12th", "Economics", "பொருளாதாரம்", w.ECONOMICS_12_EN, w.ECONOMICS_12_TA);
    add("12th", "Computer Applications", "கணினிப் பயன்பாடுகள்", w.COMPAPP_12_EN, w.COMPAPP_12_TA);
    add("12th", "Accountancy", "கணக்குப்பதிவியல்", w.ACCOUNTANCY_12_EN, w.ACCOUNTANCY_12_TA);
    add("12th", "Computer Science", "கணினி அறிவியல்", w.COMPSCI_12_EN, w.COMPSCI_12_TA);
    add("12th", "Mathematics", "கணிதம்",
      asVol(w.MATH12_VOL1_EN, 1).concat(asVol(w.MATH12_VOL2_EN, 2)),
      asVol(w.MATH12_VOL1_TA, 1).concat(asVol(w.MATH12_VOL2_TA, 2)));
    add("12th", "Business Maths", "வணிகக் கணிதம்", oneBook(w.BUSMATHS_12_EN), oneBook(w.BUSMATHS_12_TA));
    add("12th", "Chemistry", "வேதியியல்",
      asVol(w.CHEMISTRY_12_EN, 1).concat(asVol(w.CHEMISTRY_12_VOL2_EN, 2)),
      asVol(w.CHEMISTRY_12_TA, 1).concat(asVol(w.CHEMISTRY_12_VOL2_TA, 2)));
    add("12th", "Physics", "இயற்பியல்",
      asVol(w.PHYSICS12_EN_VOL1, 1).concat(asVol(w.PHYSICS12_EN_VOL2, 2)),
      asVol(w.PHYSICS12_TA_VOL1, 1).concat(asVol(w.PHYSICS12_TA_VOL2, 2)));
    add("12th", "Statistics", "புள்ளியியல்", w.STATISTICS_12_EN, w.STATISTICS_12_TA);
    add("12th", "History", "வரலாறு", w.HISTORY_12_EN, w.HISTORY_12_TA);
    add("12th", "Bio-Botany", "தாவரவியல்", w.BOTANY_12_EN, w.BOTANY_12_TA);
    add("12th", "Bio-Zoology", "விலங்கியல்", w.ZOOLOGY_12_EN, w.ZOOLOGY_12_TA);
    add("12th", "Botany", "தூய தாவரவியல்", w.PURE_BOTANY_12_EN, w.PURE_BOTANY_12_TA);
    add("12th", "Zoology", "தூய விலங்கியல்", w.PURE_ZOOLOGY_12_EN, w.PURE_ZOOLOGY_12_TA);

    // 11th
    add("11th", "Tamil", "தமிழ்", w.TAMIL_11, w.TAMIL_11);
    add("11th", "English", "ஆங்கிலம்", w.ENGLISH_11, w.ENGLISH_11);

    // 10th
    add("10th", "English", "ஆங்கிலம்", w.ENGLISH_10, w.ENGLISH_10);
    const tamil10 = allInBookBack(w.TAMIL_10);
    add("10th", "Tamil", "தமிழ்", tamil10, tamil10);
    add("10th", "Mathematics", "கணிதம்", w.MATH10_EN, w.MATH10_TA);
    add("10th", "Science", "அறிவியல்", w.SCIENCE10_EN, w.SCIENCE10_TA);
    add("10th", "Social Science", "சமூக அறிவியல்", w.SOCIAL10_EN, w.SOCIAL10_TA);

    // 1st (3 terms)
    add("1st", "Tamil", "தமிழ்", w.TAMIL_1, w.TAMIL_1);
    add("1st", "English", "ஆங்கிலம்", w.ENGLISH_1, w.ENGLISH_1);
    add("1st", "Mathematics", "கணிதம்", w.MATHS_1_EN, w.MATHS_1_TA);
    add("1st", "Environmental Science", "சூழ்நிலையியல்", w.EVS_1_EN, w.EVS_1_TA);
    return S;
  }

  const api = { DATA_FILES, buildChapters };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.HJK_SUBJECTS = api;
})(typeof window !== "undefined" ? window : this);
