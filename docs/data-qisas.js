/* Qisas an-Nabiyyin — line-by-line breakdowns.
   HOW TO ADD A LINE
   t: tokens in reading order. a = Arabic, g = word-by-word gloss, i = i'rab note,
      j:1 = joined to the previous token (no space), imp:1 = hidden pronoun (shown as a grey pill).
      Inside a, [text|ruleId|note] marks a hoverable harakah/letter that links to a rule.
   s: structures [fromToken, toToken, labelKey, optional note]. Nesting depth is worked out
      automatically: the smallest brackets sit closest to the text.
   status: "ai" (AI draft, not yet checked) or "checked" (confirmed by the sheikh). */

window.LABELS = {
  // particles
  "waw-istinaf": { t: "wāw istināf", s: "istināf", a: "وَاوُ الاسْتِئْنَاف", c: "particle", r: "waw", d: "Starts a new sentence. It links ideas but does not join this sentence grammatically to the one before." },
  "waw-atf": { t: "wāw ʿaṭf", s: "ʿaṭf", a: "وَاوُ العَطْف", c: "particle", r: "waw", d: "Joins what follows to something before it, so both share the same grammatical role." },
  "fa-atf": { t: "fāʾ ʿaṭf", s: "ʿaṭf", a: "فَاءُ العَطْف", c: "particle", r: "atf", d: "“And so / and then”: joins with a sense of sequence or result." },
  "matuf": { t: "maʿṭūf", a: "مَعْطُوف", c: "particle", r: "atf", d: "Joined by a conjunction to an earlier part, so it takes the same role." },
  "la-nafiya": { t: "lā nāfiya", s: "lā nāfiya", a: "لَا النَّافِيَة", c: "particle", r: "negation", d: "Negates a present-tense verb (“does not”). Non-governing: the verb stays marfūʿ." },
  // jarr
  "harf-jarr": { t: "ḥarf jarr", s: "ḥarf jarr", a: "حَرْفُ جَرّ", c: "jarr", r: "huruf-jarr", d: "A preposition. A governing agent that puts the next noun in jarr." },
  "majrur": { t: "majrūr", a: "مَجْرُور", c: "jarr", r: "huruf-jarr", d: "The noun after a preposition. It is in the state of jarr." },
  "mutaalliq": { t: "jārr & majrūr", s: "jārr+majrūr", a: "جَارّ وَمَجْرُور (مُتَعَلِّق)", c: "jarr", r: "mutaalliq", d: "A prepositional phrase. It must connect (taʿalluq) to a verb or verb-like word." },
  // kana
  "fil-naqis": { t: "fiʿl nāqiṣ", s: "fiʿl nāqiṣ", a: "فِعْلٌ نَاقِص", c: "kana", r: "kana", d: "Kāna: an ‘incomplete’ verb. It needs an ism (marfūʿ) and a khabar (manṣūb)." },
  "ism-kana": { t: "ism of kāna", a: "اسْمُ كَانَ", c: "kana", r: "kana", d: "The subject of kāna. Marfūʿ." },
  "ism-kana-hidden": { t: "ism of kāna (hidden)", s: "ism kāna", a: "اسْمُ كَانَ ضَمِيرٌ مُسْتَتِر", c: "kana", r: "hidden-fail", d: "Kāna's subject is a hidden pronoun, understood from context." },
  "ism-kana-muakhkhar": { t: "ism of kāna (delayed)", s: "ism of kāna", a: "اسْمُ كَانَ مُؤَخَّر", c: "kana", r: "khabar-muqaddam", d: "The subject of kāna, placed after its khabar because it is indefinite." },
  "khabar-kana": { t: "khabar of kāna", a: "خَبَرُ كَانَ", c: "kana", r: "kana", d: "The predicate of kāna. Manṣūb (or, if it is a sentence, in the place of naṣb)." },
  "khabar-kana-muqaddam": { t: "khabar of kāna (fronted)", s: "khabar of kāna", a: "خَبَرُ كَانَ مُقَدَّم", c: "kana", r: "khabar-muqaddam", d: "The predicate of kāna, brought forward because the ism is indefinite and a prepositional phrase can't be the subject." },
  // inna family
  "harf-mushabbah": { t: "anna (ḥarf mushabbah)", s: "ḥarf mushabbah", a: "حَرْفٌ مُشَبَّهٌ بِالفِعْل", c: "inna", r: "inna", d: "A particle that resembles a verb. Makes its ism manṣūb and its khabar marfūʿ." },
  "ism-anna": { t: "ism of anna", a: "اسْمُ أَنَّ", c: "inna", r: "inna", d: "The subject of anna. Manṣūb." },
  "khabar-anna": { t: "khabar of anna", a: "خَبَرُ أَنَّ", c: "inna", r: "inna", d: "The predicate of anna. Marfūʿ (or, if it is a sentence, in the place of rafʿ)." },
  // verbal
  "fil-madi": { t: "fiʿl māḍī", s: "fiʿl", a: "فِعْلٌ مَاضٍ", c: "verbal", r: "madi", d: "Past-tense verb. Mabnī (its ending doesn't change for grammar)." },
  "fil-mudari": { t: "fiʿl muḍāriʿ", s: "fiʿl", a: "فِعْلٌ مُضَارِع", c: "verbal", r: "mudari", d: "Present/future verb. Marfūʿ when nothing governs it." },
  "fail": { t: "fāʿil", a: "فَاعِل", c: "verbal", r: "jumla-filiyya", d: "The doer of the verb. Marfūʿ." },
  "fail-hidden": { t: "fāʿil (hidden)", s: "fāʿil", a: "فَاعِلٌ ضَمِيرٌ مُسْتَتِر", c: "verbal", r: "hidden-fail", d: "The doer is a hidden pronoun inside the verb (huwa / hiya)." },
  "maful-bihi": { t: "mafʿūl bihi", a: "مَفْعُولٌ بِهِ", c: "verbal", r: "maful-bihi", d: "The direct object. Manṣūb." },
  "maful-bihi-2": { t: "2nd mafʿūl bihi", a: "مَفْعُولٌ بِهِ ثَانٍ", c: "verbal", r: "maful-bihi", d: "Some verbs (like سَأَلَ) take two objects." },
  "maful-bihi-dhulhal": { t: "mafʿūl bihi · dhul-ḥāl", s: "mafʿūl bihi", a: "مَفْعُولٌ بِهِ (ذُو الحَال)", c: "verbal", r: "hal", d: "The object, and also the one whose state the ḥāl describes." },
  "maqul-qawl": { t: "maqūl al-qawl", s: "maqūl al-qawl", a: "مَقُولُ القَوْل", c: "verbal", r: "maful-bihi", d: "The quoted speech after قَالَ. A whole sentence in the place of the mafʿūl bihi." },
  "jumla-filiyya": { t: "jumla fiʿliyya", a: "جُمْلَةٌ فِعْلِيَّة", c: "verbal", r: "jumla-filiyya", d: "A verbal sentence: verb + doer (+ object)." },
  // nominal
  "mubtada": { t: "mubtadaʾ", a: "مُبْتَدَأ", c: "nominal", r: "jumla-ismiyya", d: "The subject/topic of a nominal sentence. Marfūʿ." },
  "khabar": { t: "khabar", a: "خَبَر", c: "nominal", r: "jumla-ismiyya", d: "The predicate/comment of a nominal sentence. Marfūʿ." },
  "khabar-muqaddam": { t: "khabar (fronted)", s: "khabar", a: "خَبَرٌ مُقَدَّم", c: "nominal", r: "khabar-muqaddam", d: "The predicate, placed first because the mubtadaʾ is indefinite." },
  "mubtada-muakhkhar": { t: "mubtadaʾ (delayed)", s: "mubtadaʾ", a: "مُبْتَدَأٌ مُؤَخَّر", c: "nominal", r: "khabar-muqaddam", d: "The subject, placed after the khabar because it is indefinite." },
  "ism-istifham": { t: "ism istifhām", s: "istifhām", a: "اسْمُ اسْتِفْهَام", c: "nominal", r: "istifham", d: "A question word. Mabnī; it takes the role of the slot it sits in." },
  // phrases
  "mudaf": { t: "muḍāf", a: "مُضَاف", c: "phrase", r: "idafa", d: "The ‘possessed’ first word of an iḍāfa. No al-, no tanwīn." },
  "mudaf-ilayh": { t: "muḍāf ilayh", a: "مُضَافٌ إِلَيْه", c: "phrase", r: "idafa", d: "The ‘possessor’ second word of an iḍāfa. Always majrūr." },
  "idafa": { t: "iḍāfa", a: "إِضَافَة", c: "phrase", r: "idafa", d: "A possessive phrase (muḍāf + muḍāf ilayh)." },
  "mawsuf": { t: "mawṣūf", a: "مَوْصُوف", c: "phrase", r: "sifa", d: "The noun being described." },
  "sifa": { t: "ṣifa", a: "صِفَة", c: "phrase", r: "sifa", d: "The adjective. It matches its noun in gender, number, definiteness and state." },
  "ism-ishara": { t: "ism ishāra", a: "اسْمُ إِشَارَة", c: "phrase", r: "ism-ishara", d: "A demonstrative (this/that). Mabnī." },
  "mushar-ilayh": { t: "mushār ilayh", s: "mushār ilayh", a: "مُشَارٌ إِلَيْه", c: "phrase", r: "ism-ishara", d: "The thing being pointed to. It copies the state of the ism ishāra." },
  "badal": { t: "badal", a: "بَدَل", c: "phrase", r: "tawabi", d: "A substitute: restates an earlier noun and copies its state." },
  "tawkid": { t: "tawkīd lafẓī", s: "tawkīd", a: "تَوْكِيدٌ لَفْظِيّ", c: "phrase", r: "tawabi", d: "Repeating a word for emphasis. It copies the state of the first." },
  // accusatives
  "maful-fihi": { t: "mafʿūl fīhi", a: "مَفْعُولٌ فِيهِ (ظَرْف)", c: "acc", r: "maful-fihi", d: "Adverb of time/place. Manṣūb." },
  "maful-mutlaq": { t: "mafʿūl muṭlaq", s: "mafʿūl muṭlaq", a: "مَفْعُولٌ مُطْلَق", c: "acc", r: "maful-mutlaq", d: "A maṣdar used for emphasis. Manṣūb. (جِدًّا = ‘very’.)" },
  "hal": { t: "ḥāl", a: "حَال", c: "acc", r: "hal", d: "Describes the state of the doer or object at the time of the action. Manṣūb (or a sentence in the place of naṣb)." }
};

