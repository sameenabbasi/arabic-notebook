/* Qisas an-Nabiyyin 1.6 (نَارٌ بَارِدَةٌ). Same format as data-qisas.js.
   Loads after data-rules-learn.js so it can also add to the rules. */
(function () {
  Object.assign(window.LABELS, {
    "harf-lakinna": { t: "lākinna (but)", s: "lākinna", a: "لٰكِنَّ", c: "inna", r: "inna", d: "‘But’: a sister of inna. Makes its ism manṣūb and its khabar marfūʿ." },
    "ism-lakinna": { t: "ism of lākinna", a: "اسْمُ لٰكِنَّ", c: "inna", r: "inna", d: "The subject of lākinna. Manṣūb, like the ism of inna." },
    "khabar-lakinna": { t: "khabar of lākinna", a: "خَبَرُ لٰكِنَّ", c: "inna", r: "inna", d: "The predicate of lākinna. Marfūʿ (or a sentence in the place of rafʿ)." },
    "kana-tamma": { t: "kāna (complete)", s: "kāna tāmma", a: "كَانَ التَّامَّة", c: "verbal", r: "kana", d: "Here kāna means ‘it happened / it came to be’. It has a fāʿil, not an ism and khabar." }
  });

  const R = (stem, end, rule, note) => `${stem}[${end}|${rule}|${note}]`;
  const ibrU = R("إِبْرَاهِي", "مُ", "munsarif", "Single ḍamma, no tanwīn: إِبْرَاهِيم is ghayr munṣarif.");
  const ibrA = (note) => R("إِبْرَاهِي", "مَ", "munsarif", note);
  const nasU = R("النَّا", "سُ", "jumla-filiyya", "Ḍamma: the fāʿil is marfūʿ.");
  const and = { a: "وَ", g: "and", i: "Wāw istināf." };
  const andA = { a: "وَ", g: "and", i: "Wāw ʿaṭf." };
  const hu = { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil." };
  const hiya = { a: "هِيَ", g: "(it)", imp: 1, i: "Hidden fāʿil هِيَ = the fire (نَار is feminine)." };
  const wa = (x) => ({ a: x || "وا", g: "they", j: 1, i: "Wāw al-jamāʿa: the fāʿil (‘they’)." });
  const hakadha = { a: "هٰكَذَا", g: "like this", j: 1, i: "هَا (attention) + كَـ (like) + ذَا (this): ‘like this’. Mabnī." };
  const bardan = { a: R("بَرْدً", "ا", "kana", "Tanwīn fatḥ: the khabar of kāna is manṣūb."), g: "coolness", i: "Khabar of kāna, manṣūb." };
  const salaman = { a: R("سَلَامً", "ا", "atf", "Tanwīn fatḥ: joined by وَ, so it copies بَرْدًا."), g: "peace / safety", j: 1, i: "Maʿṭūf, manṣūb." };

  const S16 = {
   id: "1.6", title: { ar: "نَارٌ بَارِدَةٌ", en: "A cold fire" },
   head: { id: "1.6.0", status: "ai", en: "A cold fire",
     t: [{ a: R("نَا", "رٌ", "gender", "نَار (fire) is feminine even though it has no ة."), g: "a fire", i: "Mawṣūf." },
         { a: R("بَارِدَ", "ةٌ", "gender", "Feminine ṣifa (ة), because نَار is a feminine noun. Ḍammatān: it copies نَارٌ."), g: "cold", i: "Ṣifa." }],
     s: [[0,0,"mawsuf"],[1,1,"sifa"]] },
   lines: [
    { id: "1.6.1", status: "ai", en: "The people gathered and said: “What shall we do?”",
      t: [{ a: "[اِ|hamzat-wasl|Hamzat al-waṣl: pronounced here (i-) because the sentence starts with it.]جْتَمَعَ", g: "gathered", i: "Fiʿl māḍī, Form VIII." }, { a: nasU, g: "the people", i: "Fāʿil." },
        andA, { a: "قَالُ", g: "said", j: 1, i: "Fiʿl māḍī." }, wa("وا:"), { a: "مَاذَا", g: "what", i: "Ism istifhām, in the place of naṣb (mafʿūl bihi)." },
        { a: R("نَفْعَ", "لُ", "mudari", "Ḍamma: a present verb is marfūʿ.") + "؟", g: "we do", i: "Fiʿl muḍāriʿ." }, { a: "نَحْنُ", g: "(we)", imp: 1, i: "Hidden fāʿil نَحْنُ: the نَـ prefix means ‘we’." }],
      s: [[0,0,"fil-madi","اِجْتَمَعَ is Form VIII (اِفْتَعَلَ): ‘to gather’."],[1,1,"fail"],[2,2,"waw-atf"],[3,3,"fil-madi"],[4,4,"fail"],[5,5,"maful-bihi","مَاذَا (‘what’) is the object of نَفْعَلُ. Question words come first in the sentence."],[6,6,"fil-mudari"],[7,7,"fail-hidden"],[5,7,"maqul-qawl"],[2,7,"matuf"]] },
    { id: "1.6.2", status: "ai", en: "“Ibrahim has broken the idols and insulted the gods!”",
      t: [{ a: "إِنَّ", g: "indeed", i: "Ḥarf mushabbah bil-fiʿl." }, { a: ibrA("Single fatḥa: ism of inna (naṣb). No tanwīn: ghayr munṣarif."), g: "Ibrahim", i: "Ism of inna." },
        { a: "كَسَرَ", g: "broke", i: "Fiʿl māḍī." }, hu, { a: R("الْأَصْنَا", "مَ", "maful-bihi", "Fatḥa: mafʿūl bihi."), g: "the idols", i: "Mafʿūl bihi." },
        andA, { a: "أَهَانَ", g: "insulted", j: 1, i: "Fiʿl māḍī, Form IV (hollow)." }, hu, { a: R("الْآلِهَ", "ةَ", "maful-bihi", "Fatḥa: mafʿūl bihi.") + "!", g: "the gods", i: "Mafʿūl bihi. Plural of إِلٰه." }],
      s: [[0,0,"harf-inna"],[1,1,"ism-inna"],[2,2,"fil-madi"],[3,3,"fail-hidden"],[4,4,"maful-bihi"],[5,5,"waw-atf"],[6,6,"fil-madi","أَهَانَ is Form IV of a hollow root (ه و ن): ‘to humiliate, insult’."],[7,7,"fail-hidden"],[8,8,"maful-bihi"],[5,8,"matuf"],[2,8,"khabar-inna"]] },
    { id: "1.6.3", status: "ai", en: "And the people asked: “What is Ibrahim's punishment? What is Ibrahim's due?”",
      t: [and, { a: "سَأَلَ", g: "asked", j: 1, i: "Fiʿl māḍī." }, { a: nasU + ":", g: "the people", i: "Fāʿil." },
        { a: "مَا", g: "what", i: "Ism istifhām, mubtadaʾ (mabnī)." }, { a: R("عِقَا", "بُ", "jumla-ismiyya", "Single ḍamma: khabar (rafʿ), and a muḍāf so no tanwīn."), g: "punishment (of)", i: "Khabar, muḍāf." },
        { a: ibrA("Fatḥa instead of kasra: muḍāf ilayh, but ghayr munṣarif.") + "؟", g: "Ibrahim", i: "Muḍāf ilayh." },
        { a: "مَا", g: "what", i: "Ism istifhām, mubtadaʾ." }, { a: R("جَزَا", "ءُ", "jumla-ismiyya", "Single ḍamma: khabar, muḍāf."), g: "due (of)", i: "Khabar, muḍāf." }, { a: ibrA("Fatḥa for jarr: ghayr munṣarif.") + "؟", g: "Ibrahim", i: "Muḍāf ilayh." }],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-madi"],[2,2,"fail"],[3,3,"mubtada","مَا (‘what’) is the mubtadaʾ and the iḍāfa after it is the khabar. (Some scholars analyse it the other way round.)"],[4,4,"mudaf"],[5,5,"mudaf-ilayh"],[4,5,"khabar"],[6,6,"mubtada"],[7,7,"mudaf"],[8,8,"mudaf-ilayh"],[7,8,"khabar"],[3,8,"maqul-qawl"]] },
    { id: "1.6.4", status: "ai", en: "The answer was: “Burn him and support your gods!” (al-Anbiyāʾ 21:68)",
      t: [{ a: "كَانَ", g: "was", i: "Fiʿl māḍī nāqiṣ." }, { a: R("الْجَوَا", "بُ", "kana", "Ḍamma: the ism of kāna is marfūʿ.") + ":", g: "the answer", i: "Ism of kāna." },
        { a: "﴿حَرِّقُ", g: "burn!", i: "Fiʿl amr, Form II." }, { a: "و", g: "you all", j: 1, i: "Fāʿil." }, { a: "هُ", g: "him", j: 1, i: "Mafʿūl bihi." },
        andA, { a: "[ا|hamzat-wasl|Hamzat al-waṣl of the command, silent after وَ: wa-nṣurū.]نْصُرُ", g: "support!", j: 1, i: "Fiʿl amr." }, wa("وا"),
        { a: R("آلِهَ", "تَ", "maful-bihi", "Single fatḥa: mafʿūl bihi, muḍāf so no tanwīn."), g: "gods (of)", i: "Mafʿūl bihi, muḍāf." }, { a: "كُمْ﴾", g: "your", j: 1, i: "Muḍāf ilayh." }],
      s: [[0,0,"fil-naqis"],[1,1,"ism-kana"],[2,2,"fil-amr","حَرِّقُوا is a Form II command (فَعِّلُوا): ‘burn him (completely)’. The silent alif of ـوا drops before the pronoun هُ."],[3,3,"fail"],[4,4,"maful-bihi"],[5,5,"waw-atf"],[6,6,"fil-amr"],[7,7,"fail"],[8,8,"mudaf"],[9,9,"mudaf-ilayh"],[8,9,"maful-bihi"],[5,9,"matuf"],[2,9,"khabar-kana","A whole quoted sentence is the khabar of kāna: ‘the answer was: …’."]] },
    { id: "1.6.5", status: "ai", en: "And so it happened: they lit a fire and threw Ibrahim into it.",
      t: [and, hakadha, { a: "كَانَ:", g: "it happened", i: "Fiʿl māḍī tāmm (complete)." }, hu,
        { a: "أَوْقَدُ", g: "lit", i: "Fiʿl māḍī, Form IV." }, wa(), { a: R("نَارً", "ا", "maful-bihi", "Tanwīn fatḥ: mafʿūl bihi (indefinite)."), g: "a fire", i: "Mafʿūl bihi." },
        andA, { a: "أَلْقَ", g: "threw", j: 1, i: "Fiʿl māḍī, Form IV (ends in a weak letter)." }, { a: "[وْا|five-verbs|أَلْقَى + ـوا → أَلْقَوْا: the final alif drops, and the wāw takes a sukūn after a fatḥa.]", g: "they", j: 1, i: "Fāʿil." },
        { a: "فِي", g: "into", i: "Ḥarf jarr." }, { a: "[هَا|gender|ـهَا (‘her/it’) = the fire: نَار is feminine.]", g: "it", j: 1, i: "Majrūr." }, { a: ibrA("Single fatḥa: mafʿūl bihi, ghayr munṣarif.") + ".", g: "Ibrahim", i: "Mafʿūl bihi." }],
      s: [[0,0,"waw-istinaf"],[1,1,"mutaalliq","هٰكَذَا (‘like this’) connects to كَانَ."],[2,2,"kana-tamma","Here كَانَ is complete (tāmm): ‘and so it happened’. It has a fāʿil, not a khabar."],[3,3,"fail-hidden","هُوَ = ‘it’, the matter."],[4,4,"fil-madi","أَوْقَدَ is Form IV (أَفْعَلَ): ‘to light (a fire)’."],[5,5,"fail"],[6,6,"maful-bihi"],[7,7,"waw-atf"],[8,8,"fil-madi","أَلْقَى (‘to throw’) ends in a weak letter, which drops before ـوا."],[9,9,"fail"],[10,10,"harf-jarr"],[11,11,"majrur"],[10,11,"mutaalliq"],[12,12,"maful-bihi"],[7,12,"matuf"]] },
    { id: "1.6.6", status: "ai", en: "But Allah helped Ibrahim and said to the fire: “O fire, be coolness and safety for Ibrahim!” (21:69)",
      t: [and, { a: "لٰكِنَّ", g: "but", j: 1, i: "Ḥarf mushabbah bil-fiʿl (sister of inna)." }, { a: R("اللّٰ", "هَ", "inna", "Fatḥa: the ism of lākinna (a sister of inna) is manṣūb."), g: "Allah", i: "Ism of lākinna." },
        { a: "نَصَرَ", g: "helped", i: "Fiʿl māḍī." }, hu, { a: ibrA("Single fatḥa: mafʿūl bihi, ghayr munṣarif."), g: "Ibrahim", i: "Mafʿūl bihi." },
        andA, { a: "قَالَ", g: "said", j: 1, i: "Fiʿl māḍī." }, hu, { a: "لِ", g: "to", i: "Ḥarf jarr." }, { a: "[لنَّا|hamzat-wasl|The alif of ال drops in writing after لِـ.][رِ|huruf-jarr|Kasra: majrūr.]:", g: "the fire", j: 1, i: "Majrūr." },
        { a: "﴿يَا", g: "O", i: "Ḥarf nidāʾ." }, { a: R("نَا", "رُ", "nida", "Single ḍamma, no tanwīn: a single, specific munādā is mabnī on ḍamma."), g: "fire", i: "Munādā." },
        { a: "كُونِ", g: "be!", i: "Command of كَانَ (nāqiṣ)." }, { a: "ي", g: "you (f.)", j: 1, i: "Ism of kāna: the ي of the feminine ‘you’." },
        bardan, andA, salaman, { a: "عَلَىٰ", g: "for / upon", i: "Ḥarf jarr." }, { a: ibrA("Fatḥa for jarr: ghayr munṣarif.") + "﴾", g: "Ibrahim", i: "Majrūr with a fatḥa." }],
      s: [[0,0,"waw-istinaf"],[1,1,"harf-lakinna"],[2,2,"ism-lakinna"],[3,3,"fil-madi"],[4,4,"fail-hidden"],[5,5,"maful-bihi"],[3,5,"khabar-lakinna","A verbal sentence in the place of rafʿ."],[6,6,"waw-atf"],[7,7,"fil-madi"],[8,8,"fail-hidden"],[9,9,"harf-jarr"],[10,10,"majrur"],[9,10,"mutaalliq"],[11,11,"ya-nida"],[12,12,"munada"],[13,13,"fil-naqis","كُونِي is the command of كَانَ, to one female (نَار is feminine). It is still nāqiṣ: it takes an ism and a khabar."],[14,14,"ism-kana","The ي (‘you’, f.) is kāna's ism."],[16,16,"waw-atf"],[17,17,"matuf"],[15,17,"khabar-kana"],[18,18,"harf-jarr"],[19,19,"majrur"],[18,19,"mutaalliq"],[11,19,"maqul-qawl"],[6,19,"matuf"]] },
    { id: "1.6.7", status: "ai", en: "And so it happened: the fire became coolness and safety for Ibrahim.",
      t: [and, hakadha, { a: "كَانَ،", g: "it happened", i: "Fiʿl māḍī tāmm." }, hu,
        { a: "كَانَ[تِ|gender|كَانَتْ: feminine because نَار is feminine. The sukūn becomes a kasra to meet the next word.]", g: "was / became", i: "Fiʿl māḍī nāqiṣ + feminine تْ." },
        { a: R("النَّا", "رُ", "kana", "Ḍamma: ism of kāna."), g: "the fire", i: "Ism of kāna." }, bardan, andA, salaman, { a: "عَلَى", g: "for", i: "Ḥarf jarr." }, { a: ibrA("Fatḥa for jarr: ghayr munṣarif.") + ".", g: "Ibrahim", i: "Majrūr." }],
      s: [[0,0,"waw-istinaf"],[1,1,"mutaalliq"],[2,2,"kana-tamma"],[3,3,"fail-hidden"],[4,4,"fil-naqis"],[5,5,"ism-kana"],[7,7,"waw-atf"],[8,8,"matuf"],[6,8,"khabar-kana"],[9,9,"harf-jarr"],[10,10,"majrur"],[9,10,"mutaalliq"]] },
    { id: "1.6.8", status: "ai", en: "And the people saw that the fire did not harm Ibrahim.",
      t: [and, { a: "رَأَى", g: "saw", j: 1, i: "Fiʿl māḍī." }, { a: nasU, g: "the people", i: "Fāʿil." }, { a: "أَنَّ", g: "that", i: "Ḥarf mushabbah bil-fiʿl." },
        { a: R("النَّا", "رَ", "inna", "Fatḥa: ism of anna."), g: "the fire", i: "Ism of anna." }, { a: "لَا", g: "not", i: "Lā nāfiya." }, { a: R("تَضُ", "رُّ", "mudari", "Shadda + ḍamma: a doubled verb, marfūʿ. تَـ because نَار is feminine."), g: "harms", i: "Fiʿl muḍāriʿ." }, hiya,
        { a: ibrA("Single fatḥa: mafʿūl bihi, ghayr munṣarif.") + ".", g: "Ibrahim", i: "Mafʿūl bihi." }],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-madi"],[2,2,"fail"],[3,3,"harf-mushabbah"],[4,4,"ism-anna"],[5,5,"la-nafiya"],[6,6,"fil-mudari"],[7,7,"fail-hidden"],[8,8,"maful-bihi"],[5,8,"khabar-anna"],[3,8,"maful-bihi"]] },
    { id: "1.6.9", status: "ai", en: "And the people saw that Ibrahim was happy, and that Ibrahim was safe.",
      t: [and, { a: "رَأَى", g: "saw", j: 1, i: "Fiʿl māḍī." }, { a: nasU, g: "the people", i: "Fāʿil." }, { a: "أَنَّ", g: "that", i: "Ḥarf mushabbah bil-fiʿl." },
        { a: ibrA("Single fatḥa: ism of anna, ghayr munṣarif."), g: "Ibrahim", i: "Ism of anna." }, { a: R("مَسْرُو", "رٌ", "inna", "Ḍammatān: khabar of anna. An ism mafʿūl: ‘made happy’.") + "،", g: "happy", i: "Khabar of anna." },
        andA, { a: "أَنَّ", g: "that", j: 1, i: "Ḥarf mushabbah bil-fiʿl." }, { a: ibrA("Single fatḥa: ism of anna."), g: "Ibrahim", i: "Ism of anna." }, { a: R("سَالِ", "مٌ", "inna", "Ḍammatān: khabar of anna. An ism fāʿil: ‘safe, unharmed’.") + ".", g: "safe", i: "Khabar of anna." }],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-madi"],[2,2,"fail"],[3,3,"harf-mushabbah"],[4,4,"ism-anna"],[5,5,"khabar-anna"],[3,5,"maful-bihi"],[6,6,"waw-atf"],[7,7,"harf-mushabbah"],[8,8,"ism-anna"],[9,9,"khabar-anna"],[6,9,"matuf"]] },
    { id: "1.6.10", status: "ai", en: "And the people were astonished and bewildered.",
      t: [and, { a: "دَهِشَ", g: "were astonished", j: 1, i: "Fiʿl māḍī." }, { a: nasU, g: "the people", i: "Fāʿil." }, andA, { a: "تَحَيَّرُ", g: "were bewildered", j: 1, i: "Fiʿl māḍī, Form V." }, wa("وا.")],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-madi"],[2,2,"fail"],[3,3,"waw-atf"],[4,4,"fil-madi","تَحَيَّرَ is Form V (تَفَعَّلَ): ‘to be bewildered’."],[5,5,"fail"],[3,5,"matuf"]] }
   ]
  };
  window.QISAS[0].sections.push(S16);

  // ---- Rule additions this section needs
  const get = (id) => window.RULES.find((x) => x.id === id);
  const k = get("kana");
  if (k) k.body += `<p><b>Complete kāna (كَانَ التَّامَّة):</b> sometimes kāna just means ‘it happened / it came to be’. Then it has a fāʿil and no khabar: ${'<span class="ar-in">وَهٰكَذَا كَانَ</span>'} and so it happened.</p>
    <p><b>Command of kāna:</b> ${'<span class="ar-in">كُنْ، كُونِي، كُونُوا</span>'} (‘be!’). It is still nāqiṣ: ${'<span class="ar-in">يَا نَارُ كُونِي بَرْدًا</span>'}, with ي as its ism and بَرْدًا as its khabar.</p>`;
  const g = get("gender");
  if (g) g.body += `<p><b>Feminine without ة:</b> some nouns are feminine even without a round tāʾ. Learn them as you meet them: ${'<span class="ar-in">نَارٌ</span>'} (fire), ${'<span class="ar-in">أَرْضٌ</span>'} (earth), ${'<span class="ar-in">شَمْسٌ</span>'} (sun), ${'<span class="ar-in">نَفْسٌ</span>'} (self). So we say ${'<span class="ar-in">نَارٌ بَارِدَةٌ</span>'}, not بَارِدٌ.</p>`;
  const i = get("inna");
  if (i) i.body += `<p><b>لٰكِنَّ vs لٰكِنْ:</b> with a shadda, لٰكِنَّ is a sister of inna (ism manṣūb): ${'<span class="ar-in">وَلٰكِنَّ اللّٰهَ نَصَرَ إِبْرَاهِيمَ</span>'}. Without it, لٰكِنْ is a light conjunction that changes nothing.</p>`;
})();
