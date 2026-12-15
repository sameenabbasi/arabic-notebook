/* Vocabulary. type: noun | adj | verb | particle | pronoun
   Nouns: pl = plural. Verbs: pres = present, masdar = source noun, bab = the verb's bāb letter
   as used in class (ن ض ف س ك ح) or the form number. src = where it was covered. */
window.SOURCES = [
  { id: "q1.1", name: "Qisas 1.1" },
  { id: "q1.2", name: "Qisas 1.2" },
  { id: "ten", name: "Ten Lessons" }
];

window.VOCAB = [
  // ---- Qisas 1.1: nouns & adjectives
  { ar: "صَنَمٌ", en: "idol", type: "noun", pl: "أَصْنَامٌ", root: "ص ن م", src: "q1.1" },
  { ar: "كَثِيرٌ", en: "many, a lot", type: "adj", fem: "كَثِيرَةٌ", root: "ك ث ر", src: "q1.1" },
  { ar: "قَرْيَةٌ", en: "village", type: "noun", pl: "قُرًى", root: "ق ر ي", src: "q1.1" },
  { ar: "مَشْهُورٌ", en: "famous", type: "adj", root: "ش ه ر", note: "Ism mafʿūl of شَهَرَ (‘made known’).", src: "q1.1" },
  { ar: "يَوْمٌ", en: "day", type: "noun", pl: "أَيَّامٌ", root: "ي و م", src: "q1.1" },
  { ar: "رَجُلٌ", en: "man", type: "noun", pl: "رِجَالٌ", root: "ر ج ل", src: "q1.1" },
  { ar: "اسْمٌ", en: "name", type: "noun", pl: "أَسْمَاءٌ", root: "س م و", src: "q1.1" },
  { ar: "بَيْتٌ", en: "house", type: "noun", pl: "بُيُوتٌ", root: "ب ي ت", src: "q1.1" },
  { ar: "كَبِيرٌ", en: "big", type: "adj", pl: "كِبَارٌ", root: "ك ب ر", src: "q1.1" },
  { ar: "النَّاسُ", en: "people", type: "noun", note: "A plural in meaning. Singular: إِنْسَانٌ.", src: "q1.1" },
  { ar: "بَائِعٌ", en: "seller", type: "noun", pl: "بَاعَةٌ", root: "ب ي ع", note: "Ism fāʿil of بَاعَ.", src: "q1.1" },
  { ar: "قَبْلَ", en: "before", type: "particle", note: "Adverb of time (ẓarf). Always a muḍāf.", src: "q1.1" },
  { ar: "جِدًّا", en: "very", type: "particle", note: "Mafʿūl muṭlaq, always manṣūb.", src: "q1.1" },
  // ---- Qisas 1.1: verbs
  { ar: "كَثُرَ", en: "to be many", type: "verb", pres: "يَكْثُرُ", masdar: "كَثْرَةٌ", bab: "ك", root: "ك ث ر", src: "q1.1" },
  { ar: "بَاعَ", en: "to sell", type: "verb", pres: "يَبِيعُ", masdar: "بَيْعٌ", bab: "ض", root: "ب ي ع", src: "q1.1" },
  { ar: "كَسَرَ", en: "to break", type: "verb", pres: "يَكْسِرُ", masdar: "كَسْرٌ", bab: "ض", root: "ك س ر", src: "q1.1" },
  { ar: "سَجَدَ", en: "to prostrate", type: "verb", pres: "يَسْجُدُ", masdar: "سُجُودٌ", bab: "ن", root: "س ج د", note: "Lāzim: takes لِـ (يَسْجُدُ لِـ).", src: "q1.1" },
  { ar: "عَبَدَ", en: "to worship", type: "verb", pres: "يَعْبُدُ", masdar: "عِبَادَةٌ", bab: "ن", root: "ع ب د", note: "Mutaʿaddī: takes a direct object.", src: "q1.1" },
  { ar: "كَانَ", en: "was / to be", type: "verb", pres: "يَكُونُ", masdar: "كَوْنٌ", bab: "ن", root: "ك و ن", note: "Fiʿl nāqiṣ: ism marfūʿ + khabar manṣūb.", src: "q1.1" },
  // ---- Qisas 1.1: question words, demonstratives, particles
  { ar: "مَنْ", en: "who?", type: "particle", note: "Ism istifhām (mabnī).", src: "q1.1" },
  { ar: "مَا", en: "what?", type: "particle", note: "Ism istifhām. (Also negates the past: مَا نَصَرَ.)", src: "q1.1" },
  { ar: "مَتَى", en: "when?", type: "particle", note: "Ism istifhām.", src: "q1.1" },
  { ar: "أَيْنَ", en: "where?", type: "particle", note: "Ism istifhām.", src: "q1.1" },
  { ar: "كَمْ", en: "how many / how much?", type: "particle", note: "Ism istifhām.", src: "q1.1" },
  { ar: "كَيْفَ", en: "how?", type: "particle", note: "Ism istifhām.", src: "q1.1" },
  { ar: "هٰذَا", en: "this (m.)", type: "pronoun", fem: "هٰذِهِ", note: "Ism ishāra (near). Dual هٰذَانِ / هٰذَيْنِ, plural هٰؤُلَاءِ.", src: "q1.1" },
  { ar: "هٰذِهِ", en: "this (f.)", type: "pronoun", note: "Ism ishāra (near). Dual هَاتَانِ / هَاتَيْنِ.", src: "q1.1" },
  { ar: "هٰؤُلَاءِ", en: "these (plural)", type: "pronoun", src: "q1.1" },
  { ar: "ذٰلِكَ", en: "that (m.)", type: "pronoun", fem: "تِلْكَ", note: "Ism ishāra (far). Dual ذَانِكَ / ذَيْنِكَ.", src: "q1.1" },
  { ar: "تِلْكَ", en: "that (f.)", type: "pronoun", note: "Ism ishāra (far). Dual تَانِكَ / تَيْنِكَ.", src: "q1.1" },
  { ar: "أُولٰئِكَ", en: "those (plural)", type: "pronoun", src: "q1.1" },
  { ar: "فِي", en: "in", type: "particle", note: "Ḥarf jarr.", src: "q1.1" },
  { ar: "لِـ", en: "to, for", type: "particle", note: "Ḥarf jarr. Becomes لَـ before pronouns (لَهُ).", src: "q1.1" },
  { ar: "وَ", en: "and", type: "particle", note: "Wāw istināf or wāw ʿaṭf.", src: "q1.1" },
  // ---- Qisas 1.2: nouns & adjectives
  { ar: "رَشِيدٌ", en: "rightly guided", type: "adj", root: "ر ش د", src: "q1.2" },
  { ar: "ذُبَابٌ", en: "flies", type: "noun", note: "Collective noun, treated as masculine singular. One fly: ذُبَابَةٌ.", root: "ذ ب ب", src: "q1.2" },
  { ar: "فَأْرٌ", en: "mouse", type: "noun", pl: "فِئْرَانٌ", root: "ف أ ر", src: "q1.2" },
  { ar: "وَلَدٌ", en: "boy, son", type: "noun", pl: "أَوْلَادٌ", root: "و ل د", src: "q1.2" },
  { ar: "حَجَرٌ", en: "stone", type: "noun", pl: "حِجَارَةٌ", root: "ح ج ر", src: "q1.2" },
  { ar: "طَعَامٌ", en: "food", type: "noun", pl: "أَطْعِمَةٌ", root: "ط ع م", src: "q1.2" },
  { ar: "نَفْسٌ", en: "self, soul", type: "noun", pl: "أَنْفُسٌ", root: "ن ف س", src: "q1.2" },
  { ar: "لِمَاذَا", en: "why?", type: "particle", note: "لِـ + مَاذَا, ‘for what?’", src: "q1.2" },
  { ar: "عَلَى", en: "on, upon", type: "particle", note: "Ḥarf jarr.", src: "q1.2" },
  { ar: "فَـ", en: "and so, and then", type: "particle", note: "Ḥarf ʿaṭf.", src: "q1.2" },
  { ar: "لَا", en: "not (present)", type: "particle", note: "Negates the present tense: لَا يَنْصُرُ.", src: "q1.2" },
  { ar: "أَنَّ", en: "that", type: "particle", note: "Sister of inna: ism manṣūb, khabar marfūʿ.", src: "q1.2" },
  { ar: "إِنَّ", en: "indeed", type: "particle", note: "Ism manṣūb, khabar marfūʿ.", src: "q1.2" },
  { ar: "كَأَنَّ", en: "as though", type: "particle", note: "Sister of inna.", src: "q1.2" },
  { ar: "لَيْتَ", en: "if only", type: "particle", note: "Sister of inna.", src: "q1.2" },
  { ar: "لٰكِنَّ", en: "but, however", type: "particle", note: "Sister of inna.", src: "q1.2" },
  { ar: "لَعَلَّ", en: "perhaps, hopefully", type: "particle", note: "Sister of inna.", src: "q1.2" },
  { ar: "ثُمَّ", en: "then (after a gap)", type: "particle", note: "Ḥarf ʿaṭf.", src: "q1.2" },
  { ar: "بَلْ", en: "rather", type: "particle", note: "Ḥarf ʿaṭf.", src: "q1.2" },
  { ar: "أَوْ", en: "or", type: "particle", note: "Ḥarf ʿaṭf.", src: "q1.2" },
  { ar: "أَمْ", en: "or (in questions)", type: "particle", note: "Ḥarf ʿaṭf.", src: "q1.2" },
  { ar: "لٰكِنْ", en: "but", type: "particle", note: "Ḥarf ʿaṭf (light form, non-governing).", src: "q1.2" },
  // ---- Qisas 1.2: verbs
  { ar: "تَكَلَّمَ", en: "to speak", type: "verb", pres: "يَتَكَلَّمُ", masdar: "تَكَلُّمٌ", bab: "V", root: "ك ل م", src: "q1.2" },
  { ar: "ضَرَّ", en: "to harm", type: "verb", pres: "يَضُرُّ", masdar: "ضَرٌّ / ضُرٌّ", bab: "ن", root: "ض ر ر", note: "Doubled verb.", src: "q1.2" },
  { ar: "نَفَعَ", en: "to benefit, be useful", type: "verb", pres: "يَنْفَعُ", masdar: "نَفْعٌ", bab: "ف", root: "ن ف ع", src: "q1.2" },
  { ar: "رَشَدَ", en: "to be rightly guided", type: "verb", pres: "يَرْشُدُ", masdar: "رُشْدٌ", bab: "ن", root: "ر ش د", src: "q1.2" },
  { ar: "دَفَعَ", en: "to push", type: "verb", pres: "يَدْفَعُ", masdar: "دَفْعٌ", bab: "ف", root: "د ف ع", src: "q1.2" },
  { ar: "سَأَلَ", en: "to ask", type: "verb", pres: "يَسْأَلُ", masdar: "سُؤَالٌ", bab: "ف", root: "س أ ل", note: "Can take two objects.", src: "q1.2" },
  { ar: "رَأَى", en: "to see", type: "verb", pres: "يَرَى", masdar: "رُؤْيَةٌ", bab: "ف", root: "ر أ ي", src: "q1.2" },
  { ar: "عَرَفَ", en: "to know, recognise", type: "verb", pres: "يَعْرِفُ", masdar: "مَعْرِفَةٌ", bab: "ض", root: "ع ر ف", src: "q1.2" },
  { ar: "سَمِعَ", en: "to hear", type: "verb", pres: "يَسْمَعُ", masdar: "سَمْعٌ", bab: "س", root: "س م ع", src: "q1.2" },
  { ar: "جَلَسَ", en: "to sit", type: "verb", pres: "يَجْلِسُ", masdar: "جُلُوسٌ", bab: "ض", root: "ج ل س", src: "q1.2" },
  { ar: "أَكَلَ", en: "to eat", type: "verb", pres: "يَأْكُلُ", masdar: "أَكْلٌ", bab: "ن", root: "أ ك ل", src: "q1.2" },
  { ar: "مَنَعَ", en: "to prevent, stop", type: "verb", pres: "يَمْنَعُ", masdar: "مَنْعٌ", bab: "ف", root: "م ن ع", src: "q1.2" },
  { ar: "قَالَ", en: "to say", type: "verb", pres: "يَقُولُ", masdar: "قَوْلٌ", bab: "ن", root: "ق و ل", note: "Hollow verb. Command: قُلْ.", src: "q1.2" }
];

window.BABS = {
  "ن": "فَعَلَ / يَفْعُلُ (like نَصَرَ)",
  "ض": "فَعَلَ / يَفْعِلُ (like ضَرَبَ)",
  "ف": "فَعَلَ / يَفْعَلُ (like فَتَحَ)",
  "س": "فَعِلَ / يَفْعَلُ (like سَمِعَ)",
  "ك": "فَعُلَ / يَفْعُلُ (like كَرُمَ)",
  "ح": "فَعِلَ / يَفْعِلُ (like حَسِبَ)",
  "V": "Form V: تَفَعَّلَ / يَتَفَعَّلُ"
};
