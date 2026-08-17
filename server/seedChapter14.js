require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 14,
    verseNumber: 1,
    sanskrit: `श्रीभगवानुवाच |
परं भूयः प्रवक्ष्यामि ज्ञानानां ज्ञानमुत्तमम् |
यज्ज्ञात्वा मुनयः सर्वे परां सिद्धिमितो गताः ||१४-१||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — मैं तुम्हें फिर से वह परम ज्ञान बताऊंगा, जो सभी ज्ञानों में श्रेष्ठ है। इसे जानकर सभी मुनियों ने परम सिद्धि प्राप्त की है।",
    englishMeaning:
      "The Supreme Lord said: I shall again explain the supreme knowledge, the best of all knowledge, knowing which all sages have attained the highest perfection.",
    explanation:
      "भगवान अर्जुन को ऐसे सर्वोच्च ज्ञान का वर्णन करते हैं जो मनुष्य को परम सिद्धि और मुक्ति की ओर ले जाता है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 2,
    sanskrit: `इदं ज्ञानमुपाश्रित्य मम साधर्म्यमागताः |
सर्गेऽपि नोपजायन्ते प्रलये न व्यथन्ति च ||१४-२||`,
    hindiMeaning:
      "इस ज्ञान का आश्रय लेकर जो लोग मेरे स्वरूप को प्राप्त होते हैं, वे सृष्टि के समय पुनः जन्म नहीं लेते और प्रलय के समय भी विचलित नहीं होते।",
    englishMeaning:
      "Those who take refuge in this knowledge attain My nature. They are not born again at creation, nor are they disturbed at dissolution.",
    explanation:
      "आत्मज्ञान मनुष्य को जन्म और मृत्यु के चक्र से ऊपर उठाकर परम शांति प्रदान करता है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 3,
    sanskrit: `मम योनिर्महद् ब्रह्म तस्मिन्गर्भं दधाम्यहम् |
सम्भवः सर्वभूतानां ततो भवति भारत ||१४-३||`,
    hindiMeaning:
      "हे भारत! प्रकृति मेरी महान योनि है, जिसमें मैं चेतना का बीज स्थापित करता हूं। उसी से सभी प्राणियों की उत्पत्ति होती है।",
    englishMeaning:
      "The great material nature is My womb, and I place the seed of consciousness within it. From this comes the birth of all beings.",
    explanation:
      "भगवान बताते हैं कि समस्त जीवों की उत्पत्ति प्रकृति और दिव्य चेतना के संयोग से होती है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 4,
    sanskrit: `सर्वयोनिषु कौन्तेय मूर्तयः सम्भवन्ति याः |
तासां ब्रह्म महद्योनिरहं बीजप्रदः पिता ||१४-४||`,
    hindiMeaning:
      "हे कौन्तेय! सभी योनियों में जितने भी शरीरधारी जीव उत्पन्न होते हैं, उनकी मूल प्रकृति माता है और मैं बीज प्रदान करने वाला पिता हूं।",
    englishMeaning:
      "O son of Kunti, whatever forms are born in all species, material nature is their mother and I am the seed-giving father.",
    explanation:
      "भगवान स्वयं को सभी जीवों का आध्यात्मिक पिता बताते हैं और प्रकृति को उनकी माता के रूप में समझाते हैं।"
  },

  {
    chapterNumber: 14,
    verseNumber: 5,
    sanskrit: `सत्त्वं रजस्तम इति गुणाः प्रकृतिसम्भवाः |
निबध्नन्ति महाबाहो देहे देहिनमव्ययम् ||१४-५||`,
    hindiMeaning:
      "हे महाबाहो! सत्त्व, रज और तम — ये तीनों गुण प्रकृति से उत्पन्न होते हैं और अविनाशी आत्मा को शरीर से बांधते हैं।",
    englishMeaning:
      "O mighty-armed one, goodness, passion and ignorance are the three qualities born of material nature. They bind the imperishable soul to the body.",
    explanation:
      "प्रकृति के तीन गुण जीवात्मा को संसार के अनुभव और कर्मों से बांधकर रखते हैं।"
  },

  {
    chapterNumber: 14,
    verseNumber: 6,
    sanskrit: `तत्र सत्त्वं निर्मलत्वात्प्रकाशकमनामयम् |
