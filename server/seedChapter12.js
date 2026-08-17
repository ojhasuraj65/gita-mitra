require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 12,
    verseNumber: 1,
    sanskrit: `अर्जुन उवाच |
एवं सततयुक्ता ये भक्तास्त्वां पर्युपासते |
ये चाप्यक्षरमव्यक्तं तेषां के योगवित्तमाः ||१२-१||`,
    hindiMeaning:
      "अर्जुन ने पूछा — जो भक्त निरंतर आपके साकार रूप की भक्ति करते हैं और जो अव्यक्त, अक्षर ब्रह्म की उपासना करते हैं, उनमें योग का श्रेष्ठ ज्ञाता कौन है?",
    englishMeaning:
      "Arjuna asked: Who are considered more perfect in yoga — those who constantly worship You with devotion or those who worship the imperishable, unmanifest Brahman?",
    explanation:
      "अर्जुन भगवान से साकार भक्ति और निराकार ब्रह्म की उपासना में श्रेष्ठ मार्ग के विषय में पूछते हैं।",
  },

  {
    chapterNumber: 12,
    verseNumber: 2,
    sanskrit: `श्रीभगवानुवाच |
मय्यावेश्य मनो ये मां नित्ययुक्ता उपासते |
श्रद्धया परयोपेतास्ते मे युक्ततमा मताः ||१२-२||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — जो भक्त अपने मन को मुझमें स्थिर करके निरंतर मेरी उपासना करते हैं और परम श्रद्धा से युक्त हैं, वे मुझे सबसे अधिक योगयुक्त लगते हैं।",
    englishMeaning:
      "The Supreme Lord said: Those who fix their minds on Me and constantly worship Me with supreme faith are considered by Me to be the most united with Me.",
    explanation:
      "भगवान बताते हैं कि प्रेम, श्रद्धा और एकाग्र मन से की गई भक्ति उन्हें अत्यंत प्रिय है।",
  },

  {
    chapterNumber: 12,
    verseNumber: 3,
    sanskrit: `ये त्वक्षरमनिर्देश्यमव्यक्तं पर्युपासते |
सर्वत्रगमचिन्त्यं च कूटस्थमचलन्ध्रुवम् ||१२-३||`,
    hindiMeaning:
      "जो लोग अक्षर, अव्यक्त, अचिन्त्य, सर्वव्यापी, स्थिर और शाश्वत ब्रह्म की उपासना करते हैं।",
    englishMeaning:
      "Those who worship the imperishable, indefinable, unmanifest, all-pervading, inconceivable, unchanging and eternal Brahman.",
    explanation:
      "यहाँ भगवान निराकार और अव्यक्त ब्रह्म की उपासना करने वाले साधकों का वर्णन करते हैं।",
  },

  {
    chapterNumber: 12,
    verseNumber: 4,
    sanskrit: `संनियम्येन्द्रियग्रामं सर्वत्र समबुद्धयः |
ते प्राप्नुवन्ति मामेव सर्वभूतहिते रताः ||१२-४||`,
    hindiMeaning:
      "जो अपनी सभी इंद्रियों को नियंत्रित रखते हैं, सभी प्राणियों के प्रति समान भाव रखते हैं और सबके कल्याण में लगे रहते हैं, वे भी मुझे प्राप्त होते हैं।",
    englishMeaning:
      "Those who control all their senses, remain even-minded everywhere and are devoted to the welfare of all beings also attain Me.",
    explanation:
      "आत्मसंयम, समभाव और सभी प्राणियों के कल्याण की भावना आध्यात्मिक साधना के महत्वपूर्ण गुण हैं।",
  },

  {
    chapterNumber: 12,
    verseNumber: 5,
    sanskrit: `क्लेशोऽधिकतरस्तेषामव्यक्तासक्तचेतसाम् |
अव्यक्ता हि गतिर्दुःखं देहवद्भिरवाप्यते ||१२-५||`,
    hindiMeaning:
      "जिनका मन अव्यक्त ब्रह्म में लगा हुआ है, उनके लिए साधना अधिक कठिन है क्योंकि देहधारी मनुष्यों के लिए अव्यक्त लक्ष्य को प्राप्त करना कठिन होता है।",
    englishMeaning:
      "For those whose minds are attached to the unmanifest, the path is more difficult, as the unmanifest goal is difficult for embodied beings to attain.",
    explanation:
      "भगवान बताते हैं कि निराकार ब्रह्म की साधना सामान्य मनुष्य के लिए अपेक्षाकृत कठिन मार्ग है।",
  },

  {
    chapterNumber: 12,
    verseNumber: 6,
    sanskrit: `ये तु सर्वाणि कर्माणि मयि संन्यस्य मत्पराः |
अनन्येनैव योगेन मां ध्यायन्त उपासते ||१२-६||`,
    hindiMeaning:
      "लेकिन जो भक्त अपने सभी कर्म मुझे समर्पित करके मुझे ही परम लक्ष्य मानते हैं और अनन्य भाव से मेरा ध्यान करते हुए मेरी उपासना करते हैं।",
    englishMeaning:
      "But those who dedicate all their actions to Me, regard Me as the Supreme goal and worship Me with exclusive devotion.",
    explanation:
      "अपने सभी कर्मों को भगवान को समर्पित करके अनन्य भक्ति करना भक्तियोग का मुख्य मार्ग है।",
  },

  {
    chapterNumber: 12,
    verseNumber: 7,
    sanskrit: `तेषामहं समुद्धर्ता मृत्युसंसारसागरात् |
भवामि नचिरात्पार्थ मय्यावेशितचेतसाम् ||१२-७||`,
    hindiMeaning:
      "हे पार्थ! जिनका चित्त मुझमें लगा हुआ है, मैं उन्हें शीघ्र ही जन्म-मृत्यु रूपी संसार सागर से पार कर देता हूँ।",
    englishMeaning:
      "O Partha, for those whose minds are fixed on Me, I become their swift deliverer from the ocean of birth and death.",
    explanation:
      "भगवान अपने प्रति पूर्ण समर्पित भक्तों को संसार के बंधनों से मुक्त करने का आश्वासन देते हैं।",
  },

  {
    chapterNumber: 12,
    verseNumber: 8,
    sanskrit: `मय्येव मन आधत्स्व मयि बुद्धिं निवेशय |
निवसिष्यसि मय्येव अत ऊर्ध्वं न संशयः ||१२-८||`,
    hindiMeaning:
      "अपने मन को मुझमें स्थिर करो और अपनी बुद्धि को मुझमें लगाओ। इसके बाद तुम निश्चित रूप से मुझमें ही निवास करोगे।",
    englishMeaning:
      "Fix your mind on Me and place your intelligence in Me. Then you will undoubtedly live in Me hereafter.",
    explanation:
      "मन और बुद्धि दोनों को भगवान में स्थिर करना भक्ति की उच्च अवस्था है।",
  },

  {
    chapterNumber: 12,
    verseNumber: 9,
    sanskrit: `अथ चित्तं समाधातुं न शक्नोषि मयि स्थिरम् |
अभ्यासयोगेन ततो मामिच्छाप्तुं धनञ्जय ||१२-९||`,
    hindiMeaning:
      "हे धनंजय! यदि तुम अपने मन को मुझमें स्थिर नहीं कर सकते, तो अभ्यास योग द्वारा मुझे प्राप्त करने का प्रयास करो।",
    englishMeaning:
      "If you cannot steadily fix your mind on Me, then seek to attain Me through the practice of meditation and spiritual discipline.",
    explanation:
      "यदि मन तुरंत भगवान में स्थिर न हो सके तो निरंतर अभ्यास के द्वारा उसे धीरे-धीरे एकाग्र करना चाहिए।",
  },

  {
    chapterNumber: 12,
    verseNumber: 10,
    sanskrit: `अभ्यासेऽप्यसमर्थोऽसि मत्कर्मपरमो भव |
मदर्थमपि कर्माणि कुर्वन् सिद्धिमवाप्स्यसि ||१२-१०||`,
    hindiMeaning:
      "यदि तुम अभ्यास में भी समर्थ नहीं हो तो मेरे लिए कर्म करने को अपना सर्वोच्च लक्ष्य बनाओ। मेरे लिए कर्म करते हुए तुम सिद्धि प्राप्त कर सकते हो।",
    englishMeaning:
      "If you are unable even to practice, then dedicate yourself to working for Me. By performing actions for My sake, you will attain perfection.",
    explanation:
      "भगवान बताते हैं कि भक्ति केवल ध्यान तक सीमित नहीं है; अपने कर्मों को भगवान के लिए करना भी भक्ति का मार्ग है।",
  },

  {
    chapterNumber: 12,
    verseNumber: 11,
    sanskrit: `अथैतदप्यशक्तोऽसि कर्तुं मद्योगमाश्रितः |
सर्वकर्मफलत्यागं ततः कुरु यतात्मवान् ||१२-११||`,
    hindiMeaning:
      "यदि तुम मेरे लिए कर्म करने में भी असमर्थ हो तो आत्मसंयम रखते हुए सभी कर्मों के फल का त्याग करो।",
    englishMeaning:
      "If you are unable to act for My sake, then, taking refuge in My yoga, renounce the fruits of all actions with self-control.",
    explanation:
      "कर्म के फल की आसक्ति छोड़ना भी मन को शुद्ध करने और आध्यात्मिक उन्नति का साधन है।",
  },

  {
    chapterNumber: 12,
    verseNumber: 12,
    sanskrit: `श्रेयो हि ज्ञानमभ्यासाज्ज्ञानाद्ध्यानं विशिष्यते |
ध्यानात्कर्मफलत्यागस्त्यागाच्छान्तिरनन्तरम् ||१२-१२||`,
    hindiMeaning:
      "अभ्यास से ज्ञान श्रेष्ठ है, ज्ञान से ध्यान श्रेष्ठ है और ध्यान से कर्मफल का त्याग श्रेष्ठ है; क्योंकि त्याग के बाद तुरंत शांति प्राप्त होती है।",
    englishMeaning:
      "Knowledge is better than mere practice, meditation is higher than knowledge, and renunciation of the fruits of action is higher than meditation, for peace immediately follows such renunciation.",
    explanation:
      "भगवान साधना के विभिन्न स्तरों को बताते हुए कर्मफल त्याग से प्राप्त होने वाली शांति का महत्व समझाते हैं।",
  },

  {
    chapterNumber: 12,
    verseNumber: 13,
    sanskrit: `अद्वेष्टा सर्वभूतानां मैत्रः करुण एव च |
निर्ममो निरहङ्कारः समदुःखसुखः क्षमी ||१२-१३||`,
    hindiMeaning:
      "जो किसी प्राणी से द्वेष नहीं करता, सभी के प्रति मित्रभाव और करुणा रखता है, ममता और अहंकार से रहित है तथा सुख-दुःख में समान रहता है और क्षमाशील है।",
    englishMeaning:
      "One who has no hatred toward any being, who is friendly and compassionate, free from possessiveness and ego, balanced in happiness and distress, and forgiving.",
    explanation:
      "भगवान सच्चे भक्त के गुणों का वर्णन करना शुरू करते हैं। करुणा, क्षमा और समभाव उसके प्रमुख गुण हैं।",
  },

  {
    chapterNumber: 12,
    verseNumber: 14,
    sanskrit: `सन्तुष्टः सततं योगी यतात्मा दृढनिश्चयः |
मय्यर्पितमनोबुद्धिर्यो मद्भक्तः स मे प्रियः ||१२-१४||`,
    hindiMeaning:
      "जो भक्त सदैव संतुष्ट, संयमी, दृढ़ निश्चयी और निरंतर योग में स्थित है तथा जिसने अपना मन और बुद्धि मुझे अर्पित कर दी है, वह मुझे प्रिय है।",
    englishMeaning:
      "That devotee who is always satisfied, self-controlled, resolute, devoted to Me, and who has surrendered mind and intelligence to Me is dear to Me.",
    explanation:
      "संतोष, आत्मसंयम, दृढ़ निश्चय और भगवान में समर्पण भक्त के महत्वपूर्ण गुण हैं।",
  },

  {
    chapterNumber: 12,
    verseNumber: 15,
    sanskrit: `यस्मान्नोद्विजते लोको लोकान्नोद्विजते च यः |
हर्षामर्षभयोद्वेगैर्मुक्तो यः स च मे प्रियः ||१२-१५||`,
    hindiMeaning:
      "जिससे संसार के लोग परेशान नहीं होते और जो स्वयं भी संसार से परेशान नहीं होता तथा हर्ष, क्रोध, भय और चिंता से मुक्त है, वह मुझे प्रिय है।",
    englishMeaning:
      "One who does not disturb the world and is not disturbed by the world, and who is free from joy, anger, fear and anxiety, is dear to Me.",
    explanation:
      "सच्चा भक्त दूसरों को कष्ट नहीं देता और बाहरी परिस्थितियों से आसानी से विचलित भी नहीं होता।",
  },

  {
    chapterNumber: 12,
    verseNumber: 16,
    sanskrit: `अनपेक्षः शुचिर्दक्ष उदासीनो गतव्यथः |
सर्वारम्भपरित्यागी यो मद्भक्तः स मे प्रियः ||१२-१६||`,
    hindiMeaning:
      "जो किसी अपेक्षा से रहित, शुद्ध, कुशल, उदासीन, चिंता से मुक्त और सभी स्वार्थपूर्ण आरंभों का त्याग करने वाला है, वह भक्त मुझे प्रिय है।",
    englishMeaning:
      "One who is free from expectations, pure, skillful, detached, free from anxiety, and renounces selfish endeavors is dear to Me.",
    explanation:
      "निष्कामता, शुद्धता, कुशलता और आसक्ति से मुक्त रहना भक्त के गुण हैं।",
  },

  {
    chapterNumber: 12,
    verseNumber: 17,
    sanskrit: `यो न हृष्यति न द्वेष्टि न शोचति न काङ्क्षति |
शुभाशुभपरित्यागी भक्तिमान्यः स मे प्रियः ||१२-१७||`,
    hindiMeaning:
      "जो न अत्यधिक प्रसन्न होता है, न द्वेष करता है, न शोक करता है और न इच्छा करता है तथा शुभ-अशुभ के फल की आसक्ति छोड़ देता है, वह भक्त मुझे प्रिय है।",
    englishMeaning:
      "One who neither rejoices nor hates, neither grieves nor desires, and who gives up attachment to both good and bad results is dear to Me.",
    explanation:
      "भक्त सुख-दुःख और लाभ-हानि जैसे द्वंद्वों में संतुलित रहता है और फल की आसक्ति छोड़ देता है।",
  },

  {
    chapterNumber: 12,
    verseNumber: 18,
    sanskrit: `समः शत्रौ च मित्रे च तथा मानापमानयोः |
शीतोष्णसुखदुःखेषु समः सङ्गविवर्जितः ||१२-१८||`,
    hindiMeaning:
      "जो शत्रु और मित्र में समान भाव रखता है तथा मान-अपमान, गर्मी-सर्दी और सुख-दुःख में समान रहता है और आसक्ति से रहित है।",
    englishMeaning:
      "One who is equal toward friend and enemy, balanced in honor and dishonor, heat and cold, happiness and distress, and free from attachment.",
    explanation:
      "समभाव भक्तियोग की महत्वपूर्ण पहचान है। भक्त परिस्थितियों और लोगों के प्रति संतुलित दृष्टिकोण रखता है।",
  },

  {
    chapterNumber: 12,
    verseNumber: 19,
    sanskrit: `तुल्यनिन्दास्तुतिर्मौनी सन्तुष्टो येन केनचित् |
अनिकेतः स्थिरमतिर्भक्तिमान्मे प्रियो नरः ||१२-१९||`,
    hindiMeaning:
      "जो निंदा और स्तुति को समान मानता है, मौन और संतुष्ट रहता है, किसी भी परिस्थिति में संतुष्ट रहता है, आसक्ति रहित है और जिसकी बुद्धि स्थिर है, वह भक्त मुझे प्रिय है।",
    englishMeaning:
      "One who treats praise and criticism equally, remains quiet and content with whatever comes, is unattached and steady-minded, and full of devotion is dear to Me.",
    explanation:
      "भक्त बाहरी प्रशंसा या आलोचना से प्रभावित नहीं होता और अपनी आंतरिक शांति बनाए रखता है।",
  },

  {
    chapterNumber: 12,
    verseNumber: 20,
    sanskrit: `ये तु धर्म्यामृतमिदं यथोक्तं पर्युपासते |
श्रद्दधाना मत्परमा भक्तास्तेऽतीव मे प्रियाः ||१२-२०||`,
    hindiMeaning:
      "जो श्रद्धापूर्वक इस धर्मरूपी अमृत का पालन करते हैं, मुझे ही अपना परम लक्ष्य मानते हैं और मेरे भक्त हैं, वे मुझे अत्यंत प्रिय हैं।",
    englishMeaning:
      "Those devotees who faithfully follow this immortal path of righteousness as described here, taking Me as their supreme goal, are exceedingly dear to Me.",
    explanation:
      "अध्याय के अंत में भगवान बताते हैं कि जो श्रद्धा और भक्ति से इस मार्ग का पालन करते हैं, वे उन्हें अत्यंत प्रिय हैं।",
  },
];

const seedChapter12 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 12,
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 12 inserted successfully! ${shlokas.length} shlokas added.`
    );

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error("Chapter 12 Seed Error:", error.message);

    await mongoose.disconnect();

    process.exit(1);
  }
};

seedChapter12();