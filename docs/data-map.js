/* Grammar map: a tree. Each node: ar (Arabic), t (title), d (short description), r (rule id), c (children). */
window.GRAMMAR_MAP = [
 { ar: "الكَلَام", t: "Speech", d: "Every utterance, from a sound to a full sentence.", r: "nahw-map", c: [
  { ar: "مُهْمَل", t: "Meaningless", d: "Sounds that carry no meaning." },
  { ar: "مُفِيد", t: "Meaningful", c: [

   { ar: "الكَلِمَة", t: "A single word", d: "Every word is an ism, a fiʿl or a ḥarf.", r: "nahw-map", c: [

    { ar: "الاسْم", t: "Ism (noun)", d: "Meaningful by itself, no tense.", r: "nahw-map", c: [
     { t: "By origin", r: "ism-types", c: [
      { ar: "جَامِد", t: "Jāmid (frozen)", d: "Not derived from anything: رَجُلٌ، شَجَرَةٌ" },
      { ar: "مَصْدَر", t: "Maṣdar (source)", d: "The root noun verbs come from: نَصْرٌ، ضَرْبٌ" },
      { ar: "مُشْتَقّ", t: "Mushtaqq (derived)", d: "Built from the maṣdar.", c: [
       { ar: "اسْمُ الفَاعِل", t: "Ism fāʿil", d: "The doer: بَائِعٌ seller, عَالِمٌ scholar", r: "ism-fail" },
       { ar: "اسْمُ المَفْعُول", t: "Ism mafʿūl", d: "The one it's done to: مَشْهُورٌ made famous", r: "ism-fail" }
      ] }
     ] },
     { t: "By its ending", r: "murab-mabni", c: [
      { ar: "مُعْرَب", t: "Muʿrab (flexible)", d: "Ending changes with its role.", c: [
       { ar: "مُنْصَرِف", t: "Munṣarif (triptote)", d: "Takes all endings and tanwīn: زَيْدٌ زَيْدًا زَيْدٍ", r: "munsarif" },
       { ar: "غَيْرُ مُنْصَرِف", t: "Ghayr munṣarif (diptote)", d: "No tanwīn, no kasra; fatḥa in jarr: آزَرَ، إِبْرَاهِيمَ", r: "munsarif" }
      ] },
      { ar: "مَبْنِيّ", t: "Mabnī (fixed)", d: "Never changes; only ‘in the place of’ a state: pronouns, هٰذَا، مَنْ", r: "murab-mabni" }
     ] },
     { t: "By definiteness", r: "marifa-nakira", c: [
      { ar: "مَعْرِفَة", t: "Maʿrifa (definite)", d: "Has ال, is a proper noun, a pronoun, or is muḍāf to one." },
      { ar: "نَكِرَة", t: "Nakira (indefinite)", d: "Common noun with tanwīn: رَجُلٌ" }
     ] },
     { t: "By gender", r: "gender", c: [
      { ar: "مُذَكَّر", t: "Masculine" },
      { ar: "مُؤَنَّث", t: "Feminine", d: "Usually ends in ة. Non-human plurals count as feminine singular.", r: "non-human-plural" }
     ] },
     { t: "By number", r: "dual-plural", c: [
      { ar: "مُفْرَد", t: "Singular" },
      { ar: "مُثَنًّى", t: "Dual", d: "ـَانِ / ـَيْنِ" },
      { ar: "جَمْع", t: "Plural", c: [
       { ar: "جَمْعُ سَالِم", t: "Sound plural", d: "ـُونَ / ـِينَ, ـَاتٌ" },
       { ar: "جَمْعُ تَكْسِير", t: "Broken plural", d: "Changes the shape: كُتُبٌ، رِجَالٌ" },
       { ar: "جَمْعُ غَيْرِ العَاقِل", t: "Non-human plural", d: "Treated as feminine singular: هِيَ، تَفْعَلُ، كَثِيرَةٌ", r: "non-human-plural" },
       { ar: "اسْمُ الجِنْس", t: "Collective noun", d: "ذُبَابٌ، سَحَابٌ, a group in one form", r: "collective" }
      ] }
     ] },
     { t: "Special kinds of ism", c: [
      { ar: "الضَّمِير", t: "Pronouns", c: [
       { ar: "مُنْفَصِل", t: "Detached", d: "هُوَ، هِيَ، أَنَا… stand alone", r: "munfasil" },
       { ar: "مُتَّصِل", t: "Attached", d: "ـهُ، ـهَا، ـنِي… stuck to a word", r: "muttasil" },
       { ar: "مُسْتَتِر", t: "Hidden", d: "Understood inside a verb: يَبِيعُ (هُوَ)", r: "hidden-fail" }
      ] },
      { ar: "اسْمُ الإِشَارَة", t: "Demonstratives", d: "هٰذَا، هٰذِهِ، ذٰلِكَ، تِلْكَ", r: "ism-ishara" },
      { ar: "اسْمُ الاسْتِفْهَام", t: "Question words", d: "مَنْ، مَا، مَتَى، أَيْنَ، كَمْ، كَيْفَ", r: "istifham" },
      { ar: "الظَّرْف", t: "Adverbs of time/place", d: "قَبْلَ، بَعْدَ، اليَوْمَ: always relational (muḍāf)", r: "maful-fihi" }
     ] },
     { t: "The 3 states (15 positions)", r: "states", c: [
      { ar: "مَرْفُوع", t: "Rafʿ · ḍamma (6)", r: "states", c: [
       { ar: "فَاعِل", t: "Fāʿil", r: "jumla-filiyya" },
       { ar: "نَائِبُ الفَاعِل", t: "Nāʾib fāʿil", r: "naib-fail" },
       { ar: "مُبْتَدَأ", t: "Mubtadaʾ", r: "jumla-ismiyya" },
       { ar: "خَبَر", t: "Khabar", r: "jumla-ismiyya" },
       { ar: "اسْمُ كَانَ", t: "Ism of kāna", r: "kana" },
       { ar: "خَبَرُ إِنَّ", t: "Khabar of inna", r: "inna" }
      ] },
      { ar: "مَنْصُوب", t: "Naṣb · fatḥa (7)", r: "states", c: [
       { ar: "مَفْعُولٌ بِهِ", t: "Mafʿūl bihi", r: "maful-bihi" },
       { ar: "مَفْعُولٌ مُطْلَق", t: "Mafʿūl muṭlaq", r: "maful-mutlaq" },
       { ar: "مَفْعُولٌ فِيهِ", t: "Mafʿūl fīhi", r: "maful-fihi" },
       { ar: "مَفْعُولٌ لَهُ", t: "Mafʿūl lahu", r: "maful-lahu" },
       { ar: "حَال", t: "Ḥāl", r: "hal" },
       { ar: "اسْمُ إِنَّ", t: "Ism of inna", r: "inna" },
       { ar: "خَبَرُ كَانَ", t: "Khabar of kāna", r: "kana" }
      ] },
      { ar: "مَجْرُور", t: "Jarr · kasra (2)", r: "states", c: [
       { ar: "مُضَافٌ إِلَيْه", t: "Muḍāf ilayh", r: "idafa" },
       { ar: "مَجْرُور بِحَرْف", t: "After a preposition", r: "huruf-jarr" }
      ] }
     ] }
    ] },

    { ar: "الفِعْل", t: "Fiʿl (verb)", d: "Meaningful by itself, with a tense.", r: "nahw-map", c: [
     { t: "By tense", c: [
      { ar: "مَاضٍ", t: "Past", d: "فَعَلَ · mabnī", r: "madi" },
      { ar: "مُضَارِع", t: "Present / future", d: "يَفْعَلُ · marfūʿ by default", r: "mudari" },
      { ar: "أَمْر", t: "Command", d: "اِفْعَلْ · and the prohibition لَا تَفْعَلْ", r: "amr-nahy" }
     ] },
     { t: "By voice", c: [
      { ar: "مَعْرُوف", t: "Active", d: "The doer is known." },
      { ar: "مَجْهُول", t: "Passive", d: "فُعِلَ / يُفْعَلُ · the object becomes nāʾib fāʿil", r: "naib-fail" }
     ] },
     { t: "By object", r: "lazim", c: [
      { ar: "مُتَعَدٍّ", t: "Transitive", d: "Takes a direct object: يَعْبُدُ الأَصْنَامَ" },
      { ar: "لَازِم", t: "Intransitive", d: "No object, or reaches it through a preposition: يَسْجُدُ لِـ" }
     ] },
     { t: "By completeness", c: [
      { ar: "تَامّ", t: "Complete", d: "Needs only a fāʿil." },
      { ar: "نَاقِص", t: "Incomplete (kāna)", d: "Needs an ism and a khabar.", r: "kana" }
     ] },
     { t: "Patterns", c: [
      { ar: "الصِّيغَة", t: "Ṣīgha names & root letters", d: "fāʾ · ʿayn · lām", r: "sighah" },
      { ar: "الأَوْزَان", t: "Verb forms I–X", r: "verb-forms" },
      { ar: "الجَزْم", t: "Jazm", d: "Sukūn or dropping the nūn", r: "jazm" }
     ] }
    ] },

    { ar: "الحَرْف", t: "Ḥarf (particle)", d: "Only meaningful with a noun or verb.", r: "nahw-map", c: [
     { ar: "عَامِل", t: "Governing", d: "Changes the next word's ending.", r: "harf-types", c: [
      { ar: "حُرُوفُ الجَرّ", t: "Prepositions → jarr", d: "فِي، مِنْ، إِلَى، عَلَى، لِـ، بِـ…", r: "huruf-jarr" },
      { ar: "إِنَّ وَأَخَوَاتُهَا", t: "Inna & sisters → ism naṣb", d: "إِنَّ، أَنَّ، كَأَنَّ، لَيْتَ، لٰكِنَّ، لَعَلَّ", r: "inna" },
      { ar: "لَا النَّاهِيَة", t: "Lā of prohibition → jazm", d: "لَا تَذْهَبْ", r: "amr-nahy" }
     ] },
     { ar: "غَيْرُ عَامِل", t: "Non-governing", d: "No effect on the ending.", r: "harf-types", c: [
      { ar: "حُرُوفُ العَطْف", t: "Conjunctions", d: "وَ، فَـ، ثُمَّ، أَوْ، بَلْ، لٰكِنْ، أَمْ", r: "atf" },
      { ar: "وَاوُ الاسْتِئْنَاف", t: "Wāw istināf", d: "Starts a new sentence.", r: "waw" },
      { ar: "النَّفْي", t: "Negation", d: "مَا (past) · لَا (present)", r: "negation" },
      { ar: "قَدْ", t: "Qad", d: "‘has (just)’ with a past verb", r: "qad" },
      { ar: "هَلْ · أَ", t: "Question particles", d: "هَلْ تَذْهَبُ؟" }
     ] }
    ] }
   ] },

   { ar: "المُرَكَّب", t: "Two or more words", d: "Either a complete sentence or an incomplete phrase.", r: "isnad", c: [

    { ar: "الجُمْلَة", t: "Sentence (complete)", d: "Has isnād: a topic and a comment. Silence is appropriate after it.", r: "isnad", c: [
     { ar: "الجُمْلَةُ الاسْمِيَّة", t: "Nominal sentence", d: "Starts with a noun.", r: "jumla-ismiyya", c: [
      { ar: "مُبْتَدَأ + خَبَر", t: "Mubtadaʾ + khabar", d: "Both marfūʿ: البَابُ مَفْتُوحٌ" },
      { t: "Types of khabar", c: [
       { t: "A single word", d: "زَيْدٌ عَالِمٌ" },
       { t: "A prepositional phrase", d: "الرَّجُلُ فِي البَيْتِ", r: "mutaalliq" },
       { t: "A whole sentence", d: "زَيْدٌ أَبُوهُ عَالِمٌ", r: "jumla-mahall" }
      ] },
      { ar: "خَبَرٌ مُقَدَّم", t: "Fronted khabar", d: "When the mubtadaʾ is indefinite: فِي البَيْتِ رَجُلٌ", r: "khabar-muqaddam" },
      { ar: "كَانَ", t: "With kāna", d: "Ism rafʿ + khabar naṣb: كَانَ الرَّجُلُ قَائِمًا", r: "kana" },
      { ar: "إِنَّ", t: "With inna", d: "Ism naṣb + khabar rafʿ: إِنَّ الرَّجُلَ قَائِمٌ", r: "inna" }
     ] },
     { ar: "الجُمْلَةُ الفِعْلِيَّة", t: "Verbal sentence", d: "Starts with a verb.", r: "jumla-filiyya", c: [
      { ar: "فِعْل + فَاعِل + مَفْعُول", t: "Verb + doer + object", d: "ضَرَبَ زَيْدٌ بِلَالًا" },
      { ar: "الفَاعِل", t: "Types of fāʿil", c: [
       { ar: "اسْمٌ ظَاهِر", t: "A noun", d: "يَسْجُدُ النَّاسُ", r: "jumla-filiyya" },
       { ar: "ضَمِيرٌ مُتَّصِل", t: "An attached pronoun", d: "The و in يَسْجُدُونَ, the تُ in كَتَبْتُ", r: "five-verbs" },
       { ar: "ضَمِيرٌ مُسْتَتِر", t: "A hidden pronoun", d: "يَبِيعُ (هُوَ), تَسْمَعُ (هِيَ)", r: "hidden-fail" },
       { ar: "مُضَاف", t: "An iḍāfa", d: "فَتَحَ خَادِمُ مَحْمُودٍ البَابَ", r: "idafa-as-fail" },
       { ar: "نَائِبُ الفَاعِل", t: "Deputy doer (passive)", d: "كُتِبَ الدَّرْسُ", r: "naib-fail" }
      ] },
      { t: "Agreement", c: [
       { t: "Verb first", d: "Gender only, verb stays singular: ذَهَبَ الطُّلَّابُ", r: "golden-agreement" },
       { t: "Doer first", d: "Gender and number: الطُّلَّابُ ذَهَبُوا", r: "golden-agreement" },
       { t: "Non-human plural doer", d: "Feminine singular: الأَصْنَامُ لَا تَتَكَلَّمُ", r: "non-human-plural" }
      ] },
      { t: "Other manṣūb add-ons", c: [
       { ar: "حَال", t: "Ḥāl", d: "يَرَى النَّاسَ يَسْجُدُونَ", r: "hal" },
       { ar: "مَفْعُولٌ مُطْلَق", t: "Mafʿūl muṭlaq", d: "جِدًّا", r: "maful-mutlaq" },
       { ar: "مَفْعُولٌ فِيهِ", t: "Mafʿūl fīhi", d: "قَبْلَ أَيَّامٍ", r: "maful-fihi" }
      ] }
     ] },
     { t: "Sentence vs phrase: the difference", d: "A sentence gives complete information (isnād). A phrase is a building block inside a sentence.", r: "isnad" }
    ] },

    { ar: "شِبْهُ الجُمْلَة", t: "Phrase (incomplete)", d: "No isnād: it fills one slot inside a sentence.", r: "isnad", c: [
     { ar: "الإِضَافَة", t: "Possessive (iḍāfa)", d: "بَيْتُ زَيْدٍ: muḍāf (no ال, no tanwīn) + muḍāf ilayh (jarr)", r: "idafa" },
     { ar: "الصِّفَة وَالمَوْصُوف", t: "Descriptive", d: "بَيْتٌ كَبِيرٌ: matches in 4 things", r: "sifa" },
     { t: "Iḍāfa vs ṣifa: the difference", d: "Iḍāfa = ownership, 2nd word always jarr. Ṣifa = description, 2nd word copies the 1st.", r: "sifa" },
     { ar: "اسْمُ الإِشَارَة + مُشَارٌ إِلَيْه", t: "Demonstrative phrase", d: "هٰذَا الرَّجُلُ (phrase) vs هٰذَا رَجُلٌ (sentence)", r: "ism-ishara" },
     { ar: "الجَارّ وَالمَجْرُور", t: "Prepositional phrase", d: "فِي البَيْتِ: must connect to a verb (mutaʿalliq)", r: "mutaalliq" },
     { ar: "الظَّرْف + مُضَافٌ إِلَيْه", t: "Adverbial phrase", d: "قَبْلَ أَيَّامٍ", r: "maful-fihi" },
     { ar: "التَّوَابِع", t: "Followers", d: "Copy the state of the word they follow.", r: "tawabi", c: [
      { ar: "صِفَة", t: "Ṣifa", r: "sifa" },
      { ar: "بَدَل", t: "Badal", r: "tawabi" },
      { ar: "تَوْكِيد", t: "Tawkīd", r: "tawabi" },
      { ar: "مَعْطُوف", t: "Maʿṭūf", r: "atf" }
     ] }
    ] }
   ] }
  ] }
 ] }
];