सुखसङ्गेन बध्नाति ज्ञानसङ्गेन चानघ ||१४-६||`,
    hindiMeaning:
      "हे निष्पाप अर्जुन! सत्त्वगुण निर्मल होने के कारण प्रकाश देने वाला और रोगरहित है, लेकिन यह सुख और ज्ञान की आसक्ति के द्वारा जीव को बांधता है।",
    englishMeaning:
      "O sinless one, the mode of goodness is pure and illuminating, yet it binds the soul through attachment to happiness and knowledge.",
    explanation:
      "सत्त्वगुण ज्ञान और शांति देता है, फिर भी उसके सुख और ज्ञान की आसक्ति जीव को संसार से पूरी तरह मुक्त नहीं होने देती।"
  },

  {
    chapterNumber: 14,
    verseNumber: 7,
    sanskrit: `रजो रागात्मकं विद्धि तृष्णासङ्गसमुद्भवम् |
तन्निबध्नाति कौन्तेय कर्मसङ्गेन देहिनम् ||१४-७||`,
    hindiMeaning:
      "हे कौन्तेय! रजोगुण को इच्छाओं और आसक्ति से उत्पन्न जानो। यह जीव को कर्मों के फल की आसक्ति के द्वारा बांधता है।",
    englishMeaning:
      "Know the mode of passion to arise from desire and attachment. It binds the embodied soul through attachment to the fruits of action.",
    explanation:
      "रजोगुण मनुष्य में इच्छा, महत्वाकांक्षा और कर्म के फल की लालसा को बढ़ाता है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 8,
    sanskrit: `तमस्त्वज्ञानजं विद्धि मोहनं सर्वदेहिनाम् |
प्रमादालस्यनिद्राभिस्तन्निबध्नाति भारत ||१४-८||`,
    hindiMeaning:
      "हे भारत! तमोगुण अज्ञान से उत्पन्न होता है और सभी प्राणियों को मोह में डालता है। यह आलस्य, प्रमाद और निद्रा के द्वारा बांधता है।",
    englishMeaning:
      "Know the mode of ignorance to be born of darkness and delusion. It binds all embodied beings through negligence, laziness and sleep.",
    explanation:
      "तमोगुण अज्ञान, आलस्य और निष्क्रियता को बढ़ाकर मनुष्य को उसके वास्तविक स्वरूप से दूर करता है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 9,
    sanskrit: `सत्त्वं सुखे सञ्जयति रजः कर्मणि भारत |
ज्ञानमावृत्य तु तमः प्रमादे सञ्जयत्युत ||१४-९||`,
    hindiMeaning:
      "हे भारत! सत्त्वगुण जीव को सुख से जोड़ता है, रजोगुण कर्मों से और तमोगुण ज्ञान को ढककर प्रमाद से जोड़ता है।",
    englishMeaning:
      "O Bharata, goodness binds one to happiness, passion to action, while ignorance covers knowledge and binds one to negligence.",
    explanation:
      "तीनों गुण मनुष्य के व्यवहार को अलग-अलग प्रकार से प्रभावित करते हैं।"
  },

  {
    chapterNumber: 14,
    verseNumber: 10,
    sanskrit: `रजस्तमश्चाभिभूय सत्त्वं भवति भारत |
रजः सत्त्वं तमश्चैव तमः सत्त्वं रजस्तथा ||१४-१०||`,
    hindiMeaning:
      "हे भारत! कभी सत्त्वगुण रज और तम को दबाकर प्रमुख होता है, कभी रजोगुण सत्त्व और तम को और कभी तमोगुण सत्त्व और रज को दबाकर प्रमुख होता है।",
    englishMeaning:
      "O Bharata, sometimes goodness prevails over passion and ignorance, sometimes passion prevails over goodness and ignorance, and sometimes ignorance prevails over goodness and passion.",
    explanation:
      "मनुष्य के जीवन में तीनों गुण निरंतर एक-दूसरे पर प्रभाव डालते रहते हैं।"
  },

  {
    chapterNumber: 14,
    verseNumber: 11,
    sanskrit: `सर्वद्वारेषु देहेऽस्मिन्प्रकाश उपजायते |
ज्ञानं यदा तदा विद्याद्विवृद्धं सत्त्वमित्युत ||१४-११||`,
    hindiMeaning:
      "जब शरीर के सभी द्वारों में ज्ञान का प्रकाश उत्पन्न होता है, तब समझना चाहिए कि सत्त्वगुण की वृद्धि हुई है।",
    englishMeaning:
      "When knowledge and illumination shine through all the gates of the body, one should know that the mode of goodness has increased.",
    explanation:
      "ज्ञान, स्पष्टता और विवेक का बढ़ना सत्त्वगुण की प्रधानता का संकेत है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 12,
    sanskrit: `लोभः प्रवृत्तिरारम्भः कर्मणामशमः स्पृहा |
