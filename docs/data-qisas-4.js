/* Qisas an-Nabiyyin 1.7 (مَنْ رَبِّي؟). Same format as data-qisas.js.
   Also: new labels (ṣilah, lammā, laysa…) and TAALLUQ, which says which word each
   jārr + majrūr / ẓarf hangs on (its mutaʿallaq bihi). */
(function () {
  Object.assign(window.LABELS, {
    "silah": { t: "ṣilah", a: "صِلَةُ المَوْصُول", c: "phrase", r: "silah", d: "The clause that completes a mawṣūl (الَّذِي… or أَنْ). The two together fill one slot in the sentence." },
    "ism-mawsul": { t: "ism mawṣūl", s: "mawṣūl", a: "اسْمٌ مَوْصُول", c: "phrase", r: "silah", d: "‘Who / which / that’: الَّذِي، الَّتِي، الَّذِينَ، مَنْ، مَا. It needs a ṣilah after it." },
    "lamma": { t: "lammā (when)", s: "lammā", a: "لَمَّا", c: "acc", r: "shart", d: "‘When…’: links two past events. The first sentence is the condition, the second is its answer." },
    "jawab-shart": { t: "answer (jawāb)", s: "jawāb", a: "جَوَابُ الشَّرْط", c: "particle", r: "shart", d: "The ‘then…’ part that answers the condition." },
    "la-jawab": { t: "lā (no!)", s: "lā (no!)", a: "لَا · حَرْفُ جَوَاب", c: "particle", r: "negation", d: "‘No!’: an answer particle. It stands on its own and changes nothing." },
    "fil-laysa": { t: "laysa (is not)", s: "laysa", a: "لَيْسَ", c: "kana", r: "kana", d: "‘Is not’: a sister of kāna. Its ism is marfūʿ and its khabar manṣūb." },
    "ism-laysa": { t: "ism of laysa (hidden)", s: "ism laysa", a: "اسْمُ لَيْسَ (مُسْتَتِر)", c: "kana", r: "kana", d: "Laysa's ism. Here it's a hidden هُوَ." },
    "khabar-laysa": { t: "khabar of laysa", s: "khabar laysa", a: "خَبَرُ لَيْسَ", c: "kana", r: "kana", d: "In the place of naṣb. With an extra بِ it looks majrūr, but its job is still the khabar." },
    "ba-zaida": { t: "extra bāʾ", s: "bāʾ zāʾida", a: "البَاءُ الزَّائِدَة", c: "jarr", r: "kana", d: "An extra بِ after لَيْسَ, for emphasis (‘not my lord at all’). It makes the next word majrūr but doesn't change its job." }
  });
  // The jārr + majrūr is the mutaʿalliq; the word it hangs on is the mutaʿallaq bihi.
  Object.assign(window.LABELS.mutaalliq, { t: "jārr & majrūr (mutaʿalliq)", d: "A prepositional phrase (shibh jumla). It is a mutaʿalliq: it must hang on a verb or verb-like word, its mutaʿallaq bihi." });
  window.LABELS.tawkid.r = "tawkid";

  const R = (stem, end, rule, note) => `${stem}[${end}|${rule}|${note}]`;
  const ibrU = (p) => R("إِبْرَاهِي", "مُ", "munsarif", "Single ḍamma, no tanwīn: إِبْرَاهِيم is ghayr munṣarif.") + (p || "");
  const and = { a: "وَ", g: "and", i: "Wāw istināf." };
  const andA = { a: "وَ", g: "and", i: "Wāw ʿaṭf." };
  const fa = { a: "فَ", g: "so", i: "Fāʾ ʿaṭf." };
  const hu = (x) => ({ a: "هُوَ", g: x || "(he)", imp: 1, i: "Hidden fāʿil." });
  const qala = (j) => ({ a: R("قَا", "لَ", "murab-mabni", "Fatḥa: a past verb is mabnī on fatḥa."), g: "said", j: j ? 1 : 0, i: "Fiʿl māḍī." });
  const hadha = { a: "هٰذَا", g: "this", i: "Ism ishāra, mubtadaʾ (mabnī)." };
  const rabbi = (p) => [{ a: R("رَ", "بِّ", "irab", "Kasra to suit the ي (‘my’). The ḍamma of rafʿ is still there, just implied (muqaddar)."), g: "lord", j: 1, i: "Muḍāf." }, { a: "ي" + (p || ""), g: "my", j: 1, i: "Attached pronoun ‘my’: muḍāf ilayh." }];
  const lamma = { a: "لَمَّا", g: "when", j: 1, i: "Ẓarf of time with a condition-like meaning (‘when’)." };
  const no = { a: "لَا!", g: "no!", i: "Ḥarf jawāb (answer particle)." };
  const laysa = [hadha, { a: "لَيْسَ", g: "is not", i: "Fiʿl māḍī nāqiṣ, a sister of kāna." }, { a: "هُوَ", g: "(it)", imp: 1, i: "Hidden ism of laysa." },
    { a: "[بِ|kana|An extra bāʾ (zāʾida) after لَيْسَ, for emphasis: ‘not my lord at all’. It makes the word majrūr, but the job is still khabar of laysa.]", g: "(at all)", i: "Ḥarf jarr zāʾid." }];
  const laysaS = (o) => [[o,o,"mubtada"],[o+1,o+1,"fil-laysa"],[o+2,o+2,"ism-laysa"],[o+3,o+3,"ba-zaida"],[o+4,o+5,"majrur","رَبِّي = رَبّ + ي (‘my lord’): an iḍāfa, majrūr by the extra بِ."],[o+3,o+5,"khabar-laysa"],[o+1,o+5,"khabar","The laysa sentence is the khabar of هٰذَا."]];
  const allahA = R("اللّٰ", "هَ", "inna", "Fatḥa: the ism of inna is manṣūb.");
  const la = { a: "لَا", g: "not", i: "Lā nāfiya, non-governing." };
  const pres = (stem, end, p) => R(stem, end, "mudari", "Ḍamma: a present verb is marfūʿ.") + (p || "");
  const ni = { a: "[نِ|muttasil|Nūn al-wiqāya (the ‘protecting’ nūn): it sits between the verb and ي (‘me’) so the verb keeps its own ending.]ي", g: "me", j: 1, i: "ـنِي = ‘me’: mafʿūl bihi (attached pronoun)." };
  const weak = (word, note) => ({ a: R("ضَعِي", word, "jumla-ismiyya", note), g: "weak", i: "Khabar." });

  const S17 = {
   id: "1.7", title: { ar: "مَنْ رَبِّي؟", en: "Who is my Lord?" },
   head: { id: "1.7.0", status: "ai", en: "Who is my Lord?",
     t: [{ a: "مَنْ", g: "who", i: "Ism istifhām, mubtadaʾ (mabnī)." }, ...rabbi("؟")],
     s: [[0,0,"mubtada","مَنْ (‘who’) is the mubtadaʾ. Question words always come first."],[1,1,"mudaf"],[2,2,"mudaf-ilayh"],[1,2,"khabar"]] },
   lines: [
    { id: "1.7.1", status: "ai", en: "And one night, Ibrahim saw a star and said: “This is my lord.”",
      note: "This is in al-Anʿām 6:76–79. Ibrahim says it to make his people think. He shows them that something which sets can't be a lord.",
      t: [and, { a: R("ذَا", "تَ", "maful-fihi", "Fatḥa: ذَاتَ لَيْلَةٍ (‘one night’) is a mafʿūl fīhi, manṣūb. It's a muḍāf, so no tanwīn."), g: "one (of)", j: 1, i: "Mafʿūl fīhi (time), muḍāf." },
        { a: R("لَيْلَ", "ةٍ", "idafa", "Kasratān: muḍāf ilayh, majrūr."), g: "night", i: "Muḍāf ilayh." },
        { a: "رَأَى", g: "saw", i: "Fiʿl māḍī. It ends in alif, so its fatḥa is implied." }, { a: ibrU(), g: "Ibrahim", i: "Fāʿil." },
        { a: R("كَوْكَبً", "ا", "maful-bihi", "Tanwīn fatḥ: mafʿūl bihi.") + "،", g: "a star", i: "Mafʿūl bihi." },
        fa, qala(1), hu(), hadha, ...rabbi(".")],
      s: [[0,0,"waw-istinaf"],[1,1,"mudaf"],[2,2,"mudaf-ilayh"],[1,2,"maful-fihi","‘One night’: a time phrase, so it's a mafʿūl fīhi. It hangs on رَأَى."],[3,3,"fil-madi"],[4,4,"fail"],[5,5,"maful-bihi"],[6,6,"fa-atf"],[7,7,"fil-madi"],[8,8,"fail-hidden"],[9,9,"mubtada"],[10,10,"mudaf"],[11,11,"mudaf-ilayh"],[10,11,"khabar"],[9,11,"maqul-qawl"],[6,11,"matuf"]] },
    { id: "1.7.2", status: "ai", en: "And when the star set, Ibrahim said: “No! This is not my lord!”",
      t: [and, lamma, { a: "غَابَ", g: "set", i: "Fiʿl māḍī (hollow verb)." }, { a: R("الْكَوْكَ", "بُ", "jumla-filiyya", "Ḍamma: the fāʿil is marfūʿ.") + "،", g: "the star", i: "Fāʿil." },
        qala(), { a: ibrU(":"), g: "Ibrahim", i: "Fāʿil." }, no, ...laysa, ...rabbi("!")],
      s: [[0,0,"waw-istinaf"],[1,1,"lamma"],[2,2,"fil-madi"],[3,3,"fail"],[2,3,"shart"],[4,4,"fil-madi"],[5,5,"fail"],[6,6,"la-jawab"],...laysaS(7),[6,12,"maqul-qawl"],[4,12,"jawab-shart","The answer to لَمَّا: when the star set, (then) he said…"]] },
    { id: "1.7.3", status: "ai", en: "And Ibrahim saw the moon and said: “This is my lord.”",
      t: [and, { a: "رَأَى", g: "saw", j: 1, i: "Fiʿl māḍī." }, { a: ibrU(), g: "Ibrahim", i: "Fāʿil." }, { a: R("الْقَمَ", "رَ", "maful-bihi", "Fatḥa: mafʿūl bihi."), g: "the moon", i: "Mafʿūl bihi." },
        fa, qala(1), hu(), hadha, ...rabbi(".")],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-madi"],[2,2,"fail"],[3,3,"maful-bihi"],[4,4,"fa-atf"],[5,5,"fil-madi"],[6,6,"fail-hidden"],[7,7,"mubtada"],[8,8,"mudaf"],[9,9,"mudaf-ilayh"],[8,9,"khabar"],[7,9,"maqul-qawl"],[4,9,"matuf"]] },
    { id: "1.7.4", status: "ai", en: "And when the moon set, Ibrahim said: “No! This is not my lord!”",
      t: [and, lamma, { a: "غَابَ", g: "set", i: "Fiʿl māḍī." }, { a: R("الْقَمَ", "رُ", "jumla-filiyya", "Ḍamma: the fāʿil is marfūʿ."), g: "the moon", i: "Fāʿil." },
        qala(), { a: ibrU(":"), g: "Ibrahim", i: "Fāʿil." }, no, ...laysa, ...rabbi("!")],
      s: [[0,0,"waw-istinaf"],[1,1,"lamma"],[2,2,"fil-madi"],[3,3,"fail"],[2,3,"shart"],[4,4,"fil-madi"],[5,5,"fail"],[6,6,"la-jawab"],...laysaS(7),[6,12,"maqul-qawl"],[4,12,"jawab-shart"]] },
    { id: "1.7.5", status: "ai", en: "And the sun rose, and Ibrahim said: “This is my lord; this is bigger!” (al-Anʿām 6:78)",
      note: "Why هٰذَا (masculine) for the sun, which is feminine? He means ‘this (lord)’, and رَبّ is masculine.",
      t: [and, { a: "طَلَعَ[تِ|hamzat-wasl|The تْ of ‘she’ takes a kasra here: the ال after it is silent, and two sukūns can't meet.]", g: "rose", j: 1, i: "Fiʿl māḍī (feminine)." },
        { a: R("الشَّمْ", "سُ", "gender", "Ḍamma: fāʿil. شَمْس (sun) is feminine without ة, so the verb is طَلَعَتْ.") + "،", g: "the sun", i: "Fāʿil." },
        fa, qala(1), { a: ibrU(":"), g: "Ibrahim", i: "Fāʿil." },
        { a: "﴿هٰذَا", g: "this", i: "Mubtadaʾ." }, ...rabbi(), hadha, { a: R("أَكْبَ", "رُ", "ism-tafdil", "Single ḍamma, no tanwīn: أَكْبَرُ (‘bigger’) is an ism tafḍīl, ghayr munṣarif.") + "﴾", g: "bigger", i: "Khabar." }],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-madi","طَلَعَتْ is feminine because الشَّمْس is a feminine noun."],[2,2,"fail"],[3,3,"fa-atf"],[4,4,"fil-madi"],[5,5,"fail"],[6,6,"mubtada"],[7,7,"mudaf"],[8,8,"mudaf-ilayh"],[7,8,"khabar"],[9,9,"mubtada"],[10,10,"khabar","أَكْبَرُ = ‘bigger’ (than the star and the moon)."],[6,10,"maqul-qawl"],[3,10,"matuf"]] },
    { id: "1.7.6", status: "ai", en: "And when the sun set into the night, Ibrahim said: “No! This is not my lord.”",
      t: [and, lamma, { a: "غَابَ[تِ|hamzat-wasl|Kasra on the تْ of ‘she’, to avoid two sukūns before ال.]", g: "set", i: "Fiʿl māḍī (feminine)." }, { a: R("الشَّمْ", "سُ", "jumla-filiyya", "Ḍamma: the fāʿil is marfūʿ."), g: "the sun", i: "Fāʿil." },
        { a: "فِي", g: "in", i: "Ḥarf jarr." }, { a: R("اللَّيْ", "لِ", "huruf-jarr", "Kasra: majrūr after فِي."), g: "the night", i: "Majrūr." },
        qala(), { a: ibrU(":"), g: "Ibrahim", i: "Fāʿil." }, no, ...laysa, ...rabbi(".")],
      s: [[0,0,"waw-istinaf"],[1,1,"lamma"],[2,2,"fil-madi"],[3,3,"fail"],[4,4,"harf-jarr"],[5,5,"majrur"],[4,5,"mutaalliq"],[2,5,"shart"],[6,6,"fil-madi"],[7,7,"fail"],[8,8,"la-jawab"],...laysaS(9),[8,14,"maqul-qawl"],[6,14,"jawab-shart"]] },
    { id: "1.7.7", status: "ai", en: "Indeed, Allah is Ever-Living and does not die.",
      t: [{ a: "إِنَّ", g: "indeed", i: "Ḥarf mushabbah bil-fiʿl." }, { a: allahA, g: "Allah", i: "Ism of inna." },
        { a: R("حَ", "يٌّ", "inna", "Ḍammatān: the khabar of inna is marfūʿ."), g: "living", i: "Khabar of inna." }, la, { a: pres("يَمُو", "تُ", "."), g: "dies", j: 1, i: "Fiʿl muḍāriʿ (hollow verb)." }, hu("(He)")],
      s: [[0,0,"harf-inna"],[1,1,"ism-inna"],[2,2,"mawsuf"],[3,3,"la-nafiya"],[4,4,"fil-mudari"],[5,5,"fail-hidden"],[3,5,"sifa","A sentence after an indefinite noun describes it: ‘living, (One who) does not die’."],[2,5,"khabar-inna"]] },
    { id: "1.7.8", status: "ai", en: "Indeed, Allah is Everlasting and does not disappear.",
      t: [{ a: "إِنَّ", g: "indeed", i: "Ḥarf mushabbah bil-fiʿl." }, { a: allahA, g: "Allah", i: "Ism of inna." },
        { a: R("بَا", "قٍ", "irab", "Looks majrūr, but it's marfūʿ! بَاقٍ was بَاقِيٌ: the ي drops and the ḍamma is implied. A noun like this is an ism manqūṣ."), g: "everlasting", i: "Khabar of inna (ism manqūṣ)." },
        la, { a: pres("يَغِي", "بُ", "."), g: "disappears", j: 1, i: "Fiʿl muḍāriʿ (hollow verb)." }, hu("(He)")],
      s: [[0,0,"harf-inna"],[1,1,"ism-inna"],[2,2,"mawsuf"],[3,3,"la-nafiya"],[4,4,"fil-mudari"],[5,5,"fail-hidden"],[3,5,"sifa"],[2,5,"khabar-inna"]] },
    { id: "1.7.9", status: "ai", en: "Indeed, Allah is Strong; nothing overpowers Him.",
      t: [{ a: "إِنَّ", g: "indeed", i: "Ḥarf mushabbah bil-fiʿl." }, { a: allahA, g: "Allah", i: "Ism of inna." },
        { a: R("قَوِ", "يٌّ", "inna", "Ḍammatān: khabar of inna."), g: "strong", i: "Khabar of inna." }, la, { a: pres("يَغْلِ", "بُ"), g: "overpowers", j: 1, i: "Fiʿl muḍāriʿ." },
        { a: "هُ", g: "Him", j: 1, i: "Mafʿūl bihi (attached pronoun)." }, { a: R("شَيْ", "ءٌ", "jumla-filiyya", "Ḍammatān: the fāʿil is marfūʿ.") + ".", g: "anything", i: "Fāʿil." }],
      s: [[0,0,"harf-inna"],[1,1,"ism-inna"],[2,2,"mawsuf"],[3,3,"la-nafiya"],[4,4,"fil-mudari"],[5,5,"maful-bihi"],[6,6,"fail","شَيْءٌ is the fāʿil. It comes after the object because an object pronoun (ـهُ) has to stick to the verb."],[3,6,"sifa"],[2,6,"khabar-inna"]] },
    { id: "1.7.10", status: "ai", en: "And the star is weak: the morning overpowers it.",
      t: [and, { a: R("الْكَوْكَ", "بُ", "jumla-ismiyya", "Ḍamma: the mubtadaʾ is marfūʿ."), g: "the star", j: 1, i: "Mubtadaʾ." }, weak("فٌ", "Ḍammatān: the khabar is marfūʿ."),
        { a: pres("يَغْلِ", "بُ"), g: "overpowers", i: "Fiʿl muḍāriʿ." }, { a: "هُ", g: "it", j: 1, i: "Mafʿūl bihi." }, { a: R("الصُّبْ", "حُ", "jumla-filiyya", "Ḍamma: fāʿil.") + ".", g: "the morning", i: "Fāʿil." }],
      s: [[0,0,"waw-istinaf"],[1,1,"mubtada"],[2,2,"mawsuf"],[3,3,"fil-mudari"],[4,4,"maful-bihi"],[5,5,"fail"],[3,5,"sifa","A sentence describing the indefinite ضَعِيفٌ: ‘weak, (and) the morning overpowers it’."],[2,5,"khabar"]] },
    { id: "1.7.11", status: "ai", en: "And the moon is weak: the sun overpowers it.",
      t: [and, { a: R("الْقَمَ", "رُ", "jumla-ismiyya", "Ḍamma: the mubtadaʾ is marfūʿ."), g: "the moon", j: 1, i: "Mubtadaʾ." }, weak("فٌ", "Ḍammatān: the khabar is marfūʿ."),
        { a: pres("تَغْلِ", "بُ"), g: "overpowers", i: "Fiʿl muḍāriʿ." }, { a: "هُ", g: "it", j: 1, i: "Mafʿūl bihi." }, { a: R("الشَّمْ", "سُ", "jumla-filiyya", "Ḍamma: fāʿil.") + ".", g: "the sun", i: "Fāʿil." }],
      s: [[0,0,"waw-istinaf"],[1,1,"mubtada"],[2,2,"mawsuf"],[3,3,"fil-mudari","تَغْلِبُ starts with تَـ because its fāʿil, الشَّمْس, is feminine."],[4,4,"maful-bihi"],[5,5,"fail"],[3,5,"sifa"],[2,5,"khabar"]] },
    { id: "1.7.12", status: "ai", en: "And the sun is weak: the night overpowers it, and the clouds overpower it.",
      t: [and, { a: R("الشَّمْ", "سُ", "jumla-ismiyya", "Ḍamma: the mubtadaʾ is marfūʿ."), g: "the sun", j: 1, i: "Mubtadaʾ." }, weak("فَةٌ", "ة because الشَّمْس is feminine. Ḍammatān: khabar, marfūʿ."),
        { a: pres("يَغْلِ", "بُ"), g: "overpowers", i: "Fiʿl muḍāriʿ." }, { a: "هَا", g: "it", j: 1, i: "Mafʿūl bihi: ‘her’ = the sun." }, { a: R("اللَّيْ", "لُ", "jumla-filiyya", "Ḍamma: fāʿil."), g: "the night", i: "Fāʿil." },
        andA, { a: "يَغْلِبُ", g: "overpowers", j: 1, i: "Fiʿl muḍāriʿ." }, { a: "هَا", g: "it", j: 1, i: "Mafʿūl bihi." }, { a: R("الْغَيْ", "مُ", "jumla-filiyya", "Ḍamma: fāʿil.") + ".", g: "the clouds", i: "Fāʿil." }],
      s: [[0,0,"waw-istinaf"],[1,1,"mubtada"],[2,2,"mawsuf"],[3,3,"fil-mudari"],[4,4,"maful-bihi"],[5,5,"fail"],[6,6,"waw-atf"],[7,7,"fil-mudari"],[8,8,"maful-bihi"],[9,9,"fail"],[6,9,"matuf"],[3,9,"sifa"],[2,9,"khabar"]] },
    { id: "1.7.13", status: "ai", en: "And the star does not help me, because it is weak.",
      t: [and, { a: "لَا", g: "not", j: 1, i: "Lā nāfiya." }, { a: pres("يَنْصُ", "رُ"), g: "helps", i: "Fiʿl muḍāriʿ." }, ni, { a: R("الْكَوْكَ", "بُ", "jumla-filiyya", "Ḍamma: fāʿil."), g: "the star", i: "Fāʿil." },
        { a: "لِ", g: "because", i: "Ḥarf jarr." }, { a: "أَنَّ", g: "(that)", j: 1, i: "Ḥarf mushabbah bil-fiʿl." }, { a: "هُ", g: "it", j: 1, i: "Ism of anna." }, { a: R("ضَعِي", "فٌ", "inna", "Ḍammatān: khabar of anna.") + ".", g: "weak", i: "Khabar of anna." }],
      s: [[0,0,"waw-istinaf"],[1,1,"la-nafiya"],[2,2,"fil-mudari"],[3,3,"maful-bihi"],[4,4,"fail"],[5,5,"harf-jarr"],[6,6,"harf-mushabbah"],[7,7,"ism-anna"],[8,8,"khabar-anna"],[6,8,"majrur","أَنَّ + its sentence works like a maṣdar, majrūr by لِـ. لِأَنَّ = ‘because’."],[5,8,"mutaalliq"]] },
    { id: "1.7.14", status: "ai", en: "And the moon does not help me, because it is weak.",
      t: [and, { a: "لَا", g: "not", j: 1, i: "Lā nāfiya." }, { a: pres("يَنْصُ", "رُ"), g: "helps", i: "Fiʿl muḍāriʿ." }, ni, { a: R("الْقَمَ", "رُ", "jumla-filiyya", "Ḍamma: fāʿil."), g: "the moon", i: "Fāʿil." },
        { a: "لِ", g: "because", i: "Ḥarf jarr." }, { a: "أَنَّ", g: "(that)", j: 1, i: "Ḥarf mushabbah bil-fiʿl." }, { a: "هُ", g: "it", j: 1, i: "Ism of anna." }, { a: R("ضَعِي", "فٌ", "inna", "Ḍammatān: khabar of anna.") + ".", g: "weak", i: "Khabar of anna." }],
      s: [[0,0,"waw-istinaf"],[1,1,"la-nafiya"],[2,2,"fil-mudari"],[3,3,"maful-bihi"],[4,4,"fail"],[5,5,"harf-jarr"],[6,6,"harf-mushabbah"],[7,7,"ism-anna"],[8,8,"khabar-anna"],[6,8,"majrur"],[5,8,"mutaalliq"]] },
    { id: "1.7.15", status: "ai", en: "And the sun does not help me, because it is weak.",
      t: [and, { a: "لَا", g: "not", j: 1, i: "Lā nāfiya." }, { a: pres("تَنْصُ", "رُ"), g: "helps", i: "Fiʿl muḍāriʿ (feminine: تَـ)." }, ni, { a: R("الشَّمْ", "سُ", "jumla-filiyya", "Ḍamma: fāʿil."), g: "the sun", i: "Fāʿil." },
        { a: "لِ", g: "because", i: "Ḥarf jarr." }, { a: "أَنَّ", g: "(that)", j: 1, i: "Ḥarf mushabbah bil-fiʿl." }, { a: "هَا", g: "it", j: 1, i: "Ism of anna: ‘she’ = the sun." }, { a: R("ضَعِيفَ", "ةٌ", "inna", "Ḍammatān: khabar of anna. ة because الشَّمْس is feminine.") + ".", g: "weak", i: "Khabar of anna." }],
      s: [[0,0,"waw-istinaf"],[1,1,"la-nafiya"],[2,2,"fil-mudari","تَنْصُرُ starts with تَـ because الشَّمْس is feminine."],[3,3,"maful-bihi"],[4,4,"fail"],[5,5,"harf-jarr"],[6,6,"harf-mushabbah"],[7,7,"ism-anna"],[8,8,"khabar-anna"],[6,8,"majrur"],[5,8,"mutaalliq"]] },
    { id: "1.7.16", status: "ai", en: "But Allah helps me.",
      t: [and, { a: pres("يَنْصُ", "رُ"), g: "helps", j: 1, i: "Fiʿl muḍāriʿ." }, ni, { a: R("اللّٰ", "هُ", "jumla-filiyya", "Ḍamma: fāʿil.") + ".", g: "Allah", i: "Fāʿil." }],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-mudari"],[2,2,"maful-bihi"],[3,3,"fail"]] },
    { id: "1.7.17", status: "ai", en: "Because Allah is Ever-Living and does not die, Everlasting and does not disappear, and Strong, and nothing overpowers Him.",
      t: [{ a: "لِ", g: "because", i: "Ḥarf jarr." }, { a: "أَنَّ", g: "(that)", j: 1, i: "Ḥarf mushabbah bil-fiʿl." }, { a: R("اللّٰ", "هَ", "inna", "Fatḥa: ism of anna."), g: "Allah", i: "Ism of anna." },
        { a: R("حَ", "يٌّ", "inna", "Ḍammatān: khabar of anna."), g: "living", i: "Khabar of anna." }, la, { a: "يَمُوتُ،", g: "dies", j: 1, i: "Fiʿl muḍāriʿ." }, hu("(He)"),
        andA, { a: R("بَا", "قٍ", "irab", "Marfūʿ (joined to حَيٌّ). The ي of بَاقِي drops and the ḍamma is implied: ism manqūṣ."), g: "everlasting", j: 1, i: "Maʿṭūf (ism manqūṣ)." }, la, { a: "يَغِيبُ،", g: "disappears", j: 1, i: "Fiʿl muḍāriʿ." }, hu("(He)"),
        andA, { a: R("قَوِ", "يٌّ", "atf", "Ḍammatān: joined by وَ, so it copies حَيٌّ."), g: "strong", j: 1, i: "Maʿṭūf." }, la, { a: "يَغْلِبُ", g: "overpowers", j: 1, i: "Fiʿl muḍāriʿ." }, { a: "هُ", g: "Him", j: 1, i: "Mafʿūl bihi." }, { a: "شَيْءٌ.", g: "anything", i: "Fāʿil." }],
      s: [[0,0,"harf-jarr"],[1,1,"harf-mushabbah"],[2,2,"ism-anna"],[3,3,"mawsuf"],[4,4,"la-nafiya"],[5,5,"fil-mudari"],[6,6,"fail-hidden"],[4,6,"sifa"],[7,7,"waw-atf"],[8,8,"mawsuf"],[9,9,"la-nafiya"],[10,10,"fil-mudari"],[11,11,"fail-hidden"],[9,11,"sifa"],[7,11,"matuf"],[12,12,"waw-atf"],[13,13,"mawsuf"],[14,14,"la-nafiya"],[15,15,"fil-mudari"],[16,16,"maful-bihi"],[17,17,"fail"],[14,17,"sifa"],[12,17,"matuf"],[3,17,"khabar-anna","Three khabars joined by وَ: living, everlasting, strong. Each has a sentence describing it."],[1,17,"majrur"],[0,17,"mutaalliq","This whole line hangs on يَنْصُرُنِي in the line before: Allah helps me, because…"]] }
   ]
  };
  window.QISAS[0].sections.push(S17);

  /* Mutaʿallaq bihi: for each jārr + majrūr / ẓarf ("line:from-to"), the token index of the word it hangs on.
     A string instead of a number = it hangs on something outside the line or an understood word. */
  window.TAALLUQ = {
    "1.1.1:0-4": "Hangs on كَانَ at the start of the next line (1.1.2).",
    "1.1.7:6-8": 3,
    "1.1.8:5-7": 3,
    "1.2.3:9-10": 6,
    "1.2.8:9-10": 7,
    "1.2.10:5-7": 3,
    "1.2.10:8-9": 10,
    "1.2.10:12-13": 10,
    "1.2.11:7-8": 9,
    "1.3.1:5-7": 3,
    "1.3.1:11-12": 13,
    "1.3.2:4-5": 6,
    "1.3.2:8-10": 6,
    "1.3.3:4-5": 6,
    "1.3.6:1-3": 4,
    "1.3.6:6-7": 4,
    "1.3.9:5-7": 3,
    "1.3.10:10-10": 11,
    "1.4.2:3-4": 1,
    "1.4.3:7-8": 5,
    "1.4.3:13-13": 11,
    "1.4.5:6-7": 4,
    "1.4.6:3-4": 1,
    "1.4.6:8-9": 6,
    "1.4.8:3-9": 1,
    "1.4.11:0-0": 1,
    "1.4.12:4-5": 1,
    "1.4.13:9-11": 6,
    "1.5.1:6-8": 4,
    "1.5.2:6-7": 4,
    "1.5.2:8-12": 1,
    "1.5.5:6-8": 3,
    "1.5.6:9-10": 8,
    "1.5.7:7-9": 4,
    "1.5.14:3-4": 1,
    "1.6.5:1-1": 2,
    "1.6.5:10-11": 8,
    "1.6.6:9-10": 7,
    "1.6.6:18-19": 17,
    "1.6.7:1-1": 2,
    "1.6.7:9-10": 8,
    "1.7.1:1-2": 3,
    "1.7.6:4-5": 2,
    "1.7.13:5-8": 2,
    "1.7.14:5-8": 2,
    "1.7.15:5-8": 2,
    "1.7.17:0-17": "Hangs on يَنْصُرُنِي in the line before (1.7.16): Allah helps me, because…",
    "1.1.2:1-2": "Hangs on an understood word (like كَائِنٌ, ‘present’), because there is no verb. Together they are the fronted khabar of kāna.",
    "1.1.5:2-4": "Hangs on an understood word (like كَائِنٌ, ‘present’), because there is no verb. Together they are the fronted khabar of kāna.",
    "1.1.6:2-4": "Hangs on an understood word (like كَائِنٌ, ‘present’), because there is no verb. Together they are the fronted khabar of kāna.",
    "1.2.1:3-4": "Hangs on an understood word (like كَائِنٌ, ‘present’), because there is no verb. Together they are the fronted khabar.",
    "1.4.9:3-4": "Hangs on an understood word (like كَائِنٌ, ‘present’), because there is no verb. Together they are the khabar."
  };
})();
