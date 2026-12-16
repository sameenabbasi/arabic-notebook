/* Qisas 1.3 – 1.6 vocab. Loads after data-vocab.js and data-verbinfo.js. Same fields as data-vocab.js. */
(function () {
  window.SOURCES.splice(2, 0,
    { id: "q1.3", name: "Qisas 1.3" }, { id: "q1.4", name: "Qisas 1.4" },
    { id: "q1.5", name: "Qisas 1.5" }, { id: "q1.6", name: "Qisas 1.6" });

  const N = (src, ar, en, pl, extra) => window.VOCAB.push(Object.assign({ ar, en, type: "noun", pl: pl || undefined, src }, extra || {}));
  const A = (src, ar, en, pl, extra) => N(src, ar, en, pl, Object.assign({ type: "adj" }, extra || {}));
  const P = (src, ar, en, note) => window.VOCAB.push({ ar, en, type: "particle", note, src });
  const V = (src, ar, en, pres, masdar, bab, root, info, note) => {
    window.VOCAB.push({ ar, en, type: "verb", pres, masdar, bab, root, note, src });
    window.VERB_INFO[ar.replace(/[ً-ْٰ]/g, "")] = info;
  };

  // ---- 1.3 نَصِيحَةُ إِبْرَاهِيمَ
  N("q1.3", "نَصِيحَةٌ", "advice", "نَصَائِحُ", { root: "ن ص ح" });
  N("q1.3", "وَالِدٌ", "father", "وَالِدَانِ (parents)", { root: "و ل د" });
  N("q1.3", "شَيْءٌ", "thing", "أَشْيَاءُ", { root: "ش ي ء" });
  N("q1.3", "شَرَابٌ", "drink", "أَشْرِبَةٌ", { root: "ش ر ب" });
  N("q1.3", "قَوْمٌ", "people, nation", "أَقْوَامٌ", { root: "ق و م" });
  V("q1.3", "نَصَحَ", "to advise", "يَنْصَحُ", "نُصْحٌ / نَصِيحَةٌ", "ف", "ن ص ح", { tr: "t|q:لِـ" });
  V("q1.3", "غَضِبَ", "to become angry", "يَغْضَبُ", "غَضَبٌ", "س", "غ ض ب", { tr: "i|q:عَلَى" });
  P("q1.3", "يَا", "O … (calling someone)", "Ḥarf nidāʾ.");
  P("q1.3", "إِذَا", "when", "Adverb of time with a condition.");
  P("q1.3", "حِينَئِذٍ", "then, at that time", "Adverb of time.");
  P("q1.3", "أَيّ", "which?", "The only question word whose ending changes.");

  // ---- 1.4 إِبْرَاهِيمُ يَكْسِرُ الْأَصْنَامَ
  N("q1.4", "عِيدٌ", "festival, Eid", "أَعْيَادٌ", { root: "ع و د" });
  A("q1.4", "سَقِيمٌ", "ill, sick", "سُقَمَاءُ", { root: "س ق م" });
  N("q1.4", "فَأْسٌ", "axe", "فُؤُوسٌ", { root: "ف أ س" });
  N("q1.4", "عُنُقٌ", "neck", "أَعْنَاقٌ", { root: "ع ن ق" });
  A("q1.4", "أَكْبَرُ", "bigger, biggest", undefined, { root: "ك ب ر", note: "Ism tafḍīl (pattern أَفْعَلُ), ghayr munṣarif." });
  V("q1.4", "جَاءَ", "to come", "يَجِيءُ", "مَجِيءٌ", "ض", "ج ي ء", { tr: "t|q:إِلَى", irr: "hollow" });
  V("q1.4", "فَرِحَ", "to be happy", "يَفْرَحُ", "فَرَحٌ", "س", "ف ر ح", { tr: "i|q:بِـ" });
  V("q1.4", "خَرَجَ", "to go out", "يَخْرُجُ", "خُرُوجٌ", "ن", "خ ر ج", { tr: "i|q:مِنْ" });
  V("q1.4", "بَقِيَ", "to stay, remain", "يَبْقَى", "بَقَاءٌ", "س", "ب ق ي", { tr: "i", irr: "defective" });
  V("q1.4", "سَكَتَ", "to be silent", "يَسْكُتُ", "سُكُوتٌ", "ن", "س ك ت", { tr: "i" });
  V("q1.4", "نَطَقَ", "to speak, utter", "يَنْطِقُ", "نُطْقٌ", "ض", "ن ط ق", { tr: "i|q:بِـ" });
  V("q1.4", "عَلَّقَ", "to hang (something)", "يُعَلِّقُ", "تَعْلِيقٌ", "II", "ع ل ق", { tr: "t" });
  P("q1.4", "أَلَا", "won't …? / don't …?", "أَ (question) + لَا (not).");

  // ---- 1.5 مَنْ فَعَلَ هٰذَا؟
  N("q1.5", "إِلٰهٌ", "god, deity", "آلِهَةٌ", { root: "أ ل ه" });
  N("q1.5", "فَتًى", "young man", "فِتْيَانٌ", { root: "ف ت ي", note: "Ends in alif, so its endings are implied." });
  V("q1.5", "أَرَادَ", "to want", "يُرِيدُ", "إِرَادَةٌ", "IV", "ر و د", { tr: "t", irr: "hollow" });
  V("q1.5", "تَعَجَّبَ", "to be amazed", "يَتَعَجَّبُ", "تَعَجُّبٌ", "V", "ع ج ب", { tr: "i|q:مِنْ" });
  V("q1.5", "دَهِشَ", "to be shocked, astonished", "يَدْهَشُ", "دَهَشٌ", "س", "د ه ش", { tr: "i" });
  V("q1.5", "تَأَسَّفَ", "to be sorry, regret", "يَتَأَسَّفُ", "تَأَسُّفٌ", "V", "أ س ف", { tr: "q:عَلَى" });
  V("q1.5", "قَدَرَ", "to be able", "يَقْدِرُ", "قُدْرَةٌ", "ض", "ق د ر", { tr: "q:عَلَى" });
  V("q1.5", "مَشَى", "to walk", "يَمْشِي", "مَشْيٌ", "ض", "م ش ي", { tr: "i", irr: "defective" });
  V("q1.5", "تَحَرَّكَ", "to move", "يَتَحَرَّكُ", "تَحَرُّكٌ", "V", "ح ر ك", { tr: "i" });
  V("q1.5", "عَقَلَ", "to understand, use reason", "يَعْقِلُ", "عَقْلٌ", "ض", "ع ق ل", { tr: "t" });
  V("q1.5", "خَجِلَ", "to be ashamed", "يَخْجَلُ", "خَجَلٌ", "س", "خ ج ل", { tr: "i|q:مِنْ" });
  P("q1.5", "أَيْضًا", "also", "Mafʿūl muṭlaq, always manṣūb.");
  P("q1.5", "لِأَنَّ", "because", "لِـ + أَنَّ.");
  P("q1.5", "إِنْ", "if", "Ḥarf sharṭ.");
  P("q1.5", "لٰكِنْ", "but", "Light conjunction, non-governing.");

  // ---- 1.6 نَارٌ بَارِدَةٌ
  N("q1.6", "نَارٌ", "fire", "نِيرَانٌ", { root: "ن و ر", note: "Feminine, even without ة." });
  N("q1.6", "عِقَابٌ", "punishment", undefined, { root: "ع ق ب" });
  N("q1.6", "جَزَاءٌ", "recompense, due", undefined, { root: "ج ز ي" });
  N("q1.6", "جَوَابٌ", "answer", "أَجْوِبَةٌ", { root: "ج و ب" });
  N("q1.6", "بَرْدٌ", "coolness, cold", undefined, { root: "ب ر د" });
  A("q1.6", "مَسْرُورٌ", "happy, pleased", undefined, { root: "س ر ر", note: "Ism mafʿūl." });
  A("q1.6", "سَالِمٌ", "safe, unharmed", undefined, { root: "س ل م", note: "Ism fāʿil." });
  V("q1.6", "اِجْتَمَعَ", "to gather, meet", "يَجْتَمِعُ", "اِجْتِمَاعٌ", "VIII", "ج م ع", { tr: "i" });
  V("q1.6", "أَهَانَ", "to insult, humiliate", "يُهِينُ", "إِهَانَةٌ", "IV", "ه و ن", { tr: "t", irr: "hollow" });
  V("q1.6", "حَرَّقَ", "to burn (completely)", "يُحَرِّقُ", "تَحْرِيقٌ", "II", "ح ر ق", { tr: "t" });
  V("q1.6", "أَوْقَدَ", "to light (a fire)", "يُوقِدُ", "إِيقَادٌ", "IV", "و ق د", { tr: "t", irr: "assimilated" });
  V("q1.6", "أَلْقَى", "to throw", "يُلْقِي", "إِلْقَاءٌ", "IV", "ل ق ي", { tr: "t", irr: "defective" });
  V("q1.6", "تَحَيَّرَ", "to be bewildered", "يَتَحَيَّرُ", "تَحَيُّرٌ", "V", "ح ي ر", { tr: "i" });
  P("q1.6", "هٰكَذَا", "like this, thus", "هَا + كَـ + ذَا.");

  window.IRREGULAR.defective = "Irregular · defective (نَاقِص): the last root letter is و or ي, which changes or drops (بَقِيَ يَبْقَى، مَشَى يَمْشِي، أَلْقَوْا).";
  Object.assign(window.BABS, { "II": "Form II: فَعَّلَ / يُفَعِّلُ", "IV": "Form IV: أَفْعَلَ / يُفْعِلُ", "VIII": "Form VIII: اِفْتَعَلَ / يَفْتَعِلُ" });
})();
