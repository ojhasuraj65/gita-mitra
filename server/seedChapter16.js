require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 16,
    verseNumber: 1,
    sanskrit: `श्रीभगवानुवाच |
अभयं सत्त्वसंशुद्धिर्ज्ञानयोगव्यवस्थितिः |
दानं दमश्च यज्ञश्च स्वाध्यायस्तप आर्जवम् ||१६-१||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — निर्भयता, अंतःकरण की शुद्धि, ज्ञान और योग में स्थित रहना, दान, इंद्रिय संयम, यज्ञ, स्वाध्याय, तप और सरलता दैवी गुण हैं।",
    englishMeaning:
      "The Supreme Lord said: Fearlessness, purity of heart, steadfastness in knowledge and yoga, charity, self-control, sacrifice, study of scripture, austerity and straightforwardness are divine qualities.",
    explanation:
      "भगवान मनुष्य के भीतर पाए जाने वाले दैवी गुणों का वर्णन प्रारंभ करते हैं।"
  },

  {
    chapterNumber: 16,
    verseNumber: 2,
    sanskrit: `अहिंसा सत्यमक्रोधस्त्यागः शान्तिरपैशुनम् |
दया भूतेष्वलोलुप्त्वं मार्दवं ह्रीरचापलम् ||१६-२||`,
    hindiMeaning:
      "अहिंसा, सत्य, क्रोध का अभाव, त्याग, शांति, चुगली से दूर रहना, सभी प्राणियों पर दया, लोभ का अभाव, कोमलता, लज्जा और चंचलता का अभाव दैवी गुण हैं।",
    englishMeaning:
      "Nonviolence, truthfulness, absence of anger, renunciation, peacefulness, absence of fault-finding, compassion for beings, freedom from greed, gentleness, modesty and steadiness are divine qualities.",
    explanation:
      "इन गुणों से मनुष्य का चरित्र शांत, करुणामय और संतुलित बनता है।"
  },

  {
    chapterNumber: 16,
    verseNumber: 3,
    sanskrit: `तेजः क्षमा धृतिः शौचमद्रोहो नातिमानिता |
भवन्ति सम्पदं दैवीमभिजातस्य भारत ||१६-३||`,
    hindiMeaning:
      "तेज, क्षमा, धैर्य, शुद्धता, किसी से शत्रुता न रखना और अत्यधिक अभिमान का अभाव — ये सभी दैवी संपदा से युक्त व्यक्ति के गुण हैं।",
    englishMeaning:
      "Vigor, forgiveness, fortitude, cleanliness, absence of hatred and freedom from excessive pride belong to one born with divine qualities.",
    explanation:
      "भगवान दैवी संपदा के प्रमुख गुणों को पूरा करते हुए बताते हैं कि विनम्रता और क्षमा भी महत्वपूर्ण हैं।"
  },

  {
    chapterNumber: 16,
    verseNumber: 4,
    sanskrit: `दम्भो दर्पोऽभिमानश्च क्रोधः पारुष्यमेव च |
अज्ञानं चाभिजातस्य पार्थ सम्पदमासुरीम् ||१६-४||`,
    hindiMeaning:
      "हे पार्थ! दंभ, घमंड, अभिमान, क्रोध, कठोरता और अज्ञान आसुरी संपदा वाले व्यक्ति के गुण हैं।",
    englishMeaning:
      "Hypocrisy, arrogance, pride, anger, harshness and ignorance belong to one born with demonic qualities.",
    explanation:
      "भगवान अब आसुरी गुणों का वर्णन करते हैं, जो मनुष्य को आध्यात्मिक उन्नति से दूर करते हैं।"
  },

  {
    chapterNumber: 16,
    verseNumber: 5,
    sanskrit: `दैवी सम्पद्विमोक्षाय निबन्धायासुरी मता |
मा शुचः सम्पदं दैवीमभिजातोऽसि पाण्डव ||१६-५||`,
    hindiMeaning:
      "दैवी संपदा मुक्ति की ओर ले जाती है जबकि आसुरी संपदा बंधन का कारण बनती है। हे पाण्डव! तुम दैवी संपदा से युक्त हो, इसलिए शोक मत करो।",
    englishMeaning:
      "The divine qualities lead to liberation, while the demonic qualities lead to bondage. Do not grieve, O Pandava, for you are born with divine qualities.",
    explanation:
      "भगवान अर्जुन को आश्वस्त करते हैं कि उसके भीतर दैवी गुण हैं और इसलिए उसे भयभीत होने की आवश्यकता नहीं है।"
  },

  {
    chapterNumber: 16,
    verseNumber: 6,
    sanskrit: `द्वौ भूतसर्गौ लोकेऽस्मिन्दैव आसुर एव च |