window.CATS = {
  particle: { name: "Particles & conjunctions", ar: "حُرُوف" },
  jarr: { name: "Prepositional phrases", ar: "الجَارّ وَالمَجْرُور" },
  kana: { name: "Kāna & its parts", ar: "كَانَ" },
  inna: { name: "Inna / anna & its parts", ar: "إِنَّ وَأَخَوَاتُهَا" },
  verbal: { name: "Verbal sentence", ar: "الجُمْلَة الفِعْلِيَّة" },
  nominal: { name: "Nominal sentence", ar: "الجُمْلَة الاسْمِيَّة" },
  phrase: { name: "Phrases & followers", ar: "شِبْه الجُمْلَة وَالتَّوَابِع" },
  acc: { name: "Other manṣūb roles", ar: "المَنْصُوبَات" }
};

/* Re-used hotspot notes */
const H = {
  mafulA: "[مَ|maful-bihi|Fatḥa: the mafʿūl bihi is manṣūb.]",
  idolsJarr: "[مِ|huruf-jarr|Kasra: majrūr.]",
  kana: "كَا[نَ|murab-mabni|Fatḥa: a past verb is mabnī on fatḥa. It never changes for grammar.]",
  jiddan: "جِ[دًّا|maful-mutlaq|Tanwīn fatḥ (ًا): manṣūb as a mafʿūl muṭlaq. It stands for جَدَّ جِدًّا, ‘(it was) seriously so’, i.e. ‘very’.]",
  wasl: "[ا|hamzat-wasl|Hamzat al-waṣl: written but not pronounced mid-speech. Read wa-kāna-smu.]",
};

