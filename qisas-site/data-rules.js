/* Rules. src: "pdf" = Core Rules PDF, "qisas" = Qisas class slides, "ai" = added by AI to explain
   something in the text that hasn't been covered in class yet (check with the sheikh). */
const ex = (ar, en) => `<div class="ex"><span class="ar">${ar}</span><span class="ex-en">${en}</span></div>`;
const ar = (s) => `<span class="ar-in">${s}</span>`;
const tbl = (head, rows) => `<div class="tbl-wrap"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${/[؀-ۿ]/.test(c) ? ar(c) : c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

const dg = (en, parts, outer) => {
  outer = outer || [];
  const cells = parts.map((q, i) => `<div class="dg-w" style="grid-column:${i + 1};--c:var(--c-${q[2]})"><span class="dg-ar">${q[0]}</span><span class="dg-br"></span><span class="dg-lab">${q[1]}</span></div>`).join("");
  const outs = outer.map((o) => `<div class="dg-o" style="grid-column:${o[0] + 1} / ${o[1] + 2};--c:var(--c-${o[3]})"><span class="dg-br"></span><span class="dg-lab">${o[2]}</span></div>`).join("");
  return `<div class="dg"><div class="dg-grid" dir="rtl" style="grid-template-columns:repeat(${parts.length},auto)">${cells}${outs}</div><div class="dg-en">${en}</div></div>`;
};
window.RULE_PARTS = [
  "Foundations", "Grammatical states (Iʿrāb)", "Jarr & phrases", "The nominal sentence",
  "The verbal sentence", "Manṣūb roles", "Kāna & inna", "Followers & special nouns",
  "Particles", "The verb engine", "Pronouns"
];

window.RULES = [
 // ---------------- Foundations
 { id: "nahw-map", part: 0, t: "Nahw & the map of speech", a: "النَّحْو · الكَلَام", src: "pdf",
   sum: "Nahw is the science of arranging words into meaningful sentences. Every word is an ism, fiʿl or ḥarf.",
   body: `<p>Every utterance is either meaningless (just sounds) or meaningful. A meaningful utterance is a single word, or a compound of two or more words:</p>
   <ul><li><b>Incomplete compound (phrase, شِبْه جُمْلَة):</b> no complete thought, e.g. “tall boy”, “Zayd's laptop”.</li>
   <li><b>Complete compound (sentence, جُمْلَة):</b> the listener understands and silence is appropriate, e.g. “The door is open”.</li></ul>
   ${tbl(["Category","Arabic","Definition","Example"],[["Noun","اسْم","Meaningful by itself, no tense","رَجُلٌ (man)"],["Verb","فِعْل","Meaningful by itself, contains a tense","كَتَبَ (wrote)"],["Particle","حَرْف","Only meaningful with a noun or verb","فِي (in)"]])}` },
 { id: "ism-types", part: 0, t: "Types of ism: jāmid, maṣdar, mushtaqq", a: "جَامِد · مَصْدَر · مُشْتَقّ", src: "pdf",
   sum: "Frozen nouns aren't derived; the maṣdar is the source; derived nouns are built from the maṣdar.",
   body: tbl(["Type","Arabic","Meaning","Examples"],[["Frozen","جَامِد","Not derived from anything, nothing derived from it","رَجُلٌ، شَجَرَةٌ"],["Source","مَصْدَر","The root word that verbs and derived nouns come from","ضَرْبٌ، نَصْرٌ"],["Derived","مُشْتَقّ","Built from the maṣdar","عَالِمٌ، مَكْتَبٌ"]]) },
 { id: "harf-types", part: 0, t: "Governing vs non-governing particles", a: "عَامِل · غَيْرُ عَامِل", src: "pdf",
   sum: "A governing particle (ʿāmil) changes the ending of the next word; a non-governing one doesn't.",
   body: `<ul><li><b>عَامِل (governing agent):</b> changes the grammatical state of what follows. Prepositions force a kasra: ${ar("فِي البَيْتِ")}.</li>
   <li><b>غَيْرُ عَامِل (non-governing):</b> no effect on the next word, e.g. ${ar("وَ")} (and), ${ar("فَـ")} (so), ${ar("لَا")} nāfiya.</li></ul>` },
 { id: "isnad", part: 0, t: "Isnād: sentence vs phrase", a: "الإِسْنَاد", src: "pdf",
   sum: "A sentence has a topic–comment link (isnād). A phrase doesn't.",
   body: `<p>Isnād links two words so that the listener gets complete benefit: a <b>topic</b> (${ar("مُسْنَدٌ إِلَيْهِ")}) and a <b>comment</b> (${ar("مُسْنَد")}).</p>
   <ul><li><b>Nominal sentence</b> starts with a noun: mubtadaʾ + khabar. ${ar("البَابُ مَفْتُوحٌ")}</li>
   <li><b>Verbal sentence</b> starts with a verb: fiʿl + fāʿil (+ mafʿūl). ${ar("ضَرَبَ زَيْدٌ بِلَالًا")}</li>
   <li><b>Phrases</b> have no isnād: possessive ${ar("بَيْتُ زَيْدٍ")} and descriptive ${ar("عِلْمٌ نَافِعٌ")}.</li></ul>
   ${tbl(["","Nominal","Verbal"],[["Starts with","Noun","Verb"],["Core parts","Mubtadaʾ + khabar","Fiʿl + fāʿil + mafʿūl"],["Subject","Rafʿ","Rafʿ"],["Predicate / object","Rafʿ","Naṣb"],["Agreement","Gender & number","Gender only (if verb first)"]])}` },

 // ---------------- Iʿrāb
 { id: "irab", part: 1, t: "Iʿrāb: explicit vs implied endings", a: "الإِعْرَاب · ظَاهِر · مُقَدَّر", src: "pdf",
   sum: "The ending shows a word's job. Sometimes the vowel is implied because the letter can't carry it (e.g. يَرَى).",
   body: `<p>In Arabic, word order is flexible because the <b>ending</b> shows each word's function. Iʿrāb is showing the grammatical state through the vowel or letter at the end of the word.</p>
   <ul><li><b>ظَاهِر (explicit):</b> the vowel is written, e.g. a clear ḍamma.</li>
   <li><b>مُقَدَّر (implied):</b> the state is there, but the word's shape stops the vowel showing. Words ending in alif can't carry a ḍamma, fatḥa or kasra.</li></ul>
   ${ex("وَكَانَ إِبْرَاهِيمُ يَرَى النَّاسَ","يَرَى is marfūʿ, but its ḍamma is implied on the alif (ى).")}` },
 { id: "states", part: 1, t: "The 3 states & 15 positions", a: "الرَّفْع · النَّصْب · الجَرّ", src: "pdf",
   sum: "Rafʿ (6 positions), naṣb (7), jarr (2).",
   body: `${tbl(["State","Arabic","Marker","Positions"],[["Nominative","مَرْفُوع","Ḍamma","fāʿil, nāʾib fāʿil, mubtadaʾ, khabar, ism of kāna, khabar of inna"],["Accusative","مَنْصُوب","Fatḥa","mafʿūl bihi, mafʿūl muṭlaq, mafʿūl lahu, mafʿūl fīhi, ḥāl, ism of inna, khabar of kāna"],["Genitive","مَجْرُور","Kasra","muḍāf ilayh, majrūr after a preposition"]])}
   ${dg("The man was standing.", [["كَانَ","fiʿl nāqiṣ","kana"],["الرَّجُلُ","ism of kāna · rafʿ","kana"],["قَائِمًا","khabar of kāna · naṣb","kana"]])}
   ${dg("Indeed, the student is hardworking.", [["إِنَّ","inna","inna"],["الطَّالِبَ","ism of inna · naṣb","inna"],["مُجْتَهِدٌ","khabar of inna · rafʿ","inna"]])}` },
 { id: "murab-mabni", part: 1, t: "Muʿrab vs mabnī", a: "مُعْرَب · مَبْنِيّ", src: "qisas",
   sum: "A muʿrab word changes its ending with its role; a mabnī word never changes. It only sits ‘in the place of’ a state.",
   body: `<ul><li><b>مُعْرَب (flexible):</b> its ending changes with its grammatical state: ${ar("رَجُلٌ / رَجُلًا / رَجُلٍ")}.</li>
   <li><b>مَبْنِيّ (fixed):</b> its ending never changes: past verbs (mabnī on fatḥa: ${ar("كَانَ، كَسَرَ")}), particles, pronouns, demonstratives (${ar("هٰذَا، هٰذِهِ")}) and question words (${ar("مَنْ، مَاذَا")}).</li></ul>
   <p>A mabnī word still has a role. We say it is <b>“in the place of”</b> (فِي مَحَلِّ) rafʿ, naṣb or jarr. In ${ar("لِهٰذِهِ الأَصْنَامِ")}, the kasra on هٰذِهِ is built in. It is in the place of jarr, and the next word shows the kasra.</p>` },
 { id: "munsarif", part: 1, t: "Munṣarif vs ghayr munṣarif (diptotes)", a: "مُنْصَرِف · غَيْرُ مُنْصَرِف", src: "qisas",
   sum: "Ghayr munṣarif nouns take no tanwīn and no kasra; in jarr they take a fatḥa.",
   body: `<p>Among muʿrab nouns:</p>
   <ul><li><b>مُنْصَرِف (unlimited, triptote):</b> takes all endings including tanwīn: ${ar("زَيْدٌ، زَيْدًا، زَيْدٍ")}.</li>
   <li><b>غَيْرُ مُنْصَرِف (limited, diptote):</b> no tanwīn and no kasra. Rafʿ = single ḍamma, naṣb = single fatḥa, and <b>jarr = fatḥa</b>. This includes many foreign proper names like ${ar("آزَر، إِبْرَاهِيم")}.</li></ul>
   ${ex("وَكَانَ اسْمُ هٰذَا الرَّجُلِ آزَرَ","Khabar of kāna: single fatḥa, no tanwīn.")}
   ${ex("وَلَدُ آزَرَ","Muḍāf ilayh (jarr) but with a fatḥa, because آزَر is ghayr munṣarif.")}` },
 { id: "five-verbs", part: 1, t: "Verbs ending in ـونَ / ـانِ / ـينَ (the nūn of rafʿ)", a: "الأَفْعَالُ الخَمْسَة", src: "ai",
   sum: "For these present-tense forms, the final nūn is the sign of rafʿ. It drops in naṣb and jazm.",
   body: `<p>Present-tense forms like ${ar("يَفْعَلُونَ، تَفْعَلُونَ، يَفْعَلَانِ، تَفْعَلَانِ، تَفْعَلِينَ")} don't show rafʿ with a ḍamma. The <b>nūn</b> at the end is the sign of rafʿ.</p>
   <p>The و / ا / ي before it is the attached pronoun, which is the <b>fāʿil</b>. This links to the Jazm rule: in commands and prohibitions the nūn is dropped (${ar("لَا تَكْتُبُوا")}).</p>
   ${ex("وَكَانَ النَّاسُ يَسْجُدُونَ","يَسْجُدُ + و (fāʿil, ‘they’) + نَ (sign of rafʿ).")}` },
 { id: "hamzat-wasl", part: 1, t: "Hamzat al-waṣl (the connecting alif)", a: "هَمْزَةُ الوَصْل", src: "pdf",
   sum: "Pronounced at the start of speech, silent in the middle (wa-kāna-smu).",
   body: `<p>The connecting hamza (e.g. on commands ${ar("اُكْتُبْ")}, in ${ar("اسْم")}, and in the ${ar("ال")} of definite nouns) is pronounced at the start of speech but dropped in the middle: <i>wa-ktub</i>, not <i>wa-uktub</i>.</p>
   <p>Hamzat al-qaṭʿ (${ar("أ / إ")}, as in ${ar("أَحْمَد")}) is <b>always</b> pronounced.</p>
   <p><b>After لِـ:</b> the alif of ال is dropped even in writing: ${ar("لِ + الأَصْنَامِ = لِلْأَصْنَامِ")}.</p>
   ${ex("وَكَانَ اسْمُ هٰذَا الرَّجُلِ","Read wa-kāna-smu: the alif of اسْم is silent.")}` },

 // ---------------- Jarr & phrases
 { id: "huruf-jarr", part: 2, t: "Prepositions (ḥurūf al-jarr)", a: "حُرُوفُ الجَرّ", src: "pdf",
   sum: "Prepositions are governing agents. They put the next noun in jarr (kasra).",
   body: tbl(["Arabic","English","Example"],[["فِي","in","فِي البَيْتِ"],["مِنْ","from","مِنَ المَسْجِدِ"],["إِلَى","to","إِلَى المَدِينَةِ"],["عَلَى","on, upon","عَلَى الكُرْسِيِّ"],["عَنْ","about, away from","عَنِ الدَّرْسِ"],["بِـ","with, by","بِالقَلَمِ"],["لِـ","for, belonging to","لِلرَّجُلِ"],["كَـ","like, as","كَالأَسَدِ"],["حَتَّى","until","حَتَّى الصُّبْحِ"],["وَ","by (oath)","وَاللّٰهِ"]]) },
 { id: "mutaalliq", part: 2, t: "Mutaʿalliq: phrases must connect to a verb", a: "المُتَعَلِّق", src: "qisas",
   sum: "A prepositional or adverbial phrase always connects to a verb or verb-like word. It can never be the mubtadaʾ.",
   body: `<p>A prepositional phrase (jārr + majrūr) or adverbial phrase always connects (taʿalluq) to a verb or verb-like word, explicitly or implicitly.</p>
   ${dg("I went to the house.", [["ذَهَبْتُ","fiʿl + fāʿil","verbal"],["إِلَى","ḥarf jarr","jarr"],["البَيْتِ","majrūr","jarr"]], [[1,2,"mutaʿalliq → ذَهَبْتُ","jarr"]])}
   ${dg("The people used to prostrate to these idols.", [["يَسْجُدُونَ","fiʿl + fāʿil","verbal"],["لِ","ḥarf jarr","jarr"],["هٰذِهِ الأَصْنَامِ","majrūr","jarr"]], [[1,2,"mutaʿalliq → يَسْجُدُونَ","jarr"]])}
   <p>Prepositional and adverbial phrases <b>never</b> occur as the mubtadaʾ. They're the khabar (see Fronted khabar).</p>
   <p>A verb can have several mutaʿalliqs and several objects.</p>` },
 { id: "idafa", part: 2, t: "Iḍāfa (possessive phrase)", a: "الإِضَافَة", src: "pdf",
   sum: "Muḍāf + muḍāf ilayh. The muḍāf has no al- and no tanwīn; the muḍāf ilayh is always majrūr.",
   body: `<p>English says “Zayd's house”; Arabic says “house Zayd”: ${ar("بَيْتُ زَيْدٍ")}.</p>
   <ol><li><b>No ال</b> on the muḍāf. It becomes definite by being possessed.</li>
   <li><b>No tanwīn</b> on the muḍāf. Single vowel only.</li>
   <li>The muḍāf's state depends on its <b>role</b> in the sentence.</li>
   <li><b>No nūn:</b> a dual / sound masculine plural muḍāf drops its nūn: ${ar("قَلَمَا زَيْدٍ")}.</li>
   <li>The <b>muḍāf ilayh is always jarr</b>, definite or indefinite.</li></ol>
   <p><b>From Qisas:</b> adverbs of time and place are relational, so they occur as muḍāf: ${ar("قَبْلَ أَيَّامٍ")}.</p>
   ${tbl(["Arabic","English"],[["يَوْمُ الدِّينِ","Day of Judgement"],["رَسُولُ اللّٰهِ","Messenger of Allah"],["بَابُ البَيْتِ","door of the house"],["طَعَامَ الأَصْنَامِ","the idols' food"]])}` },
 { id: "lam-fatha", part: 2, t: "لِـ becomes لَـ before pronouns", a: "لَهُ · لَكَ · لِي", src: "ai",
   sum: "The lām of jarr takes a fatḥa before attached pronouns, except ‘me’ (لِي).",
   body: `<p>With nouns, لِـ has a kasra: ${ar("لِلرَّجُلِ")}. With attached pronouns it takes a fatḥa: ${ar("لَهُ، لَهَا، لَكَ، لَهُمْ، لَنَا")}. The exception is ${ar("لِي")} (for me).</p>
   <p><b>“To have”:</b> preposition + pronoun + indefinite noun: ${ar("لَهُ بَيْتٌ كَبِيرٌ")} = he has a big house. Also ${ar("عِنْدَهُ سَيَّارَةٌ")}, ${ar("مَعَهُمْ كِتَابٌ")}.</p>
   ${ex("وَكَانَ آزَرُ لَهُ وَلَدٌ رَشِيدٌ","And Azar had a rightly guided son.")}` },
 { id: "ha-kasra", part: 2, t: "هُ becomes هِ after a kasra or ي", a: "هُ ← هِ", src: "ai",
   sum: "The pronoun ‘his/him’ is read هِ after a kasra or a yāʾ: نَفْسِهِ, فِيهِ.",
   body: `<p>The attached pronoun ${ar("ـهُ")} changes to ${ar("ـهِ")} when the letter before it has a kasra or is a yāʾ. This makes it easier to pronounce, and the meaning doesn't change.</p>
   ${ex("فِي نَفْسِهِ","in himself (kasra on سِ → هِ)")}
   ${ex("يَسْأَلُ نَفْسَهُ","asks himself (fatḥa on سَ → stays هُ)")}
   ${ex("فِيهِ","in it (after yāʾ)")}` },

 // ---------------- Nominal sentence
 { id: "jumla-ismiyya", part: 3, t: "The nominal sentence", a: "الجُمْلَةُ الاسْمِيَّة", src: "pdf",
   sum: "Mubtadaʾ + khabar, both marfūʿ, agreeing in gender and number.",
   body: `<ul><li><b>Order:</b> the mubtadaʾ comes before the khabar.</li>
   <li><b>State:</b> both are marfūʿ (usually a ḍamma).</li>
   <li><b>Definiteness:</b> the mubtadaʾ is usually definite and the khabar usually indefinite.</li>
   <li><b>Agreement:</b> they match in gender and number.</li></ul>
   <p><b>The khabar can be:</b></p>
   ${dg("The door is open. (a single word)", [["البَابُ","mubtadaʾ","nominal"],["مَفْتُوحٌ","khabar","nominal"]])}
   ${dg("The man is in the house. (a prepositional phrase)", [["الرَّجُلُ","mubtadaʾ","nominal"],["فِي","ḥarf jarr","jarr"],["البَيْتِ","majrūr","jarr"]], [[1,2,"khabar","nominal"]])}
   ${dg("Zayd, his father is a scholar. (a whole sentence)", [["زَيْدٌ","mubtadaʾ","nominal"],["أَبُوهُ","mubtadaʾ 2","nominal"],["عَالِمٌ","khabar 2","nominal"]], [[1,2,"khabar of زَيْدٌ","nominal"]])}` },
 { id: "khabar-muqaddam", part: 3, t: "The fronted khabar", a: "الخَبَرُ المُقَدَّم", src: "pdf",
   sum: "If the mubtadaʾ is indefinite, the khabar (usually a prepositional phrase) comes first.",
   body: `<p>If the mubtadaʾ is indefinite, the usual order switches and the khabar comes first. Prepositional phrases can never be the mubtadaʾ, so they become the fronted khabar.</p>
   ${dg("In the house is a man.", [["فِي","ḥarf jarr","jarr"],["البَيْتِ","majrūr","jarr"],["رَجُلٌ","mubtadaʾ (delayed)","nominal"]], [[0,1,"khabar (fronted)","nominal"]])}
   <p>The same happens inside kāna's sentence:</p>
   ${dg("There was a very famous man in a village.", [["كَانَ","fiʿl nāqiṣ","kana"],["فِي قَرْيَةٍ","khabar (fronted)","kana"],["رَجُلٌ مَشْهُورٌ جِدًّا","ism (delayed)","kana"]])}
   ${dg("He has a son.", [["لَهُ","khabar (fronted)","nominal"],["وَلَدٌ","mubtadaʾ (delayed)","nominal"]])}` },
 { id: "istifham", part: 3, t: "Question words as mubtadaʾ", a: "اسْمُ الاسْتِفْهَام", src: "qisas",
   sum: "When a question noun like مَنْ is followed by a verb with its own doer, the question noun is the mubtadaʾ and the verbal sentence is its khabar.",
   body: `${tbl(["Arabic","English"],[["مَنْ","Who?"],["مَا / مَاذَا","What?"],["مَتَى","When?"],["أَيْنَ","Where?"],["كَمْ","How many/much?"],["كَيْفَ","How?"],["لِمَاذَا","Why? (لِـ + مَاذَا)"]])}
   <p>Question words are mabnī. They take the role of the slot they sit in.</p>
   ${dg("Who broke the idols?", [["مَنْ","mubtadaʾ","nominal"],["كَسَرَ","fiʿl","verbal"],["(هُوَ)","fāʿil (hidden)","verbal"],["الأَصْنَامَ؟","mafʿūl bihi","verbal"]], [[1,3,"khabar","nominal"]])}
   ${ex("لِمَاذَا يَسْجُدُ النَّاسُ؟","مَاذَا is majrūr by لِـ; لِمَاذَا connects to the verb.")}` },
 { id: "jumla-mahall", part: 3, t: "A sentence inside one of the 15 positions", a: "الجُمْلَةُ ذَاتُ المَحَلّ", src: "qisas",
   sum: "When a whole sentence fills a position (khabar, ḥāl…), it is ‘in the place of’ that state but governs itself inside.",
   body: `<p>When a sentence occupies one of the 15 places, it isn't governed by that place. Its own words keep their own endings, and the whole sentence is just <b>“in the place of”</b> rafʿ / naṣb.</p>
   ${dg("And Azar used to sell idols.", [["كَانَ","fiʿl nāqiṣ","kana"],["آزَرُ","ism of kāna","kana"],["يَبِيعُ","fiʿl · stays marfūʿ","verbal"],["الأَصْنَامَ","mafʿūl bihi","verbal"]], [[2,3,"khabar of kāna (in the place of naṣb)","kana"]])}
   ${dg("Azar had a son.", [["كَانَ","fiʿl nāqiṣ","kana"],["آزَرُ","ism of kāna","kana"],["لَهُ","khabar","nominal"],["وَلَدٌ","mubtadaʾ · stays marfūʿ","nominal"]], [[2,3,"khabar of kāna","kana"]])}` },

 // ---------------- Verbal sentence
 { id: "jumla-filiyya", part: 4, t: "The verbal sentence", a: "الجُمْلَةُ الفِعْلِيَّة", src: "pdf",
   sum: "Verb → doer (marfūʿ) → object (manṣūb).",
   body: `<ul><li><b>Order:</b> verb → doer → object.</li><li><b>State:</b> the doer is marfūʿ, the object manṣūb.</li></ul>
   ${dg("Zayd hit Bilal.", [["ضَرَبَ","fiʿl","verbal"],["زَيْدٌ","fāʿil","verbal"],["بِلَالًا","mafʿūl bihi","verbal"]])}
   ${ex("يَسْجُدُ النَّاسُ لِلْأَصْنَامِ","The people prostrate to the idols (النَّاسُ = fāʿil).")}` },
 { id: "golden-agreement", part: 4, t: "The Golden Rule of verb agreement", a: "المُطَابَقَة", src: "pdf",
   sum: "Verb first: match gender, NOT number. Doer first: match both.",
   body: `<ul><li><b>Verb comes first:</b> it matches the doer in gender but stays <b>singular</b>.</li>
   <li><b>Doer comes first:</b> the verb matches in gender <b>and</b> number.</li></ul>
   ${dg("The students went. (verb first: singular)", [["ذَهَبَ","verb · singular","verbal"],["الطُّلَّابُ","fāʿil · plural","verbal"]])}
   ${ex("ذَهَبَتِ الطَّالِبَاتُ","The female students went (feminine singular verb).")}
   ${dg("The students went. (doer first: plural)", [["الطُّلَّابُ","mubtadaʾ · plural","nominal"],["ذَهَبُوا","verb · plural","verbal"]])}
   ${ex("لِمَاذَا يَسْجُدُ النَّاسُ","يَسْجُدُ is singular because it comes before النَّاسُ.")}` },
 { id: "hidden-fail", part: 4, t: "The hidden fāʿil (and hidden ism of kāna)", a: "الضَّمِيرُ المُسْتَتِر", src: "qisas",
   sum: "A fāʿil never comes before its verb. If the doer was named earlier, the verb carries a hidden pronoun (huwa / hiya).",
   body: `<ul><li><b>The fāʿil of a fiʿl never comes before the fiʿl.</b> If a noun comes first, it has some other role (e.g. ism of kāna, mubtadaʾ).</li>
   <li><b>You can't give one verb both a noun and a pronoun as fāʿil.</b></li>
   <li>So the verb gets a <b>hidden pronoun</b> (مُسْتَتِر) as its fāʿil, referring back to the earlier noun.</li></ul>
   ${dg("And Azar used to sell idols.", [["كَانَ","fiʿl nāqiṣ","kana"],["آزَرُ","ism of kāna","kana"],["يَبِيعُ","fiʿl","verbal"],["(هُوَ)","fāʿil (hidden) = Azar","verbal"],["الأَصْنَامَ","mafʿūl bihi","verbal"]], [[2,4,"khabar of kāna","kana"]])}
   <p><b>Hidden vs written:</b> only singular forms like ${ar("يَفْعَلُ، تَفْعَلُ، فَعَلَ")} hide their pronoun. In ${ar("يَسْجُدُونَ")} the و is the written fāʿil (‘they’).</p>
   <p>The same applies to kāna. If its subject is already known, its ism is a hidden هُوَ: ${ar("وَكَانَ يَعْرِفُ…")}.</p>` },
 { id: "non-human-plural", part: 4, t: "Non-human plurals are feminine singular", a: "جَمْعُ غَيْرِ العَاقِل", src: "qisas",
   sum: "Plurals of things/animals take feminine singular adjectives, verbs and pronouns.",
   body: `${ex("أَيَّامٍ كَثِيرَةٍ","many days (كَثِيرَة, not كَثِيرِين)")}
   ${ex("أَصْنَامٌ كَثِيرَةٌ","many idols")}
   ${ex("أَنَّ الأَصْنَامَ لَا تَتَكَلَّمُ","that the idols don't speak (تَـ verb, hidden هِيَ)")}` },
 { id: "lazim", part: 4, t: "Transitive & intransitive verbs", a: "لَازِم · مُتَعَدٍّ", src: "qisas",
   sum: "A mutaʿaddī verb takes a direct object; a lāzim verb doesn't, and may reach one through a preposition.",
   body: `<ul><li><b>مُتَعَدٍّ (transitive):</b> needs an object: ${ar("أَكَلَ زَيْدٌ الخُبْزَ")}.</li>
   <li><b>لَازِم (intransitive):</b> no object: ${ar("نَامَ زَيْدٌ")}.</li>
   <li><b>Quasi-transitive:</b> some verbs aren't strong enough to take a direct object, so a prepositional phrase completes the meaning: ${ar("يَسْجُدُ لِـ")}.</li></ul>
   ${dg("worships these idols (direct object)", [["يَعْبُدُ","mutaʿaddī","verbal"],["هٰذِهِ الأَصْنَامَ","mafʿūl bihi","verbal"]])}
   ${dg("prostrates to these idols (through لِـ)", [["يَسْجُدُ","lāzim","verbal"],["لِهٰذِهِ الأَصْنَامِ","jārr + majrūr","jarr"]])}` },
 { id: "naib-fail", part: 4, t: "The passive sentence & nāʾib fāʿil", a: "نَائِبُ الفَاعِل", src: "pdf",
   sum: "In a passive sentence the doer is removed; the object becomes the deputy doer and is marfūʿ.",
   body: `<p>Passive past: ḍamma on the first letter, kasra on the second-to-last: ${ar("كَتَبَ ← كُتِبَ")}.</p>
   ${dg("The lesson was written.", [["كُتِبَ","passive verb","verbal"],["الدَّرْسُ","nāʾib fāʿil · rafʿ","verbal"]])}` },

 // ---------------- Manṣūb roles
 { id: "maful-bihi", part: 5, t: "Mafʿūl bihi (direct object)", a: "المَفْعُولُ بِهِ", src: "pdf",
   sum: "The direct object, manṣūb. A full sentence can't be a mafʿūl bihi, so أَنَّ shrinks it to fit (exception: speech after قَالَ).",
   body: `${dg("The student read the book.", [["قَرَأَ","fiʿl","verbal"],["الطَّالِبُ","fāʿil","verbal"],["الكِتَابَ","mafʿūl bihi","verbal"]])}
   <p><b>From Qisas 1.2:</b> a mafʿūl bihi can never be a full sentence. To use a sentence as an object, Arabic puts ${ar("أَنَّ")} in front. أَنَّ + its ism + khabar works like a maṣdar, small enough to fit the object slot.</p>
   ${dg("He knows that the idols are stones.", [["يَعْرِفُ","fiʿl + fāʿil","verbal"],["أَنَّ","anna","inna"],["الأَصْنَامَ","ism of anna","inna"],["حِجَارَةٌ","khabar of anna","inna"]], [[1,3,"mafʿūl bihi (works like a maṣdar)","verbal"]])}
   <p class="ai-note"><b>AI note (check with the sheikh):</b> the main exception is quoted speech after ${ar("قَالَ / يَقُولُ")} (مَقُولُ القَوْل). There, a whole sentence stands in the place of the object. Verbs like ${ar("سَأَلَ")} can also take two objects.</p>` },
 { id: "maful-mutlaq", part: 5, t: "Mafʿūl muṭlaq (absolute object)", a: "المَفْعُولُ المُطْلَق", src: "pdf",
   sum: "A maṣdar of the verb, manṣūb, for emphasis or manner. جِدًّا (‘very’) is one.",
   body: `${dg("I hit him hard.", [["ضَرَبْتُهُ","fiʿl + fāʿil + mafʿūl","verbal"],["ضَرْبًا","mafʿūl muṭlaq","acc"]])}
   <p>${ar("جِدًّا")} = ‘very’. It is a mafʿūl muṭlaq of an unstated verb (${ar("جَدَّ جِدًّا")}), so it is always manṣūb with tanwīn.</p>
   ${dg("a very famous man", [["رَجُلٌ","mawṣūf","phrase"],["مَشْهُورٌ","ṣifa","phrase"],["جِدًّا","mafʿūl muṭlaq","acc"]])}` },
 { id: "maful-fihi", part: 5, t: "Mafʿūl fīhi (adverb of time/place)", a: "المَفْعُولُ فِيهِ (الظَّرْف)", src: "pdf",
   sum: "Answers when/where. Manṣūb. Adverbs like قَبْلَ are relational, so they are muḍāf.",
   body: `${dg("I read the Quran at night.", [["قَرَأْتُ","fiʿl + fāʿil","verbal"],["القُرْآنَ","mafʿūl bihi","verbal"],["لَيْلًا","mafʿūl fīhi","acc"]])}
   ${dg("many days ago", [["قَبْلَ","mafʿūl fīhi · muḍāf","acc"],["أَيَّامٍ كَثِيرَةٍ","muḍāf ilayh","phrase"]])}` },
 { id: "maful-lahu", part: 5, t: "Mafʿūl lahu (object of reason)", a: "المَفْعُولُ لَهُ", src: "pdf",
   sum: "Answers why. Manṣūb.",
   body: dg("I didn't kill him out of fear.", [["مَا","lā/mā nāfiya","particle"],["قَتَلْتُهُ","fiʿl + fāʿil + mafʿūl","verbal"],["خَوْفًا","mafʿūl lahu","acc"]]) },
 { id: "hal", part: 5, t: "Ḥāl (state)", a: "الحَال · ذُو الحَال", src: "qisas",
   sum: "Describes the state of the doer or object while the action happens. Manṣūb; can be a whole sentence.",
   body: `<p>The ḥāl explains the state of the fāʿil, the mafʿūl, or both. The one being described is the <b>ذُو الحَال</b>.</p>
   ${dg("Zayd came, walking.", [["جَاءَ","fiʿl","verbal"],["زَيْدٌ","fāʿil · dhul-ḥāl","verbal"],["مَاشِيًا","ḥāl","acc"]])}
   <p>The ḥāl can be a whole sentence, in the place of naṣb, governing itself:</p>
   ${dg("He sees the people prostrating to the idols.", [["يَرَى","fiʿl","verbal"],["النَّاسَ","mafʿūl bihi · dhul-ḥāl","verbal"],["يَسْجُدُونَ","fiʿl + fāʿil","verbal"],["لِلْأَصْنَامِ","jārr + majrūr","jarr"]], [[2,3,"ḥāl (a whole sentence)","acc"]])}` },

 // ---------------- Kāna & inna
 { id: "governing-agents", part: 6, t: "Governing agents", a: "العَوَامِل", src: "qisas",
   sum: "Prepositions, kāna (and sisters) and inna (and sisters) change the endings of the words they govern.",
   body: `${ex("قَامَ الرَّجُلُ فِي البَيْتِ","Prepositions → jarr.")}
   ${ex("كَانَ الرَّجُلُ قَائِمًا","Imperfect verbs (kāna) → khabar manṣūb.")}
   ${ex("إِنَّ الرَّجُلَ قَائِمٌ","Particles that resemble verbs → ism manṣūb.")}` },
 { id: "kana", part: 6, t: "Kāna (was)", a: "كَانَ", src: "pdf",
   sum: "Kāna + ism (marfūʿ) + khabar (manṣūb). With a past verb: ‘had done’. With a present verb: ‘used to’.",
   body: `<p>Kāna enters a nominal sentence. Its ism stays marfūʿ and its khabar becomes manṣūb. It is a فِعْلٌ نَاقِص (incomplete verb), so it isn't complete with just a subject.</p>
   ${dg("The man was standing.", [["كَانَ","fiʿl nāqiṣ","kana"],["الرَّجُلُ","ism of kāna · rafʿ","kana"],["قَائِمًا","khabar of kāna · naṣb","kana"]])}
   <p><b>Tense meanings:</b></p>
   <ul><li>كَانَ + past verb = <b>distant past</b> (“had”): ${ar("كَانَ نَصَرَ")} he had helped.</li>
   <li>كَانَ + present verb = <b>past continuous</b> (“used to / would”), done repeatedly in the past: ${ar("كَانَ آزَرُ يَبِيعُ الأَصْنَامَ")}.</li></ul>
   <p>Kāna is a verb, so it conjugates (كَانُوا، كَانَتْ…). Its khabar can be a word, a prepositional phrase, or a whole sentence.</p>` },
 { id: "inna", part: 6, t: "Inna & its sisters", a: "الحُرُوفُ المُشَبَّهَةُ بِالفِعْل", src: "pdf",
   sum: "Ism manṣūb + khabar marfūʿ. أَنَّ (‘that’) is one of them.",
   body: `${dg("Indeed, the man is standing.", [["إِنَّ","inna","inna"],["الرَّجُلَ","ism of inna · naṣb","inna"],["قَائِمٌ","khabar of inna · rafʿ","inna"]])}
   ${tbl(["Arabic","English"],[["إِنَّ","indeed"],["أَنَّ","that"],["كَأَنَّ","as though"],["لَيْتَ","if only"],["لٰكِنَّ","but, however"],["لَعَلَّ","perhaps, hopefully"]])}
   ${dg("He knows that the idols are stones.", [["يَعْرِفُ","fiʿl","verbal"],["أَنَّ","anna","inna"],["الأَصْنَامَ","ism · fatḥa","inna"],["حِجَارَةٌ","khabar · ḍamma","inna"]])}` },

 // ---------------- Followers & special nouns
 { id: "sifa", part: 7, t: "Mawṣūf & ṣifa (descriptive phrase)", a: "المَوْصُوف وَالصِّفَة", src: "pdf",
   sum: "The adjective comes after the noun and matches it in gender, number, definiteness and state.",
   body: `${tbl(["Match","Example"],[["Gender","طَالِبَةٌ ذَكِيَّةٌ"],["Number","طُلَّابٌ مُجْتَهِدُونَ"],["Definiteness","البَيْتُ الكَبِيرُ"],["State","فِي البَيْتِ الكَبِيرِ"]])}
   ${tbl(["","Iḍāfa","Ṣifa"],[["Meaning","Ownership","Description"],["First word","No ال, no tanwīn","Can have ال or tanwīn"],["Second word","Always jarr","Matches the first"],["Example","بَيْتُ الطَّالِبِ","بَيْتٌ كَبِيرٌ"]])}` },
 { id: "tawabi", part: 7, t: "Followers: badal & tawkīd", a: "التَّوَابِع: البَدَل · التَّوْكِيد", src: "ai",
   sum: "A badal restates a noun; a tawkīd lafẓī repeats a word for emphasis. Both copy the state of what they follow.",
   body: `<p>Like the ṣifa, these words are <b>followers</b> (تَوَابِع). Their ending copies the word they follow.</p>
   <ul><li><b>Badal (بَدَل):</b> restates the earlier noun: ${ar("أَصْنَامٌ، أَصْنَامٌ كَثِيرَةٌ")}. The noun after a demonstrative (${ar("هٰذَا الرَّجُلِ")}) is also usually analysed as a badal. In class we call it the mushār ilayh.</li>
   <li><b>Tawkīd lafẓī (تَوْكِيدٌ لَفْظِيّ):</b> repeats a word for emphasis: ${ar("كَثِيرَةٍ كَثِيرَةٍ")}.</li></ul>` },
 { id: "ism-ishara", part: 7, t: "Demonstratives (ism ishāra)", a: "اسْمُ الإِشَارَة · المُشَارُ إِلَيْه", src: "qisas",
   sum: "هٰذَا + definite noun = a phrase (this man). هٰذَا + indefinite noun = a sentence (this is a man).",
   body: `${dg("This is a man. (a sentence: the noun is indefinite)", [["هٰذَا","mubtadaʾ","nominal"],["رَجُلٌ","khabar","nominal"]])}
   ${dg("this man (a phrase: the noun is definite)", [["هٰذَا","ism ishāra","phrase"],["الرَّجُلُ","mushār ilayh","phrase"]])}
   <p>The noun pointed to is the <b>mushār ilayh</b>. Demonstratives are mabnī; the mushār ilayh shows the state.</p>
   ${tbl(["","Near (this/these)","Far (that/those)"],[["Singular m / f","هٰذَا / هٰذِهِ","ذٰلِكَ / تِلْكَ"],["Dual m","هٰذَانِ / هٰذَيْنِ","ذَانِكَ / ذَيْنِكَ"],["Dual f","هَاتَانِ / هَاتَيْنِ","تَانِكَ / تَيْنِكَ"],["Plural","هٰؤُلَاءِ","أُولٰئِكَ"]])}` },
 { id: "ism-fail", part: 7, t: "Ism fāʿil & ism mafʿūl", a: "اسْمُ الفَاعِل · اسْمُ المَفْعُول", src: "qisas",
   sum: "فَاعِل = the doer (-er / -ing); مَفْعُول = the one it's done to. Nouns, free of tense.",
   body: `<p>Put a three-letter root on the pattern ${ar("فَاعِلٌ")} for the doer (“he is a helper”, “he is seeing”), or ${ar("مَفْعُولٌ")} for the receiver. These are nouns, free of tense: ${ar("هُوَ عَالِمٌ")} (he is a scholar), ${ar("بَائِعُ الأَصْنَامِ")}, ${ar("مَشْهُورٌ")}.</p>
   ${tbl(["","Ism fāʿil","Ism mafʿūl"],[["M sing.","فَاعِلٌ","مَفْعُولٌ"],["M dual","فَاعِلَانِ / فَاعِلَيْنِ","مَفْعُولَانِ / مَفْعُولَيْنِ"],["M plural","فَاعِلُونَ / فَاعِلِينَ","مَفْعُولُونَ / مَفْعُولِينَ"],["F sing.","فَاعِلَةٌ","مَفْعُولَةٌ"],["F dual","فَاعِلَتَانِ / فَاعِلَتَيْنِ","مَفْعُولَتَانِ / مَفْعُولَتَيْنِ"],["F plural","فَاعِلَاتٌ / فَاعِلَاتٍ","مَفْعُولَاتٌ / مَفْعُولَاتٍ"]])}` },

 // ---------------- Particles
 { id: "waw", part: 8, t: "Wāw istināf vs wāw ʿaṭf", a: "وَاوُ الاسْتِئْنَاف · وَاوُ العَطْف", src: "qisas",
   sum: "Usually ‘and’. Istināf starts a new sentence; ʿaṭf joins words so they share a role.",
   body: `<ul><li><b>Wāw istināf:</b> the start of a new sentence. Translated “and”, but grammatically separate from what came before: ${ar("وَكَانَ اسْمُ هٰذَا الرَّجُلِ آزَرَ")}.</li>
   <li><b>Wāw ʿaṭf (conjunction):</b> joins what follows to something before it, sharing its role. You don't need to repeat words: ${ar("وَيَرَى النَّاسَ يَعْبُدُونَ")} (no need to repeat كَانَ إِبْرَاهِيمُ).</li></ul>` },
 { id: "atf", part: 8, t: "Conjunctions (ḥurūf al-ʿaṭf)", a: "حُرُوفُ العَطْف", src: "qisas",
   sum: "All are mabnī. The joined word (maʿṭūf) takes the same role and state.",
   body: tbl(["Arabic","English"],[["وَ","and"],["فَـ","and then / so"],["ثُمَّ","then (after a gap)"],["بَلْ","rather"],["أَوْ","or"],["لٰكِنْ","but"],["أَمْ","or (in questions)"]]) },
 { id: "negation", part: 8, t: "Negation: مَا and لَا", a: "النَّفْي", src: "qisas",
   sum: "مَا negates the past; لَا negates the present/future. Neither changes the verb's ending.",
   body: `${ex("مَا نَصَرَ / مَا نُصِرَ","He did not help / was not helped.")}
   ${ex("لَا يَنْصُرُ / لَا يُنْصَرُ","He does not (will not) help / is not helped.")}
   <p>لَا nāfiya is non-governing: the verb stays marfūʿ (${ar("لَا تَتَكَلَّمُ")}). Compare لَا of prohibition, which causes jazm (${ar("لَا تَكْتُبْ")}).</p>` },
 { id: "qad", part: 8, t: "Qad (near past)", a: "قَدْ", src: "pdf",
   sum: "قَدْ + past verb = ‘has (just) done’. Not used together with مَا.",
   body: `${ex("قَدْ نَصَرَ","He has helped.")}${ex("قَدْ وَصَلَ رَسُولُ اللّٰهِ","The Messenger of Allah has just arrived.")}` },

 // ---------------- Verb engine
 { id: "madi", part: 9, t: "The past tense (14 forms)", a: "الفِعْلُ المَاضِي", src: "pdf",
   sum: "Built on فَعَلَ. Endings show person, gender and number. Mabnī.",
   body: tbl(["","Masc.","Fem."],[["3rd sing.","فَعَلَ","فَعَلَتْ"],["3rd dual","فَعَلَا","فَعَلَتَا"],["3rd plural","فَعَلُوا","فَعَلْنَ"],["2nd sing.","فَعَلْتَ","فَعَلْتِ"],["2nd dual","فَعَلْتُمَا","فَعَلْتُمَا"],["2nd plural","فَعَلْتُمْ","فَعَلْتُنَّ"],["1st (I / we)","فَعَلْتُ","فَعَلْنَا"]]) + `<p>Passive: ḍamma on the first letter, kasra on the second-to-last: ${ar("نُصِرَ")}.</p>` },
 { id: "mudari", part: 9, t: "The present/future tense", a: "الفِعْلُ المُضَارِع", src: "pdf",
   sum: "Prefix أ ن ت ي. Marfūʿ (ḍamma) by default when nothing governs it.",
   body: tbl(["","Masc.","Fem."],[["3rd sing.","يَفْعَلُ","تَفْعَلُ"],["3rd dual","يَفْعَلَانِ","تَفْعَلَانِ"],["3rd plural","يَفْعَلُونَ","يَفْعَلْنَ"],["2nd sing.","تَفْعَلُ","تَفْعَلِينَ"],["2nd dual","تَفْعَلَانِ","تَفْعَلَانِ"],["2nd plural","تَفْعَلُونَ","تَفْعَلْنَ"],["1st (I / we)","أَفْعَلُ","نَفْعَلُ"]]) + `<p>Passive: ḍamma on the prefix, fatḥa on the second-to-last: ${ar("يُفْعَلُ")}.</p><p>When no particle governs it, the muḍāriʿ is <b>marfūʿ</b>: a ḍamma (${ar("يَبِيعُ")}), or a nūn for the ـونَ/ـانِ/ـينَ forms.</p>` },
 { id: "amr-nahy", part: 9, t: "Commands & prohibitions", a: "الأَمْر وَالنَّهْي", src: "pdf",
   sum: "Command: jazm, drop prefix, add enabling alif. Prohibition: لَا + jazm, keep prefix.",
   body: `<ol><li>Give it jazm (sukūn, or drop the nūn).</li><li>Drop the prefix.</li><li>Add the enabling alif: ${ar("اِ")} if the middle letter has fatḥa/kasra, ${ar("اُ")} if ḍamma.</li></ol>
   ${ex("يَكْتُبُ ← اُكْتُبْ","Write!")}${ex("يَفْتَحُ ← اِفْتَحْ","Open!")}
   <p><b>Hollow verbs</b> drop their weak middle letter and need no alif: ${ar("يَقُولُ ← قُلْ")}, ${ar("يَبِيعُ ← بِعْ")}.</p>
   <p><b>Prohibition:</b> ${ar("لَا")} + present + jazm, prefix kept: ${ar("لَا تَذْهَبْ، لَا تَذْهَبُوا، لَا تَذْهَبْنَ")}.</p>` },
 { id: "jazm", part: 9, t: "The rules of jazm", a: "الجَزْم", src: "pdf",
   sum: "Ḍamma → sukūn; ـانِ/ـونَ/ـينَ drop the nūn; feminine plural keeps its nūn.",
   body: `${ex("يَكْتُبُ ← لَا تَكْتُبْ","Don't write!")}${ex("تَكْتُبَانِ ← لَا تَكْتُبَا","Don't write, you two!")}${ex("تَكْتُبُونَ ← لَا تَكْتُبُوا","Don't write, all of you!")}${ex("لَا تَكْتُبْنَ","Don't write, women! (nūn kept)")}` },
 { id: "verb-forms", part: 9, t: "Verb forms (awzān)", a: "الأَوْزَان", src: "pdf",
   sum: "Forms I–X: past, present and command patterns.",
   body: tbl(["Form","Past","Present","Command","Note"],[["I","فَعَلَ","يَفْعَلُ","اِفْعَلْ / اُفْعُلْ","Enabling alif"],["II","فَعَّلَ","يُفَعِّلُ","فَعِّلْ","No alif"],["III","فَاعَلَ","يُفَاعِلُ","فَاعِلْ","No alif"],["IV","أَفْعَلَ","يُفْعِلُ","أَفْعِلْ","Starts with hamza"],["V","تَفَعَّلَ","يَتَفَعَّلُ","تَفَعَّلْ","No alif"],["VI","تَفَاعَلَ","يَتَفَاعَلُ","تَفَاعَلْ","No alif"],["VII","اِنْفَعَلَ","يَنْفَعِلُ","اِنْفَعِلْ","اِ"],["VIII","اِفْتَعَلَ","يَفْتَعِلُ","اِفْتَعِلْ","اِ"],["X","اِسْتَفْعَلَ","يَسْتَفْعِلُ","اِسْتَفْعِلْ","اِ"]]) + ex("تَكَلَّمَ / يَتَكَلَّمُ","to speak: Form V") },

 // ---------------- Pronouns
 { id: "munfasil", part: 10, t: "Detached pronouns", a: "الضَّمَائِرُ المُنْفَصِلَة", src: "pdf",
   sum: "Standalone pronouns, used as the mubtadaʾ.",
   body: tbl(["","Masc.","Fem."],[["3rd sing.","هُوَ","هِيَ"],["3rd dual","هُمَا","هُمَا"],["3rd plural","هُمْ","هُنَّ"],["2nd sing.","أَنْتَ","أَنْتِ"],["2nd dual","أَنْتُمَا","أَنْتُمَا"],["2nd plural","أَنْتُمْ","أَنْتُنَّ"],["1st (I / we)","أَنَا","نَحْنُ"]]) },
 { id: "muttasil", part: 10, t: "Attached pronouns", a: "الضَّمَائِرُ المُتَّصِلَة", src: "pdf",
   sum: "On a noun: possessor (muḍāf ilayh). On a verb: object. On a preposition: majrūr. All mabnī.",
   body: `${tbl(["Suffix","On a noun","On a verb","On a preposition"],[["ـهُ","كِتَابُهُ his book","نَصَرَهُ helped him","فِيهِ in it"],["ـهَا","كِتَابُهَا","نَصَرَهَا","فِيهَا"],["ـكَ","كِتَابُكَ","نَصَرَكَ","فِيكَ"],["ـي / ـنِي","كِتَابِي","نَصَرَنِي","فِيَّ"],["ـنَا","كِتَابُنَا","نَصَرَنَا","فِينَا"],["ـهُمْ","كِتَابُهُمْ","نَصَرَهُمْ","فِيهِمْ"]])}
   <ul><li>“Me” on a verb is always ${ar("ـنِي")}: ${ar("رَفَعَنِي")}. The silent alif of ـوا drops: ${ar("ضَرَبُونِي، ضَرَبُوهُ")}.</li>
   <li>${ar("إِلَى + ي = إِلَيَّ")}, ${ar("عَلَى + ي = عَلَيَّ")}.</li></ul>` }
];

