require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 17,
    verseNumber: 1,
    sanskrit: `अर्जुन उवाच |
ये शास्त्रविधिमुत्सृज्य यजन्ते श्रद्धयान्विताः |
तेषां निष्ठा तु का कृष्ण सत्त्वमाहो रजस्तमः ||१७-१||`,
    hindiMeaning:
      "अर्जुन ने पूछा — हे कृष्ण! जो लोग शास्त्रों के नियमों को छोड़कर श्रद्धा से पूजा करते हैं, उनकी निष्ठा किस प्रकार की होती है — सात्त्विक, राजसिक या तामसिक?",
    englishMeaning:
      "Arjuna asked: O Krishna, what is the position of those who worship with faith but disregard the injunctions of scripture? Is their faith sattvic, rajasic, or tamasic?",
    explanation:
      "अर्जुन यह जानना चाहते हैं कि शास्त्रीय नियमों से अलग होकर श्रद्धा रखने वाले मनुष्यों की श्रद्धा किस प्रकृति की होती है।"
  },

  {
    chapterNumber: 17,
    verseNumber: 2,
    sanskrit: `श्रीभगवानुवाच |
त्रिविधा भवति श्रद्धा देहिनां सा स्वभावजा |
सात्त्विकी राजसी चैव तामसी चेति तां शृणु ||१७-२||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — मनुष्यों की स्वभाव से उत्पन्न श्रद्धा तीन प्रकार की होती है — सात्त्विकी, राजसी और तामसी। अब इनके विषय में सुनो।",
    englishMeaning:
      "The Supreme Lord said: The faith of embodied beings is of three kinds, born of their nature — sattvic, rajasic, and tamasic. Hear about them.",
    explanation:
      "भगवान बताते हैं कि मनुष्य की श्रद्धा उसके स्वभाव और गुणों के अनुसार तीन प्रकार की होती है।"
  },

  {
    chapterNumber: 17,
    verseNumber: 3,
    sanskrit: `सत्त्वानुरूपा सर्वस्य श्रद्धा भवति भारत |
श्रद्धामयोऽयं पुरुषो यो यच्छ्रद्धः स एव सः ||१७-३||`,
    hindiMeaning:
      "हे भारत! प्रत्येक मनुष्य की श्रद्धा उसके अंतःकरण के अनुरूप होती है। मनुष्य श्रद्धामय है और जैसी उसकी श्रद्धा होती है, वह स्वयं भी वैसा ही बन जाता है।",
    englishMeaning:
      "O Bharata, the faith of each person is according to their nature. A person is made of faith; whatever their faith is, that they become.",
    explanation:
      "मनुष्य की सोच, विश्वास और श्रद्धा उसके व्यक्तित्व को प्रभावित करती है।"
  },

  {
    chapterNumber: 17,
    verseNumber: 4,
    sanskrit: `यजन्ते सात्त्विका देवान्यक्षरक्षांसि राजसाः |
प्रेतान्भूतगणांश्चान्ये यजन्ते तामसा जनाः ||१७-४||`,
    hindiMeaning:
      "सात्त्विक लोग देवताओं की पूजा करते हैं, राजसिक लोग यक्ष और राक्षसों की पूजा करते हैं तथा तामसिक लोग प्रेतों और भूतों की पूजा करते हैं।",
    englishMeaning:
      "Those who are sattvic worship the gods; those who are rajasic worship yakshas and rakshasas; and those who are tamasic worship ghosts and spirits.",
    explanation:
      "जिस गुण की प्रधानता मनुष्य में होती है, उसी के अनुसार उसकी पूजा और उपासना का स्वरूप भी प्रभावित होता है।"
  },

  {
    chapterNumber: 17,
    verseNumber: 5,
    sanskrit: `अशास्त्रविहितं घोरं तप्यन्ते ये तपो जनाः |
दम्भाहङ्कारसंयुक्ताः कामरागबलान्विताः ||१७-५||`,
    hindiMeaning:
      "जो लोग शास्त्रों में बताए गए नियमों के विरुद्ध कठोर तप करते हैं और दंभ, अहंकार, कामना तथा आसक्ति से युक्त होते हैं।",
    englishMeaning:
      "Those people who perform severe austerities not prescribed by scripture, driven by hypocrisy, ego, desire, and attachment.",
    explanation:
      "भगवान ऐसे तप को उचित नहीं मानते जो अहंकार, दिखावे और इच्छाओं से प्रेरित हो।"
  },

  {
    chapterNumber: 17,
    verseNumber: 6,
    sanskrit: `कर्षयन्तः शरीरस्थं भूतग्राममचेतसः |
मां चैवान्तःशरीरस्थं तान्विद्ध्यासुरनिश्चयान् ||१७-६||`,
    hindiMeaning:
      "जो लोग अपने शरीर में स्थित पंचभूतों और शरीर के भीतर स्थित मुझे भी कष्ट देते हैं, उन्हें आसुरी निश्चय वाला समझो।",
    englishMeaning:
      "Those who torture the elements in their bodies and Me, who dwell within the body, should be known to possess demonic resolve.",
    explanation:
      "अत्यधिक और अनुचित तपस्या से स्वयं को कष्ट देना आध्यात्मिकता नहीं है।"
  },

  {
    chapterNumber: 17,
    verseNumber: 7,
    sanskrit: `आहारस्त्वपि सर्वस्य त्रिविधो भवति प्रियः |
यज्ञस्तपस्तथा दानं तेषां भेदमिमं शृणु ||१७-७||`,
    hindiMeaning:
      "भोजन भी प्रत्येक व्यक्ति को अपने गुण के अनुसार तीन प्रकार का प्रिय होता है। इसी प्रकार यज्ञ, तप और दान भी तीन प्रकार के होते हैं।",
    englishMeaning:
      "Food also is of three kinds and is dear to different people according to their nature. Likewise, sacrifice, austerity, and charity are of three kinds.",
    explanation:
      "भगवान अब भोजन, यज्ञ, तप और दान के सात्त्विक, राजसिक और तामसिक भेद बताते हैं।"
  },

  {
    chapterNumber: 17,
    verseNumber: 8,
    sanskrit: `आयुःसत्त्वबलारोग्यसुखप्रीतिविवर्धनाः |
रस्याः स्निग्धाः स्थिरा हृद्या आहाराः सात्त्विकप्रियाः ||१७-८||`,
    hindiMeaning:
      "जो भोजन आयु, स्वास्थ्य, शक्ति, सुख और प्रसन्नता को बढ़ाता है तथा रसयुक्त, स्निग्ध, पौष्टिक और मन को प्रिय होता है, वह सात्त्विक लोगों को प्रिय होता है।",
    englishMeaning:
      "Foods that increase longevity, vitality, strength, health, happiness, and satisfaction, and are juicy, nourishing, and pleasing, are dear to the sattvic.",
    explanation:
      "सात्त्विक भोजन शरीर और मन दोनों के लिए संतुलित, पौष्टिक और हितकारी माना गया है।"
  },

  {
    chapterNumber: 17,
    verseNumber: 9,
    sanskrit: `कट्वम्ललवणात्युष्णतीक्ष्णरूक्षविदाहिनः |
आहारा राजसस्येष्टा दुःखशोकामयप्रदाः ||१७-९||`,
    hindiMeaning:
      "अत्यधिक कड़वे, खट्टे, नमकीन, गरम, तीखे, रूखे और जलन पैदा करने वाले भोजन राजसिक लोगों को प्रिय होते हैं और वे दुःख, शोक तथा रोग उत्पन्न करते हैं।",
    englishMeaning:
      "Foods that are excessively bitter, sour, salty, hot, pungent, dry, and burning are dear to the rajasic and produce pain, sorrow, and disease.",
    explanation:
      "राजसिक भोजन इंद्रियों को तीव्र उत्तेजना देता है और अत्यधिक सेवन शरीर तथा मन के लिए हानिकारक हो सकता है।"
  },

  {
    chapterNumber: 17,
    verseNumber: 10,
    sanskrit: `यातयामं गतरसं पूति पर्युषितं च यत् |
उच्छिष्टमपि चामेध्यं भोजनं तामसप्रियम् ||१७-१०||`,
    hindiMeaning:
      "जो भोजन बासी, रसहीन, दुर्गंधयुक्त, लंबे समय से रखा हुआ, जूठा या अशुद्ध होता है, वह तामसिक लोगों को प्रिय होता है।",
    englishMeaning:
      "Food that is stale, tasteless, putrid, decomposed, leftover, or impure is dear to those in tamas.",
    explanation:
      "तामसिक भोजन वह है जो शरीर और मन के लिए उचित एवं शुद्ध नहीं माना जाता।"
  },

  {
    chapterNumber: 17,
    verseNumber: 11,
    sanskrit: `अफलाकाङ्क्षिभिर्यज्ञो विधिदृष्टो य इज्यते |
यष्टव्यमेवेति मनः समाधाय स सात्त्विकः ||१७-११||`,
    hindiMeaning:
      "जो यज्ञ फल की इच्छा के बिना और शास्त्रविधि के अनुसार केवल कर्तव्य समझकर किया जाता है, वह सात्त्विक यज्ञ है।",
    englishMeaning:
      "That sacrifice which is performed according to scripture, without desire for its fruit and simply as a duty, is sattvic.",
    explanation:
      "सच्चा सात्त्विक कर्म परिणाम की लालसा से नहीं बल्कि कर्तव्य और श्रद्धा से किया जाता है।"
  },

  {
    chapterNumber: 17,
    verseNumber: 12,
    sanskrit: `अभिसन्धाय तु फलं दम्भार्थमपि चैव यत् |
इज्यते भरतश्रेष्ठ तं यज्ञं विद्धि राजसम् ||१७-१२||`,
    hindiMeaning:
      "हे भरतश्रेष्ठ! जो यज्ञ फल की इच्छा से या दिखावे के लिए किया जाता है, उसे राजसिक यज्ञ जानो।",
    englishMeaning:
      "O best of the Bharatas, know that sacrifice performed with desire for its fruits or for ostentation is rajasic.",
    explanation:
      "जब धार्मिक कर्म का उद्देश्य फल प्राप्त करना या दूसरों को प्रभावित करना हो जाता है, तो वह राजसिक कहलाता है।"
  },

  {
    chapterNumber: 17,
    verseNumber: 13,
    sanskrit: `विधिहीनमसृष्टान्नं मन्त्रहीनमदक्षिणम् |
श्रद्धाविरहितं यज्ञं तामसं परिचक्षते ||१७-१३||`,
    hindiMeaning:
      "जो यज्ञ शास्त्रविधि से रहित, अन्नदान से रहित, मंत्रों और श्रद्धा से रहित तथा दक्षिणा के बिना किया जाता है, वह तामसिक कहलाता है।",
    englishMeaning:
      "That sacrifice which is contrary to scriptural rules, without food distribution, sacred chants, faith, or proper offering, is called tamasic.",
    explanation:
      "श्रद्धा, विधि और उचित भावना के बिना किया गया धार्मिक कर्म केवल बाहरी क्रिया बनकर रह जाता है।"
  },

  {
    chapterNumber: 17,
    verseNumber: 14,
    sanskrit: `देवद्विजगुरुप्राज्ञपूजनं शौचमार्जवम् |
ब्रह्मचर्यमहिंसा च शारीरं तप उच्यते ||१७-१४||`,
    hindiMeaning:
      "देवताओं, ब्राह्मणों, गुरु और ज्ञानीजनों का सम्मान, शुद्धता, सरलता, ब्रह्मचर्य और अहिंसा शरीर का तप कहलाते हैं।",
    englishMeaning:
      "Worship of the gods, teachers, learned persons, purity, straightforwardness, self-control, and nonviolence are called austerity of the body.",
    explanation:
      "शरीर का तप केवल कठिन साधना नहीं बल्कि सम्मान, शुद्धता, संयम और अहिंसा जैसे आचरणों से भी जुड़ा है।"
  },
  {
  chapterNumber: 17,
  verseNumber: 15,
  sanskrit: `अनुद्वेगकरं वाक्यं सत्यं प्रियहितं च यत् |
स्वाध्यायाभ्यसनं चैव वाङ्मयं तप उच्यते ||१७-१५||`,
  hindiMeaning:
    "जो वाणी किसी को उद्विग्न न करे, सत्य, प्रिय और हितकारी हो तथा वेदों और शास्त्रों का नियमित अध्ययन किया जाए, वह वाणी का तप कहलाता है।",
  englishMeaning:
    "Speech that is truthful, pleasant, beneficial, and non-agitating, together with regular study of sacred texts, is called austerity of speech.",
  explanation:
    "वाणी का तप केवल सत्य बोलना नहीं बल्कि ऐसी वाणी बोलना है जो सत्य, मधुर, हितकारी और दूसरों को कष्ट न देने वाली हो।"
},

{
  chapterNumber: 17,
  verseNumber: 16,
  sanskrit: `मनःप्रसादः सौम्यत्वं मौनमात्मविनिग्रहः |
भावसंशुद्धिरित्येतत्तपो मानसमुच्यते ||१७-१६||`,
  hindiMeaning:
    "मन की प्रसन्नता, सरलता, मौन, आत्मसंयम और भावों की शुद्धता — ये सब मन का तप कहलाते हैं।",
  englishMeaning:
    "Serenity of mind, gentleness, silence, self-control, and purity of thought are called austerity of the mind.",
  explanation:
    "मन का तप अपने विचारों और भावनाओं को शांत, शुद्ध और नियंत्रित रखना है।"
},

{
  chapterNumber: 17,
  verseNumber: 17,
  sanskrit: `श्रद्धया परया तप्तं तपस्तत्त्रिविधं नरैः |
अफलाकाङ्क्षिभिर्युक्तैः सात्त्विकं परिचक्षते ||१७-१७||`,
  hindiMeaning:
    "जो तीन प्रकार का तप श्रेष्ठ श्रद्धा से और फल की इच्छा के बिना किया जाता है, उसे सात्त्विक तप कहा जाता है।",
  englishMeaning:
    "When these three kinds of austerity are performed with supreme faith and without desire for their fruits, they are called sattvic.",
  explanation:
    "सच्चा सात्त्विक तप श्रद्धा और आत्मशुद्धि के लिए किया जाता है, किसी व्यक्तिगत लाभ के लिए नहीं।"
},

{
  chapterNumber: 17,
  verseNumber: 18,
  sanskrit: `सत्कारमानपूजार्थं तपो दम्भेन चैव यत् |
क्रियते तदिह प्रोक्तं राजसं चलमध्रुवम् ||१७-१८||`,
  hindiMeaning:
    "जो तप सम्मान, प्रतिष्ठा और पूजा पाने के लिए या दिखावे के साथ किया जाता है, वह राजसिक तप कहलाता है और उसका फल स्थायी नहीं होता।",
  englishMeaning:
    "Austerity performed for gaining honor, respect, worship, or recognition, and done with ostentation, is called rajasic and is temporary.",
  explanation:
    "जब तपस्या का उद्देश्य आत्मशुद्धि के बजाय प्रसिद्धि और सम्मान प्राप्त करना हो, तो वह राजसिक हो जाती है।"
},

{
  chapterNumber: 17,
  verseNumber: 19,
  sanskrit: `मूढग्राहेणात्मनो यत्पीडया क्रियते तपः |
परस्योत्सादनार्थं वा तत्तामसमुदाहृतम् ||१७-१९||`,
  hindiMeaning:
    "जो तप मूर्खतापूर्ण हठ से स्वयं को कष्ट देकर या दूसरों को हानि पहुंचाने के उद्देश्य से किया जाता है, वह तामसिक तप कहलाता है।",
  englishMeaning:
    "Austerity performed out of foolish obstinacy, causing suffering to oneself or intending harm to others, is called tamasic.",
  explanation:
    "ऐसी तपस्या जिसमें विवेक का अभाव हो और स्वयं या दूसरों को कष्ट पहुंचाने की भावना हो, तामसिक मानी जाती है।"
},

{
  chapterNumber: 17,
  verseNumber: 20,
  sanskrit: `दातव्यमिति यद्दानं दीयतेऽनुपकारिणे |
देशे काले च पात्रे च तद्दानं सात्त्विकं स्मृतम् ||१७-२०||`,
  hindiMeaning:
    "जो दान केवल कर्तव्य समझकर उचित समय, स्थान और योग्य व्यक्ति को इस भावना से दिया जाता है कि बदले में कुछ नहीं चाहिए, वह सात्त्विक दान कहलाता है।",
  englishMeaning:
    "Charity given as a duty, without expectation of return, at the proper place and time to a deserving person, is considered sattvic.",
  explanation:
    "सात्त्विक दान निस्वार्थ होता है और उसमें किसी प्रकार के लाभ या बदले की अपेक्षा नहीं होती।"
},

{
  chapterNumber: 17,
  verseNumber: 21,
  sanskrit: `यत्तु प्रत्युपकारार्थं फलमुद्दिश्य वा पुनः |
दीयते च परिक्लिष्टं तद्दानं राजसं स्मृतम् ||१७-२१||`,
  hindiMeaning:
    "जो दान बदले में कुछ पाने की इच्छा से या फल की अपेक्षा से तथा अनिच्छा या कष्ट के साथ दिया जाता है, वह राजसिक दान कहलाता है।",
  englishMeaning:
    "Charity given with the expectation of something in return, with desire for its fruit, or reluctantly, is considered rajasic.",
  explanation:
    "राजसिक दान में किसी न किसी प्रकार का स्वार्थ, लाभ या बदले की भावना जुड़ी होती है।"
},

{
  chapterNumber: 17,
  verseNumber: 22,
  sanskrit: `अदेशकाले यद्दानमपात्रेभ्यश्च दीयते |
असत्कृतमवज्ञातं तत्तामसमुदाहृतम् ||१७-२२||`,
  hindiMeaning:
    "जो दान अनुचित समय और स्थान पर अयोग्य व्यक्ति को बिना सम्मान के या तिरस्कारपूर्वक दिया जाता है, वह तामसिक दान कहलाता है।",
  englishMeaning:
    "Charity given at an improper place or time, to an unworthy person, without respect or with contempt, is called tamasic.",
  explanation:
    "दान की भावना और पात्रता महत्वपूर्ण है। बिना विवेक और सम्मान के दिया गया दान तामसिक माना जाता है।"
},

{
  chapterNumber: 17,
  verseNumber: 23,
  sanskrit: `ॐ तत्सदिति निर्देशो ब्रह्मणस्त्रिविधः स्मृतः |
ब्राह्मणास्तेन वेदाश्च यज्ञाश्च विहिताः पुरा ||१७-२३||`,
  hindiMeaning:
    "ॐ, तत् और सत् — ये ब्रह्म के तीन प्रतीकात्मक निर्देश माने गए हैं। प्राचीन काल में इन्हीं के द्वारा ब्राह्मण, वेद और यज्ञ की व्यवस्था की गई।",
  englishMeaning:
    "Om, Tat, and Sat are remembered as the threefold designation of Brahman. By these, the Brahmanas, the Vedas, and sacrifices were established in ancient times.",
  explanation:
    "यह श्लोक 'ॐ तत् सत्' के आध्यात्मिक महत्व को बताता है और इन्हें परम सत्य से संबंधित मानता है।"
},

{
  chapterNumber: 17,
  verseNumber: 24,
  sanskrit: `तस्मादोमित्युदाहृत्य यज्ञदानतपःक्रियाः |
प्रवर्तन्ते विधानोक्ताः सततं ब्रह्मवादिनाम् ||१७-२४||`,
  hindiMeaning:
    "इसलिए ब्रह्म को मानने वाले लोग शास्त्रविधि के अनुसार यज्ञ, दान और तप के कार्यों का आरंभ 'ॐ' का उच्चारण करके करते हैं।",
  englishMeaning:
    "Therefore, those who follow the teachings of Brahman begin acts of sacrifice, charity, and austerity prescribed by scripture with the utterance of Om.",
  explanation:
    "ॐ का उच्चारण धार्मिक और आध्यात्मिक कर्मों को परम सत्य के प्रति समर्पित करने का प्रतीक है।"
},

{
  chapterNumber: 17,
  verseNumber: 25,
  sanskrit: `तदित्यनभिसन्धाय फलं यज्ञतपःक्रियाः |
दानक्रियाश्च विविधाः क्रियन्ते मोक्षकाङ्क्षिभिः ||१७-२५||`,
  hindiMeaning:
    "मोक्ष की इच्छा रखने वाले लोग फल की इच्छा किए बिना 'तत्' का स्मरण करके यज्ञ, तप और विभिन्न प्रकार के दान करते हैं।",
  englishMeaning:
    "Those seeking liberation perform various acts of sacrifice, austerity, and charity without seeking their fruits, remembering the word Tat.",
  explanation:
    "'तत्' का भाव कर्म के फल को अपने लिए न रखकर परम सत्य को समर्पित करने का संकेत देता है।"
},

{
  chapterNumber: 17,
  verseNumber: 26,
  sanskrit: `सद्भावे साधुभावे च सदित्येतत्प्रयुज्यते |
प्रशस्ते कर्मणि तथा सच्छब्दः पार्थ युज्यते ||१७-२६||`,
  hindiMeaning:
    "हे पार्थ! 'सत्' शब्द का प्रयोग सत्य और शुभ भाव के लिए तथा श्रेष्ठ और प्रशंसनीय कर्मों के लिए किया जाता है।",
  englishMeaning:
    "O Partha, the word Sat is used in the sense of existence and goodness, and it is also used for noble and praiseworthy actions.",
  explanation:
    "'सत्' सत्य, अच्छाई और श्रेष्ठ कर्मों का प्रतीक है।"
},

{
  chapterNumber: 17,
  verseNumber: 27,
  sanskrit: `यज्ञे तपसि दाने च स्थितिः सदिति चोच्यते |
कर्म चैव तदर्थीयं सदित्येवाभिधीयते ||१७-२७||`,
  hindiMeaning:
    "यज्ञ, तप और दान में दृढ़ता को भी 'सत्' कहा जाता है और परम सत्य के लिए किया गया कर्म भी 'सत्' कहलाता है।",
  englishMeaning:
    "Steadfastness in sacrifice, austerity, and charity is called Sat, and action performed for the sake of the Supreme is also called Sat.",
  explanation:
    "सत् केवल शब्द नहीं बल्कि श्रेष्ठ कर्मों में स्थिरता और उन्हें परम उद्देश्य के लिए समर्पित करने की भावना है।"
},

{
  chapterNumber: 17,
  verseNumber: 28,
  sanskrit: `अश्रद्धया हुतं दत्तं तपस्तप्तं कृतं च यत् |
असदित्युच्यते पार्थ न च तत्प्रेत्य नो इह ||१७-२८||`,
  hindiMeaning:
    "हे पार्थ! बिना श्रद्धा के किया गया यज्ञ, दान, तप या कोई भी कर्म 'असत्' कहलाता है। उसका न तो इस संसार में और न ही मृत्यु के बाद कोई वास्तविक फल होता है।",
  englishMeaning:
    "O Partha, whatever is offered, given, or performed as austerity or any other action without faith is called Asat. It has no value here or hereafter.",
  explanation:
    "अध्याय का अंतिम संदेश है कि किसी भी आध्यात्मिक या धार्मिक कर्म में श्रद्धा और सही भावना आवश्यक है। बिना श्रद्धा के किया गया कर्म अपना वास्तविक आध्यात्मिक महत्व खो देता है।"
}
];

const seedChapter17 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 17
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 17 verses 1-14 inserted successfully!`
    );

    console.log(
      `Total Chapter 17 shlokas inserted: ${shlokas.length}`
    );

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error(
      "Chapter 17 Seed Error:",
      error.message
    );

    await mongoose.disconnect();

    process.exit(1);
  }
};

seedChapter17();