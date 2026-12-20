/* Rules, part 3: ṣilah, tawkīd, a fuller ḥāl, mutaʿalliq / mutaʿallaq bihi, laysa,
   sentences that do a job for the line before, and the verb material from Core Rules Pt. 4
   (simple verb forms, building the present tense, Hans Wehr). */
(function () {
  const R = window.RULES;
  const get = (id) => R.find((x) => x.id === id);
  const upd = (id, o) => Object.assign(get(id), o);

  R.push(
   { id: "silah", part: 7, t: "Ṣilah: the clause that completes a mawṣūl", a: "الاسْمُ المَوْصُول · صِلَةُ المَوْصُول", src: "ai",
     sum: "A mawṣūl (الَّذِي ‘who/which’, or أَنْ ‘to’) can't stand alone. The clause after it, its ṣilah, completes it, and the two together fill one slot.",
     body: `<p>An <b>ism mawṣūl</b> (relative noun) means ‘the one who / the thing which’. On its own it is empty, so it needs a clause after it to complete its meaning: the <b>ṣilah</b>.</p>
     ${tbl(["","Singular","Dual (rafʿ / naṣb·jarr)","Plural"],[["Masculine","الَّذِي","اللَّذَانِ / اللَّذَيْنِ","الَّذِينَ"],["Feminine","الَّتِي","اللَّتَانِ / اللَّتَيْنِ","اللَّاتِي"],["Anyone / anything","مَنْ (who)","","مَا (what)"]])}
     ${dg("The one who broke the idols came.", [["جَاءَ","fiʿl","verbal"],["الَّذِي","ism mawṣūl","phrase"],["كَسَرَ","fiʿl + hidden fāʿil","verbal"],["الْأَصْنَامَ","mafʿūl bihi","verbal"]], [[2,3,"ṣilah","phrase"],[1,3,"fāʿil (mawṣūl + ṣilah)","verbal"]])}
     <p><b>Three things to know:</b></p>
     <ol><li>The <b>mawṣūl takes the job</b> (here the fāʿil). The ṣilah has no iʿrāb place of its own (${ar("لَا مَحَلَّ لَهَا مِنَ الإِعْرَاب")}).</li>
     <li>The ṣilah is a <b>sentence</b> (or a jārr + majrūr / ẓarf): ${ar("الَّذِي فِي الْبَيْتِ")} the one in the house.</li>
     <li>The ṣilah must contain a <b>pronoun going back to the mawṣūl</b> (the ʿāʾid): in ${ar("الَّذِي كَسَرَ")} it's the hidden هُوَ, and in ${ar("الْمَرْأَةُ الَّتِي رَأَيْتُهَا")} it's ـهَا.</li></ol>
     <p><b>Definite vs indefinite:</b> after a definite noun you need الَّذِي / الَّتِي: ${ar("الْحِجَارَةُ الَّتِي لَا تَنْطِقُ")}. After an indefinite noun the sentence describes it directly, with no mawṣūl: ${ar("حِجَارَةٌ لَا تَنْطِقُ")} (1.4.8).</p>
     <h3>The ‘letter’ mawṣūl: أَنْ</h3>
     <p>Some particles work the same way. ${ar("أَنْ")} (and ${ar("أَنَّ")}, ${ar("مَا")}) also need a clause after them, which is likewise called their ṣilah. The particle + ṣilah together equal a maṣdar:</p>
     ${dg("The biggest idol cannot walk. (1.5.12)", [["لَا يَقْدِرُ","lā + fiʿl","verbal"],["أَنْ","ḥarf mawṣūl","inna"],["يَمْشِيَ","fiʿl manṣūb","verbal"]], [[2,2,"ṣilah","phrase"],[1,2,"mafʿūl bihi (= الْمَشْيَ walking)","verbal"]])}
     <p>In the story so far, the ṣilah you've met is the one after أَنْ: 1.5.6, 1.5.12 and 1.5.13. Relative nouns like الَّذِي come later in the book.</p>` },
   { id: "tawkid", part: 7, t: "Tawkīd (emphasis)", a: "التَّوْكِيد", src: "ai",
     sum: "A word added after another to stress it: repeat it, add a matching pronoun, or use نَفْس / كُلّ. It follows the word it stresses.",
     body: `<p>A tawkīd is a <b>follower</b> (تَابِع): it comes right after the word it stresses and copies its state.</p>
     ${dg("You wrote the lesson. (no stress)", [["كَتَبْتَ","fiʿl + fāʿil (ـتَ)","verbal"],["الدَّرْسَ","mafʿūl bihi","verbal"]])}
     ${dg("YOU wrote the lesson (you yourself, not someone else).", [["كَتَبْتَ","fiʿl + fāʿil (ـتَ)","verbal"],["أَنْتَ","tawkīd","phrase"],["الدَّرْسَ","mafʿūl bihi","verbal"]])}
     ${tbl(["Kind","How","Example"],[["Lafẓī (repeat the word)","Say the same word again","كَثِيرَةٍ كَثِيرَةٍ (1.0)"],["Pronoun","A detached pronoun after an attached or hidden one. It must match it.","كَتَبْتَ أَنْتَ، كَتَبْتُ أَنَا"],["Maʿnawī (by meaning)","نَفْس / عَيْن (‘itself’), كُلّ / جَمِيع (‘all’) + a matching pronoun","جَاءَ الْمَلِكُ نَفْسُهُ، جَاءَ النَّاسُ كُلُّهُمْ"]])}
     <p><b>Before or after?</b> In ${ar("أَأَنْتَ فَعَلْتَ هٰذَا؟")} (1.5.7), أَنْتَ comes <i>before</i> the verb, so it's the mubtadaʾ, not a tawkīd. A tawkīd always comes <i>after</i> the word it stresses.</p>
     <p><b>Stressing a whole sentence</b> is done differently, with particles: ${ar("إِنَّ")} (indeed), ${ar("لَـ")} (truly), ${ar("قَدْ")} + past (has certainly).</p>` },
   { id: "simple-forms", part: 9, t: "Simple verb forms: the six bābs", a: "الأَبْوَاب السِّتَّة · المِيزَان", src: "pdf",
     sum: "Every simple (Form I) verb follows one of six patterns, named by the vowel on its 2nd root letter in the past and the present.",
     body: `<p><b>The scale (mīzān):</b> Arabic measures every word against the root ${ar("ف ع ل")}. ف stands for the 1st root letter, ع for the 2nd, ل for the 3rd. So ${ar("كَتَبَ")} is ‘on the scale of’ ${ar("فَعَلَ")}, and ${ar("يَكْتُبُ")} is on ${ar("يَفْعُلُ")}.</p>
     <p>The 1st and 3rd root letters always look the same. <b>Only the vowel on the ع (2nd root letter) changes</b>, in the past and in the present, and that pair of vowels is the verb's bāb (group).</p>
     ${tbl(["Bāb","Past","Present","Maṣdar","Meaning","Vowels"],[["(ن)","نَصَرَ","يَنْصُرُ","نَصْرٌ","to help","a → u"],["(ض)","ضَرَبَ","يَضْرِبُ","ضَرْبٌ","to hit","a → i"],["(س)","سَمِعَ","يَسْمَعُ","سَمْعٌ","to hear","i → a"],["(ف)","فَتَحَ","يَفْتَحُ","فَتْحٌ","to open","a → a"],["(ك)","كَرُمَ","يَكْرُمُ","كَرَمٌ","to be noble","u → u"],["(ح)","حَسِبَ","يَحْسِبُ","حِسْبَانٌ","to regard","i → i"]])}
     <h3>What the vowel tells you</h3>
     <ul><li><b>Past فَعَلَ (fatḥa):</b> most action verbs, often with an object: ${ar("نَصَرَ، ضَرَبَ، فَتَحَ، كَسَرَ")}.</li>
     <li><b>Past فَعِلَ (kasra):</b> often feelings and states: ${ar("سَمِعَ، فَرِحَ، غَضِبَ، خَجِلَ")}.</li>
     <li><b>Past فَعُلَ (ḍamma):</b> lasting qualities. Always intransitive, and always ḍamma in the present too: ${ar("كَرُمَ يَكْرُمُ، كَبُرَ يَكْبُرُ")}.</li>
     <li><b>Fatḥa in both (ف):</b> almost always because the 2nd or 3rd root letter is a throat letter (${ar("ء ه ع ح غ خ")}): ${ar("فَتَحَ، ذَهَبَ، سَأَلَ، مَنَعَ")}.</li></ul>
     <h3>How to recognise the bāb</h3>
     <ol><li>Find the 3 root letters.</li><li>Look at the vowel on the 2nd root letter in the past (a / i / u).</li><li>Look at it again in the present. You need both, which is why we always learn ${ar("نَصَرَ يَنْصُرُ")} as a pair.</li></ol>
     ${dg("to hit, on the scale of فَعَلَ يَفْعِلُ", [["ضَرَبَ","past · a","verbal"],["يَضْرِبُ","present · i","verbal"],["ضَرْبٌ","maṣdar","phrase"]])}
     <p>The Verbs tab conjugates any of these. Pick a verb and its bāb is shown next to it.</p>` },
   { id: "mudari-steps", part: 9, t: "Building the present tense, step by step", a: "بِنَاءُ المُضَارِع", src: "pdf",
     sum: "Start from يَفْعَلُ (he), then change the prefix and add endings. Four forms look like others: learn them in pairs.",
     body: `<p><b>Start with ‘he’ (#1):</b> add يَـ before the 1st root letter, put a sukūn on the 1st root letter and a ḍamma on the last: ${ar("يَفْعَلُ")}.</p>
     ${tbl(["#","Who","Form","What changes"],[["1","He","يَفْعَلُ","يَـ + sukūn on 1st letter + ḍamma on the last"],["2","They (2 m.)","يَفْعَلَانِ","Fatḥa on the last letter + انِ"],["3","They (m.)","يَفْعَلُونَ","Ḍamma on the last letter + ونَ"],["4","She","تَفْعَلُ","يَـ → تَـ"],["5","They (2 f.)","تَفْعَلَانِ","تَـ + انِ"],["6","They (f.)","يَفْعَلْنَ","Sukūn on the last letter + نَ (prefix stays يَـ)"],["7","You (m.)","تَفْعَلُ","Same as #4"],["8","You (2)","تَفْعَلَانِ","Same as #5"],["9","You (m. pl.)","تَفْعَلُونَ","تَـ + ونَ"],["10","You (f.)","تَفْعَلِينَ","Kasra on the last letter + ينَ"],["11","You (2 f.)","تَفْعَلَانِ","Same as #5 and #8"],["12","You (f. pl.)","تَفْعَلْنَ","Like #6, but with تَـ"],["13","I","أَفْعَلُ","أَ"],["14","We","نَفْعَلُ","نَـ"]])}
     <p><b>Look-alikes:</b> #4 = #7 (she / you), and #5 = #8 = #11 (dual). Context tells you which one is meant.</p>
     <p><b>Passive:</b> keep everything, but change the fatḥa on the prefix to a ḍamma (and fatḥa before the last letter): ${ar("يَفْعَلُ ← يُفْعَلُ")}, ${ar("يَنْصُرُ ← يُنْصَرُ")}.</p>
     <p><b>Practice verbs from the slides:</b> ${ar("فَتَحَ، صَنَعَ، مَنَعَ، بَحَثَ، بَعَثَ، جَرَحَ، جَحَدَ، بَهَرَ، نَصَحَ")}. All are bāb (ف), so they're يَفْعَلُ. Try them in the Verbs tab.</p>` },
   { id: "hans-wehr", part: 9, t: "Using a root dictionary (Hans Wehr)", a: "المُعْجَم · هانز فير", src: "pdf",
     sum: "Strip the word to its 3 root letters and look it up by root. (a)/(u)/(i) gives the present vowel; II–X are the enhanced forms.",
     body: `<ol><li><b>Words are filed by root</b>, in alphabetical order of the root letters (ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي).</li>
     <li><b>Find the root:</b> strip away prefixes (مَـ، يَـ، تَـ، اِسْتَـ), suffixes (ـة، ـون، ـات) and added letters (ا، و، ي in the middle). ${ar("مَسْجِدٌ ← س ج د")}, ${ar("مَوْجُودٌ ← و ج د")}.</li>
     <li><b>Read the symbols</b> after the verb:</li></ol>
     ${tbl(["Symbol","Means","Examples"],[["(a)","Fatḥa on the 2nd root letter in the present","فَتَحَ يَفْتَحُ، سَمِعَ يَسْمَعُ"],["(u)","Ḍamma in the present","نَصَرَ يَنْصُرُ، كَرُمَ يَكْرُمُ"],["(i)","Kasra in the present","ضَرَبَ يَضْرِبُ، حَسِبَ يَحْسِبُ"],["II–X","The enhanced forms (see Verb forms)","II = فَعَّلَ … X = اِسْتَفْعَلَ"]])}
     <p>The past vowel is printed in the verb itself (${ar("سَمِعَ")}), so the symbol only needs to tell you the present.</p>
     <details class="try"><summary>Try it: find the root of each word from the slides</summary>
     ${tbl(["Word","Root"],[["خَسِرَ","خ س ر"],["نَدَامَةٌ","ن د م"],["حِرْصٌ","ح ر ص"],["مَسْجِدٌ","س ج د"],["مَعْلَمٌ","ع ل م"],["خَضَبَ","خ ض ب"],["فَلَقَ","ف ل ق"],["مَوْجُودٌ","و ج د"],["مَوْقُوفٌ","و ق ف"]])}</details>` }
  );

  // ---------- Ḥāl: the three core rules
  upd("hal", { sum: "Describes the state of the doer or object at the moment of the action (‘how? in what state?’). Manṣūb, indefinite, and it matches who it describes.",
    body: `<p>The ḥāl answers <b>“how?”</b> or <b>“in what state?”</b>. It describes the fāʿil or the mafʿūl at the exact moment the action happens. The one it describes is the <b>ṣāḥib al-ḥāl</b> (ذُو الحَال), usually a definite noun.</p>
    ${dg("Zayd came, walking.", [["جَاءَ","fiʿl","verbal"],["زَيْدٌ","fāʿil · ṣāḥib al-ḥāl","verbal"],["مَاشِيًا","ḥāl","acc"]])}
    <p><b>The three core rules:</b></p>
    <ol><li><b>Always manṣūb:</b> fatḥa or fatḥatān (ـًا).</li>
    <li><b>Always indefinite:</b> never takes ال.</li>
    <li><b>Matches its ṣāḥib</b> in gender and number.</li></ol>
    ${tbl(["Who came","Arabic"],[["He came walking","جَاءَ زَيْدٌ مَاشِيًا"],["She came walking","جَاءَتْ فَاطِمَةُ مَاشِيَةً"],["They (m.) came walking","جَاءَ الرِّجَالُ مَاشِينَ"],["I saw the child laughing (state of the object)","رَأَيْتُ الطِّفْلَ ضَاحِكًا"]])}
    <p><b>Ḥāl or ṣifa?</b> A ṣifa copies everything, including ال: ${ar("رَأَيْتُ الطِّفْلَ الضَّاحِكَ")} I saw <i>the laughing child</i>. A ḥāl drops ال: ${ar("رَأَيْتُ الطِّفْلَ ضَاحِكًا")} I saw the child <i>laughing</i>.</p>
    <p><b>A whole sentence can be the ḥāl.</b> It's in the place of naṣb but governs itself:</p>
    ${dg("He sees the people prostrating to the idols. (1.2.3)", [["يَرَى","fiʿl","verbal"],["النَّاسَ","mafʿūl bihi · ṣāḥib al-ḥāl","verbal"],["يَسْجُدُونَ","fiʿl + fāʿil","verbal"],["لِلْأَصْنَامِ","jārr + majrūr","jarr"]], [[2,3,"ḥāl (a whole sentence)","acc"]])}
    <p><b>Wāw al-ḥāl:</b> a ḥāl sentence can start with وَ meaning ‘while’: ${ar("كَيْفَ تَعْبُدُونَ الْأَصْنَامَ وَإِنَّهَا لَا تَضُرُّ")} how can you worship the idols while they do no harm? (1.5.15)</p>` });

  // ---------- Mutaʿalliq vs mutaʿallaq bihi
  upd("mutaalliq", { t: "Mutaʿalliq & mutaʿallaq bihi", a: "المُتَعَلِّق · المُتَعَلَّقُ بِهِ",
    sum: "A jārr + majrūr or ẓarf (a shibh jumla) is the mutaʿalliq: it must hang on a verb or verb-like word, which is its mutaʿallaq bihi.",
    body: `<p>A prepositional phrase (jārr + majrūr) or an adverb (ẓarf) is only half a thought: ‘to the house’, ‘one night’. Together they're called a <b>shibh jumla</b> (semi-sentence), and each one must <b>hang on</b> (taʿalluq) something.</p>
    ${tbl(["Term","Arabic","What it is"],[["Mutaʿalliq","مُتَعَلِّق","The phrase that hangs (kasra on the lām): إِلَى البَيْتِ"],["Mutaʿallaq bihi","مُتَعَلَّقٌ بِهِ","What it hangs on (fatḥa on the lām): the verb ذَهَبْتُ"]])}
    ${dg("I went to the house.", [["ذَهَبْتُ","mutaʿallaq bihi","verbal"],["إِلَى","ḥarf jarr","jarr"],["البَيْتِ","majrūr","jarr"]], [[1,2,"mutaʿalliq","jarr"]])}
    ${dg("The people used to prostrate to these idols.", [["يَسْجُدُونَ","mutaʿallaq bihi","verbal"],["لِ","ḥarf jarr","jarr"],["هٰذِهِ الأَصْنَامِ","majrūr","jarr"]], [[1,2,"mutaʿalliq","jarr"]])}
    <p><b>What it can hang on:</b></p>
    <ul><li><b>A verb</b> (most often): ${ar("قَالَ لِإِبْرَاهِيمَ")}.</li>
    <li><b>A verb-like noun</b> (maṣdar, ism fāʿil, ism mafʿūl): ${ar("سَلَامًا عَلَى إِبْرَاهِيمَ")} (1.6.6), where عَلَى إِبْرَاهِيمَ hangs on the maṣdar سَلَامًا.</li>
    <li><b>An understood word</b> when there's no verb, e.g. when it's a khabar: ${ar("فِي البَيْتِ رَجُلٌ")} = a man is (كَائِنٌ, present) in the house.</li></ul>
    <p>A shibh jumla <b>never</b> occurs as the mubtadaʾ. A verb can have several mutaʿalliqs.</p>
    <p><b>In the Qisas tab:</b> hover a jārr + majrūr or mafʿūl fīhi label, and the word it hangs on gets a dotted outline.</p>` });

  // ---------- Kāna: laysa
  get("kana").body += `<p><b>لَيْسَ (is not)</b> is a sister of kāna: ism marfūʿ, khabar manṣūb. ${ar("لَيْسَ زَيْدٌ قَائِمًا")} Zayd isn't standing. Its khabar often gets an extra بِ for emphasis, which makes it look majrūr even though its job is still the khabar: ${ar("هٰذَا لَيْسَ بِرَبِّي")} this is not my lord (at all) (1.7.2).</p>`;
  // ---------- A sentence doing a job for the line before
  get("jumla-mahall").body += `<p><b>Across lines:</b> a clause can fill a slot in the sentence <i>before</i> it. In 1.5.11 the people ‘knew that…’ (${ar("يَعْرِفُونَ أَنَّ…")}). Lines 1.5.12 and 1.5.13 start with ${ar("وَأَنَّ…")}, joined to it by وَ, so they are more things they knew: more objects of the same يَعْرِفُونَ. Likewise the opening line ${ar("قَبْلَ أَيَّامٍ كَثِيرَةٍ…")} is a mafʿūl fīhi for كَانَ in 1.1.2, and 1.7.17 (${ar("لِأَنَّ اللّٰهَ…")}) gives the reason for يَنْصُرُنِي in 1.7.16.</p>`;
  get("tawabi").body += `<p>See <a href="#rule-tawkid">Tawkīd</a> for all the kinds of emphasis.</p>`;
  // ---------- Verb forms: add Form IX and meanings
  get("verb-forms").body += `<p><b>Form IX</b> (${ar("اِفْعَلَّ يَفْعَلُّ، اِفْعِلَالٌ")}) is used for colours and defects: ${ar("اِحْمَرَّ")} to turn red.</p>
    ${tbl(["Form","Maṣdar","Common meaning","Example"],[["II","تَفْعِيلٌ","Intensive, or making someone do it","كَسَّرَ smashed · عَلَّمَ taught"],["III","مُفَاعَلَةٌ","Doing it with / to someone","قَاتَلَ fought (someone)"],["IV","إِفْعَالٌ","Making someone do it","أَخْرَجَ brought out"],["V","تَفَعُّلٌ","Reflexive of II","تَكَلَّمَ spoke · تَحَيَّرَ was bewildered"],["VI","تَفَاعُلٌ","Doing it together","تَعَاوَنَ cooperated"],["VII","اِنْفِعَالٌ","It happened to itself (passive-like)","اِنْكَسَرَ got broken"],["VIII","اِفْتِعَالٌ","Doing it for yourself","اِجْتَمَعَ gathered"],["IX","اِفْعِلَالٌ","Colours and defects","اِحْمَرَّ turned red"],["X","اِسْتِفْعَالٌ","Asking for / considering","اِسْتَغْفَرَ asked forgiveness"]])}
    <p>In Hans Wehr these forms are listed under the root as II, III … X (see Using a root dictionary).</p>`;

  // ---------- Menu groups
  const G = window.RULE_GROUPS;
  const grp = (name) => G.find(([n]) => n === name)[1];
  const ins = (name, afterId, id) => { const a = grp(name); const i = a.indexOf(afterId); a.splice(i < 0 ? a.length : i + 1, 0, id); };
  ins("Phrases & followers", "tawabi", "tawkid");
  ins("Phrases & followers", "ism-ishara", "silah");
  ins("Verbs", "mudari", "mudari-steps");
  ins("Verbs", "madi", "simple-forms");
  ins("Verbs", "verb-forms", "hans-wehr");

  // ---------- Why + check
  const L = {
   "silah": ["Arabic has no single word for ‘who’ or ‘which’ that works on its own. الَّذِي is an empty box, and the ṣilah fills it with meaning.", ["In جَاءَ الَّذِي كَسَرَ الْأَصْنَامَ, what job does الَّذِي do?", ["fāʿil of جَاءَ", "mafʿūl bihi", "ṣilah"], 0, "The mawṣūl takes the job (fāʿil). كَسَرَ الْأَصْنَامَ is its ṣilah."]],
   "tawkid": ["The verb ending already says who did it, so adding the pronoun again is extra, and that extra is what makes it emphatic.", ["In كَتَبْتَ أَنْتَ الدَّرْسَ, أَنْتَ is…", ["the fāʿil", "a tawkīd of the fāʿil", "the mubtadaʾ"], 1, "The fāʿil is ـتَ. أَنْتَ repeats it for emphasis."]],
   "simple-forms": ["The 1st and 3rd root letters never move, so the only thing that can tell one verb pattern from another is the vowel on the middle letter.", ["سَمِعَ يَسْمَعُ belongs to which bāb?", ["(ن) a → u", "(س) i → a", "(ف) a → a"], 1, "Kasra in the past, fatḥa in the present: bāb (س)."]],
   "mudari-steps": ["The prefix tells you the person (أ I, نَـ we, تَـ you/she, يَـ he/they) and the ending tells you how many. Learn the 4 prefixes and 5 endings, and you can build all 14.", ["‘They (f.) write’ is…", ["يَكْتُبُونَ", "تَكْتُبْنَ", "يَكْتُبْنَ"], 2, "#6 keeps يَـ and adds ـْنَ. تَكْتُبْنَ is ‘you (f. pl.)’."]],
   "hans-wehr": ["Words built from one root share a meaning, so the dictionary files them together under that root. One look-up gives you the whole family.", ["Where do you look up مَسْجِدٌ?", ["Under م", "Under س ج د", "Under ج"], 1, "The مَـ is an added prefix. The root is س ج د (prostrate)."]],
   "hal": ["The ḥāl is a snapshot of someone at the moment of the action. It's an extra, so it's manṣūb, and it describes a passing state, so it's indefinite.", ["Which one has a ḥāl?", ["رَأَيْتُ الطِّفْلَ الضَّاحِكَ", "رَأَيْتُ الطِّفْلَ ضَاحِكًا", "رَأَيْتُ طِفْلًا ضَاحِكًا"], 1, "Definite noun + indefinite manṣūb word = ḥāl. The others are ṣifas."]],
   "mutaalliq": ["A phrase like ‘to the house’ only makes sense attached to an action (went to the house), so it always hangs on something.", ["In ذَهَبْتُ إِلَى البَيْتِ, what is the mutaʿallaq bihi?", ["إِلَى", "البَيْتِ", "ذَهَبْتُ"], 2, "إِلَى البَيْتِ is the mutaʿalliq. It hangs on the verb ذَهَبْتُ."]]
  };
  Object.entries(L).forEach(([id, [why, check]]) => { const r = get(id); if (r) { r.why = why; r.check = { q: check[0], opts: check[1], a: check[2], ex: check[3] }; } });
})();
