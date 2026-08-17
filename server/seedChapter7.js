require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 7,
    verseNumber: 1,
    sanskrit: `श्रीभगवानुवाच |
मय्यासक्तमनाः पार्थ योगं युञ्जन्मदाश्रयः |
असंशयं समग्रं मां यथा ज्ञास्यसि तच्छृणु ||७-१||`,
    hindiMeaning:
      "हे पार्थ! मुझमें मन को आसक्त करके और मेरा आश्रय लेकर योग का अभ्यास करते हुए तुम मुझे पूर्ण रूप से और बिना किसी संदेह के कैसे जान सकते हो, वह सुनो।",
    englishMeaning:
      "O Arjuna, hear how you can know Me completely and without doubt by fixing your mind on Me and taking refuge in Me while practicing yoga.",
    explanation:
      "Krishna begins explaining how a seeker can know the Supreme through devotion and spiritual practice."
  },

  {
    chapterNumber: 7,
    verseNumber: 2,
    sanskrit: `ज्ञानं तेऽहं सविज्ञानमिदं वक्ष्याम्यशेषतः |
यज्ज्ञात्वा नेह भूयोऽन्यज्ज्ञातव्यमवशिष्यते ||७-२||`,
    hindiMeaning:
      "मैं तुम्हें ज्ञान के साथ उस अनुभवपूर्ण विज्ञान को भी पूर्ण रूप से बताऊँगा, जिसे जान लेने के बाद इस संसार में जानने योग्य और कुछ शेष नहीं रहता।",
    englishMeaning:
      "I shall explain to you this knowledge together with realization in full, knowing which nothing further remains to be known in this world.",
    explanation:
      "Krishna distinguishes intellectual knowledge from direct spiritual realization."
  },

  {
    chapterNumber: 7,
    verseNumber: 3,
    sanskrit: `मनुष्याणां सहस्रेषु कश्चिद्यतति सिद्धये |
यततामपि सिद्धानां कश्चिन्मां वेत्ति तत्त्वतः ||७-३||`,
    hindiMeaning:
      "हजारों मनुष्यों में कोई एक सिद्धि के लिए प्रयास करता है और उन प्रयास करने वालों में भी कोई विरला ही मुझे वास्तविक रूप में जान पाता है।",
    englishMeaning:
      "Among thousands of people, perhaps one strives for perfection; and among those who strive and attain perfection, hardly one knows Me in truth.",
    explanation:
      "Deep spiritual realization is rare because it requires sincere and sustained effort."
  },

  {
    chapterNumber: 7,
    verseNumber: 4,
    sanskrit: `भूमिरापोऽनलो वायुः खं मनो बुद्धिरेव च |
अहङ्कार इतीयं मे भिन्ना प्रकृतिरष्टधा ||७-४||`,
    hindiMeaning:
      "पृथ्वी, जल, अग्नि, वायु, आकाश, मन, बुद्धि और अहंकार—ये मेरी आठ प्रकार से विभाजित भौतिक प्रकृति हैं।",
    englishMeaning:
      "Earth, water, fire, air, ether, mind, intelligence and ego constitute My eightfold material nature.",
    explanation:
      "Krishna describes the material elements and inner faculties as manifestations of His lower nature."
  },

  {
    chapterNumber: 7,
    verseNumber: 5,
    sanskrit: `अपरेयमितस्त्वन्यां प्रकृतिं विद्धि मे पराम् |
जीवभूतां महाबाहो ययेदं धार्यते जगत् ||७-५||`,
    hindiMeaning:
      "हे महाबाहो! यह मेरी निम्न प्रकृति है। इससे भिन्न मेरी उच्च प्रकृति को जानो, जो जीवस्वरूप है और जिसके द्वारा यह सम्पूर्ण जगत धारण किया जाता है।",
    englishMeaning:
      "O mighty-armed one, know My other, higher nature, which consists of living beings and by which this entire universe is sustained.",
    explanation:
      "Krishna explains that consciousness and living beings represent a higher aspect of His nature."
  },

  {
    chapterNumber: 7,
    verseNumber: 6,
    sanskrit: `एतद्योनीनि भूतानि सर्वाणीत्युपधारय |
अहं कृत्स्नस्य जगतः प्रभवः प्रलयस्तथा ||७-६||`,
    hindiMeaning:
      "यह समझो कि सभी प्राणी इन्हीं दोनों प्रकृतियों से उत्पन्न होते हैं। मैं सम्पूर्ण जगत की उत्पत्ति और प्रलय का कारण हूँ।",
    englishMeaning:
      "Know that all beings arise from these two natures. I am the source of the entire universe and also its dissolution.",
    explanation:
      "Krishna presents Himself as the ultimate source and destination of creation."
  },

  {
    chapterNumber: 7,
    verseNumber: 7,
    sanskrit: `मत्तः परतरं नान्यत्किञ्चिदस्ति धनञ्जय |
मयि सर्वमिदं प्रोतं सूत्रे मणिगणा इव ||७-७||`,
    hindiMeaning:
      "हे धनञ्जय! मुझसे श्रेष्ठ और कुछ भी नहीं है। यह सम्पूर्ण जगत मुझमें उसी प्रकार स्थित है जैसे धागे में मणियों की माला पिरोई हुई होती है।",
    englishMeaning:
      "O Dhananjaya, there is nothing higher than Me. Everything in this universe is strung upon Me like pearls upon a thread.",
    explanation:
      "Krishna describes the Supreme as the underlying reality that supports everything."
  },

  {
    chapterNumber: 7,
    verseNumber: 8,
    sanskrit: `रसोऽहमप्सु कौन्तेय प्रभास्मि शशिसूर्ययोः |
प्रणवः सर्ववेदेषु शब्दः खे पौरुषं नृषु ||७-८||`,
    hindiMeaning:
      "हे कौन्तेय! मैं जल में रस हूँ, सूर्य और चन्द्रमा में प्रकाश हूँ, सभी वेदों में ॐकार हूँ, आकाश में शब्द हूँ और मनुष्यों में पुरुषार्थ हूँ।",
    englishMeaning:
      "O son of Kunti, I am the taste in water, the light in the sun and moon, the sacred syllable Om in the Vedas, sound in space and ability in human beings.",
    explanation:
      "The Divine can be recognized through the essential qualities present throughout creation."
  },

  {
    chapterNumber: 7,
    verseNumber: 9,
    sanskrit: `पुण्यो गन्धः पृथिव्यां च तेजश्चास्मि विभावसौ |
जीवनं सर्वभूतेषु तपश्चास्मि तपस्विषु ||७-९||`,
    hindiMeaning:
      "मैं पृथ्वी की पवित्र सुगंध हूँ, अग्नि का तेज हूँ, सभी प्राणियों में जीवन हूँ और तपस्वियों का तप हूँ।",
    englishMeaning:
      "I am the pure fragrance of the earth, the brilliance in fire, the life in all beings and the austerity of ascetics.",
    explanation:
      "Krishna points to the Divine presence within the vital and noble qualities of nature."
  },

  {
    chapterNumber: 7,
    verseNumber: 10,
    sanskrit: `बीजं मां सर्वभूतानां विद्धि पार्थ सनातनम् |
बुद्धिर्बुद्धिमतामस्मि तेजस्तेजस्विनामहम् ||७-१०||`,
    hindiMeaning:
      "हे पार्थ! मुझे सभी प्राणियों का सनातन बीज जानो। मैं बुद्धिमानों की बुद्धि और तेजस्वियों का तेज हूँ।",
    englishMeaning:
      "O Partha, know Me as the eternal seed of all beings. I am the intelligence of the intelligent and the brilliance of the brilliant.",
    explanation:
      "All intelligence, creativity and potential ultimately arise from the Divine source."
  },

  {
    chapterNumber: 7,
    verseNumber: 11,
    sanskrit: `बलं बलवतां चाहं कामरागविवर्जितम् |
धर्माविरुद्धो भूतेषु कामोऽस्मि भरतर्षभ ||७-११||`,
    hindiMeaning:
      "हे भरतश्रेष्ठ! मैं बलवानों का वह बल हूँ जो कामना और आसक्ति से रहित है। और प्राणियों में धर्म के विरुद्ध न जाने वाली इच्छा भी मैं ही हूँ।",
    englishMeaning:
      "I am the strength of the strong, free from desire and attachment. I am also the desire in beings that is not contrary to righteousness.",
    explanation:
      "Krishna identifies Himself with strength and desires that remain aligned with dharma."
  },

  {
    chapterNumber: 7,
    verseNumber: 12,
    sanskrit: `ये चैव सात्त्विका भावा राजसास्तामसाश्च ये |
मत्त एवेति तान्विद्धि न त्वहं तेषु ते मयि ||७-१२||`,
    hindiMeaning:
      "सत्त्व, रज और तम से उत्पन्न होने वाले सभी भाव मुझसे ही उत्पन्न होते हैं। वे मुझमें स्थित हैं, परंतु मैं उनमें बंधा हुआ नहीं हूँ।",
    englishMeaning:
      "Know that all states arising from sattva, rajas and tamas originate from Me. They exist in Me, but I am not bound by them.",
    explanation:
      "The three modes of nature arise from the Divine but do not limit the Supreme."
  },

  {
    chapterNumber: 7,
    verseNumber: 13,
    sanskrit: `त्रिभिर्गुणमयैर्भावैरेभिः सर्वमिदं जगत् |
मोहितं नाभिजानाति मामेभ्यः परमव्ययम् ||७-१३||`,
    hindiMeaning:
      "इन तीन गुणों से उत्पन्न भावों द्वारा सम्पूर्ण संसार मोहित है, इसलिए लोग मुझे इन गुणों से परे और अविनाशी रूप में नहीं पहचान पाते।",
    englishMeaning:
      "Deluded by these three modes of nature, the entire world does not recognize Me as being beyond them and imperishable.",
    explanation:
      "Attachment to the three modes of material nature prevents people from recognizing the Supreme reality."
  },

  {
    chapterNumber: 7,
    verseNumber: 14,
    sanskrit: `दैवी ह्येषा गुणमयी मम माया दुरत्यया |
मामेव ये प्रपद्यन्ते मायामेतां तरन्ति ते ||७-१४||`,
    hindiMeaning:
      "मेरी यह दैवी माया तीन गुणों से बनी हुई है और इसे पार करना कठिन है। जो मेरी शरण में आते हैं, वे इस माया को पार कर जाते हैं।",
    englishMeaning:
      "This divine Maya of Mine, consisting of the three modes of nature, is difficult to overcome. Those who take refuge in Me cross beyond it.",
    explanation:
      "Sincere surrender and devotion provide a way beyond material illusion."
  },

  {
    chapterNumber: 7,
    verseNumber: 15,
    sanskrit: `न मां दुष्कृतिनो मूढाः प्रपद्यन्ते नराधमाः |
माययापहृतज्ञाना आसुरं भावमाश्रिताः ||७-१५||`,
    hindiMeaning:
      "दुष्कर्म करने वाले, अज्ञानी और आसुरी भावनाओं में रहने वाले लोग मेरी शरण में नहीं आते क्योंकि उनकी माया ने उनका ज्ञान ढक दिया है।",
    englishMeaning:
      "Those who are deluded, engaged in harmful actions and possessed by demonic tendencies do not surrender to Me because their knowledge is covered by illusion.",
    explanation:
      "Selfish and destructive tendencies can prevent a person from seeking spiritual truth."
  },

  {
    chapterNumber: 7,
    verseNumber: 16,
    sanskrit: `चतुर्विधा भजन्ते मां जनाः सुकृतिनोऽर्जुन |
आर्तो जिज्ञासुरर्थार्थी ज्ञानी च भरतर्षभ ||७-१६||`,
    hindiMeaning:
      "हे अर्जुन! चार प्रकार के पुण्यात्मा लोग मेरी भक्ति करते हैं—दुःखी, जिज्ञासु, धन की इच्छा रखने वाला और ज्ञानी।",
    englishMeaning:
      "O Arjuna, four kinds of virtuous people worship Me: the distressed, the seeker of knowledge, the seeker of worldly benefit and the wise.",
    explanation:
      "People approach the Divine with different motivations and needs."
  },

  {
    chapterNumber: 7,
    verseNumber: 17,
    sanskrit: `तेषां ज्ञानी नित्ययुक्त एकभक्तिर्विशिष्यते |
प्रियो हि ज्ञानिनोऽत्यर्थमहं स च मम प्रियः ||७-१७||`,
    hindiMeaning:
      "इनमें ज्ञानी, जो निरंतर मुझमें स्थित रहता है और अनन्य भक्ति करता है, श्रेष्ठ है। वह मुझे अत्यंत प्रिय है और मैं भी उसे अत्यंत प्रिय हूँ।",
    englishMeaning:
      "Among them, the wise person who is constantly united with Me through single-minded devotion is the best. I am exceedingly dear to such a person, and he is dear to Me.",
    explanation:
      "Pure devotion combined with spiritual understanding is especially valued by Krishna."
  },

  {
    chapterNumber: 7,
    verseNumber: 18,
    sanskrit: `उदाराः सर्व एवैते ज्ञानी त्वात्मैव मे मतम् |
आस्थितः स हि युक्तात्मा मामेवानुत्तमां गतिम् ||७-१८||`,
    hindiMeaning:
      "ये सभी भक्त उदार हैं, परंतु ज्ञानी को मैं अपने स्वरूप के समान मानता हूँ क्योंकि वह स्थिरचित्त होकर मुझे ही परम लक्ष्य मानकर स्थित रहता है।",
    englishMeaning:
      "All these devotees are noble, but I regard the wise one as My very Self, because he is steadfast and regards Me as the highest goal.",
    explanation:
      "Krishna honors all sincere devotees while emphasizing the depth of realization found in the wise devotee."
  },

  {
    chapterNumber: 7,
    verseNumber: 19,
    sanskrit: `बहूनां जन्मनामन्ते ज्ञानवान्मां प्रपद्यते |
वासुदेवः सर्वमिति स महात्मा सुदुर्लभः ||७-१९||`,
    hindiMeaning:
      "अनेक जन्मों के अंत में ज्ञानी व्यक्ति मेरी शरण में आता है और समझता है कि वासुदेव ही सब कुछ हैं। ऐसा महात्मा अत्यंत दुर्लभ होता है।",
    englishMeaning:
      "After many births, a wise person surrenders to Me, realizing that Vasudeva is everything. Such a great soul is very rare.",
    explanation:
      "Deep realization comes after long spiritual development and reveals the Divine presence in everything."
  },

  {
    chapterNumber: 7,
    verseNumber: 20,
    sanskrit: `कामैस्तैस्तैर्हृतज्ञानाः प्रपद्यन्तेऽन्यदेवताः |
तं तं नियममास्थाय प्रकृत्या नियताः स्वया ||७-२०||`,
    hindiMeaning:
      "जिनका ज्ञान विभिन्न इच्छाओं से ढक गया है, वे अपनी प्रकृति से प्रेरित होकर अलग-अलग देवताओं की शरण लेते हैं और उनके नियमों का पालन करते हैं।",
    englishMeaning:
      "Those whose wisdom is clouded by various desires seek other deities, following different practices according to their own nature.",
    explanation:
      "Material desires can lead people toward limited forms of worship aimed at specific results."
  },

  {
    chapterNumber: 7,
    verseNumber: 21,
    sanskrit: `यो यो यां यां तनुं भक्तः श्रद्धयार्चितुमिच्छति |
तस्य तस्याचलां श्रद्धां तामेव विदधाम्यहम् ||७-२१||`,
    hindiMeaning:
      "जो भक्त जिस देवता के रूप की श्रद्धा से पूजा करना चाहता है, मैं उसी की श्रद्धा को उस देवता के प्रति स्थिर कर देता हूँ।",
    englishMeaning:
      "Whatever form a devotee wishes to worship with faith, I make that faith steady in that particular form.",
    explanation:
      "Krishna explains how faith operates through different forms of worship."
  },

  {
    chapterNumber: 7,
    verseNumber: 22,
    sanskrit: `स तया श्रद्धया युक्तस्तस्याराधनमीहते |
लभते च ततः कामान्मयैव विहितान्हि तान् ||७-२२||`,
    hindiMeaning:
      "वह भक्त उस श्रद्धा से युक्त होकर उस देवता की पूजा करता है और अपनी इच्छाओं को प्राप्त करता है; परंतु उन फलों की व्यवस्था भी मेरे द्वारा ही होती है।",
    englishMeaning:
      "Endowed with that faith, the devotee worships that deity and obtains the desired results, though those results are ultimately granted by Me.",
    explanation:
      "Krishna states that all such results ultimately depend upon the Supreme source."
  },

  {
    chapterNumber: 7,
    verseNumber: 23,
    sanskrit: `अन्तवत्तु फलं तेषां तद्भवत्यल्पमेधसाम् |
देवान्देवयजो यान्ति मद्भक्ता यान्ति मामपि ||७-२३||`,
    hindiMeaning:
      "लेकिन अल्प बुद्धि वाले लोगों को उन देवताओं की पूजा से मिलने वाले फल नाशवान होते हैं। देवताओं की पूजा करने वाले देवताओं को प्राप्त होते हैं और मेरे भक्त मुझे प्राप्त होते हैं।",
    englishMeaning:
      "The fruits obtained by those of limited understanding are temporary. Worshippers of the gods reach the gods, while My devotees reach Me.",
    explanation:
      "Krishna contrasts temporary material rewards with the lasting goal of spiritual realization."
  },

  {
    chapterNumber: 7,
    verseNumber: 24,
    sanskrit: `अव्यक्तं व्यक्तिमापन्नं मन्यन्ते मामबुद्धयः |
परं भावमजानन्तो ममाव्ययमनुत्तमम् ||७-२४||`,
    hindiMeaning:
      "अज्ञानी लोग मेरे अव्यक्त और परम स्वरूप को न जानते हुए मुझे केवल प्रकट हुआ साधारण रूप मानते हैं।",
    englishMeaning:
      "The unintelligent think of Me as merely having assumed a temporary visible form, not understanding My supreme and imperishable nature.",
    explanation:
      "Krishna teaches that the Divine reality is deeper than the visible form perceived by ordinary understanding."
  },

  {
    chapterNumber: 7,
    verseNumber: 25,
    sanskrit: `नाहं प्रकाशः सर्वस्य योगमायासमावृतः |
मूढोऽयं नाभिजानाति लोको मामजमव्ययम् ||७-२५||`,
    hindiMeaning:
      "मैं अपनी योगमाया से आच्छादित होने के कारण सभी के लिए प्रकट नहीं होता। यह मोहग्रस्त संसार मुझे अजन्मा और अविनाशी रूप में नहीं पहचानता।",
    englishMeaning:
      "I am not manifest to everyone, being veiled by My divine Yoga-Maya. The deluded world does not recognize Me as unborn and imperishable.",
    explanation:
      "The Divine cannot be fully understood through ordinary perception alone."
  },

  {
    chapterNumber: 7,
    verseNumber: 26,
    sanskrit: `वेदाहं समतीतानि वर्तमानानि चार्जुन |
भविष्याणि च भूतानि मां तु वेद न कश्चन ||७-२६||`,
    hindiMeaning:
      "हे अर्जुन! मैं भूतकाल, वर्तमान और भविष्य के सभी प्राणियों को जानता हूँ, लेकिन मुझे कोई भी पूर्ण रूप से नहीं जानता।",
    englishMeaning:
      "O Arjuna, I know all beings of the past, present and future, but no one fully knows Me.",
    explanation:
      "Krishna emphasizes the unlimited nature of divine knowledge compared with limited human understanding."
  },

  {
    chapterNumber: 7,
    verseNumber: 27,
    sanskrit: `इच्छाद्वेषसमुत्थेन द्वन्द्वमोहेन भारत |
सर्वभूतानि सम्मोहं सर्गे यान्ति परन्तप ||७-२७||`,
    hindiMeaning:
      "हे भारत! इच्छा और द्वेष से उत्पन्न सुख-दुःख के द्वंद्वों के मोह के कारण सभी प्राणी जन्म लेते ही भ्रमित हो जाते हैं।",
    englishMeaning:
      "O Bharata, all beings become deluded at birth by the illusion of duality arising from desire and hatred.",
    explanation:
      "Attachment and aversion create confusion and keep beings caught in worldly dualities."
  },

  {
    chapterNumber: 7,
    verseNumber: 28,
    sanskrit: `येषां त्वन्तगतं पापं जनानां पुण्यकर्मणाम् |
ते द्वन्द्वमोहनिर्मुक्ता भजन्ते मां दृढव्रताः ||७-२८||`,
    hindiMeaning:
      "लेकिन जिन लोगों के पाप पुण्य कर्मों से नष्ट हो गए हैं, वे सुख-दुःख के द्वंद्वों के मोह से मुक्त होकर दृढ़ संकल्प के साथ मेरी भक्ति करते हैं।",
    englishMeaning:
      "But those whose wrongdoing has been cleansed by righteous actions become free from the delusion of duality and worship Me with firm determination.",
    explanation:
      "Righteous living helps remove inner obstacles and strengthens devotion."
  },

  {
    chapterNumber: 7,
    verseNumber: 29,
    sanskrit: `जरामरणमोक्षाय मामाश्रित्य यतन्ति ये |
ते ब्रह्म तद्विदुः कृत्स्नमध्यात्मं कर्म चाखिलम् ||७-२९||`,
    hindiMeaning:
      "जो लोग वृद्धावस्था और मृत्यु से मुक्ति पाने के लिए मेरी शरण लेते हैं और प्रयास करते हैं, वे ब्रह्म, सम्पूर्ण अध्यात्म और कर्म को जान लेते हैं।",
    englishMeaning:
      "Those who strive for liberation from old age and death by taking refuge in Me come to know Brahman, the complete nature of the Self and the entire principle of action.",
    explanation:
      "Seeking liberation through the Divine leads to deeper understanding of Brahman, the Self and karma."
  },

  {
    chapterNumber: 7,
    verseNumber: 30,
    sanskrit: `साधिभूताधिदैवं मां साधियज्ञं च ये विदुः |
प्रयाणकालेऽपि च मां ते विदुर्युक्तचेतसः ||७-३०||`,
    hindiMeaning:
      "जो लोग मुझे अधिभूत, अधिदैव और अधियज्ञ सहित जानते हैं, वे एकाग्रचित्त होकर मृत्यु के समय भी मुझे जानने में समर्थ होते हैं।",
    englishMeaning:
      "Those who know Me together with the principles governing material existence, the divine and sacrifice remain united with Me and know Me even at the time of death.",
    explanation:
      "The chapter concludes by emphasizing complete spiritual knowledge and remembrance of the Divine even at the final moment."
  }
];

const seedChapter7 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    for (const shloka of shlokas) {
      await Shloka.findOneAndUpdate(
        {
          chapterNumber: shloka.chapterNumber,
          verseNumber: shloka.verseNumber
        },
        shloka,
        {
          upsert: true,
          returnDocument: "after"
        }
      );
    }

    console.log(
      `Chapter 7 verses 1-${shlokas.length} inserted/updated successfully!`
    );

    const count = await Shloka.countDocuments({
      chapterNumber: 7
    });

    console.log(
      `Total Chapter 7 shlokas in database: ${count}`
    );

    await mongoose.disconnect();
  } catch (error) {
    console.error(
      "Chapter 7 Seed Error:",
      error.message
    );

    await mongoose.disconnect();
    process.exit(1);
  }
};

seedChapter7();