दैवो विस्तरशः प्रोक्त आसुरं पार्थ मे शृणु ||१६-६||`,
    hindiMeaning:
      "इस संसार में प्राणियों की दो प्रकार की प्रवृत्तियां हैं — दैवी और आसुरी। दैवी प्रवृत्ति का विस्तार से वर्णन किया जा चुका है। अब हे पार्थ! आसुरी प्रवृत्ति के बारे में सुनो।",
    englishMeaning:
      "There are two kinds of created beings in this world: divine and demonic. The divine nature has been described at length; now hear from Me about the demonic nature.",
    explanation:
      "भगवान मनुष्यों की दो मूल प्रवृत्तियों — दैवी और आसुरी — के बीच अंतर बताते हैं।"
  },

  {
    chapterNumber: 16,
    verseNumber: 7,
    sanskrit: `प्रवृत्तिं च निवृत्तिं च जना न विदुरासुराः |
न शौचं नापि चाचारो न सत्यं तेषु विद्यते ||१६-७||`,
    hindiMeaning:
      "आसुरी स्वभाव वाले लोग यह नहीं जानते कि क्या करना चाहिए और क्या नहीं करना चाहिए। उनमें न शुद्धता होती है, न उचित आचरण और न ही सत्य।",
    englishMeaning:
      "Those of demonic nature do not understand what should be done and what should not be done. They possess neither purity, proper conduct nor truthfulness.",
    explanation:
      "आसुरी प्रवृत्ति वाला व्यक्ति धर्म और अधर्म के सही अंतर को समझने में असमर्थ होता है।"
  },

  {
    chapterNumber: 16,
    verseNumber: 8,
    sanskrit: `असत्यमप्रतिष्ठं ते जगदाहुरनीश्वरम् |
अपरस्परसम्भूतं किमन्यत्कामहैतुकम् ||१६-८||`,
    hindiMeaning:
      "आसुरी स्वभाव वाले लोग कहते हैं कि यह संसार असत्य, बिना किसी आधार और बिना किसी ईश्वर के है। उनके अनुसार संसार केवल भौतिक इच्छाओं के कारण उत्पन्न हुआ है।",
    englishMeaning:
      "They say that the world is unreal, without foundation and without a divine controller, and that it arises merely from material desire.",
    explanation:
      "यहां भगवान आसुरी दृष्टिकोण का वर्णन करते हैं जिसमें संसार को केवल भौतिक इच्छाओं का परिणाम माना जाता है।"
  },

  {
    chapterNumber: 16,
    verseNumber: 9,
    sanskrit: `एतां दृष्टिमवष्टभ्य नष्टात्मानोऽल्पबुद्धयः |
प्रभवन्त्युग्रकर्माणः क्षयाय जगतोऽहिताः ||१६-९||`,
    hindiMeaning:
      "इस प्रकार की दृष्टि को अपनाकर, अल्पबुद्धि और आत्मज्ञान से रहित लोग उग्र कर्म करते हैं और संसार के विनाश तथा अहित का कारण बनते हैं।",
    englishMeaning:
      "Holding such a view, these degraded and unintelligent people engage in harmful actions and become enemies of the world.",
    explanation:
      "गलत दृष्टिकोण और अज्ञान मनुष्य को ऐसे कर्मों की ओर ले जा सकते हैं जो समाज और संसार के लिए हानिकारक होते हैं।"
  },

  {
    chapterNumber: 16,
    verseNumber: 10,
    sanskrit: `काममाश्रित्य दुष्पूरं दम्भमानमदान्विताः |
