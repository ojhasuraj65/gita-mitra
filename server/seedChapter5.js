require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 5,
    verseNumber: 1,
    sanskrit: `अर्जुन उवाच |
संन्यासं कर्मणां कृष्ण पुनर्योगं च शंससि |
यच्छ्रेय एतयोरेकं तन्मे ब्रूहि सुनिश्चितम् ||५-१||`,
    hindiMeaning:
      "अर्जुन ने कहा — हे कृष्ण! आप एक ओर कर्मों के त्याग की और दूसरी ओर कर्मयोग की प्रशंसा करते हैं। इन दोनों में जो मेरे लिए निश्चित रूप से श्रेष्ठ है, उसे बताइए।",
    englishMeaning:
      "Arjuna said: O Krishna, You praise renunciation of actions and also Karma Yoga. Please tell me decisively which of the two is better for me.",
    explanation:
      "अर्जुन कर्मसंन्यास और कर्मयोग के बीच का अंतर समझना चाहते हैं।",
  },

  {
    chapterNumber: 5,
    verseNumber: 2,
    sanskrit: `श्रीभगवानुवाच |
संन्यासः कर्मयोगश्च निःश्रेयसकरावुभौ |
तयोस्तु कर्मसंन्यासात्कर्मयोगो विशिष्यते ||५-२||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — कर्मों का त्याग और कर्मयोग दोनों ही कल्याणकारी हैं, लेकिन कर्मों के त्याग की अपेक्षा कर्मयोग श्रेष्ठ है।",
    englishMeaning:
      "The Supreme Lord said: Both renunciation of action and Karma Yoga lead to liberation, but Karma Yoga is superior to renunciation of action.",
    explanation:
      "भगवान बताते हैं कि कर्मों को छोड़ने के बजाय उन्हें निष्काम भाव से करना अधिक उचित है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 3,
    sanskrit: `ज्ञेयः स नित्यसंन्यासी यो न द्वेष्टि न काङ्क्षति |
निर्द्वन्द्वो हि महाबाहो सुखं बन्धात्प्रमुच्यते ||५-३||`,
    hindiMeaning:
      "जो न किसी से द्वेष करता है और न किसी वस्तु की इच्छा करता है, वही वास्तविक संन्यासी है। ऐसा व्यक्ति द्वंद्वों से मुक्त होकर आसानी से बंधन से मुक्त हो जाता है।",
    englishMeaning:
      "One who neither hates nor desires anything is known as a true renunciant. Being free from dualities, such a person easily becomes liberated from bondage.",
    explanation:
      "सच्चा त्याग बाहरी वस्तुओं को छोड़ना नहीं बल्कि इच्छा और द्वेष से मुक्त होना है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 4,
    sanskrit: `सांख्ययोगौ पृथग्बालाः प्रवदन्ति न पण्डिताः |
एकमप्यास्थितः सम्यगुभयोर्विन्दते फलम् ||५-४||`,
    hindiMeaning:
      "अज्ञानी लोग ज्ञानयोग और कर्मयोग को अलग-अलग मानते हैं, ज्ञानी ऐसा नहीं मानते। इनमें से किसी एक का भी ठीक प्रकार से पालन करने वाला दोनों का फल प्राप्त करता है।",
    englishMeaning:
      "Only the ignorant say that Sankhya and Karma Yoga are different. The wise understand that one who properly follows either path attains the results of both.",
    explanation:
      "ज्ञानयोग और कर्मयोग का अंतिम उद्देश्य आत्मज्ञान और मुक्ति ही है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 5,
    sanskrit: `यत्सांख्यैः प्राप्यते स्थानं तद्योगैरपि गम्यते |
एकं सांख्यं च योगं च यः पश्यति स पश्यति ||५-५||`,
    hindiMeaning:
      "जो लक्ष्य ज्ञानयोगियों को प्राप्त होता है, वही कर्मयोगियों को भी प्राप्त होता है। जो सांख्य और योग को एक ही देखता है, वही वास्तव में देखता है।",
    englishMeaning:
      "The goal attained by the followers of Sankhya is also attained by the followers of Karma Yoga. One who sees Sankhya and Yoga as one truly sees.",
    explanation:
      "दोनों मार्ग अलग दिखाई दे सकते हैं, लेकिन उनका अंतिम लक्ष्य एक ही है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 6,
    sanskrit: `संन्यासस्तु महाबाहो दुःखमाप्तुमयोगतः |
योगयुक्तो मुनिर्ब्रह्म नचिरेणाधिगच्छति ||५-६||`,
    hindiMeaning:
      "हे महाबाहो! योग के बिना संन्यास प्राप्त करना कठिन है। कर्मयोग में स्थित मुनि शीघ्र ही ब्रह्म को प्राप्त करता है।",
    englishMeaning:
      "O mighty-armed Arjuna, renunciation is difficult to attain without Karma Yoga. A sage who is devoted to Karma Yoga quickly attains Brahman.",
    explanation:
      "कर्मयोग मन को शुद्ध करता है और व्यक्ति को आध्यात्मिक ज्ञान के लिए योग्य बनाता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 7,
    sanskrit: `योगयुक्तो विशुद्धात्मा विजितात्मा जितेन्द्रियः |
सर्वभूतात्मभूतात्मा कुर्वन्नपि न लिप्यते ||५-७||`,
    hindiMeaning:
      "जो कर्मयोग में स्थित, शुद्ध मन वाला, अपने मन और इंद्रियों को जीत चुका है तथा सभी प्राणियों में अपने आत्मस्वरूप को देखता है, वह कर्म करते हुए भी कर्मों से बंधता नहीं।",
    englishMeaning:
      "One who is devoted to Karma Yoga, pure in mind, master of the self and senses, and sees the Self in all beings is not bound by actions even while performing them.",
    explanation:
      "निष्काम कर्म करने वाला व्यक्ति कर्म करते हुए भी उसके बंधन में नहीं आता।",
  },

  {
    chapterNumber: 5,
    verseNumber: 8,
    sanskrit: `नैव किञ्चित्करोमीति युक्तो मन्येत तत्त्ववित् |
पश्यञ्शृण्वन्स्पृशञ्जिघ्रन्नश्नन्गच्छन्स्वपञ्श्वसन् ||५-८||`,
    hindiMeaning:
      "तत्त्व को जानने वाला योगी देखता, सुनता, स्पर्श करता, सूंघता, खाता, चलता, सोता और सांस लेता हुआ भी यह समझता है कि वह स्वयं कुछ नहीं कर रहा।",
    englishMeaning:
      "The knower of truth thinks, 'I do nothing at all,' while seeing, hearing, touching, smelling, eating, walking, sleeping and breathing.",
    explanation:
      "ज्ञानी व्यक्ति समझता है कि शरीर और इंद्रियां अपने स्वभाव के अनुसार कार्य करती हैं।",
  },

  {
    chapterNumber: 5,
    verseNumber: 9,
    sanskrit: `प्रलपन्विसृजन्गृह्णन्नुन्मिषन्निमिषन्नपि |
इन्द्रियाणीन्द्रियार्थेषु वर्तन्त इति धारयन् ||५-९||`,
    hindiMeaning:
      "बोलते हुए, त्यागते हुए, ग्रहण करते हुए, आंखें खोलते और बंद करते हुए भी ज्ञानी यह समझता है कि इंद्रियां अपने विषयों में ही कार्य कर रही हैं।",
    englishMeaning:
      "While speaking, releasing, grasping, opening and closing the eyes, the knower understands that the senses are simply moving among their objects.",
    explanation:
      "ज्ञानी व्यक्ति स्वयं को इंद्रियों की गतिविधियों से अलग समझता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 10,
    sanskrit: `ब्रह्मण्याधाय कर्माणि सङ्गं त्यक्त्वा करोति यः |
लिप्यते न स पापेन पद्मपत्रमिवाम्भसा ||५-१०||`,
    hindiMeaning:
      "जो व्यक्ति अपने सभी कर्मों को परमात्मा को समर्पित करके और आसक्ति छोड़कर करता है, वह पाप से उसी प्रकार प्रभावित नहीं होता जैसे जल कमल के पत्ते को प्रभावित नहीं करता।",
    englishMeaning:
      "One who performs actions by dedicating them to Brahman and abandoning attachment is not tainted by sin, just as a lotus leaf is untouched by water.",
    explanation:
      "कर्मों को ईश्वर को समर्पित करके और फल की आसक्ति छोड़कर करने से व्यक्ति कर्मबंधन से मुक्त रहता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 11,
    sanskrit: `कायेन मनसा बुद्ध्या केवलैरिन्द्रियैरपि |
योगिनः कर्म कुर्वन्ति सङ्गं त्यक्त्वात्मशुद्धये ||५-११||`,
    hindiMeaning:
      "योगी शरीर, मन, बुद्धि और इंद्रियों से आसक्ति त्यागकर केवल आत्मशुद्धि के लिए कर्म करते हैं।",
    englishMeaning:
      "Yogis perform actions with the body, mind, intellect and senses, abandoning attachment, for the purification of the self.",
    explanation:
      "निष्काम कर्म का उद्देश्य व्यक्तिगत लाभ नहीं बल्कि अंतःकरण की शुद्धि है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 12,
    sanskrit: `युक्तः कर्मफलं त्यक्त्वा शान्तिमाप्नोति नैष्ठिकीम् |
अयुक्तः कामकारेण फले सक्तो निबध्यते ||५-१२||`,
    hindiMeaning:
      "कर्मयोगी कर्मों के फल का त्याग करके स्थायी शांति प्राप्त करता है। लेकिन जो व्यक्ति फल की इच्छा से कर्म करता है, वह कर्मों में बंध जाता है।",
    englishMeaning:
      "The disciplined person attains lasting peace by renouncing the fruits of action, while the undisciplined person becomes bound by attachment to the results.",
    explanation:
      "कर्म के परिणाम की चिंता छोड़कर कर्तव्य करना मन को शांति प्रदान करता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 13,
    sanskrit: `सर्वकर्माणि मनसा संन्यस्यास्ते सुखं वशी |
नवद्वारे पुरे देही नैव कुर्वन्न कारयन् ||५-१३||`,
    hindiMeaning:
      "जिसने मन से सभी कर्मों का त्याग कर दिया है और जिसने स्वयं को नियंत्रित किया है, वह नौ द्वार वाले शरीर में रहते हुए सुखपूर्वक रहता है और स्वयं कुछ नहीं करता।",
    englishMeaning:
      "The self-controlled person, having mentally renounced all actions, dwells happily in the city of nine gates, neither acting nor causing action.",
    explanation:
      "शरीर को नौ द्वारों वाला नगर कहा गया है और आत्मा को उसका निवासी।",
  },

  {
    chapterNumber: 5,
    verseNumber: 14,
    sanskrit: `न कर्तृत्वं न कर्माणि लोकस्य सृजति प्रभुः |
न कर्मफलसंयोगं स्वभावस्तु प्रवर्तते ||५-१४||`,
    hindiMeaning:
      "परमात्मा न तो मनुष्यों में कर्तापन पैदा करते हैं, न कर्म और न ही कर्मफल का संबंध बनाते हैं। यह सब प्रकृति के स्वभाव से होता है।",
    englishMeaning:
      "The Supreme Lord does not create the sense of doership, actions or the connection between actions and their results. Nature performs these functions.",
    explanation:
      "प्रकृति के गुणों के कारण कर्म होते हैं, लेकिन अज्ञान के कारण मनुष्य स्वयं को कर्ता मान लेता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 15,
    sanskrit: `नादत्ते कस्यचित्पापं न चैव सुकृतं विभुः |
अज्ञानेनावृतं ज्ञानं तेन मुह्यन्ति जन्तवः ||५-१५||`,
    hindiMeaning:
      "परमात्मा किसी के पाप या पुण्य को ग्रहण नहीं करते। अज्ञान के कारण ज्ञान ढका हुआ है और इसी कारण जीव मोह में पड़ते हैं।",
    englishMeaning:
      "The Supreme Lord accepts neither the sins nor the virtues of anyone. Knowledge is covered by ignorance, and therefore living beings become deluded.",
    explanation:
      "अज्ञान ही जीव को वास्तविक आत्मस्वरूप से दूर रखता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 16,
    sanskrit: `ज्ञानेन तु तदज्ञानं येषां नाशितमात्मनः |
तेषामादित्यवज्ज्ञानं प्रकाशयति तत्परम् ||५-१६||`,
    hindiMeaning:
      "जिनका अज्ञान आत्मज्ञान से नष्ट हो गया है, उनके लिए वह ज्ञान सूर्य के समान परम सत्य को प्रकाशित कर देता है।",
    englishMeaning:
      "For those whose ignorance has been destroyed by knowledge of the Self, that knowledge illuminates the Supreme like the sun.",
    explanation:
      "आत्मज्ञान अज्ञान के अंधकार को उसी प्रकार दूर करता है जैसे सूर्य अंधकार को दूर करता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 17,
    sanskrit: `तद्बुद्धयस्तदात्मानस्तन्निष्ठास्तत्परायणाः |
गच्छन्त्यपुनरावृत्तिं ज्ञाननिर्धूतकल्मषाः ||५-१७||`,
    hindiMeaning:
      "जिनकी बुद्धि परमात्मा में स्थित है, जिनका मन उसी में लगा है और जो उसी को अपना सर्वोच्च लक्ष्य मानते हैं, वे ज्ञान द्वारा पापों से मुक्त होकर पुनर्जन्म से रहित अवस्था को प्राप्त होते हैं।",
    englishMeaning:
      "Those whose intellect, mind and faith are fixed in the Supreme, and who take refuge in Him, attain freedom from rebirth through knowledge.",
    explanation:
      "परमात्मा में स्थिर बुद्धि और ज्ञान मनुष्य को जन्म-मरण के चक्र से मुक्त करते हैं।",
  },

  {
    chapterNumber: 5,
    verseNumber: 18,
    sanskrit: `विद्याविनयसम्पन्ने ब्राह्मणे गवि हस्तिनि |
शुनि चैव श्वपाके च पण्डिताः समदर्शिनः ||५-१८||`,
    hindiMeaning:
      "ज्ञानी व्यक्ति विद्या और विनय से संपन्न ब्राह्मण, गाय, हाथी, कुत्ते और चांडाल में समान आत्मा को देखते हैं।",
    englishMeaning:
      "The wise see with equal vision a learned and humble Brahmana, a cow, an elephant, a dog and an outcast.",
    explanation:
      "सच्चा ज्ञान सभी जीवों में समान आत्मतत्व को देखने की दृष्टि प्रदान करता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 19,
    sanskrit: `इहैव तैर्जितः सर्गो येषां साम्ये स्थितं मनः |
निर्दोषं हि समं ब्रह्म तस्माद्ब्रह्मणि ते स्थिताः ||५-१९||`,
    hindiMeaning:
      "जिनका मन समभाव में स्थित है, उन्होंने इसी जीवन में संसार को जीत लिया है। क्योंकि ब्रह्म निष्पक्ष और समान है, इसलिए वे ब्रह्म में स्थित रहते हैं।",
    englishMeaning:
      "Those whose minds are established in equality have conquered worldly existence in this very life. Since Brahman is impartial and equal, they remain established in Brahman.",
    explanation:
      "समभाव और आत्मज्ञान मनुष्य को संसार के बंधनों से ऊपर उठाते हैं।",
  },

  {
    chapterNumber: 5,
    verseNumber: 20,
    sanskrit: `न प्रहृष्येत्प्रियं प्राप्य नोद्विजेत्प्राप्य चाप्रियम् |
स्थिरबुद्धिरसम्मूढो ब्रह्मविद् ब्रह्मणि स्थितः ||५-२०||`,
    hindiMeaning:
      "जो व्यक्ति प्रिय वस्तु प्राप्त होने पर अत्यधिक प्रसन्न नहीं होता और अप्रिय प्राप्त होने पर विचलित नहीं होता, उसकी बुद्धि स्थिर है और वह ब्रह्म को जानकर ब्रह्म में स्थित है।",
    englishMeaning:
      "One who neither rejoices upon obtaining what is pleasant nor becomes disturbed by what is unpleasant, whose intelligence is steady and free from delusion, is established in Brahman.",
    explanation:
      "स्थिर बुद्धि वाला व्यक्ति सुख और दुख दोनों में समान रहता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 21,
    sanskrit: `बाह्यस्पर्शेष्वसक्तात्मा विन्दत्यात्मनि यत्सुखम् |
स ब्रह्मयोगयुक्तात्मा सुखमक्षयमश्नुते ||५-२१||`,
    hindiMeaning:
      "जो व्यक्ति बाहरी विषयों में आसक्त नहीं होता, वह अपने भीतर के आत्मस्वरूप में सुख प्राप्त करता है और ब्रह्मयोग में स्थित होकर अक्षय सुख प्राप्त करता है।",
    englishMeaning:
      "One who is not attached to external pleasures finds happiness within the Self and, united with Brahman, experiences imperishable bliss.",
    explanation:
      "स्थायी सुख बाहरी वस्तुओं से नहीं बल्कि आत्मिक अनुभव से प्राप्त होता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 22,
    sanskrit: `ये हि संस्पर्शजा भोगा दुःखयोनय एव ते |
आद्यन्तवन्तः कौन्तेय न तेषु रमते बुधः ||५-२२||`,
    hindiMeaning:
      "इंद्रियों और विषयों के संपर्क से उत्पन्न भोग दुख का कारण बनते हैं। उनका आदि और अंत होता है, इसलिए बुद्धिमान व्यक्ति उनमें आसक्त नहीं होता।",
    englishMeaning:
      "Pleasures arising from contact with the senses are sources of suffering. They have a beginning and an end, so the wise do not delight in them.",
    explanation:
      "इंद्रिय सुख अस्थायी होता है और उसके पीछे दुख भी आता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 23,
    sanskrit: `शक्नोतीहैव यः सोढुं प्राक्शरीरविमोक्षणात् |
कामक्रोधोद्भवं वेगं स युक्तः स सुखी नरः ||५-२३||`,
    hindiMeaning:
      "जो व्यक्ति शरीर त्यागने से पहले ही काम और क्रोध से उत्पन्न वेग को सहन करने में सक्षम है, वही योगी और सुखी मनुष्य है।",
    englishMeaning:
      "One who can withstand the impulses of desire and anger before leaving the body is a true yogi and a happy person.",
    explanation:
      "काम और क्रोध पर नियंत्रण आत्मसंयम और वास्तविक सुख के लिए आवश्यक है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 24,
    sanskrit: `योऽन्तःसुखोऽन्तरारामस्तथान्तर्ज्योतिरेव यः |
स योगी ब्रह्मनिर्वाणं ब्रह्मभूतोऽधिगच्छति ||५-२४||`,
    hindiMeaning:
      "जो भीतर ही सुख प्राप्त करता है, भीतर ही रमण करता है और जिसके भीतर ज्ञान का प्रकाश है, वह योगी ब्रह्मनिर्वाण को प्राप्त करता है।",
    englishMeaning:
      "One who finds happiness within, delights within and is illuminated within attains Brahman and supreme liberation.",
    explanation:
      "आंतरिक आनंद और आत्मज्ञान व्यक्ति को परम शांति की ओर ले जाते हैं।",
  },

  {
    chapterNumber: 5,
    verseNumber: 25,
    sanskrit: `लभन्ते ब्रह्मनिर्वाणमृषयः क्षीणकल्मषाः |
छिन्नद्वैधा यतात्मानः सर्वभूतहिते रताः ||५-२५||`,
    hindiMeaning:
      "जिन ऋषियों के पाप नष्ट हो गए हैं, जिनके सभी संदेह दूर हो गए हैं, जिन्होंने अपने मन को वश में कर लिया है और जो सभी प्राणियों के हित में लगे रहते हैं, वे ब्रह्मनिर्वाण प्राप्त करते हैं।",
    englishMeaning:
      "Sages who are free from sin, whose doubts are destroyed, who have mastered themselves and are devoted to the welfare of all beings attain Brahman.",
    explanation:
      "आत्मसंयम, ज्ञान और सभी प्राणियों के प्रति कल्याण की भावना मुक्ति का मार्ग है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 26,
    sanskrit: `कामक्रोधवियुक्तानां यतीनां यतचेतसाम् |
अभितो ब्रह्मनिर्वाणं वर्तते विदितात्मनाम् ||५-२६||`,
    hindiMeaning:
      "जिन साधकों ने काम और क्रोध को त्याग दिया है, मन को वश में किया है और आत्मा को जान लिया है, उनके लिए चारों ओर ब्रह्मनिर्वाण उपलब्ध है।",
    englishMeaning:
      "For those who are free from desire and anger, who have controlled their minds and realized the Self, liberation in Brahman exists everywhere.",
    explanation:
      "काम और क्रोध से मुक्त होकर आत्मज्ञान प्राप्त करने वाला व्यक्ति परम शांति प्राप्त करता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 27,
    sanskrit: `स्पर्शान्कृत्वा बहिर्बाह्यांश्चक्षुश्चैवान्तरे भ्रुवोः |
प्राणापानौ समौ कृत्वा नासाभ्यन्तरचारिणौ ||५-२७||`,
    hindiMeaning:
      "बाहरी विषयों को बाहर छोड़कर, दृष्टि को भौंहों के मध्य स्थिर करके और नासिका में चलने वाले प्राण और अपान को समान करके योगी ध्यान करता है।",
    englishMeaning:
      "Shutting out external objects, fixing the gaze between the eyebrows, and balancing the inward and outward breaths, the yogi practices meditation.",
    explanation:
      "यह श्लोक ध्यान और प्राण नियंत्रण की साधना का वर्णन करता है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 28,
    sanskrit: `यतेन्द्रियमनोबुद्धिर्मुनिर्मोक्षपरायणः |
विगतेच्छाभयक्रोधो यः सदा मुक्त एव सः ||५-२८||`,
    hindiMeaning:
      "जिस मुनि ने इंद्रियों, मन और बुद्धि को नियंत्रित कर लिया है, जो मोक्ष को अपना लक्ष्य मानता है तथा इच्छा, भय और क्रोध से मुक्त है, वह सदैव मुक्त ही है।",
    englishMeaning:
      "The sage who has controlled the senses, mind and intellect, who is devoted to liberation and is free from desire, fear and anger, is always liberated.",
    explanation:
      "इंद्रिय संयम, मन की शांति और इच्छा-भय-क्रोध से मुक्ति व्यक्ति को स्वतंत्र बनाती है।",
  },

  {
    chapterNumber: 5,
    verseNumber: 29,
    sanskrit: `भोक्तारं यज्ञतपसां सर्वलोकमहेश्वरम् |
सुहृदं सर्वभूतानां ज्ञात्वा मां शान्तिमृच्छति ||५-२९||`,
    hindiMeaning:
      "जो मुझे सभी यज्ञों और तपस्याओं का भोक्ता, सभी लोकों का महान ईश्वर और सभी प्राणियों का सच्चा मित्र जानता है, वह शांति प्राप्त करता है।",
    englishMeaning:
      "Knowing Me as the enjoyer of sacrifices and austerities, the Supreme Lord of all worlds, and the true friend of all beings, one attains peace.",
    explanation:
      "भगवान को सभी कर्मों का परम भोक्ता, सर्वोच्च ईश्वर और सभी जीवों का हितैषी समझने से मनुष्य को वास्तविक शांति प्राप्त होती है।",
  },
];

const seedChapter5 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 5,
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 5 inserted successfully! ${shlokas.length} shlokas added.`
    );

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Chapter 5 Seed Error:", error.message);

    await mongoose.disconnect();
    process.exit(1);
  }
};

seedChapter5();