/* ---------- Ten Lessons of Arabic + agreement rules ---------- */
(function () {
  const R = window.RULES;
  const upd = (id, o) => { const r = R.find((x) => x.id === id); Object.assign(r, o); };
  const after = (id, rule) => { const i = R.findIndex((x) => x.id === id); R.splice(i + 1, 0, rule); };

  after("ism-types", { id: "marifa-nakira", part: 0, t: "Definite & indefinite (maʿrifa / nakira)", a: "مَعْرِفَة · نَكِرَة", src: "ten",
    sum: "ال makes a common noun definite, and the tanwīn becomes a single vowel. Proper nouns are definite already.",
    body: `<ul><li>A common noun is <b>nakira</b> (indefinite) and has tanwīn: ${ar("رَجُلٌ")} a man.</li>
    <li>Adding ${ar("ال")} makes it <b>maʿrifa</b> (definite) and the double vowel becomes single: ${ar("رَجُلٌ ← اَلرَّجُلُ")}.</li>
    <li>Proper nouns (${ar("خَالِدٌ، مَحْمُودٌ")}) are maʿrifa by default, without ال.</li>
    <li>ال can also mean a <b>whole class</b>: ${ar("اَلْإِنْسَانُ")} mankind, ${ar("اَلْحَمْدُ")} all praise.</li></ul>
    ${dg("The man is knowledgeable.", [["اَلرَّجُلُ","mubtadaʾ · maʿrifa","nominal"],["عَالِمٌ","khabar · nakira","nominal"]])}` });
  after("marifa-nakira", { id: "gender", part: 0, t: "Masculine & feminine", a: "مُذَكَّر · مُؤَنَّث", src: "ten",
    sum: "Add a round tāʾ (ة) to make the feminine. Khabar and ṣifa must match the gender.",
    body: `${ex("اَلرَّجُلُ صَالِحٌ","The man is pious.")}${ex("اَلْمَرْأَةُ صَالِحَةٌ","The woman is pious.")}${ex("اَلْبِنْتُ عَالِمَةٌ","The girl is knowledgeable.")}
    <p>Verbs show gender too: ${ar("ذَهَبَ")} he went, ${ar("ذَهَبَتْ")} she went; ${ar("يَذْهَبُ")} he goes, ${ar("تَذْهَبُ")} she goes.</p>` });
  after("gender", { id: "dual-plural", part: 0, t: "Singular, dual & plural", a: "اَلْوَاحِد · اَلتَّثْنِيَة · اَلْجَمْع", src: "ten",
    sum: "Dual: ـَانِ (rafʿ) / ـَيْنِ (naṣb, jarr). Sound masculine plural: ـُونَ (rafʿ) / ـِينَ (naṣb, jarr).",
    body: `${tbl(["State","Singular","Dual","Plural"],[["Rafʿ","مُسْلِمٌ","مُسْلِمَانِ","مُسْلِمُونَ"],["Naṣb","مُسْلِمًا","مُسْلِمَيْنِ","مُسْلِمِينَ"],["Jarr","مُسْلِمٍ","مُسْلِمَيْنِ","مُسْلِمِينَ"]])}
    <p>Many plurals are <b>broken plurals</b> that change the word's shape: ${ar("كِتَابٌ ← كُتُبٌ")}, ${ar("رَجُلٌ ← رِجَالٌ")}.</p>
    <p><b>Nūn dropped in iḍāfa:</b> the nūn of a dual or plural drops when it is a muḍāf:</p>
    ${ex("قَلَمَا زَيْدٍ","Zayd's two pens (from قَلَمَانِ)")}${ex("مُسْلِمُو مِصْرَ","the Muslims of Egypt (from مُسْلِمُونَ)")}${ex("طَالِبُو عِلْمٍ","seekers of knowledge (from طَالِبُونَ)")}` });

  upd("non-human-plural", { t: "Non-human plurals are treated as feminine singular", src: "qisas",
    sum: "A plural of things or animals takes ‘she’: the adjective, verb, pronoun and demonstrative are all feminine singular.",
    body: `<p>When a plural refers to things or animals (not people), everything that agrees with it is <b>feminine singular</b>:</p>
    ${tbl(["What agrees","Form used","Example"],[["Adjective (ṣifa)","feminine singular","أَصْنَامٌ كَثِيرَةٌ"],["Present verb","تَفْعَلُ (‘she’ form)","اَلْأَصْنَامُ لَا تَتَكَلَّمُ"],["Past verb","فَعَلَتْ","اَلْكُتُبُ سَقَطَتْ"],["Hidden pronoun","هِيَ","لَا تَسْمَعُ (هِيَ)"],["Attached pronoun","ـهَا","اَلْأَصْنَامُ وَطَعَامُهَا"],["Demonstrative","هٰذِهِ / تِلْكَ","هٰذِهِ الْأَصْنَامُ"]])}
    <p>Human plurals use the plural forms instead: ${ar("اَلرِّجَالُ ذَهَبُوا")}, ${ar("هُمْ")}, ${ar("هٰؤُلَاءِ")}.</p>` });
  after("non-human-plural", { id: "collective", part: 4, t: "Collective nouns", a: "اسْمُ الجِنْس الجَمْعِيّ", src: "ai",
    sum: "Words like ذُبَاب (flies) and سَحَاب (clouds) are a group in one singular form. Add ة for one unit.",
    body: `<ul><li>${ar("ذُبَابٌ")} flies → ${ar("ذُبَابَةٌ")} one fly; ${ar("تُفَّاحٌ")} apples → ${ar("تُفَّاحَةٌ")} one apple; ${ar("سَحَابٌ")} clouds.</li>
    <li>They are usually treated as <b>masculine singular</b>: ${ar("أَنَّ الذُّبَابَ يَجْلِسُ")} (يَجْلِسُ, hidden هُوَ).</li>
    <li>${ar("اَلنَّاسُ")} (people) is plural in meaning, so it takes ${ar("هُمْ")} and the ـُونَ forms when it comes first: ${ar("اَلنَّاسُ يَسْجُدُونَ")}.</li></ul>` });

  upd("idafa", { body: R.find((x) => x.id === "idafa").body + `<p><b>Ten Lessons method:</b> take out ‘of’ or ’s. If you removed ’s, swap the order (‘Mahmood's pen’ → ‘pen Mahmood’ → ${ar("قَلَمُ مَحْمُودٍ")}). Give the muḍāf a single ḍamma (or whatever its role needs) and the muḍāf ilayh kasra(s).</p>` });
  after("jumla-filiyya", { id: "idafa-as-fail", part: 4, t: "An iḍāfa as fāʿil or mafʿūl", a: "المُضَاف فَاعِلًا أَوْ مَفْعُولًا", src: "ten",
    sum: "A whole iḍāfa can be the fāʿil or mafʿūl. The case ending shows only on the muḍāf; the muḍāf ilayh stays majrūr.",
    body: `${dg("Mahmood's servant opened the door.", [["فَتَحَ","fiʿl","verbal"],["خَادِمُ","muḍāf · ḍamma","phrase"],["مَحْمُودٍ","muḍāf ilayh","phrase"],["الْبَابَ","mafʿūl bihi","verbal"]], [[1,2,"fāʿil","verbal"]])}
    ${dg("The servant opened the door of the house.", [["فَتَحَ","fiʿl","verbal"],["الْخَادِمُ","fāʿil","verbal"],["بَابَ","muḍāf · fatḥa","phrase"],["الْبَيْتِ","muḍāf ilayh","phrase"]], [[2,3,"mafʿūl bihi","verbal"]])}
    ${ex("فَتَحَ خَادِمُ مَحْمُودٍ بَابَ الْبَيْتِ","Mahmood's servant opened the door of the house.")}` });
  after("madi", { id: "sighah", part: 9, t: "Ṣīgha names & the root letters", a: "الصِّيغَة · فَاء · عَيْن · لَام", src: "ten",
    sum: "Each verb form (ṣīgha) is named by number, gender and person. The three root letters are the fāʾ, ʿayn and lām of the word.",
    body: `${tbl(["Term","Arabic","Meaning"],[["Singular / dual / plural","وَاحِد / تَثْنِيَة / جَمْع",""],["3rd / 2nd / 1st person","غَائِب / حَاضِر / مُتَكَلِّم","absent / present / speaker"],["Masculine / feminine","مُذَكَّر / مُؤَنَّث",""],["He did","وَاحِدٌ مُذَكَّرٌ غَائِبٌ","the basic form"],["I / we did","وَاحِدٌ مُتَكَلِّمٌ / جَمْعٌ مُتَكَلِّمٌ",""]])}
    <p>The basic form ${ar("فَعَلَ")} has three root letters: the first is the ${ar("فَاءُ الْكَلِمَةِ")}, the second the ${ar("عَيْنُ الْكَلِمَةِ")}, the third the ${ar("لَامُ الْكَلِمَةِ")}. In ${ar("نَصَرَ")}: ن = fāʾ, ص = ʿayn, ر = lām.</p>
    <p>“He” forms can also mean “it” (any masculine thing), and “she” forms “it” (any feminine thing).</p>` });
  upd("mudari", { body: R.find((x) => x.id === "mudari").body + `<p><b>Ḥurūf al-muḍāriʿ:</b> the prefix letters ${ar("أ، ن، ي، ت")} are called ${ar("حُرُوفُ الْمُضَارِعِ")}.</p>
    <p><b>The ʿayn vowel varies:</b> learn each verb's past + present together: ${ar("نَصَرَ يَنْصُرُ")}, ${ar("ضَرَبَ يَضْرِبُ")}, ${ar("فَتَحَ يَفْتَحُ")}, ${ar("سَمِعَ يَسْمَعُ")}.</p>` });
  upd("amr-nahy", { body: R.find((x) => x.id === "amr-nahy").body + `<p><b>Ten Lessons:</b> the ʿayn of the command and prohibition takes the <b>same vowel</b> as in the muḍāriʿ: ${ar("يَسْمَعُ ← اِسْمَعْ، لَا تَسْمَعْ")}, ${ar("يَضْرِبُ ← اِضْرِبْ، لَا تَضْرِبْ")}, ${ar("يَنْصُرُ ← اُنْصُرْ، لَا تَنْصُرْ")}. The hamzat al-waṣl is never a fatḥa, and the prohibition has no hamzat al-waṣl. The لَا of prohibition is called ${ar("لَا النَّاهِيَة")}.</p>` });
  upd("states", { body: R.find((x) => x.id === "states").body + `<p><b>Jazm</b> is a fourth state, for verbs only: the ḍamma becomes a sukūn, or the nūn drops: ${ar("لَمْ يَضْرِبْ")} he did not hit.</p>` });
  upd("huruf-jarr", { body: R.find((x) => x.id === "huruf-jarr").body + `<p><b>Seven less common prepositions (Ten Lessons):</b></p>
    ${tbl(["Arabic","Meaning","Example"],[["تَـ","by (oath, only with Allah)","تَاللّٰهِ"],["مُذْ / مُنْذُ","since","مُنْذُ يَوْمِ الْجُمُعَةِ"],["رُبَّ","many a (noun after is singular)","رُبَّ رَجُلٍ نَصَرْتُهُ"],["خَلَا / حَاشَا / عَدَا","except","جَاءَ الْقَوْمُ عَدَا خَالِدٍ"]])}` });
  upd("sifa", { body: R.find((x) => x.id === "sifa").body + `<p><b>Proper-noun mawṣūf:</b> a proper noun is already definite, so its ṣifa takes ال: ${ar("خَالِدٌ الْفَاتِحُ")} Khalid the conqueror, ${ar("مَحْمُودٌ الْمَلِكُ")} the king Mahmood.</p>
    <p><b>Ten Lessons method:</b> translate each word, swap the order (‘pious man’ → ${ar("رَجُلٌ صَالِحٌ")}), then make the ṣifa match.</p>` });
  upd("jumla-ismiyya", { body: R.find((x) => x.id === "jumla-ismiyya").body + `<p><b>Ten Lessons method:</b> take out “is”, translate both words, and give both ḍammas: ‘Mahmood is knowledgeable’ → ${ar("مَحْمُودٌ عَالِمٌ")}.</p>` });
})();

