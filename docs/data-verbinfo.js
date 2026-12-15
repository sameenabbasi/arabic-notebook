/* Extra verb info, keyed by the past tense without vowels.
   tr: "t" transitive (takes a mafʿūl bihi directly) · "t2" takes two objects · "i" intransitive
       "q:X" quasi-transitive: reaches its object through the preposition X · "naqis" incomplete verb (kāna)
       "t|q:X" transitive, and also used with X.
   irr: why the verb is irregular (weak or hamzated letters change its forms). */
window.VERB_INFO = {
  // Qisas
  "كثر": { tr: "i" }, "باع": { tr: "t", irr: "hollow" }, "كسر": { tr: "t" }, "سجد": { tr: "q:لِـ" }, "عبد": { tr: "t" },
  "كان": { tr: "naqis", irr: "hollow" }, "تكلم": { tr: "i|q:مَعَ / عَنْ" }, "ضر": { tr: "t", irr: "doubled" }, "نفع": { tr: "t" },
  "رشد": { tr: "i" }, "دفع": { tr: "t" }, "سأل": { tr: "t2", irr: "hamza" }, "رأى": { tr: "t", irr: "raa" }, "عرف": { tr: "t" },
  "سمع": { tr: "t" }, "جلس": { tr: "i|q:عَلَى" }, "أكل": { tr: "t", irr: "akhadha" }, "منع": { tr: "t" }, "قال": { tr: "t", irr: "hollow" },
  // Ten Lessons
  "كتب": { tr: "t" }, "قرأ": { tr: "t", irr: "hamza" }, "وجد": { tr: "t", irr: "assimilated" }, "طبخ": { tr: "t" }, "قطع": { tr: "t" },
  "ملأ": { tr: "t", irr: "hamza" }, "طلب": { tr: "t" }, "صنع": { tr: "t" }, "أخذ": { tr: "t", irr: "akhadha" }, "هرب": { tr: "q:مِنْ" },
  "ذهب": { tr: "q:إِلَى" }, "فتح": { tr: "t" }, "ضرب": { tr: "t" }, "دخل": { tr: "t" }, "وضع": { tr: "t", irr: "assimilated" },
  "نصر": { tr: "t" }, "وصل": { tr: "q:إِلَى", irr: "assimilated" }, "رجع": { tr: "q:إِلَى" }, "ذبح": { tr: "t" }, "ظلم": { tr: "t" },
  "حبس": { tr: "t" }, "هزم": { tr: "t" }, "خرق": { tr: "t" }, "خدع": { tr: "t" }, "ربح": { tr: "t" }, "جعل": { tr: "t2" },
  "فهم": { tr: "t" }, "ذكر": { tr: "t" }, "نظر": { tr: "q:إِلَى" }, "نقض": { tr: "t" }, "فرق": { tr: "t|q:بَيْنَ" }, "خلق": { tr: "t" },
  "كفر": { tr: "q:بِـ" }, "قتل": { tr: "t" }, "حلب": { tr: "t" }, "وقع": { tr: "i", irr: "assimilated" }, "كتب على": { tr: "q:عَلَى" },
  "ركب": { tr: "t" }, "سقط": { tr: "i" }, "رفع": { tr: "t" }, "لعب": { tr: "i|q:بِـ" }, "رزق": { tr: "t2" }, "ختم": { tr: "q:عَلَى" },
  "ترك": { tr: "t" }, "خطف": { tr: "t" }, "عرض": { tr: "t|q:عَلَى" }, "عمل": { tr: "t" }, "عمه": { tr: "i" }, "علم": { tr: "t" },
  "شعر": { tr: "q:بِـ" }, "لبس": { tr: "t" }, "حزن": { tr: "i|q:عَلَى" }, "شرب": { tr: "t" }, "غسل": { tr: "t" }, "ضحك": { tr: "i|q:مِنْ" },
  "سخط": { tr: "q:عَلَى" }, "أمر": { tr: "t|q:بِـ", irr: "akhadha" }, "كتم": { tr: "t" }, "صبغ": { tr: "t" }, "بعث": { tr: "t" },
  "جس": { tr: "t", irr: "doubled" }, "بدأ": { tr: "t|q:بِـ", irr: "hamza" }, "بحث": { tr: "q:عَنْ" }, "قبل": { tr: "t" }, "حذر": { tr: "t|q:مِنْ" },
  "قرب": { tr: "t" }, "هزأ": { tr: "q:بِـ", irr: "hamza" }, "فعل": { tr: "t" }, "درس": { tr: "t" }, "غفر": { tr: "t|q:لِـ" }
};

window.IRREGULAR = {
  hollow: "Irregular · hollow (أَجْوَف): the middle root letter is و or ي, so it turns into an alif or drops (قَالَ، يَقُولُ، قُلْ).",
  assimilated: "Irregular · assimilated (مِثَال): the first root letter is و, which drops in the present (وَجَدَ → يَجِدُ).",
  doubled: "Irregular · doubled (مُضَاعَف): the 2nd and 3rd root letters are the same and merge with a shadda (ضَرَّ → يَضُرُّ).",
  hamza: "Hamzated (مَهْمُوز): one root letter is a hamza. Its spelling seat changes (سَأَلَ، يَسْأَلُ).",
  akhadha: "Irregular command: the hamza drops in the command (خُذْ، كُلْ، مُرْ).",
  raa: "Very irregular: the hamza drops in the present (يَرَى) and the last letter is weak (ى)."
};

window.TRANS = {
  t: "Transitive (مُتَعَدٍّ): takes a mafʿūl bihi directly.",
  t2: "Transitive with two objects: takes two mafʿūl bihi.",
  i: "Intransitive (لَازِم): no mafʿūl bihi.",
  naqis: "Incomplete verb (فِعْلٌ نَاقِص): takes an ism and a khabar, not a mafʿūl.",
  q: "Quasi-transitive: reaches its object through a preposition: "
};