रजस्येतानि जायन्ते विवृद्धे भरतर्षभ ||१४-१२||`,
    hindiMeaning:
      "हे भरतश्रेष्ठ! जब रजोगुण बढ़ता है तब लोभ, अत्यधिक कर्म करने की प्रवृत्ति, अशांति और इच्छाएं उत्पन्न होती हैं।",
    englishMeaning:
      "O best of the Bharatas, when passion increases, greed, restless activity, undertaking of actions and longing arise.",
    explanation:
      "रजोगुण की वृद्धि मनुष्य में अधिक पाने और लगातार कर्म करते रहने की बेचैनी पैदा करती है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 13,
    sanskrit: `अप्रकाशोऽप्रवृत्तिश्च प्रमादो मोह एव च |
तमस्येतानि जायन्ते विवृद्धे कुरुनन्दन ||१४-१३||`,
    hindiMeaning:
      "हे कुरुनन्दन! जब तमोगुण बढ़ता है तब अज्ञान, निष्क्रियता, प्रमाद और मोह उत्पन्न होते हैं।",
    englishMeaning:
      "O joy of the Kurus, when ignorance increases, darkness, inactivity, negligence and delusion arise.",
    explanation:
      "तमोगुण की वृद्धि मनुष्य की बुद्धि और कर्म करने की क्षमता को कमजोर करती है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 14,
    sanskrit: `यदा सत्त्वे प्रवृद्धे तु प्रलयं याति देहभृत् |
तदोत्तमविदां लोकानमलान्प्रतिपद्यते ||१४-१४||`,
    hindiMeaning:
      "जब सत्त्वगुण की वृद्धि के समय शरीरधारी जीव शरीर त्यागता है, तब वह निर्मल और श्रेष्ठ लोकों को प्राप्त होता है।",
    englishMeaning:
      "When one dies while goodness predominates, one attains the pure worlds of those who know the highest reality.",
    explanation:
      "सत्त्वगुण की प्रधानता व्यक्ति को उच्च और शुद्ध अवस्थाओं की ओर ले जाती है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 15,
    sanskrit: `रजसि प्रलयं गत्वा कर्मसङ्गिषु जायते |
तथा प्रलीनस्तमसि मूढयोनिषु जायते ||१४-१५||`,
    hindiMeaning:
      "जो व्यक्ति रजोगुण की अवस्था में मृत्यु को प्राप्त होता है, वह कर्मों में आसक्त लोगों के बीच जन्म लेता है और तमोगुण में मरने वाला मूढ़ योनियों में जन्म लेता है।",
    englishMeaning:
      "Those who die in the mode of passion are born among those attached to action, while those who die in ignorance are born in deluded forms of life.",
    explanation:
      "मृत्यु के समय प्रमुख गुण आगे के जन्म की दिशा को प्रभावित करता है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 16,
    sanskrit: `कर्मणः सुकृतस्याहुः सात्त्विकं निर्मलं फलम् |
रजसस्तु फलं दुःखमज्ञानं तमसः फलम् ||१४-१६||`,
    hindiMeaning:
      "सात्त्विक कर्म का फल निर्मल और शुद्ध होता है, राजसिक कर्म का फल दुख और तामसिक कर्म का फल अज्ञान बताया गया है।",
    englishMeaning:
      "The result of righteous action is pure and sattvic; the result of passion is suffering, while the result of ignorance is darkness.",
    explanation:
      "कर्म के पीछे मौजूद गुण उसके फल और व्यक्ति की मानसिक अवस्था को प्रभावित करता है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 17,
    sanskrit: `सत्त्वात्सञ्जायते ज्ञानं रजसो लोभ एव च |
प्रमादमोहौ तमसो भवतोऽज्ञानमेव च ||१४-१७||`,
    hindiMeaning:
      "सत्त्वगुण से ज्ञान उत्पन्न होता है, रजोगुण से लोभ और तमोगुण से प्रमाद, मोह तथा अज्ञान उत्पन्न होते हैं।",
    englishMeaning:
      "From goodness comes knowledge; from passion arises greed; and from ignorance arise negligence, delusion and darkness.",
    explanation:
      "तीनों गुणों के कारण उत्पन्न मानसिक प्रवृत्तियां अलग-अलग होती हैं।"
  },

  {
    chapterNumber: 14,
    verseNumber: 18,
    sanskrit: `ऊर्ध्वं गच्छन्ति सत्त्वस्था मध्ये तिष्ठन्ति राजसाः |