मोहाद्गृहीत्वासद्ग्राहान्प्रवर्तन्तेऽशुचिव्रताः ||१६-१०||`,
    hindiMeaning:
      "असीम इच्छाओं का आश्रय लेकर, दंभ, अहंकार और मद से युक्त होकर तथा मोह के कारण गलत धारणाओं को पकड़कर वे अशुद्ध कर्मों में लगे रहते हैं।",
    englishMeaning:
      "Taking shelter of insatiable desire, filled with hypocrisy, pride and arrogance, and holding false ideas through delusion, they engage in impure actions.",
    explanation:
      "अत्यधिक इच्छा, अहंकार और गलत विचार मनुष्य को अधर्म की ओर ले जाते हैं।"
  },

  {
    chapterNumber: 16,
    verseNumber: 11,
    sanskrit: `चिन्तामपरिमेयां च प्रलयान्तामुपाश्रिताः |
कामोपभोगपरमा एतावदिति निश्चिताः ||१६-११||`,
    hindiMeaning:
      "वे मृत्यु तक समाप्त न होने वाली असंख्य चिंताओं में डूबे रहते हैं और कामनाओं की पूर्ति तथा भोग-विलास को ही जीवन का सर्वोच्च लक्ष्य मानते हैं।",
    englishMeaning:
      "They remain absorbed in immeasurable anxieties ending only with death, and consider gratification of desires and sense enjoyment to be the highest goal.",
    explanation:
      "भौतिक इच्छाओं में अत्यधिक आसक्ति मनुष्य को निरंतर चिंता और असंतोष में रखती है।"
  },

  {
    chapterNumber: 16,
    verseNumber: 12,
    sanskrit: `आशापाशशतैर्बद्धाः कामक्रोधपरायणाः |
ईहन्ते कामभोगार्थमन्यायेनार्थसञ्चयान् ||१६-१२||`,
    hindiMeaning:
      "सैकड़ों आशाओं के बंधन में बंधे हुए तथा काम और क्रोध में लिप्त होकर वे अपनी इच्छाओं और भोग के लिए अन्यायपूर्वक धन का संचय करते हैं।",
    englishMeaning:
      "Bound by hundreds of desires and devoted to lust and anger, they strive to accumulate wealth through unjust means for the sake of sense enjoyment.",
    explanation:
      "अनियंत्रित इच्छाएं व्यक्ति को गलत साधनों से धन और भौतिक सुख प्राप्त करने की ओर ले जा सकती हैं।"
  },
  {
  chapterNumber: 16,
  verseNumber: 13,
  sanskrit: `इदमद्य मया लब्धमिमं प्राप्स्ये मनोरथम् |
इदमस्तीदमपि मे भविष्यति पुनर्धनम् ||१६-१३||`,
  hindiMeaning:
    "आज मैंने यह प्राप्त कर लिया है और अब मैं अपनी इस इच्छा को पूरा करूंगा। मेरे पास इतना धन है और भविष्य में भी मुझे और धन प्राप्त होगा।",
  englishMeaning:
    "Today I have gained this much, and I shall fulfill this desire. I possess this wealth, and I will gain even more wealth in the future.",
  explanation:
    "आसुरी प्रवृत्ति वाला व्यक्ति अपनी भौतिक उपलब्धियों और भविष्य की इच्छाओं में ही उलझा रहता है।"
},

{
  chapterNumber: 16,
  verseNumber: 14,
  sanskrit: `असौ मया हतः शत्रुर्हनिष्ये चापरानपि |
ईश्वरोऽहमहं भोगी सिद्धोऽहं बलवान्सुखी ||१६-१४||`,
  hindiMeaning:
    "मैंने इस शत्रु को मार दिया है और दूसरे शत्रुओं को भी मार दूंगा। मैं ही ईश्वर हूं, मैं ही भोगी हूं, मैं सिद्ध, शक्तिशाली और सुखी हूं।",
  englishMeaning:
    "I have slain this enemy, and I shall also conquer others. I am the lord, I am the enjoyer, I am perfect, powerful and happy.",
  explanation:
    "अहंकार के कारण मनुष्य स्वयं को सर्वश्रेष्ठ, शक्तिशाली और सभी का नियंत्रक समझने लगता है।"
},

{
  chapterNumber: 16,
  verseNumber: 15,
  sanskrit: `आढ्योऽभिजनवानस्मि कोऽन्योऽस्ति सदृशो मया |