(function () {
  const R = window.RULES;
  const upd = (id, o) => Object.assign(R.find((x) => x.id === id), o);
  upd("madi", { sum: "Built on فَعَلَ. Endings show person, gender and number. Mabnī. Passive: ḍamma on the 1st letter, kasra on the 2nd-to-last.",
    body: tbl(["Who","Active","Passive"],[["He","فَعَلَ","فُعِلَ"],["They (2 m.)","فَعَلَا","فُعِلَا"],["They (m.)","فَعَلُوا","فُعِلُوا"],["She","فَعَلَتْ","فُعِلَتْ"],["They (2 f.)","فَعَلَتَا","فُعِلَتَا"],["They (f.)","فَعَلْنَ","فُعِلْنَ"],["You (m.)","فَعَلْتَ","فُعِلْتَ"],["You (2)","فَعَلْتُمَا","فُعِلْتُمَا"],["You (m. pl.)","فَعَلْتُمْ","فُعِلْتُمْ"],["You (f.)","فَعَلْتِ","فُعِلْتِ"],["You (f. pl.)","فَعَلْتُنَّ","فُعِلْتُنَّ"],["I","فَعَلْتُ","فُعِلْتُ"],["We","فَعَلْنَا","فُعِلْنَا"]]) +
    dg("He helped. → He was helped.", [["نَصَرَ","active","verbal"],["نُصِرَ","passive","verbal"]]) });
  upd("mudari", { sum: "Prefix أ ن ي ت. Marfūʿ (ḍamma) by default. Passive: ḍamma on the prefix, fatḥa on the 2nd-to-last.",
    body: tbl(["Who","Active","Passive"],[["He","يَفْعَلُ","يُفْعَلُ"],["They (2 m.)","يَفْعَلَانِ","يُفْعَلَانِ"],["They (m.)","يَفْعَلُونَ","يُفْعَلُونَ"],["She","تَفْعَلُ","تُفْعَلُ"],["They (2 f.)","تَفْعَلَانِ","تُفْعَلَانِ"],["They (f.)","يَفْعَلْنَ","يُفْعَلْنَ"],["You (m.)","تَفْعَلُ","تُفْعَلُ"],["You (2)","تَفْعَلَانِ","تُفْعَلَانِ"],["You (m. pl.)","تَفْعَلُونَ","تُفْعَلُونَ"],["You (f.)","تَفْعَلِينَ","تُفْعَلِينَ"],["You (f. pl.)","تَفْعَلْنَ","تُفْعَلْنَ"],["I","أَفْعَلُ","أُفْعَلُ"],["We","نَفْعَلُ","نُفْعَلُ"]]) +
    `<p>When nothing governs it, the muḍāriʿ is <b>marfūʿ</b>: a ḍamma (${ar("يَبِيعُ")}), or a nūn for the ـونَ/ـانِ/ـينَ forms. The prefix letters ${ar("أ ن ي ت")} are the ḥurūf al-muḍāriʿ. The ʿayn vowel varies, so learn past + present together: ${ar("نَصَرَ يَنْصُرُ، ضَرَبَ يَضْرِبُ، فَتَحَ يَفْتَحُ، سَمِعَ يَسْمَعُ")}.</p>` +
    dg("The door will be opened.", [["يُفْتَحُ","passive verb","verbal"],["الْبَابُ","nāʾib fāʿil","verbal"]]) });
  upd("verb-forms", { sum: "Forms I–X, each with its active and passive past and present, and its command.",
    body: tbl(["Form","Past","Present","Passive past","Passive present","Command"],[
      ["I","فَعَلَ","يَفْعَلُ","فُعِلَ","يُفْعَلُ","اِفْعَلْ / اُفْعُلْ"],
      ["II","فَعَّلَ","يُفَعِّلُ","فُعِّلَ","يُفَعَّلُ","فَعِّلْ"],
      ["III","فَاعَلَ","يُفَاعِلُ","فُوعِلَ","يُفَاعَلُ","فَاعِلْ"],
      ["IV","أَفْعَلَ","يُفْعِلُ","أُفْعِلَ","يُفْعَلُ","أَفْعِلْ"],
      ["V","تَفَعَّلَ","يَتَفَعَّلُ","تُفُعِّلَ","يُتَفَعَّلُ","تَفَعَّلْ"],
      ["VI","تَفَاعَلَ","يَتَفَاعَلُ","تُفُوعِلَ","يُتَفَاعَلُ","تَفَاعَلْ"],
      ["VII","اِنْفَعَلَ","يَنْفَعِلُ","none (no object)","none","اِنْفَعِلْ"],
      ["VIII","اِفْتَعَلَ","يَفْتَعِلُ","اُفْتُعِلَ","يُفْتَعَلُ","اِفْتَعِلْ"],
      ["X","اِسْتَفْعَلَ","يَسْتَفْعِلُ","اُسْتُفْعِلَ","يُسْتَفْعَلُ","اِسْتَفْعِلْ"]]) +
    `<p><b>Passive pattern for every form:</b> past = ḍamma on the first vowelled letter(s) and kasra before the last; present = ḍamma on the prefix and fatḥa before the last. Form VII is intransitive, so it has no passive.</p>
    <p><b>Enabling alif:</b> Forms I, VII, VIII and X start with a hamzat al-waṣl in the command. II, III, V and VI don't need one. IV starts with its own hamza.</p>` +
    dg("to speak: Form V", [["تَكَلَّمَ","past","verbal"],["يَتَكَلَّمُ","present","verbal"],["تَكَلَّمْ","command","verbal"]]) });
})();