जघन्यगुणवृत्तिस्था अधो गच्छन्ति तामसाः ||१४-१८||`,
    hindiMeaning:
      "सत्त्वगुण में स्थित लोग उच्च लोकों को जाते हैं, राजसिक लोग मध्य अवस्था में रहते हैं और तामसिक लोग निम्न अवस्थाओं को प्राप्त होते हैं।",
    englishMeaning:
      "Those situated in goodness rise upward; those in passion remain in the middle; and those established in ignorance go downward.",
    explanation:
      "जीवन में प्रमुख गुण व्यक्ति की चेतना और उसके आध्यात्मिक विकास की दिशा निर्धारित करता है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 19,
    sanskrit: `नान्यं गुणेभ्यः कर्तारं यदा द्रष्टानुपश्यति |
गुणेभ्यश्च परं वेत्ति मद्भावं सोऽधिगच्छति ||१४-१९||`,
    hindiMeaning:
      "जब ज्ञानी यह देखता है कि तीनों गुणों के अतिरिक्त कोई अन्य कर्ता नहीं है और वह इन गुणों से परे परम तत्व को जानता है, तब वह मेरे स्वरूप को प्राप्त होता है।",
    englishMeaning:
      "When the seer understands that the three modes are the only performers of action and knows the Supreme beyond them, he attains My nature.",
    explanation:
      "गुणों के प्रभाव को समझकर उनसे ऊपर उठना आत्मज्ञान और मुक्ति की दिशा में महत्वपूर्ण कदम है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 20,
    sanskrit: `गुणानेतानतीत्य त्रीन्देही देहसमुद्भवान् |
जन्ममृत्युजरादुःखैर्विमुक्तोऽमृतमश्नुते ||१४-२०||`,
    hindiMeaning:
      "जब जीव इन तीनों गुणों से ऊपर उठ जाता है, जो शरीर की उत्पत्ति के कारण हैं, तब वह जन्म, मृत्यु, वृद्धावस्था और दुखों से मुक्त होकर अमरत्व प्राप्त करता है।",
    englishMeaning:
      "Having transcended these three modes born of the body, the embodied soul becomes free from birth, death, old age and suffering and attains immortality.",
    explanation:
      "तीनों गुणों से परे उठना जन्म-मृत्यु के चक्र से मुक्ति की ओर ले जाता है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 21,
    sanskrit: `अर्जुन उवाच |
कैर्लिङ्गैस्त्रीन्गुणानेतानतीतो भवति प्रभो |
किमाचारः कथं चैतांस्त्रीन्गुणानतिवर्तते ||१४-२१||`,
    hindiMeaning:
      "अर्जुन ने पूछा — हे प्रभो! इन तीनों गुणों से परे गए व्यक्ति की क्या पहचान है? उसका आचरण कैसा होता है और वह इन तीनों गुणों से किस प्रकार ऊपर उठता है?",
    englishMeaning:
      "Arjuna said: What are the characteristics of one who has transcended the three modes? How does such a person behave, and how does one transcend these modes?",
    explanation:
      "अर्जुन अब उस व्यक्ति के लक्षण पूछते हैं जो तीनों गुणों से ऊपर उठ चुका है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 22,
    sanskrit: `श्रीभगवानुवाच |
