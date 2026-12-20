/* Qisas 1.7 vocab. Loads after data-vocab-qisas2.js. Same fields as data-vocab.js. */
(function () {
  const at = window.SOURCES.findIndex((s) => s.id === "q1.6");
  window.SOURCES.splice(at + 1, 0, { id: "q1.7", name: "Qisas 1.7" });

  const N = (ar, en, pl, extra) => window.VOCAB.push(Object.assign({ ar, en, type: "noun", pl: pl || undefined, src: "q1.7" }, extra || {}));
  const A = (ar, en, pl, extra) => N(ar, en, pl, Object.assign({ type: "adj" }, extra || {}));
  const P = (ar, en, note) => window.VOCAB.push({ ar, en, type: "particle", note, src: "q1.7" });
  const V = (ar, en, pres, masdar, bab, root, info, note) => {
    window.VOCAB.push({ ar, en, type: "verb", pres, masdar, bab, root, note, src: "q1.7" });
    window.VERB_INFO[ar.replace(/[ً-ْٰ]/g, "")] = info;
  };

  N("رَبٌّ", "lord", "أَرْبَابٌ", { root: "ر ب ب" });
  N("كَوْكَبٌ", "star, planet", "كَوَاكِبُ", { root: "ك و ك ب", note: "A 4-letter root." });
  N("لَيْلَةٌ", "night (one night)", "لَيَالٍ", { root: "ل ي ل", note: "ذَاتَ لَيْلَةٍ = one night." });
  N("لَيْلٌ", "night (night-time)", undefined, { root: "ل ي ل" });
  N("قَمَرٌ", "moon", "أَقْمَارٌ", { root: "ق م ر" });
  N("شَمْسٌ", "sun", "شُمُوسٌ", { root: "ش م س", note: "Feminine, even without ة." });
  N("صُبْحٌ", "morning, dawn", undefined, { root: "ص ب ح" });
  N("غَيْمٌ", "clouds", "غُيُومٌ", { root: "غ ي م" });
  A("حَيٌّ", "living, alive", "أَحْيَاءٌ", { root: "ح ي ي" });
  A("بَاقٍ", "everlasting, remaining", undefined, { root: "ب ق ي", note: "Ism manqūṣ: بَاقٍ (no ي) with tanwīn, الْبَاقِي with ال." });
  A("قَوِيٌّ", "strong", "أَقْوِيَاءُ", { root: "ق و ي" });
  A("ضَعِيفٌ", "weak", "ضُعَفَاءُ", { root: "ض ع ف" });
  V("رَأَى", "to see", "يَرَى", "رُؤْيَةٌ", "ف", "ر ء ي", { tr: "t", irr: "defective" }, "Very irregular: the hamza drops in the present.");
  V("غَابَ", "to set, disappear, be absent", "يَغِيبُ", "غِيَابٌ", "ض", "غ ي ب", { tr: "i", irr: "hollow" });
  V("طَلَعَ", "to rise (sun)", "يَطْلُعُ", "طُلُوعٌ", "ن", "ط ل ع", { tr: "i" });
  V("مَاتَ", "to die", "يَمُوتُ", "مَوْتٌ", "ن", "م و ت", { tr: "i", irr: "hollow" });
  V("غَلَبَ", "to overpower, defeat", "يَغْلِبُ", "غَلَبَةٌ", "ض", "غ ل ب", { tr: "t" });
  V("نَصَرَ", "to help, support", "يَنْصُرُ", "نَصْرٌ", "ن", "ن ص ر", { tr: "t" });
  P("لَمَّا", "when (in the past)", "Links two past events: when X happened, Y happened.");
  P("لَيْسَ", "is not", "A sister of kāna (a past-form verb with present meaning).");
  P("لَا!", "no!", "Answer particle.");
})();
