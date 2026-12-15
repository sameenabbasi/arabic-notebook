/* Rules, part 2: new rules for Qisas 1.3–1.5, menu groups, and the learning layer
   (why: the reason behind the rule; check: one quick question). */
(function () {
  const R = window.RULES;
  const get = (id) => R.find((x) => x.id === id);
  const upd = (id, o) => Object.assign(get(id), o);

  // ---------- New rules
  R.push(
   { id: "nida", part: 8, t: "Calling someone (nidāʾ)", a: "النِّدَاء · يَا", src: "ai",
     sum: "يَا + the person called (munādā). A muḍāf munādā is manṣūb; a single name is mabnī on ḍamma.",
     body: `${dg("O my father!", [["يَا","ḥarf nidāʾ","particle"],["أَبِي","munādā · muḍāf","acc"]])}
     ${dg("O Ibrahim!", [["يَا","ḥarf nidāʾ","particle"],["إِبْرَاهِيمُ","munādā · ḍamma","acc"]])}
     <p>A call can sit in the middle of a sentence without changing the words around it: ${ar("إِنَّ هٰذِهِ الْأَصْنَامَ يَا أَبِي لَا تَأْكُلُ")}.</p>` },
   { id: "an-nasiba", part: 6, t: "أَنْ + present verb (naṣb)", a: "أَنْ النَّاصِبَة", src: "ai",
     sum: "أَنْ (‘to / that’) makes the next present verb manṣūb, and the two together work like a maṣdar.",
     body: `${tbl(["Normal (rafʿ)","After أَنْ (naṣb)"],[["يَكْسِرُ","أَنْ يَكْسِرَ"],["يَمْشِي","أَنْ يَمْشِيَ"],["يَسْجُدُونَ","أَنْ يَسْجُدُوا"]])}
     ${dg("The people wanted to prostrate.", [["أَرَادَ","fiʿl","verbal"],["النَّاسُ","fāʿil","verbal"],["أَنْ","an","inna"],["يَسْجُدُوا","manṣūb","verbal"]], [[2,3,"mafʿūl bihi (= ‘prostrating’)","verbal"]])}
     <p><b>Don't mix them up:</b> ${ar("أَنْ")} (sukūn) comes before a verb. ${ar("أَنَّ")} (shadda) comes before a noun and is a sister of inna.</p>` },
   { id: "shart", part: 8, t: "Conditions: إِذَا and إِنْ", a: "الشَّرْط", src: "ai",
     sum: "إِذَا = ‘when’ (sure to happen); إِنْ = ‘if’ (may happen). A past verb after them can mean the future.",
     body: `${dg("I will break the idols when the people go.", [["أَكْسِرُ الْأَصْنَامَ","the result","verbal"],["إِذَا","when","acc"],["ذَهَبَ النَّاسُ","the condition","particle"]])}
     ${dg("Ask them, if they can speak.", [["فَاسْأَلُوهُمْ","the answer","verbal"],["إِنْ","if","particle"],["كَانُوا يَنْطِقُونَ","the condition","particle"]])}` },
   { id: "ism-tafdil", part: 7, t: "Comparatives & superlatives (ism tafḍīl)", a: "اسْمُ التَّفْضِيل · أَفْعَلُ", src: "ai",
     sum: "The pattern أَفْعَلُ means ‘bigger / biggest’. It is ghayr munṣarif (no tanwīn).",
     body: `${tbl(["Root","Ism tafḍīl","Meaning"],[["ك ب ر","أَكْبَرُ","bigger, biggest"],["ص غ ر","أَصْغَرُ","smaller, smallest"],["ح س ن","أَحْسَنُ","better, best"]])}
     ${dg("the biggest idol", [["الصَّنَمُ","mawṣūf","phrase"],["الْأَكْبَرُ","ṣifa · ism tafḍīl","phrase"]])}
     <p>With ال it means ‘the -est’. With مِنْ it means ‘-er than’: ${ar("زَيْدٌ أَكْبَرُ مِنْ خَالِدٍ")} Zayd is older than Khalid.</p>` }
  );
  upd("hal", { body: get("hal").body + `<p><b>Wāw al-ḥāl:</b> a ḥāl sentence can start with وَ meaning ‘while’: ${ar("كَيْفَ تَعْبُدُونَ الْأَصْنَامَ وَإِنَّهَا لَا تَضُرُّ")} how can you worship the idols while they do no harm?</p>` });
  upd("inna", { body: get("inna").body + `<p><b>لِأَنَّ = ‘because’:</b> لِـ + أَنَّ. ${ar("سَكَتَتِ الْأَصْنَامُ لِأَنَّهَا حِجَارَةٌ")} the idols were silent because they are stones.</p>` });
  upd("istifham", { body: get("istifham").body + `<p><b>Question particles:</b> ${ar("أَ")} and ${ar("هَلْ")} make a yes/no question. ${ar("أَلَا")} (أَ + لَا) means ‘won't you…?’: ${ar("أَلَا تَخْرُجُ مَعَنَا؟")}. ${ar("أَيّ")} (‘which’) is the only question word whose ending changes: ${ar("لِأَيِّ شَيْءٍ")}.</p>` });

  // ---------- Menu groups (replace the old parts)
  window.RULE_GROUPS = [
    ["Kinds of word", ["nahw-map", "ism-types", "harf-types", "ism-fail", "ism-tafdil"]],
    ["Nouns: definite, gender, number", ["marifa-nakira", "gender", "dual-plural", "non-human-plural", "collective"]],
    ["Endings (iʿrāb)", ["irab", "states", "murab-mabni", "munsarif", "five-verbs"]],
    ["Small spelling changes", ["hamzat-wasl", "lam-fatha", "ha-kasra"]],
    ["The nominal sentence", ["isnad", "jumla-ismiyya", "khabar-muqaddam", "istifham", "jumla-mahall"]],
    ["The verbal sentence", ["jumla-filiyya", "golden-agreement", "hidden-fail", "lazim", "naib-fail", "idafa-as-fail"]],
    ["Kāna, inna & an", ["governing-agents", "kana", "inna", "an-nasiba"]],
    ["Manṣūb extras", ["maful-bihi", "maful-mutlaq", "maful-fihi", "maful-lahu", "hal"]],
    ["Phrases & followers", ["idafa", "sifa", "ism-ishara", "tawabi", "huruf-jarr", "mutaalliq"]],
    ["Particles", ["waw", "atf", "negation", "qad", "nida", "shart"]],
    ["Verbs", ["madi", "mudari", "amr-nahy", "jazm", "sighah", "verb-forms"]],
    ["Pronouns", ["munfasil", "muttasil"]]
  ];

  // ---------- Why + Check yourself
  const L = {
   "nahw-map": ["Every language needs words for things (nouns), actions (verbs) and little connectors (particles). Arabic sorts every word into one of these three, and each kind behaves in its own way.", ["Which kind of word is فِي?", ["Ism", "Fiʿl", "Ḥarf"], 2, "فِي (‘in’) means nothing on its own. It needs a noun after it, so it's a ḥarf."]],
   "ism-types": ["Most Arabic words grow from a 3-letter root. Knowing whether a noun is the root idea (maṣdar) or built from it (mushtaqq) helps you guess meanings: كَتَبَ → كِتَابٌ، كَاتِبٌ، مَكْتَبٌ.", ["مَشْهُورٌ (famous) is…", ["Jāmid", "Maṣdar", "Mushtaqq"], 2, "It's built from شَهَرَ on the pattern مَفْعُول, so it's derived (mushtaqq)."]],
   "harf-types": ["Some particles are ‘strong’ enough to change the next word's ending. Knowing which ones do tells you when to expect a kasra or a fatḥa.", ["Which of these changes the next word's ending?", ["وَ (and)", "فِي (in)", "لَا (not)"], 1, "فِي is a preposition, a governing agent, so the next noun becomes majrūr."]],
   "ism-fail": ["Patterns carry meaning. Once you know فَاعِل means ‘the one who does’, every root gives you a new word for free: بَائِع seller, عَابِد worshipper.", ["What does عَابِدٌ mean?", ["worship", "worshipper", "worshipped"], 1, "فَاعِل = the doer. عَابِد = one who worships."]],
   "ism-tafdil": ["Arabic builds ‘bigger / biggest’ from one pattern, أَفْعَلُ, instead of adding ‘-er’ or ‘-est’.", ["الصَّنَمُ الْأَكْبَرُ means…", ["a big idol", "the biggest idol", "the idol is big"], 1, "أَكْبَرُ with ال = ‘the biggest’."]],
   "marifa-nakira": ["Tanwīn is the ‘a/an’ of Arabic, and ال is ‘the’. A word can't be both, so adding ال removes the tanwīn.", ["How do you say ‘the man’?", ["رَجُلٌ", "اَلرَّجُلٌ", "اَلرَّجُلُ"], 2, "ال replaces tanwīn: the double ḍamma becomes a single one."]],
   "gender": ["Every Arabic noun is masculine or feminine, and the words that describe it have to match, so you always know which noun they belong to.", ["‘The woman is pious’ is…", ["اَلْمَرْأَةُ صَالِحٌ", "اَلْمَرْأَةُ صَالِحَةٌ", "اَلْمَرْأَةُ صَالِحَةً"], 1, "The khabar matches the feminine mubtadaʾ (ة) and is marfūʿ."]],
   "dual-plural": ["The ending tells you how many: one, two, or three-plus. The ending also changes with the state, so it shows the number and the role at once.", ["‘Two Muslims’ as a mafʿūl bihi is…", ["مُسْلِمَانِ", "مُسْلِمَيْنِ", "مُسْلِمُونَ"], 1, "Dual in naṣb (and jarr) = ـَيْنِ."]],
   "non-human-plural": ["Arabic treats a group of things as one collective ‘it’, which it marks as feminine. That's why many idols are ‘she’ (هِيَ).", ["‘The idols don't speak’:", ["الْأَصْنَامُ لَا يَتَكَلَّمُونَ", "الْأَصْنَامُ لَا تَتَكَلَّمُ", "الْأَصْنَامُ لَا يَتَكَلَّمُ"], 1, "Non-human plural → feminine singular verb (تَـ)."]],
   "collective": ["Some nouns name a whole kind of thing. Arabic adds ة to pick out one of them, which is the opposite of English adding ‘-s’.", ["One fly is…", ["ذُبَابٌ", "ذُبَابَةٌ", "ذِبَّانٌ"], 1, "Add ة to a collective noun for one unit."]],
   "irab": ["Because the ending shows the role, Arabic word order can move around and the meaning stays clear. When a letter can't carry a vowel (like alif), the role is still there, just unheard.", ["In يَرَى, where is the ḍamma of rafʿ?", ["On the ر", "Implied on the alif", "There isn't one"], 1, "Alif can't carry a ḍamma, so it's muqaddar (implied)."]],
   "states": ["Three endings for fifteen jobs: once you know which job a noun has, you know its ending, and the other way round.", ["Which job is NOT marfūʿ?", ["fāʿil", "khabar of kāna", "mubtadaʾ"], 1, "The khabar of kāna is manṣūb."]],
   "murab-mabni": ["Some words are ‘frozen’ (mabnī): they never change shape, so the job they do is shown by their position and the words around them.", ["In لِهٰذِهِ الأَصْنَامِ, which word shows the kasra of jarr?", ["هٰذِهِ", "الأَصْنَامِ", "لِ"], 1, "هٰذِهِ is mabnī, so the next word (الأَصْنَامِ) shows it."]],
   "munsarif": ["Many foreign names and some patterns are ‘heavy’, so Arabic gives them a lighter set of endings: no tanwīn, and fatḥa instead of kasra.", ["‘Azar's son’ is…", ["وَلَدُ آزَرٍ", "وَلَدُ آزَرِ", "وَلَدُ آزَرَ"], 2, "آزَر is ghayr munṣarif: in jarr it takes a single fatḥa."]],
   "five-verbs": ["These verbs already end in a long vowel (و / ا / ي), so a ḍamma can't show rafʿ. The nūn does that job instead.", ["‘They (m.) prostrate’ in rafʿ:", ["يَسْجُدُوا", "يَسْجُدُونَ", "يَسْجُدُونُ"], 1, "The nūn ـونَ is the sign of rafʿ."]],
   "hamzat-wasl": ["Arabic can't start with a silent letter, so it adds a helper alif. Once there's a word before it, the helper isn't needed and goes silent.", ["How is وَكَانَ اسْمُ read?", ["wa-kāna ismu", "wa-kāna-smu", "wa-kāna asmu"], 1, "The alif of اسْم is hamzat al-waṣl, silent mid-speech."]],
   "lam-fatha": ["لِـ originally had a fatḥa. Before nouns it changed to kasra, but with pronouns the old fatḥa stayed.", ["‘For him’ is…", ["لِهُ", "لَهُ", "لُهُ"], 1, "Before a pronoun, lām takes fatḥa (except لِي)."]],
   "ha-kasra": ["Saying ‘-hu’ right after an ‘-i’ sound is awkward, so the vowel follows the one before it. The meaning stays the same.", ["‘In himself’ is…", ["فِي نَفْسِهُ", "فِي نَفْسِهِ", "فِي نَفْسَهُ"], 1, "After the kasra of نَفْسِ, هُ becomes هِ."]],
   "isnad": ["A sentence needs two halves: what you're talking about, and what you're saying about it. Without both, the listener is left waiting.", ["Which is a complete sentence?", ["بَيْتُ زَيْدٍ", "البَابُ مَفْتُوحٌ", "عِلْمٌ نَافِعٌ"], 1, "It has a topic (البَاب) and a comment (مَفْتُوح)."]],
   "jumla-ismiyya": ["Arabic doesn't need a word for ‘is’ in the present: putting a topic next to its description already says it.", ["‘The door is open’:", ["البَابُ مَفْتُوحًا", "البَابُ مَفْتُوحٌ", "البَابَ مَفْتُوحٌ"], 1, "Mubtadaʾ and khabar are both marfūʿ."]],
   "khabar-muqaddam": ["Starting with ‘a man…’ leaves the listener asking ‘what about him?’. Starting with ‘In the house…’ sets the scene first, so the khabar goes first.", ["In فِي البَيْتِ رَجُلٌ, the mubtadaʾ is…", ["فِي", "البَيْتِ", "رَجُلٌ"], 2, "رَجُلٌ is the (delayed) mubtadaʾ; فِي البَيْتِ is the fronted khabar."]],
   "istifham": ["A question word stands in for the missing information, so it takes the role the answer would have.", ["In مَنْ كَسَرَ الأَصْنَامَ؟, مَنْ is the…", ["fāʿil", "mubtadaʾ", "mafʿūl bihi"], 1, "A fāʿil can't come before its verb, so مَنْ is the mubtadaʾ."]],
   "jumla-mahall": ["A whole sentence can fill one slot, just like a single word. Inside it, every word keeps its own grammar.", ["In كَانَ آزَرُ يَبِيعُ, why is يَبِيعُ marfūʿ even though the khabar of kāna is manṣūb?", ["It's a mistake", "The sentence governs itself", "Verbs are always marfūʿ"], 1, "Only the slot is ‘in the place of naṣb’; the verb inside stays marfūʿ."]],
   "jumla-filiyya": ["Starting with the action puts the event first, the way a storyteller says ‘Came the day…’.", ["In ضَرَبَ زَيْدٌ بِلَالًا, who did the hitting?", ["Bilal", "Zayd", "Unclear"], 1, "زَيْدٌ is marfūʿ (fāʿil); بِلَالًا is manṣūb (mafʿūl)."]],
   "golden-agreement": ["When the verb comes first, the doer named right after it already shows the number, so the verb only needs to show gender.", ["‘The students went’ (verb first):", ["ذَهَبُوا الطُّلَّابُ", "ذَهَبَ الطُّلَّابُ", "ذَهَبَتِ الطُّلَّابُ"], 1, "Verb first → singular verb, matching gender."]],
   "hidden-fail": ["Every verb must have a doer. If the doer was already named or is obvious, Arabic tucks it inside the verb instead of repeating it.", ["In وَكَانَ آزَرُ يَبِيعُ, the fāʿil of يَبِيعُ is…", ["آزَرُ", "a hidden هُوَ", "There is none"], 1, "A fāʿil never comes before its verb, so it's a hidden هُوَ."]],
   "lazim": ["Some actions pass directly onto something (worship it); others need a preposition to reach it (prostrate *to* it).", ["Which verb needs a preposition for its object?", ["عَبَدَ", "سَجَدَ", "كَسَرَ"], 1, "سَجَدَ is lāzim: يَسْجُدُ لِـ."]],
   "naib-fail": ["When we don't know or don't say who did it, the thing it happened to steps up into the doer's place and takes its ḍamma.", ["In كُتِبَ الدَّرْسُ, الدَّرْسُ is…", ["mafʿūl bihi", "nāʾib fāʿil", "mubtadaʾ"], 1, "A passive verb's ‘deputy doer’ is marfūʿ."]],
   "idafa-as-fail": ["The iḍāfa acts as one unit. The first word carries the unit's ending; the second is always majrūr.", ["In فَتَحَ خَادِمُ مَحْمُودٍ البَابَ, which word shows the fāʿil's ḍamma?", ["خَادِمُ", "مَحْمُودٍ", "البَابَ"], 0, "The muḍāf carries the role's ending."]],
   "governing-agents": ["A few ‘controller’ words decide the endings of the words after them. Spot the controller and you can predict the endings.", ["Which is governed by a ḥarf jarr?", ["كَانَ الرَّجُلُ", "فِي البَيْتِ", "إِنَّ الرَّجُلَ"], 1, "فِي makes البَيْتِ majrūr."]],
   "kana": ["kāna adds the past (‘was’) to a nominal sentence. To show it's now in charge, it changes the khabar to naṣb.", ["‘The man was standing’:", ["كَانَ الرَّجُلُ قَائِمٌ", "كَانَ الرَّجُلُ قَائِمًا", "كَانَ الرَّجُلَ قَائِمًا"], 1, "Ism of kāna rafʿ, khabar naṣb."]],
   "inna": ["inna adds emphasis (‘indeed’). It works the other way round from kāna: it changes the ism to naṣb.", ["‘Indeed the man is standing’:", ["إِنَّ الرَّجُلُ قَائِمٌ", "إِنَّ الرَّجُلَ قَائِمٌ", "إِنَّ الرَّجُلَ قَائِمًا"], 1, "Ism of inna naṣb, khabar rafʿ."]],
   "an-nasiba": ["أَنْ points to an action that hasn't happened yet (‘to do’), and Arabic marks that with naṣb.", ["‘He can't break’: لَا يَقْدِرُ أَنْ…", ["يَكْسِرُ", "يَكْسِرَ", "يَكْسِرْ"], 1, "أَنْ makes the present verb manṣūb (fatḥa)."]],
   "maful-bihi": ["The object is the one ‘receiving’ the action, and naṣb marks receivers.", ["In قَرَأَ الطَّالِبُ الكِتَابَ, the mafʿūl bihi is…", ["قَرَأَ", "الطَّالِبُ", "الكِتَابَ"], 2, "الكِتَابَ is manṣūb: the thing read."]],
   "maful-mutlaq": ["Repeating the action's own maṣdar is how Arabic says ‘really’ or ‘a lot’, and it's manṣūb like other add-ons.", ["جِدًّا is a…", ["ḥāl", "mafʿūl muṭlaq", "khabar"], 1, "It's a maṣdar meaning ‘seriously → very’."]],
   "maful-fihi": ["Time and place words answer ‘when?’ and ‘where?’. They're extra information, so they're manṣūb.", ["In قَبْلَ أَيَّامٍ, why is أَيَّامٍ majrūr?", ["قَبْلَ is muḍāf", "It's a ḥāl", "It's the fāʿil"], 0, "قَبْلَ is relational, so it's a muḍāf, and أَيَّامٍ is muḍāf ilayh."]],
   "maful-lahu": ["It answers ‘why?’ with a single noun.", ["In مَا قَتَلْتُهُ خَوْفًا, خَوْفًا tells us…", ["when", "why", "how much"], 1, "‘Out of fear’: the reason."]],
   "hal": ["The ḥāl is a snapshot of the doer or object at the moment of the action. It's an extra, so it's manṣūb.", ["In جَاءَ زَيْدٌ مَاشِيًا, مَاشِيًا is…", ["ṣifa", "ḥāl", "khabar"], 1, "It describes Zayd's state as he came."]],
   "idafa": ["The first word is defined by the second (‘the door *of the house*’), so it can't take ال or tanwīn: it's already pinned down.", ["‘The door of the house’:", ["البَابُ البَيْتِ", "بَابٌ البَيْتِ", "بَابُ البَيْتِ"], 2, "Muḍāf: no ال, no tanwīn; muḍāf ilayh: majrūr."]],
   "sifa": ["An adjective is glued to its noun, so it copies everything about it: gender, number, definiteness and ending.", ["‘The big house’:", ["البَيْتُ كَبِيرٌ", "البَيْتُ الكَبِيرُ", "بَيْتُ الكَبِيرِ"], 1, "Both definite, both rafʿ. (البَيْتُ كَبِيرٌ is a sentence: ‘the house is big’.)"]],
   "ism-ishara": ["‘This + a’ makes a statement (this is a man); ‘this + the’ just points (this man), so you need more words.", ["Which one is a full sentence?", ["هٰذَا رَجُلٌ", "هٰذَا الرَّجُلُ", "هٰذَا البَيْتُ"], 0, "With an indefinite noun, هٰذَا is the mubtadaʾ and the noun is the khabar."]],
   "tawabi": ["Followers hang onto the word before them, so they copy its ending.", ["In كَثِيرَةٍ كَثِيرَةٍ, the second كَثِيرَةٍ is…", ["badal", "tawkīd", "ḥāl"], 1, "Repeating a word for emphasis = tawkīd lafẓī."]],
   "huruf-jarr": ["Prepositions link a noun to the rest of the sentence. The kasra marks the noun as ‘attached’.", ["‘With the pen’:", ["بِالْقَلَمُ", "بِالْقَلَمِ", "بِالْقَلَمَ"], 1, "After بِـ, the noun is majrūr."]],
   "mutaalliq": ["A phrase like ‘to the house’ only makes sense attached to an action (went *to the house*), so it always hangs on a verb.", ["In ذَهَبْتُ إِلَى البَيْتِ, إِلَى البَيْتِ is attached to…", ["البَيْتِ", "ذَهَبْتُ", "Nothing"], 1, "It tells you where the going was."]],
   "waw": ["Arabic stories chain sentences with وَ. Some وَ's just start the next sentence; others actually join two things into one role.", ["In وَكَانَ اسْمُ هٰذَا الرَّجُلِ آزَرَ, the وَ is…", ["wāw ʿaṭf", "wāw istināf", "wāw of oath"], 1, "It starts a new sentence."]],
   "atf": ["Joined words share a role, so they share an ending too.", ["‘Food and drink’ as a mafʿūl bihi:", ["الطَّعَامَ وَالشَّرَابُ", "الطَّعَامَ وَالشَّرَابَ", "الطَّعَامُ وَالشَّرَابَ"], 1, "The maʿṭūf copies the naṣb."]],
   "negation": ["مَا and لَا only add ‘not’. They don't govern, so the verb keeps its normal ending.", ["‘He does not help’:", ["مَا يَنْصُرُ", "لَا يَنْصُرُ", "لَا يَنْصُرْ"], 1, "لَا negates the present; the verb stays marfūʿ. (لَا تَنْصُرْ would be ‘don't help!’.)"]],
   "qad": ["قَدْ brings a past action close to now: ‘has (just) done’.", ["قَدْ نَصَرَ means…", ["he will help", "he has helped", "he didn't help"], 1, "قَدْ + past = near past."]],
   "nida": ["When you call someone, they become the focus of your words. Arabic marks that with naṣb, or a fixed ḍamma for a single name.", ["‘O Ibrahim!’:", ["يَا إِبْرَاهِيمَ", "يَا إِبْرَاهِيمُ", "يَا إِبْرَاهِيمٌ"], 1, "A single named munādā is mabnī on ḍamma."]],
   "shart": ["A condition sets up a ‘then’. With إِذَا it's expected to happen, so even a past verb can point to the future.", ["إِذَا ذَهَبَ النَّاسُ means…", ["when the people went", "when the people go", "the people went"], 1, "After إِذَا, the past form talks about the future."]],
   "madi": ["The endings carry the subject: كَتَبْتُ already means ‘I wrote’, with no separate ‘I’.", ["‘We wrote’:", ["كَتَبُوا", "كَتَبْنَا", "كَتَبْتُمْ"], 1, "ـنَا = we."]],
   "mudari": ["In the present, the subject is shown at the front (يَ / تَ / أَ / نَ) and sometimes at the end too.", ["‘I write’:", ["يَكْتُبُ", "أَكْتُبُ", "نَكْتُبُ"], 1, "أَ = I."]],
   "amr-nahy": ["A command is the present verb with the ‘you’ prefix removed, because you're speaking straight to the person.", ["‘Write!’ (to one man):", ["تَكْتُبُ", "اُكْتُبْ", "اِكْتُبْ"], 1, "The middle letter has ḍamma (يَكْتُبُ), so the alif gets ḍamma too."]],
   "jazm": ["Jazm cuts the verb short: the ḍamma goes, or the nūn drops. It marks commands and ‘don't’.", ["‘Don't write!’ (to a group of men):", ["لَا تَكْتُبُونَ", "لَا تَكْتُبُوا", "لَا تَكْتُبْ"], 1, "The nūn drops in jazm."]],
   "sighah": ["Naming the 14 forms lets teachers and books point to any one of them precisely.", ["وَاحِدٌ مُذَكَّرٌ غَائِبٌ is…", ["I did", "he did", "you did"], 1, "Singular, masculine, absent (3rd person) = ‘he’."]],
   "verb-forms": ["Adding letters to a root changes its meaning in predictable ways: Form II often intensifies, Form V is often reflexive.", ["تَكَلَّمَ is which form?", ["II", "V", "VIII"], 1, "تَفَعَّلَ = Form V."]],
   "munfasil": ["Standalone pronouns are used when the pronoun is the topic of the sentence.", ["‘I am a student’:", ["أَنَا طَالِبٌ", "نَحْنُ طَالِبٌ", "أَنْتَ طَالِبٌ"], 0, "أَنَا = I."]],
   "muttasil": ["Attached pronouns are short forms glued onto a word. What they mean depends on what they're glued to: a noun, a verb or a preposition.", ["In نَصَرَهُ, ـهُ is…", ["the fāʿil", "the mafʿūl bihi", "a muḍāf ilayh"], 1, "On a verb, an attached pronoun (other than the subject endings) is the object."]]
  };
  Object.entries(L).forEach(([id, [why, check]]) => { const r = get(id); if (r) { r.why = why; r.check = { q: check[0], opts: check[1], a: check[2], ex: check[3] }; } });
})();