यक्ष्ये दास्यामि मोदिष्य इत्यज्ञानविमोहिताः ||१६-१५||`,
  hindiMeaning:
    "मैं धनी हूं, प्रतिष्ठित परिवार में जन्मा हूं और मेरे समान दूसरा कौन है? मैं यज्ञ करूंगा, दान दूंगा और आनंद करूंगा — इस प्रकार वे अज्ञान से मोहित रहते हैं।",
  englishMeaning:
    "I am wealthy and born in a noble family; who else is equal to me? I shall perform sacrifices, give charity and rejoice. Thus they are deluded by ignorance.",
  explanation:
    "धन, प्रतिष्ठा और अहंकार के कारण व्यक्ति वास्तविक आध्यात्मिक सत्य को भूल सकता है।"
},

{
  chapterNumber: 16,
  verseNumber: 16,
  sanskrit: `अनेकचित्तविभ्रान्ता मोहजालसमावृताः |
प्रसक्ताः कामभोगेषु पतन्ति नरकेऽशुचौ ||१६-१६||`,
  hindiMeaning:
    "अनेक प्रकार के विचारों से भ्रमित और मोह के जाल में फंसे हुए तथा भोग-विलास में आसक्त लोग अशुद्ध नरक में गिरते हैं।",
  englishMeaning:
    "Bewildered by many thoughts and entangled in the net of delusion, attached to the gratification of desires, they fall into an impure hell.",
  explanation:
    "अत्यधिक भौतिक आसक्ति और मोह मनुष्य को मानसिक तथा आध्यात्मिक पतन की ओर ले जाते हैं।"
},

{
  chapterNumber: 16,
  verseNumber: 17,
  sanskrit: `आत्मसम्भाविताः स्तब्धा धनमानमदान्विताः |
यजन्ते नामयज्ञैस्ते दम्भेनाविधिपूर्वकम् ||१६-१७||`,
  hindiMeaning:
    "अपने आपको महान समझने वाले, अहंकारी तथा धन के घमंड से युक्त लोग दिखावे के लिए यज्ञ करते हैं, लेकिन वे शास्त्रीय विधि का पालन नहीं करते।",
  englishMeaning:
    "Self-conceited, arrogant and intoxicated by wealth and pride, they perform sacrifices only for show, without following the proper principles.",
  explanation:
    "आध्यात्मिक कर्म केवल बाहरी प्रदर्शन के लिए नहीं बल्कि श्रद्धा और सही भावना से किए जाने चाहिए।"
},

{
  chapterNumber: 16,
  verseNumber: 18,
  sanskrit: `अहङ्कारं बलं दर्पं कामं क्रोधं च संश्रिताः |
मामात्मपरदेहेषु प्रद्विषन्तोऽभ्यसूयकाः ||१६-१८||`,
  hindiMeaning:
    "अहंकार, शक्ति, घमंड, कामना और क्रोध का आश्रय लेकर वे अपने तथा दूसरों के शरीर में स्थित परमात्मा से भी द्वेष करते हैं।",
  englishMeaning:
    "Taking shelter of ego, power, pride, desire and anger, they hate Me, who dwell within themselves and within the bodies of others.",
  explanation:
    "अत्यधिक अहंकार और द्वेष मनुष्य को अपने भीतर तथा दूसरों में स्थित दिव्य तत्व को पहचानने से रोकते हैं।"
},

{
  chapterNumber: 16,
  verseNumber: 19,
  sanskrit: `तानहं द्विषतः क्रूरान्संसारेषु नराधमान् |
क्षिपाम्यजस्रमशुभानासुरीष्वेव योनिषु ||१६-१९||`,
  hindiMeaning:
    "जो द्वेषपूर्ण, क्रूर और अधम हैं, उन्हें मैं बार-बार संसार में आसुरी योनियों में डालता हूं।",
  englishMeaning:
    "Those who are hateful, cruel and degraded, I repeatedly cast into demonic forms of existence in this world.",
  explanation:
    "भगवान बताते हैं कि आसुरी कर्मों के परिणामस्वरूप जीव को बार-बार दुखद और निम्न अवस्थाओं का सामना करना पड़ता है।"
},

{
  chapterNumber: 16,
  verseNumber: 20,
  sanskrit: `आसुरीं योनिमापन्ना मूढा जन्मनि जन्मनि |