प्रकाशं च प्रवृत्तिं च मोहमेव च पाण्डव |
न द्वेष्टि सम्प्रवृत्तानि न निवृत्तानि काङ्क्षति ||१४-२२||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — हे पाण्डव! जो व्यक्ति प्रकाश, कर्म की प्रवृत्ति और मोह के उत्पन्न होने पर उनसे द्वेष नहीं करता और उनके समाप्त होने की इच्छा भी नहीं करता, वह गुणों से परे है।",
    englishMeaning:
      "The Supreme Lord said: O Pandava, one who neither hates illumination, activity or delusion when they arise nor longs for them when they disappear has transcended the modes.",
    explanation:
      "गुणातीत व्यक्ति सुखद या दुखद मानसिक अवस्थाओं से अत्यधिक आसक्त या विरोधी नहीं होता।"
  },

  {
    chapterNumber: 14,
    verseNumber: 23,
    sanskrit: `उदासीनवदासीनो गुणैर्यो न विचाल्यते |
गुणा वर्तन्त इत्येवं योऽवतिष्ठति नेङ्गते ||१४-२३||`,
    hindiMeaning:
      "जो व्यक्ति उदासीन की तरह स्थित रहता है और गुणों से विचलित नहीं होता तथा यह जानता है कि गुण ही कार्य कर रहे हैं, वह स्थिर रहता है।",
    englishMeaning:
      "One who sits like an indifferent observer, is not disturbed by the modes, and understands that the modes alone are acting remains steady.",
    explanation:
      "गुणातीत व्यक्ति अपने भीतर होने वाली प्रवृत्तियों को साक्षी भाव से देखता है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 24,
    sanskrit: `समदुःखसुखः स्वस्थः समलोष्टाश्मकाञ्चनः |
तुल्यप्रियाप्रियो धीरस्तुल्यनिन्दात्मसंस्तुतिः ||१४-२४||`,
    hindiMeaning:
      "जो सुख और दुख में समान रहता है, अपने स्वरूप में स्थित रहता है, मिट्टी, पत्थर और सोने को समान देखता है तथा प्रिय-अप्रिय और निंदा-स्तुति में समान रहता है, वह गुणातीत है।",
    englishMeaning:
      "One who is equal in pleasure and pain, established in the Self, regards a lump of earth, stone and gold alike, and remains equal toward the pleasant and unpleasant, praise and blame, is beyond the modes.",
    explanation:
      "आत्मज्ञानी व्यक्ति बाहरी परिस्थितियों और सम्मान-असम्मान से प्रभावित नहीं होता।"
  },

  {
    chapterNumber: 14,
    verseNumber: 25,
    sanskrit: `मानापमानयोस्तुल्यस्तुल्यो मित्रारिपक्षयोः |
सर्वारम्भपरित्यागी गुणातीतः स उच्यते ||१४-२५||`,
    hindiMeaning:
      "जो मान और अपमान में समान रहता है, मित्र और शत्रु को समान दृष्टि से देखता है तथा सभी स्वार्थपूर्ण आरंभों का त्याग कर देता है, उसे गुणातीत कहा जाता है।",
    englishMeaning:
      "One who is equal in honor and dishonor, equal toward friend and enemy, and who has abandoned all selfish endeavors is said to have transcended the modes.",
    explanation:
      "गुणातीत व्यक्ति द्वंद्वों से ऊपर उठकर समभाव और निष्काम भाव में स्थित रहता है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 26,
    sanskrit: `मां च योऽव्यभिचारेण भक्तियोगेन सेवते |
स गुणान्समतीत्यैतान्ब्रह्मभूयाय कल्पते ||१४-२६||`,
    hindiMeaning:
      "जो व्यक्ति अविचल भक्ति योग के द्वारा मेरी सेवा करता है, वह इन तीनों गुणों को पार करके ब्रह्मभाव को प्राप्त होने योग्य बन जाता है।",
    englishMeaning:
      "One who serves Me with unwavering devotion transcends these three modes and becomes qualified to attain Brahman.",
    explanation:
      "भगवान बताते हैं कि निष्काम और अडिग भक्ति तीनों गुणों से ऊपर उठने का प्रभावी मार्ग है।"
  },

  {
    chapterNumber: 14,
    verseNumber: 27,
    sanskrit: `ब्रह्मणो हि प्रतिष्ठाहममृतस्याव्ययस्य च |
शाश्वतस्य च धर्मस्य सुखस्यैकान्तिकस्य च ||१४-२७||`,
    hindiMeaning:
      "क्योंकि मैं ही उस अविनाशी ब्रह्म, अमृत स्वरूप, शाश्वत धर्म और परम सुख का आधार हूं।",
    englishMeaning:
      "For I am the foundation of the imperishable Brahman, the immortal, eternal dharma and the ultimate happiness.",
    explanation:
      "अध्याय के अंत में भगवान बताते हैं कि परम ब्रह्म, शाश्वत धर्म और परम आनंद का आधार स्वयं भगवान हैं।"
  }
];

const seedChapter14 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 14
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 14 inserted successfully! ${shlokas.length} shlokas added.`
    );

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error(
      "Chapter 14 Seed Error:",
      error.message
    );

    await mongoose.disconnect();

    process.exit(1);
  }
};

seedChapter14();