window.QISAS = [
 {
  id: "1", title: { ar: "مَنْ كَسَرَ الأَصْنَامَ؟", en: "Who broke the idols?" },
  intro: { id: "1.0", status: "ai", en: "Who broke the idols?",
    note: "When a question word like مَنْ is followed by a verb with its own doer, the question word is the mubtadaʾ and the verbal sentence is its khabar.",
    t: [
      { a: "مَنْ", g: "who", i: "Ism istifhām, mabnī on sukūn, in the place of rafʿ (mubtadaʾ)." },
      { a: "كَسَرَ", g: "broke", i: "Fiʿl māḍī, mabnī on fatḥa." },
      { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil هُوَ, pointing back to مَنْ." },
      { a: "الأَصْنَا" + H.mafulA + "؟", g: "the idols", i: "Mafʿūl bihi, manṣūb with fatḥa." }
    ],
    s: [[0,0,"mubtada","مَنْ is mabnī, so its ending never changes; it sits in the place of rafʿ."],[1,1,"fil-madi"],[2,2,"fail-hidden","A fāʿil can never come before its verb, so مَنْ can't be the fāʿil. The verb carries a hidden هُوَ that refers back to مَنْ."],[3,3,"maful-bihi"],[1,3,"khabar","The whole verbal sentence is the khabar of مَنْ (in the place of rafʿ)."]]
  },
  sections: [
  {
   id: "1.1", title: { ar: "بَائِعُ الأَصْنَامِ", en: "The seller of idols" },
   head: { id: "1.1.0", status: "ai", en: "The seller of idols",
     t: [
       { a: "بَائِ[عُ|idafa|Single ḍamma, no tanwīn: a muḍāf can never take tanwīn.]", g: "seller (of)", i: "Muḍāf. Ism fāʿil from بَاعَ." },
       { a: "الأَصْنَا[مِ|idafa|Kasra: the muḍāf ilayh is always majrūr.]", g: "the idols", i: "Muḍāf ilayh, majrūr." }
     ],
     s: [[0,0,"mudaf"],[1,1,"mudaf-ilayh"],[0,1,"idafa"]]
   },
   lines: [
    { id: "1.1.1", status: "ai", en: "A long, long time ago,",
      lit: "Before days many, many, very",
      note: "Not a full sentence: this adverb of time connects to كَانَ in line 2.",
      t: [
        { a: "قَبْ[لَ|maful-fihi|Fatḥa: an adverb of time (mafʿūl fīhi) is manṣūb. Single fatḥa because it's a muḍāf.]", g: "before", i: "Ẓarf zamān (mafʿūl fīhi), manṣūb. Muḍāf: adverbs of time/place are relational, so they take a muḍāf ilayh." },
        { a: "أَيَّا[مٍ|idafa|Kasratān: muḍāf ilayh, so majrūr.]", g: "days", i: "Muḍāf ilayh, majrūr. Plural of يَوْم." },
        { a: "كَثِيرَ[ةٍ|non-human-plural|Feminine singular because أَيَّام is a non-human plural. Kasratān: it copies أَيَّامٍ (jarr, indefinite).]", g: "many", i: "Ṣifa of أَيَّامٍ, majrūr." },
        { a: "كَثِيرَ[ةٍ|tawabi|Repeated for emphasis (tawkīd lafẓī). It copies the state of the first كَثِيرَةٍ: jarr.]", g: "many", i: "Tawkīd lafẓī, majrūr." },
        { a: H.jiddan, g: "very", i: "Mafʿūl muṭlaq of an omitted verb, manṣūb." }
      ],
      s: [[0,0,"mudaf"],[1,1,"mawsuf"],[2,2,"sifa"],[3,3,"tawkid"],[4,4,"maful-mutlaq"],[1,4,"mudaf-ilayh"],[0,4,"maful-fihi","The whole adverbial phrase is the mafʿūl fīhi. It connects to كَانَ in the next line."]]
    },
    { id: "1.1.2", status: "ai", en: "there was a very famous man in a village.",
      lit: "was in a village a man famous very",
      t: [
        { a: H.kana, g: "was", i: "Fiʿl māḍī nāqiṣ, mabnī on fatḥa." },
        { a: "فِي", g: "in", i: "Ḥarf jarr, mabnī." },
        { a: "قَرْيَ[ةٍ|huruf-jarr|Kasratān: majrūr after فِي.]", g: "a village", i: "Majrūr." },
        { a: "رَجُ[لٌ|khabar-muqaddam|Ḍammatān: the ism of kāna is marfūʿ. It comes after the khabar because it is indefinite.]", g: "a man", i: "Ism of kāna (delayed), marfūʿ." },
        { a: "مَشْهُو[رٌ|sifa|Ḍammatān: a ṣifa copies its noun رَجُلٌ (rafʿ, indefinite, masculine singular). مَشْهُور is an ism mafʿūl: ‘made famous’.]", g: "famous", i: "Ṣifa, marfūʿ." },
        { a: H.jiddan, g: "very", i: "Mafʿūl muṭlaq, manṣūb." }
      ],
      s: [[0,0,"fil-naqis"],[1,1,"harf-jarr"],[2,2,"majrur"],[1,2,"khabar-kana-muqaddam","A prepositional phrase can never be the subject, so فِي قَرْيَةٍ is the khabar. It comes first because the ism رَجُلٌ is indefinite."],[3,3,"mawsuf"],[4,4,"sifa"],[5,5,"maful-mutlaq"],[3,5,"ism-kana-muakhkhar"]]
    },
    { id: "1.1.3", status: "ai", en: "And this man's name was Azar.",
      lit: "And was name (of) this the man Azar",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf, mabnī on fatḥa." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: H.wasl + "سْ[مُ|idafa|Ḍamma: ism of kāna, so marfūʿ. Single ḍamma (no tanwīn) because it's a muḍāf.]", g: "name (of)", i: "Ism of kāna, marfūʿ. Muḍāf." },
        { a: "هٰ[ذَا|murab-mabni|No ending change: هٰذَا is mabnī. It sits in the place of jarr as muḍāf ilayh.]", g: "this", i: "Ism ishāra, mabnī on sukūn, in the place of jarr." },
        { a: "الرَّجُ[لِ|ism-ishara|Kasra: the mushār ilayh copies the state of هٰذَا (jarr).]", g: "man", i: "Mushār ilayh (badal), majrūr." },
        { a: "آزَ[رَ|munsarif|Single fatḥa, no tanwīn: آزَر is ghayr munṣarif (foreign proper name). It is the khabar of kāna, so manṣūb.]", g: "Azar", i: "Khabar of kāna, manṣūb. Ghayr munṣarif." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"mudaf"],[3,3,"ism-ishara"],[4,4,"mushar-ilayh"],[3,4,"mudaf-ilayh"],[2,4,"ism-kana"],[5,5,"khabar-kana"]]
    },
    { id: "1.1.4", status: "ai", en: "And Azar used to sell idols.",
      lit: "And was Azar (he) sells the idols",
      note: "kāna + a present-tense verb = ‘used to / would’.",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "آزَ[رُ|munsarif|Single ḍamma, no tanwīn: ism of kāna (marfūʿ). آزَر is ghayr munṣarif.]", g: "Azar", i: "Ism of kāna, marfūʿ." },
        { a: "يَبِي[عُ|mudari|Ḍamma: a present-tense verb is marfūʿ when nothing governs it.]", g: "sells", i: "Fiʿl muḍāriʿ, marfūʿ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil, refers to Azar." },
        { a: "الأَصْنَا" + H.mafulA, g: "the idols", i: "Mafʿūl bihi, manṣūb." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana"],[3,3,"fil-mudari"],[4,4,"fail-hidden","آزَر comes before the verb, and a fāʿil never comes before its fiʿl. So آزَر is the ism of kāna, and يَبِيعُ has its own hidden fāʿil هُوَ (= Azar). You also can't give one verb both a noun and a pronoun as fāʿil."],[5,5,"maful-bihi"],[3,5,"khabar-kana","A whole verbal sentence as khabar of kāna (in the place of naṣb)."]]
    },
    { id: "1.1.5", status: "ai", en: "And in this village there was a very big house.",
      lit: "And was in this the village a house big very",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "فِي", g: "in", i: "Ḥarf jarr." },
        { a: "هٰذِ[هِ|murab-mabni|This kasra is built in (mabnī). It is not caused by فِي: هٰذِهِ never changes. It's in the place of jarr.]", g: "this", i: "Ism ishāra, mabnī on kasr, in the place of jarr." },
        { a: "القَرْيَ[ةِ|ism-ishara|Kasra: the mushār ilayh copies هٰذِهِ (jarr).]", g: "the village", i: "Mushār ilayh, majrūr." },
        { a: "بَيْ[تٌ|khabar-muqaddam|Ḍammatān: ism of kāna (marfūʿ), delayed because it's indefinite.]", g: "a house", i: "Ism of kāna (delayed), marfūʿ." },
        { a: "كَبِي[رٌ|sifa|Ḍammatān: the ṣifa copies بَيْتٌ.]", g: "big", i: "Ṣifa, marfūʿ." },
        { a: H.jiddan, g: "very", i: "Mafʿūl muṭlaq." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"harf-jarr"],[3,3,"ism-ishara"],[4,4,"mushar-ilayh"],[3,4,"majrur"],[2,4,"khabar-kana-muqaddam"],[5,5,"mawsuf"],[6,6,"sifa"],[7,7,"maful-mutlaq"],[5,7,"ism-kana-muakhkhar"]]
    },
    { id: "1.1.6", status: "ai", en: "And in this house there were idols — very many idols.",
      lit: "And was in this the house idols, idols many very",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "فِي", g: "in", i: "Ḥarf jarr." },
        { a: "هٰ[ذَا|murab-mabni|Mabnī: no ending change. In the place of jarr.]", g: "this", i: "Ism ishāra, in the place of jarr." },
        { a: "البَيْ[تِ|ism-ishara|Kasra: copies هٰذَا (jarr).]", g: "the house", i: "Mushār ilayh, majrūr." },
        { a: "أَصْنَا[مٌ|khabar-muqaddam|Ḍammatān: ism of kāna, delayed because indefinite.]،", g: "idols", i: "Ism of kāna (delayed), marfūʿ." },
        { a: "أَصْنَا[مٌ|tawabi|Repeated to add a description: badal, copies the state (rafʿ).]", g: "idols", i: "Badal, marfūʿ." },
        { a: "كَثِيرَ[ةٌ|non-human-plural|Feminine singular: أَصْنَام is a non-human plural. Ḍammatān: copies أَصْنَامٌ.]", g: "many", i: "Ṣifa, marfūʿ." },
        { a: H.jiddan, g: "very", i: "Mafʿūl muṭlaq." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"harf-jarr"],[3,3,"ism-ishara"],[4,4,"mushar-ilayh"],[3,4,"majrur"],[2,4,"khabar-kana-muqaddam"],[6,6,"mawsuf"],[7,7,"sifa"],[8,8,"maful-mutlaq"],[6,8,"badal","أَصْنَامٌ is restated so that a description can be added to it."],[5,8,"ism-kana-muakhkhar"]]
    },
    { id: "1.1.7", status: "ai", en: "And the people used to prostrate to these idols.",
      lit: "And was the people (they) prostrate to these the idols",
      note: "The fāʿil here is the written wāw (و, ‘they’), not a hidden pronoun.",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "النَّا[سُ|kana|Ḍamma: the ism of kāna is marfūʿ.]", g: "the people", i: "Ism of kāna, marfūʿ." },
        { a: "يَسْجُدُ", g: "prostrate", i: "Fiʿl muḍāriʿ, marfūʿ." },
        { a: "و", g: "they", j: 1, i: "Wāw al-jamāʿa: attached pronoun, the fāʿil. Mabnī, in the place of rafʿ." },
        { a: "[نَ|five-verbs|This nūn is the sign of rafʿ for verbs ending in ـونَ / ـانِ / ـينَ (the ‘five verbs’). It drops in naṣb and jazm.]", g: "", j: 1, i: "Nūn: sign of rafʿ." },
        { a: "لِ", g: "to", i: "Ḥarf jarr." },
        { a: "هٰذِ[هِ|murab-mabni|Mabnī kasra (built in). In the place of jarr after لِـ.]", g: "these", j: 1, i: "Ism ishāra, in the place of jarr." },
        { a: "الأَصْنَا" + H.idolsJarr, g: "the idols", i: "Mushār ilayh, majrūr." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana"],[3,3,"fil-mudari"],[4,4,"fail","The و is an attached pronoun meaning ‘they’, and it is the fāʿil."],[6,6,"harf-jarr"],[7,7,"ism-ishara"],[8,8,"mushar-ilayh"],[7,8,"majrur"],[6,8,"mutaalliq","Connects to يَسْجُدُونَ. سَجَدَ is lāzim (intransitive), so it reaches what it's done to through لِـ."],[3,8,"khabar-kana"]]
    },
    { id: "1.1.8", status: "ai", en: "And Azar used to prostrate to these idols.",
      lit: "And was Azar (he) prostrates to these the idols",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "آزَ[رُ|munsarif|Single ḍamma, no tanwīn: ghayr munṣarif. Ism of kāna.]", g: "Azar", i: "Ism of kāna, marfūʿ." },
        { a: "يَسْجُ[دُ|mudari|Ḍamma: present-tense verb, marfūʿ.]", g: "prostrates", i: "Fiʿl muḍāriʿ, marfūʿ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil = Azar." },
        { a: "لِ", g: "to", i: "Ḥarf jarr." },
        { a: "هٰذِ[هِ|murab-mabni|Mabnī kasra. In the place of jarr.]", g: "these", j: 1, i: "Ism ishāra, in the place of jarr." },
        { a: "الأَصْنَا" + H.idolsJarr, g: "the idols", i: "Mushār ilayh, majrūr." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana"],[3,3,"fil-mudari"],[4,4,"fail-hidden","Azar is already the ism of kāna, and a fāʿil can't come before its verb, so the verb carries a hidden هُوَ."],[5,5,"harf-jarr"],[6,6,"ism-ishara"],[7,7,"mushar-ilayh"],[6,7,"majrur"],[5,7,"mutaalliq"],[3,7,"khabar-kana"]]
    },
    { id: "1.1.9", status: "ai", en: "And Azar used to worship these idols.",
      lit: "And was Azar (he) worships these the idols",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "آزَ[رُ|munsarif|Single ḍamma, no tanwīn: ghayr munṣarif.]", g: "Azar", i: "Ism of kāna, marfūʿ." },
        { a: "يَعْبُ[دُ|mudari|Ḍamma: marfūʿ.]", g: "worships", i: "Fiʿl muḍāriʿ, marfūʿ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil = Azar." },
        { a: "هٰذِ[هِ|murab-mabni|Mabnī: the kasra is built in. Here it's in the place of naṣb (object).]", g: "these", i: "Ism ishāra, in the place of naṣb." },
        { a: "الأَصْنَا[مَ|ism-ishara|Fatḥa: copies هٰذِهِ, which is in the place of naṣb.]", g: "the idols", i: "Mushār ilayh, manṣūb." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana"],[3,3,"fil-mudari"],[4,4,"fail-hidden"],[5,5,"ism-ishara"],[6,6,"mushar-ilayh"],[5,6,"maful-bihi"],[3,6,"khabar-kana"]]
    }
   ]
  },
  {
   id: "1.2", title: { ar: "وَلَدُ آزَرَ", en: "Azar's son" },
   head: { id: "1.2.0", status: "ai", en: "Azar's son",
     t: [
       { a: "وَلَ[دُ|idafa|Single ḍamma: muḍāf, so no tanwīn.]", g: "son (of)", i: "Muḍāf." },
       { a: "آزَ[رَ|munsarif|Fatḥa instead of kasra! آزَر is ghayr munṣarif: in jarr it takes a single fatḥa.]", g: "Azar", i: "Muḍāf ilayh, majrūr with fatḥa (ghayr munṣarif)." }
     ],
     s: [[0,0,"mudaf"],[1,1,"mudaf-ilayh"],[0,1,"idafa"]]
   },
   lines: [
    { id: "1.2.1", status: "ai", en: "And Azar had a son who was rightly guided — very rightly guided.",
      lit: "And was Azar: for him a son rightly-guided, rightly-guided very",
      note: "لَهُ + an indefinite noun is how Arabic says ‘he has’.",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "آزَ[رُ|munsarif|Single ḍamma: ghayr munṣarif. Ism of kāna.]", g: "Azar", i: "Ism of kāna, marfūʿ." },
        { a: "[لَ|lam-fatha|Fatḥa on the lām: لِـ becomes لَـ before attached pronouns (لَهُ، لَهَا، لَكَ), except ـي (لِي).]", g: "for", i: "Ḥarf jarr." },
        { a: "[هُ|muttasil|Attached pronoun ‘him’. Mabnī on ḍamma, in the place of jarr.]", g: "him", j: 1, i: "Attached pronoun, in the place of jarr." },
        { a: "وَلَ[دٌ|khabar-muqaddam|Ḍammatān: mubtadaʾ, marfūʿ. It's delayed because it is indefinite.]", g: "a son", i: "Mubtadaʾ (delayed), marfūʿ." },
        { a: "رَشِي[دٌ|sifa|Ḍammatān: ṣifa copying وَلَدٌ.]،", g: "rightly guided", i: "Ṣifa, marfūʿ." },
        { a: "رَشِي[دٌ|tawabi|Repeated for emphasis; copies the state (rafʿ).]", g: "rightly guided", i: "Tawkīd lafẓī, marfūʿ." },
        { a: H.jiddan, g: "very", i: "Mafʿūl muṭlaq." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana"],[3,3,"harf-jarr"],[4,4,"majrur"],[3,4,"khabar-muqaddam","A prepositional phrase can't be the mubtadaʾ, and وَلَدٌ is indefinite, so لَهُ comes first as the khabar."],[5,5,"mawsuf"],[6,6,"sifa"],[7,7,"tawkid"],[8,8,"maful-mutlaq"],[5,8,"mubtada-muakhkhar"],[3,8,"khabar-kana","A whole nominal sentence is the khabar of kāna (in the place of naṣb). It governs itself, so وَلَدٌ stays marfūʿ."]]
    },
    { id: "1.2.2", status: "ai", en: "And this boy's name was Ibrahim.",
      lit: "And was name (of) this the boy Ibrahim",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: H.wasl + "سْ[مُ|idafa|Ḍamma: ism of kāna. Single ḍamma because it's a muḍāf.]", g: "name (of)", i: "Ism of kāna, marfūʿ. Muḍāf." },
        { a: "هٰ[ذَا|murab-mabni|Mabnī. In the place of jarr (muḍāf ilayh).]", g: "this", i: "Ism ishāra, in the place of jarr." },
        { a: "الوَلَ[دِ|ism-ishara|Kasra: copies هٰذَا (jarr).]", g: "boy", i: "Mushār ilayh, majrūr." },
        { a: "إِبْرَاهِي[مَ|munsarif|Single fatḥa, no tanwīn: إِبْرَاهِيم is ghayr munṣarif (foreign proper name). Khabar of kāna, manṣūb.]", g: "Ibrahim", i: "Khabar of kāna, manṣūb." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"mudaf"],[3,3,"ism-ishara"],[4,4,"mushar-ilayh"],[3,4,"mudaf-ilayh"],[2,4,"ism-kana"],[5,5,"khabar-kana"]]
    },
    { id: "1.2.3", status: "ai", en: "And Ibrahim used to see the people prostrating to the idols",
      lit: "And was Ibrahim (he) sees the people (they) prostrate to the idols",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "إِبْرَاهِي[مُ|munsarif|Single ḍamma: ghayr munṣarif. Ism of kāna.]", g: "Ibrahim", i: "Ism of kāna, marfūʿ." },
        { a: "يَرَ[ى|irab|Implied ḍamma (muqaddar): the verb is marfūʿ, but a ḍamma can't be pronounced on an alif.]", g: "sees", i: "Fiʿl muḍāriʿ, marfūʿ with an implied ḍamma." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil = Ibrahim." },
        { a: "النَّا[سَ|hal|Fatḥa: mafʿūl bihi, manṣūb. It is also the dhul-ḥāl, the one being described.]", g: "the people", i: "Mafʿūl bihi, manṣūb." },
        { a: "يَسْجُدُ", g: "prostrate", i: "Fiʿl muḍāriʿ, marfūʿ." },
        { a: "و", g: "they", j: 1, i: "Fāʿil (wāw al-jamāʿa)." },
        { a: "[نَ|five-verbs|Nūn: the sign of rafʿ for this verb form.]", g: "", j: 1, i: "Sign of rafʿ." },
        { a: "لِ", g: "to", i: "Ḥarf jarr." },
        { a: "[لْ|hamzat-wasl|لِ + الأَصْنَام → لِلْأَصْنَامِ: the alif of ال is dropped in writing after لِـ.]أَصْنَا" + H.idolsJarr, g: "the idols", j: 1, i: "Majrūr." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana"],[3,3,"fil-mudari"],[4,4,"fail-hidden"],[5,5,"maful-bihi-dhulhal"],[6,6,"fil-mudari"],[7,7,"fail"],[9,9,"harf-jarr"],[10,10,"majrur"],[9,10,"mutaalliq"],[6,10,"hal","A whole sentence as ḥāl: it describes النَّاسَ (prostrating). It's in the place of naṣb but governs itself, so يَسْجُدُونَ stays marfūʿ."],[3,10,"khabar-kana"]]
    },
    { id: "1.2.4", status: "ai", en: "and see the people worshipping the idols.",
      lit: "and (he) sees the people (they) worship the idols",
      t: [
        { a: "وَ", g: "and", i: "Wāw ʿaṭf." },
        { a: "يَرَى", g: "sees", j: 1, i: "Fiʿl muḍāriʿ, implied ḍamma. Maʿṭūf on يَرَى." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil = Ibrahim." },
        { a: "النَّا[سَ|maful-bihi|Fatḥa: mafʿūl bihi (and dhul-ḥāl).]", g: "the people", i: "Mafʿūl bihi, manṣūb." },
        { a: "يَعْبُدُ", g: "worship", i: "Fiʿl muḍāriʿ." },
        { a: "و", g: "they", j: 1, i: "Fāʿil." },
        { a: "[نَ|five-verbs|Nūn: sign of rafʿ.]", g: "", j: 1, i: "Sign of rafʿ." },
        { a: "الأَصْنَا" + H.mafulA, g: "the idols", i: "Mafʿūl bihi of يَعْبُدُونَ." }
      ],
      s: [[0,0,"waw-atf"],[1,1,"fil-mudari"],[2,2,"fail-hidden"],[3,3,"maful-bihi-dhulhal"],[4,4,"fil-mudari"],[5,5,"fail"],[7,7,"maful-bihi"],[4,7,"hal"],[1,7,"matuf","Joined to يَرَى in line 3, so it is also part of the khabar of kāna."]]
    },
    { id: "1.2.5", status: "ai", en: "And Ibrahim knew that the idols were (only) stones.",
      lit: "And was Ibrahim (he) knows that the idols stones",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "إِبْرَاهِي[مُ|munsarif|Single ḍamma: ghayr munṣarif.]", g: "Ibrahim", i: "Ism of kāna." },
        { a: "يَعْرِ[فُ|mudari|Ḍamma: marfūʿ.]", g: "knows", i: "Fiʿl muḍāriʿ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil." },
        { a: "أَنَّ", g: "that", i: "Ḥarf mushabbah bil-fiʿl, mabnī on fatḥa." },
        { a: "الأَصْنَا[مَ|inna|Fatḥa: the ism of anna is manṣūb.]", g: "the idols", i: "Ism of anna, manṣūb." },
        { a: "حِجَارَ[ةٌ|inna|Ḍammatān: the khabar of anna is marfūʿ.]", g: "stones", i: "Khabar of anna, marfūʿ. Plural of حَجَر." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana"],[3,3,"fil-mudari"],[4,4,"fail-hidden"],[5,5,"harf-mushabbah"],[6,6,"ism-anna"],[7,7,"khabar-anna"],[5,7,"maful-bihi","A mafʿūl bihi can't be a full sentence. أَنَّ + its ism and khabar turns it into a maṣdar (‘the idols' being stones’) that fits the mafʿūl bihi slot."],[3,7,"khabar-kana"]]
    },
    { id: "1.2.6", status: "ai", en: "He knew that the idols do not speak and do not hear.",
      lit: "And was (he) (he) knows that the idols not (she) speaks and not (she) hears",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden ism of kāna = Ibrahim." },
        { a: "يَعْرِ[فُ|mudari|Ḍamma: marfūʿ.]", g: "knows", i: "Fiʿl muḍāriʿ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil." },
        { a: "أَنَّ", g: "that", i: "Ḥarf mushabbah bil-fiʿl." },
        { a: "الأَصْنَا[مَ|inna|Fatḥa: ism of anna.]", g: "the idols", i: "Ism of anna, manṣūb." },
        { a: "لَا", g: "not", i: "Lā nāfiya, non-governing." },
        { a: "تَتَكَلَّ[مُ|negation|Still ḍamma: لَا nāfiya doesn't govern, so the verb stays marfūʿ.]", g: "speaks", i: "Fiʿl muḍāriʿ, marfūʿ." },
        { a: "هِيَ", g: "(she)", imp: 1, i: "Hidden fāʿil = the idols." },
        { a: "وَ", g: "and", i: "Wāw ʿaṭf." },
        { a: "لَا", g: "not", j: 1, i: "Lā nāfiya." },
        { a: "تَسْمَ[عُ|mudari|Ḍamma: marfūʿ.]", g: "hears", i: "Fiʿl muḍāriʿ." },
        { a: "هِيَ", g: "(she)", imp: 1, i: "Hidden fāʿil." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana-hidden","Kāna's ism is a hidden هُوَ: Ibrahim was named in the previous line, so he isn't repeated."],[3,3,"fil-mudari"],[4,4,"fail-hidden"],[5,5,"harf-mushabbah"],[6,6,"ism-anna"],[7,7,"la-nafiya"],[8,8,"fil-mudari"],[9,9,"fail-hidden","هِيَ refers to الأَصْنَام. A non-human plural is treated as feminine singular, so the verb starts with تَـ (‘she’)."],[10,10,"waw-atf"],[11,11,"la-nafiya"],[12,12,"fil-mudari"],[13,13,"fail-hidden"],[10,13,"matuf"],[7,13,"khabar-anna"],[5,13,"maful-bihi"],[3,13,"khabar-kana"]]
    },
    { id: "1.2.7", status: "ai", en: "He knew that the idols neither harm nor benefit.",
      lit: "And was (he) (he) knows that the idols not (she) harms and not (she) benefits",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden ism of kāna." },
        { a: "يَعْرِ[فُ|mudari|Ḍamma: marfūʿ.]", g: "knows", i: "Fiʿl muḍāriʿ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil." },
        { a: "أَنَّ", g: "that", i: "Ḥarf mushabbah bil-fiʿl." },
        { a: "الأَصْنَا[مَ|inna|Fatḥa: ism of anna.]", g: "the idols", i: "Ism of anna." },
        { a: "لَا", g: "not", i: "Lā nāfiya." },
        { a: "تَضُ[رُّ|mudari|Shadda + ḍamma: ضَرَّ is a doubled verb (ض ر ر), so the two rāʾs merge. The ḍamma shows rafʿ.]", g: "harms", i: "Fiʿl muḍāriʿ, marfūʿ." },
        { a: "هِيَ", g: "(she)", imp: 1, i: "Hidden fāʿil = the idols." },
        { a: "وَ", g: "and", i: "Wāw ʿaṭf." },
        { a: "لَا", g: "not", j: 1, i: "Lā nāfiya." },
        { a: "تَنْفَ[عُ|mudari|Ḍamma: marfūʿ.]", g: "benefits", i: "Fiʿl muḍāriʿ." },
        { a: "هِيَ", g: "(she)", imp: 1, i: "Hidden fāʿil." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana-hidden"],[3,3,"fil-mudari"],[4,4,"fail-hidden"],[5,5,"harf-mushabbah"],[6,6,"ism-anna"],[7,7,"la-nafiya"],[8,8,"fil-mudari"],[9,9,"fail-hidden","Non-human plural → feminine singular (هِيَ)."],[10,10,"waw-atf"],[11,11,"la-nafiya"],[12,12,"fil-mudari"],[13,13,"fail-hidden"],[10,13,"matuf"],[7,13,"khabar-anna"],[5,13,"maful-bihi"],[3,13,"khabar-kana"]]
    },
    { id: "1.2.8", status: "ai", en: "He would see that flies sat on the idols, and they would not push them away.",
      lit: "And was (he) (he) sees that the flies (it) sits on the idols, so not (she) pushes",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden ism of kāna." },
        { a: "يَرَ[ى|irab|Implied ḍamma (muqaddar) on the alif.]", g: "sees", i: "Fiʿl muḍāriʿ, marfūʿ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil." },
        { a: "أَنَّ", g: "that", i: "Ḥarf mushabbah bil-fiʿl." },
        { a: "الذُّبَا[بَ|inna|Fatḥa: ism of anna.]", g: "the flies", i: "Ism of anna, manṣūb." },
        { a: "يَجْلِ[سُ|mudari|Ḍamma: marfūʿ.]", g: "sits", i: "Fiʿl muḍāriʿ." },
        { a: "هُوَ", g: "(it)", imp: 1, i: "Hidden fāʿil = the flies." },
        { a: "عَلَى", g: "on", i: "Ḥarf jarr." },
        { a: "الأَصْنَا[مِ|huruf-jarr|Kasra: majrūr after عَلَى.]", g: "the idols", i: "Majrūr." },
        { a: "فَ", g: "so", i: "Fāʿ ʿaṭf." },
        { a: "لَا", g: "not", j: 1, i: "Lā nāfiya." },
        { a: "تَدْفَ[عُ|mudari|Ḍamma: marfūʿ.]", g: "pushes", i: "Fiʿl muḍāriʿ." },
        { a: "هِيَ", g: "(she)", imp: 1, i: "Hidden fāʿil = the idols." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana-hidden"],[3,3,"fil-mudari"],[4,4,"fail-hidden"],[5,5,"harf-mushabbah"],[6,6,"ism-anna"],[7,7,"fil-mudari"],[8,8,"fail-hidden","هُوَ refers to الذُّبَاب, a collective noun treated as masculine singular."],[9,9,"harf-jarr"],[10,10,"majrur"],[9,10,"mutaalliq"],[7,10,"jumla-filiyya"],[11,11,"fa-atf"],[12,12,"la-nafiya"],[13,13,"fil-mudari"],[14,14,"fail-hidden","هِيَ = the idols (non-human plural → feminine singular)."],[11,14,"matuf"],[7,14,"khabar-anna"],[5,14,"maful-bihi"],[3,14,"khabar-kana"]]
    },
    { id: "1.2.9", status: "ai", en: "He would see the mouse eating the idols' food, and they would not stop it.",
      lit: "And was (he) (he) sees the mouse (it) eats food (of) the idols, so not (she) prevents",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden ism of kāna." },
        { a: "يَرَ[ى|irab|Implied ḍamma (muqaddar) on the alif.]", g: "sees", i: "Fiʿl muḍāriʿ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil." },
        { a: "الفَأْ[رَ|maful-bihi|Fatḥa: mafʿūl bihi (and dhul-ḥāl).]", g: "the mouse", i: "Mafʿūl bihi, manṣūb." },
        { a: "يَأْكُ[لُ|mudari|Ḍamma: marfūʿ.]", g: "eats", i: "Fiʿl muḍāriʿ." },
        { a: "هُوَ", g: "(it)", imp: 1, i: "Hidden fāʿil = the mouse." },
        { a: "طَعَا[مَ|idafa|Single fatḥa: mafʿūl bihi (manṣūb), no tanwīn because it's a muḍāf.]", g: "food (of)", i: "Mafʿūl bihi, manṣūb. Muḍāf." },
        { a: "الأَصْنَا[مِ|idafa|Kasra: muḍāf ilayh.]", g: "the idols", i: "Muḍāf ilayh, majrūr." },
        { a: "فَ", g: "so", i: "Fāʿ ʿaṭf." },
        { a: "لَا", g: "not", j: 1, i: "Lā nāfiya." },
        { a: "تَمْنَ[عُ|mudari|Ḍamma: marfūʿ.]", g: "prevents", i: "Fiʿl muḍāriʿ." },
        { a: "هِيَ", g: "(she)", imp: 1, i: "Hidden fāʿil = the idols." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana-hidden"],[3,3,"fil-mudari"],[4,4,"fail-hidden"],[5,5,"maful-bihi-dhulhal"],[6,6,"fil-mudari"],[7,7,"fail-hidden"],[8,8,"mudaf"],[9,9,"mudaf-ilayh"],[8,9,"maful-bihi"],[6,9,"jumla-filiyya"],[10,10,"fa-atf"],[11,11,"la-nafiya"],[12,12,"fil-mudari"],[13,13,"fail-hidden"],[10,13,"matuf"],[6,13,"hal","Describes the mouse's state as he sees it (eating). A sentence in the place of naṣb."],[3,13,"khabar-kana"]]
    },
    { id: "1.2.10", status: "ai", en: "Ibrahim would say to himself: “Why do people prostrate to the idols?”",
      lit: "And was Ibrahim (he) says in himself: “For what prostrates the people to the idols?”",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "إِبْرَاهِي[مُ|munsarif|Single ḍamma: ghayr munṣarif.]", g: "Ibrahim", i: "Ism of kāna." },
        { a: "يَقُو[لُ|mudari|Ḍamma: marfūʿ.]", g: "says", i: "Fiʿl muḍāriʿ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil." },
        { a: "فِي", g: "in", i: "Ḥarf jarr." },
        { a: "نَفْ[سِ|huruf-jarr|Kasra: majrūr after فِي. Muḍāf, so no tanwīn.]", g: "self (of)", i: "Majrūr, muḍāf." },
        { a: "[هِ|ha-kasra|The pronoun هُ becomes هِ after a kasra (نَفْسِـهِ), for ease of pronunciation. Muḍāf ilayh, in the place of jarr.]:", g: "him", j: 1, i: "Attached pronoun, muḍāf ilayh." },
        { a: "«لِ", g: "for", i: "Ḥarf jarr." },
        { a: "مَاذَا", g: "what", j: 1, i: "Ism istifhām, mabnī, in the place of jarr." },
        { a: "يَسْجُ[دُ|golden-agreement|Singular verb with a plural doer: when the verb comes first, it agrees in gender only, not number.]", g: "prostrates", i: "Fiʿl muḍāriʿ, marfūʿ." },
        { a: "النَّا[سُ|jumla-filiyya|Ḍamma: the fāʿil is marfūʿ.]", g: "the people", i: "Fāʿil, marfūʿ." },
        { a: "لِ", g: "to", i: "Ḥarf jarr." },
        { a: "[لْ|hamzat-wasl|The alif of ال drops in writing after لِـ.]أَصْنَا" + H.idolsJarr + "؟»", g: "the idols", j: 1, i: "Majrūr." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana"],[3,3,"fil-mudari"],[4,4,"fail-hidden"],[5,5,"harf-jarr"],[6,6,"mudaf"],[7,7,"mudaf-ilayh"],[6,7,"majrur"],[5,7,"mutaalliq"],[8,8,"harf-jarr"],[9,9,"ism-istifham"],[8,9,"mutaalliq","لِمَاذَا = ‘for what?’ → ‘why?’. Connects to يَسْجُدُ."],[10,10,"fil-mudari"],[11,11,"fail"],[12,12,"harf-jarr"],[13,13,"majrur"],[12,13,"mutaalliq"],[8,13,"maqul-qawl","The quoted question is what he said. After قَالَ / يَقُولُ, a whole sentence can sit in the mafʿūl bihi place. This is the main exception to ‘a mafʿūl bihi can't be a sentence’."],[3,13,"khabar-kana"]]
    },
    { id: "1.2.11", status: "ai", en: "Ibrahim would ask himself: “Why do people ask the idols (for things)?”",
      lit: "And was Ibrahim (he) asks himself: “For what asks the people the idols?”",
      t: [
        { a: "وَ", g: "and", i: "Wāw istināf." },
        { a: H.kana, g: "was", j: 1, i: "Fiʿl māḍī nāqiṣ." },
        { a: "إِبْرَاهِي[مُ|munsarif|Single ḍamma: ghayr munṣarif.]", g: "Ibrahim", i: "Ism of kāna." },
        { a: "يَسْأَ[لُ|mudari|Ḍamma: marfūʿ.]", g: "asks", i: "Fiʿl muḍāriʿ." },
        { a: "هُوَ", g: "(he)", imp: 1, i: "Hidden fāʿil." },
        { a: "نَفْ[سَ|maful-bihi|Single fatḥa: mafʿūl bihi, manṣūb. Muḍāf, so no tanwīn.]", g: "self (of)", i: "Mafʿūl bihi, manṣūb. Muḍāf." },
        { a: "[هُ|muttasil|Attached pronoun, mabnī on ḍamma. Muḍāf ilayh, in the place of jarr. It stays هُ here because the letter before has a fatḥa.]:", g: "him", j: 1, i: "Muḍāf ilayh." },
        { a: "«لِ", g: "for", i: "Ḥarf jarr." },
        { a: "مَاذَا", g: "what", j: 1, i: "Ism istifhām, in the place of jarr." },
        { a: "يَسْأَ[لُ|golden-agreement|Singular verb before a plural doer (Golden Rule).]", g: "asks", i: "Fiʿl muḍāriʿ." },
        { a: "النَّا[سُ|jumla-filiyya|Ḍamma: fāʿil, marfūʿ.]", g: "the people", i: "Fāʿil." },
        { a: "الأَصْنَا" + H.mafulA + "؟»", g: "the idols", i: "Mafʿūl bihi, manṣūb." }
      ],
      s: [[0,0,"waw-istinaf"],[1,1,"fil-naqis"],[2,2,"ism-kana"],[3,3,"fil-mudari"],[4,4,"fail-hidden"],[5,5,"mudaf"],[6,6,"mudaf-ilayh"],[5,6,"maful-bihi","First object: who is being asked (himself)."],[7,7,"harf-jarr"],[8,8,"ism-istifham"],[7,8,"mutaalliq"],[9,9,"fil-mudari"],[10,10,"fail"],[11,11,"maful-bihi"],[7,11,"maful-bihi-2","The quoted question is the second object of يَسْأَلُ: what he asks."],[3,11,"khabar-kana"]]
    }
   ]
  }
  ]
 }
];