मामप्राप्यैव कौन्तेय ततो यान्त्यधमां गतिम् ||१६-२०||`,
  hindiMeaning:
    "हे कौन्तेय! आसुरी योनि को प्राप्त हुए मूर्ख लोग जन्म-जन्मांतर तक मुझे प्राप्त नहीं कर पाते और उससे भी अधम गति को प्राप्त होते हैं।",
  englishMeaning:
    "Entering demonic forms of life birth after birth, these deluded people never attain Me and descend to still lower states.",
  explanation:
    "आसुरी प्रवृत्तियों में लगातार बने रहने से व्यक्ति आध्यात्मिक उन्नति से दूर होता जाता है।"
},

{
  chapterNumber: 16,
  verseNumber: 21,
  sanskrit: `त्रिविधं नरकस्येदं द्वारं नाशनमात्मनः |
कामः क्रोधस्तथा लोभस्तस्मादेतत्त्रयं त्यजेत् ||१६-२१||`,
  hindiMeaning:
    "काम, क्रोध और लोभ — ये आत्मा के विनाश के तीन द्वार हैं। इसलिए मनुष्य को इन तीनों का त्याग करना चाहिए।",
  englishMeaning:
    "There are three gates leading to self-destruction: lust, anger and greed. Therefore, one should abandon these three.",
  explanation:
    "भगवान काम, क्रोध और लोभ को मनुष्य के पतन के तीन प्रमुख कारण बताते हैं।"
},

{
  chapterNumber: 16,
  verseNumber: 22,
  sanskrit: `एतैर्विमुक्तः कौन्तेय तमोद्वारैस्त्रिभिर्नरः |
आचरत्यात्मनः श्रेयस्ततो याति परां गतिम् ||१६-२२||`,
  hindiMeaning:
    "हे कौन्तेय! जो मनुष्य इन तीन अंधकारमय द्वारों से मुक्त हो जाता है, वह अपने कल्याण के लिए उचित आचरण करता है और परम गति को प्राप्त होता है।",
  englishMeaning:
    "A person who is free from these three gates of darkness acts for his own welfare and attains the supreme destination.",
  explanation:
    "काम, क्रोध और लोभ से मुक्त होकर मनुष्य अपने वास्तविक कल्याण और आध्यात्मिक उन्नति की ओर बढ़ सकता है।"
},

{
  chapterNumber: 16,
  verseNumber: 23,
  sanskrit: `यः शास्त्रविधिमुत्सृज्य वर्तते कामकारतः |
न स सिद्धिमवाप्नोति न सुखं न परां गतिम् ||१६-२३||`,
  hindiMeaning:
    "जो व्यक्ति शास्त्रों की विधि को छोड़कर अपनी इच्छानुसार कार्य करता है, वह न सिद्धि प्राप्त करता है, न सुख और न ही परम गति।",
  englishMeaning:
    "One who discards the injunctions of scripture and acts according to personal desire attains neither perfection, happiness nor the supreme destination.",
  explanation:
    "भगवान मनुष्य को उचित मार्गदर्शन और धर्म के सिद्धांतों के अनुसार जीवन जीने की शिक्षा देते हैं।"
},

{
  chapterNumber: 16,
  verseNumber: 24,
  sanskrit: `तस्माच्छास्त्रं प्रमाणं ते कार्याकार्यव्यवस्थितौ |
ज्ञात्वा शास्त्रविधानोक्तं कर्म कर्तुमिहार्हसि ||१६-२४||`,
  hindiMeaning:
    "इसलिए क्या करना चाहिए और क्या नहीं करना चाहिए, इसका निर्णय करने में शास्त्र को प्रमाण मानना चाहिए। शास्त्र की विधि को जानकर उसी के अनुसार कर्म करना चाहिए।",
  englishMeaning:
    "Therefore, scripture should be your authority in determining what ought to be done and what ought not to be done. Knowing its principles, you should perform your actions accordingly.",
  explanation:
    "अध्याय के अंत में भगवान बताते हैं कि जीवन में उचित और अनुचित कर्म का निर्णय धर्म तथा शास्त्रीय ज्ञान के आधार पर करना चाहिए।"
}
];

const seedChapter16 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 16
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 16 verses 1-12 inserted successfully!`
    );

    console.log(
      `Total Chapter 16 shlokas inserted: ${shlokas.length}`
    );

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error(
      "Chapter 16 Seed Error:",
      error.message
    );

    await mongoose.disconnect();

    process.exit(1);
  }
};

seedChapter16();