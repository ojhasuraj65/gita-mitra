require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 8,
    verseNumber: 1,
    sanskrit: `अर्जुन उवाच |
किं तद्ब्रह्म किमध्यात्मं किं कर्म पुरुषोत्तम |
अधिभूतं च किं प्रोक्तमधिदैवं किमुच्यते ||८-१||`,
    hindiMeaning:
      "अर्जुन ने पूछा — हे पुरुषोत्तम! ब्रह्म क्या है? अध्यात्म क्या है? कर्म क्या है? अधिभूत किसे कहा गया है और अधिदैव किसे कहते हैं?",
    englishMeaning:
      "Arjuna asked: O Supreme Person, what is Brahman? What is the self, what is action, what is called the material manifestation, and what is called the divine principle?",
    explanation:
      "अर्जुन भगवान से ब्रह्म, आत्मा, कर्म और सृष्टि से जुड़े विभिन्न आध्यात्मिक तत्वों के विषय में प्रश्न करते हैं।"
  },

  {
    chapterNumber: 8,
    verseNumber: 2,
    sanskrit: `अधियज्ञः कथं कोऽत्र देहेऽस्मिन्मधुसूदन |
प्रयाणकाले च कथं ज्ञेयोऽसि नियतात्मभिः ||८-२||`,
    hindiMeaning:
      "हे मधुसूदन! इस शरीर में अधियज्ञ कौन है और वह कैसे स्थित है? तथा संयमित आत्मा वाले मनुष्यों द्वारा मृत्यु के समय आपको किस प्रकार जाना जा सकता है?",
    englishMeaning:
      "Who is the Lord of sacrifice in this body, O Madhusudana, and how does He dwell here? How can those who are self-controlled know You at the time of death?",
    explanation:
      "अर्जुन यह जानना चाहते हैं कि शरीर में अधियज्ञ का स्वरूप क्या है और मृत्यु के समय भगवान को कैसे स्मरण किया जाए।"
  },

  {
    chapterNumber: 8,
    verseNumber: 3,
    sanskrit: `श्रीभगवानुवाच |
अक्षरं ब्रह्म परमं स्वभावोऽध्यात्ममुच्यते |
भूतभावोद्भवकरो विसर्गः कर्मसंज्ञितः ||८-३||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — परम अक्षर तत्व ब्रह्म है। जीव का अपना स्वभाव अध्यात्म कहलाता है और प्राणियों की उत्पत्ति का कारण बनने वाला त्याग कर्म कहलाता है।",
    englishMeaning:
      "The Supreme Lord said: The imperishable Supreme is Brahman. The individual nature of the self is called adhyatma, and the creative force that brings beings into existence is called action.",
    explanation:
      "भगवान ब्रह्म, अध्यात्म और कर्म की मूल परिभाषा बताते हैं।"
  },

  {
    chapterNumber: 8,
    verseNumber: 4,
    sanskrit: `अधिभूतं क्षरो भावः पुरुषश्चाधिदैवतम् |
अधियज्ञोऽहमेवात्र देहे देहभृतां वर ||८-४||`,
    hindiMeaning:
      "हे देहधारियों में श्रेष्ठ अर्जुन! नश्वर भौतिक जगत अधिभूत है, पुरुष अधिदैव है और इस शरीर में मैं स्वयं अधियज्ञ हूं।",
    englishMeaning:
      "The perishable material world is called adhibhuta, the cosmic Person is adhidaiva, and I Myself am the Lord of sacrifice dwelling in this body.",
    explanation:
      "भगवान अधिभूत, अधिदैव और अधियज्ञ के स्वरूप को स्पष्ट करते हैं।"
  },

  {
    chapterNumber: 8,
    verseNumber: 5,
    sanskrit: `अन्तकाले च मामेव स्मरन्मुक्त्वा कलेवरम् |
यः प्रयाति स मद्भावं याति नास्त्यत्र संशयः ||८-५||`,
    hindiMeaning:
      "जो मनुष्य मृत्यु के समय मेरा स्मरण करते हुए शरीर त्यागता है, वह मेरे स्वरूप को प्राप्त होता है। इसमें कोई संदेह नहीं है।",
    englishMeaning:
      "Whoever remembers Me at the time of death and leaves the body, attains My nature. Of this there is no doubt.",
    explanation:
      "भगवान बताते हैं कि मृत्यु के समय मनुष्य जिस भाव का स्मरण करता है, उसका उसके अंतिम आध्यात्मिक गंतव्य पर प्रभाव पड़ता है।"
  },

  {
    chapterNumber: 8,
    verseNumber: 6,
    sanskrit: `यं यं वापि स्मरन्भावं त्यजत्यन्ते कलेवरम् |
तं तमेवैति कौन्तेय सदा तद्भावभावितः ||८-६||`,
    hindiMeaning:
      "हे कौन्तेय! मनुष्य शरीर छोड़ते समय जिस भाव का स्मरण करता है, उसी भाव को प्राप्त होता है क्योंकि उसका मन जीवनभर उसी भाव से प्रभावित रहता है।",
    englishMeaning:
      "Whatever state of being one remembers when leaving the body, that state one attains, O son of Kunti, being always absorbed in that thought.",
    explanation:
      "जीवनभर के विचार और संस्कार अंतिम समय की मानसिक अवस्था को प्रभावित करते हैं।"
  },

  {
    chapterNumber: 8,
    verseNumber: 7,
    sanskrit: `तस्मात्सर्वेषु कालेषु मामनुस्मर युध्य च |
मय्यर्पितमनोबुद्धिर्मामेवैष्यस्यसंशयम् ||८-७||`,
    hindiMeaning:
      "इसलिए हे अर्जुन! हर समय मेरा स्मरण करो और अपना कर्तव्य भी करो। मन और बुद्धि मुझे अर्पित करके तुम निश्चित रूप से मुझे प्राप्त करोगे।",
    englishMeaning:
      "Therefore, remember Me at all times and perform your duty. With your mind and intelligence devoted to Me, you will surely attain Me.",
    explanation:
      "भगवान कर्म से भागने के बजाय कर्तव्य करते हुए ईश्वर का निरंतर स्मरण करने की शिक्षा देते हैं।"
  },

  {
    chapterNumber: 8,
    verseNumber: 8,
    sanskrit: `अभ्यासयोगयुक्तेन चेतसा नान्यगामिना |
परमं पुरुषं दिव्यं याति पार्थानुचिन्तयन् ||८-८||`,
    hindiMeaning:
      "हे पार्थ! जो व्यक्ति निरंतर अभ्यास के द्वारा अपने मन को किसी अन्य विषय में भटकने नहीं देता और परम दिव्य पुरुष का चिंतन करता है, वह उन्हें प्राप्त होता है।",
    englishMeaning:
      "He who constantly practices remembering the Supreme Person with an undistracted mind attains that divine Supreme Person.",
    explanation:
      "निरंतर आध्यात्मिक अभ्यास और एकाग्र चिंतन मनुष्य को परम लक्ष्य की ओर ले जाते हैं।"
  },

  {
    chapterNumber: 8,
    verseNumber: 9,
    sanskrit: `कविं पुराणमनुशासितार-
मणोरणीयांसमनुस्मरेद्यः |
सर्वस्य धातारमचिन्त्यरूप-
मादित्यवर्णं तमसः परस्तात् ||८-९||`,
    hindiMeaning:
      "जो व्यक्ति उस सर्वज्ञ, सनातन, सबके नियंता, सूक्ष्म से भी सूक्ष्म, सबके पालनकर्ता, अचिन्त्य स्वरूप और अज्ञान के अंधकार से परे प्रकाशमय परम पुरुष का स्मरण करता है, वह उन्हें प्राप्त करता है।",
    englishMeaning:
      "One should meditate on the Supreme Person who is all-knowing, ancient, the ruler of all, subtler than the subtlest, the sustainer of all, beyond thought, radiant like the sun and beyond darkness.",
    explanation:
      "यह श्लोक परम पुरुष के दिव्य गुणों और उनके ध्यान के स्वरूप का वर्णन करता है।"
  },

  {
    chapterNumber: 8,
    verseNumber: 10,
    sanskrit: `प्रयाणकाले मनसाचलेन
भक्त्या युक्तो योगबलेन चैव |
भ्रुवोर्मध्ये प्राणमावेश्य सम्यक्
स तं परं पुरुषमुपैति दिव्यम् ||८-१०||`,
    hindiMeaning:
      "जो व्यक्ति मृत्यु के समय अचल मन, भक्ति और योगबल के साथ प्राण को भौंहों के मध्य स्थिर करके परम दिव्य पुरुष का स्मरण करता है, वह उन्हें प्राप्त होता है।",
    englishMeaning:
      "At the time of departure, one who fixes the mind steadily with devotion and yogic power, placing the life force between the eyebrows, attains the Supreme Divine Person.",
    explanation:
      "भगवान मृत्यु के समय मन को स्थिर रखने, भक्ति करने और परम पुरुष का ध्यान करने की प्रक्रिया बताते हैं।"
  },

  {
    chapterNumber: 8,
    verseNumber: 11,
    sanskrit: `यदक्षरं वेदविदो वदन्ति
विशन्ति यद्यतयो वीतरागाः |
यदिच्छन्तो ब्रह्मचर्यं चरन्ति
तत्ते पदं सङ्ग्रहेण प्रवक्ष्ये ||८-११||`,
    hindiMeaning:
      "जिस अक्षर तत्व का वर्णन वेदों के ज्ञाता करते हैं, जिसमें आसक्ति रहित योगी प्रवेश करते हैं और जिसकी प्राप्ति की इच्छा से ब्रह्मचर्य का पालन किया जाता है, उस परम पद को मैं संक्षेप में बताऊंगा।",
    englishMeaning:
      "I shall briefly explain that imperishable goal which the knowers of the Vedas describe, which disciplined sages enter, and for which seekers practice spiritual discipline.",
    explanation:
      "भगवान उस अविनाशी परम लक्ष्य का वर्णन प्रारंभ करते हैं जिसे साधक आध्यात्मिक अनुशासन द्वारा प्राप्त करना चाहते हैं।"
  },

  {
    chapterNumber: 8,
    verseNumber: 12,
    sanskrit: `सर्वद्वाराणि संयम्य मनो हृदि निरुध्य च |
मूर्ध्न्याधायात्मनः प्राणमास्थितो योगधारणाम् ||८-१२||`,
    hindiMeaning:
      "सभी इंद्रियों के द्वारों को नियंत्रित करके, मन को हृदय में स्थिर करके और प्राण को सिर में धारण करके योगी योग की स्थिति में स्थित होता है।",
    englishMeaning:
      "Restraining all the gates of the body, fixing the mind in the heart and placing the life force in the head, one becomes established in yogic concentration.",
    explanation:
      "यह श्लोक इंद्रिय संयम, मन की स्थिरता और योगिक एकाग्रता का वर्णन करता है।"
  },

  {
    chapterNumber: 8,
    verseNumber: 13,
    sanskrit: `ओमित्येकाक्षरं ब्रह्म व्याहरन्मामनुस्मरन् |
यः प्रयाति त्यजन्देहं स याति परमां गतिम् ||८-१३||`,
    hindiMeaning:
      "जो व्यक्ति 'ॐ' इस एक अक्षर ब्रह्म का उच्चारण करते हुए मेरा स्मरण करता है और शरीर त्यागता है, वह परम गति को प्राप्त होता है।",
    englishMeaning:
      "One who departs from the body while uttering the single syllable Om, which represents Brahman, and remembering Me, attains the supreme destination.",
    explanation:
      "ॐ का स्मरण और भगवान का ध्यान साधक को परम आध्यात्मिक लक्ष्य की ओर ले जाने वाला साधन बताया गया है।"
  },

  {
    chapterNumber: 8,
    verseNumber: 14,
    sanskrit: `अनन्यचेताः सततं यो मां स्मरति नित्यशः |
तस्याहं सुलभः पार्थ नित्ययुक्तस्य योगिनः ||८-१४||`,
    hindiMeaning:
      "हे पार्थ! जो योगी निरंतर और अनन्य भाव से मेरा स्मरण करता है, उसके लिए मैं सहज ही प्राप्त होने वाला हूं।",
    englishMeaning:
      "For the yogi who constantly remembers Me with an undivided mind, I am easily attainable, O Partha.",
    explanation:
      "निरंतर और एकनिष्ठ भक्ति को भगवान की प्राप्ति का सरल मार्ग बताया गया है।"
  },
  {
  chapterNumber: 8,
  verseNumber: 15,
  sanskrit: `मामुपेत्य पुनर्जन्म दुःखालयमशाश्वतम् |
नाप्नुवन्ति महात्मानः संसिद्धिं परमां गताः ||८-१५||`,
  hindiMeaning:
    "मुझे प्राप्त करके महात्मा लोग इस दुःखों से भरे और नश्वर संसार में फिर जन्म नहीं लेते, बल्कि परम सिद्धि को प्राप्त होते हैं।",
  englishMeaning:
    "Having attained Me, the great souls do not take birth again in this temporary world full of suffering, but attain the supreme perfection.",
  explanation:
    "भगवान की प्राप्ति को जन्म और मृत्यु के चक्र से मुक्ति तथा परम सिद्धि का मार्ग बताया गया है।"
},

{
  chapterNumber: 8,
  verseNumber: 16,
  sanskrit: `आब्रह्मभुवनाल्लोकाः पुनरावर्तिनोऽर्जुन |
मामुपेत्य तु कौन्तेय पुनर्जन्म न विद्यते ||८-१६||`,
  hindiMeaning:
    "हे अर्जुन! ब्रह्मलोक तक सभी लोकों के निवासी पुनर्जन्म को प्राप्त होते हैं, लेकिन मुझे प्राप्त करने के बाद पुनर्जन्म नहीं होता।",
  englishMeaning:
    "All worlds up to the realm of Brahma are subject to repeated birth, O Arjuna. But after attaining Me, there is no rebirth.",
  explanation:
    "भौतिक संसार के सभी लोक परिवर्तनशील हैं। भगवान की प्राप्ति ही पुनर्जन्म से पूर्ण मुक्ति प्रदान करती है।"
},

{
  chapterNumber: 8,
  verseNumber: 17,
  sanskrit: `सहस्रयुगपर्यन्तमहर्यद्ब्रह्मणो विदुः |
रात्रिं युगसहस्रान्तां तेऽहोरात्रविदो जनाः ||८-१७||`,
  hindiMeaning:
    "जो लोग ब्रह्मा के दिन और रात को जानते हैं, वे जानते हैं कि ब्रह्मा का एक दिन एक हजार युगों के बराबर और उनकी रात भी एक हजार युगों के बराबर होती है।",
  englishMeaning:
    "Those who understand the duration of Brahma's day and night know that Brahma's day lasts for a thousand ages and his night also lasts for a thousand ages.",
  explanation:
    "इस श्लोक में ब्रह्मा के विशाल कालचक्र और सृष्टि के दीर्घ समय का वर्णन किया गया है।"
},

{
  chapterNumber: 8,
  verseNumber: 18,
  sanskrit: `अव्यक्ताद्व्यक्तयः सर्वाः प्रभवन्त्यहरागमे |
रात्र्यागमे प्रलीयन्ते तत्रैवाव्यक्तसंज्ञके ||८-१८||`,
  hindiMeaning:
    "ब्रह्मा के दिन के आरंभ में सभी प्राणी अव्यक्त से व्यक्त होते हैं और उनकी रात के आने पर उसी अव्यक्त में विलीन हो जाते हैं।",
  englishMeaning:
    "At the beginning of Brahma's day, all beings become manifest from the unmanifest, and at the arrival of night they dissolve into the same unmanifest.",
  explanation:
    "सृष्टि के प्रकट होने और फिर अव्यक्त अवस्था में विलीन होने के चक्र को समझाया गया है।"
},

{
  chapterNumber: 8,
  verseNumber: 19,
  sanskrit: `भूतग्रामः स एवायं भूत्वा भूत्वा प्रलीयते |
रात्र्यागमेऽवशः पार्थ प्रभवत्यहरागमे ||८-१९||`,
  hindiMeaning:
    "हे पार्थ! सभी प्राणियों का यह समूह बार-बार उत्पन्न होकर ब्रह्मा की रात में विलीन हो जाता है और दिन के आने पर फिर से उत्पन्न होता है।",
  englishMeaning:
    "The multitude of beings repeatedly comes into existence and dissolves at the arrival of night, and is manifested again at the coming of day.",
  explanation:
    "संसार में जन्म और विलय का चक्र निरंतर चलता रहता है।"
},

{
  chapterNumber: 8,
  verseNumber: 20,
  sanskrit: `परस्तस्मात्तु भावोऽन्योऽव्यक्तोऽव्यक्तात्सनातनः |
यः स सर्वेषु भूतेषु नश्यत्सु न विनश्यति ||८-२०||`,
  hindiMeaning:
    "इस अव्यक्त प्रकृति से भी परे एक और सनातन अव्यक्त तत्व है, जो सभी प्राणियों के नष्ट होने पर भी नष्ट नहीं होता।",
  englishMeaning:
    "Beyond this unmanifest nature is another eternal unmanifest reality, which does not perish even when all beings are destroyed.",
  explanation:
    "भगवान उस सनातन और अविनाशी तत्व की ओर संकेत करते हैं जो भौतिक सृष्टि से परे है।"
},

{
  chapterNumber: 8,
  verseNumber: 21,
  sanskrit: `अव्यक्तोऽक्षर इत्युक्तस्तमाहुः परमां गतिम् |
यं प्राप्य न निवर्तन्ते तद्धाम परमं मम ||८-२१||`,
  hindiMeaning:
    "उस अव्यक्त और अक्षर तत्व को परम गति कहा गया है। जिसे प्राप्त करके जीव फिर इस संसार में वापस नहीं लौटता। वही मेरा परम धाम है।",
  englishMeaning:
    "That unmanifest and imperishable reality is called the supreme destination. Having attained it, one does not return to this world. That is My supreme abode.",
  explanation:
    "भगवान के परम धाम को ऐसा आध्यात्मिक लक्ष्य बताया गया है जहां पहुंचने के बाद पुनः संसार में लौटना नहीं पड़ता।"
},

{
  chapterNumber: 8,
  verseNumber: 22,
  sanskrit: `पुरुषः स परः पार्थ भक्त्या लभ्यस्त्वनन्यया |
यस्यान्तःस्थानि भूतानि येन सर्वमिदं ततम् ||८-२२||`,
  hindiMeaning:
    "हे पार्थ! वह परम पुरुष अनन्य भक्ति से प्राप्त किया जा सकता है। सभी प्राणी उसी में स्थित हैं और उसी से यह संपूर्ण जगत व्याप्त है।",
  englishMeaning:
    "That Supreme Person, O Partha, is attainable through undivided devotion. All beings dwell within Him, and He pervades the entire universe.",
  explanation:
    "भगवान बताते हैं कि अनन्य भक्ति के द्वारा परम पुरुष की प्राप्ति संभव है।"
},

{
  chapterNumber: 8,
  verseNumber: 23,
  sanskrit: `यत्र काले त्वनावृत्तिमावृत्तिं चैव योगिनः |
प्रयाता यान्ति तं कालं वक्ष्यामि भरतर्षभ ||८-२३||`,
  hindiMeaning:
    "हे भरतश्रेष्ठ! अब मैं उस समय और मार्ग का वर्णन करूंगा जिसमें शरीर छोड़ने वाले योगी या तो वापस नहीं लौटते अथवा फिर संसार में लौटते हैं।",
  englishMeaning:
    "O best of the Bharatas, I shall now explain the time and path by which yogis depart and either attain non-return or return to this world.",
  explanation:
    "भगवान अब मृत्यु के बाद जीव की गति से संबंधित दो प्रकार के मार्गों का वर्णन प्रारंभ करते हैं।"
},

{
  chapterNumber: 8,
  verseNumber: 24,
  sanskrit: `अग्निर्ज्योतिरहः शुक्लः षण्मासा उत्तरायणम् |
तत्र प्रयाता गच्छन्ति ब्रह्म ब्रह्मविदो जनाः ||८-२४||`,
  hindiMeaning:
    "अग्नि, प्रकाश, दिन, शुक्ल पक्ष और सूर्य के उत्तरायण के छह महीने के मार्ग से जाने वाले ब्रह्मज्ञानी परम ब्रह्म को प्राप्त होते हैं।",
  englishMeaning:
    "Those who know Brahman and depart through the path of fire, light, daytime, the bright fortnight, and the six months of the sun's northern course attain Brahman.",
  explanation:
    "यह श्लोक उस आध्यात्मिक मार्ग का वर्णन करता है जिसके द्वारा ब्रह्मज्ञानी परम लक्ष्य को प्राप्त करते हैं।"
},

{
  chapterNumber: 8,
  verseNumber: 25,
  sanskrit: `धूमो रात्रिस्तथा कृष्णः षण्मासा दक्षिणायनम् |
तत्र चान्द्रमसं ज्योतिर्योगी प्राप्य निवर्तते ||८-२५||`,
  hindiMeaning:
    "धूम, रात्रि, कृष्ण पक्ष और सूर्य के दक्षिणायन के छह महीनों के मार्ग से जाने वाला योगी चंद्रलोक को प्राप्त करके फिर वापस लौटता है।",
  englishMeaning:
    "The yogi who departs through smoke, night, the dark fortnight, and the six months of the sun's southern course reaches the lunar realm and returns again.",
  explanation:
    "यह मार्ग पुनः संसार में लौटने से जुड़ा हुआ बताया गया है।"
},

{
  chapterNumber: 8,
  verseNumber: 26,
  sanskrit: `शुक्लकृष्णे गती ह्येते जगतः शाश्वते मते |
एकया यात्यनावृत्तिमन्ययावर्तते पुनः ||८-२६||`,
  hindiMeaning:
    "शुक्ल और कृष्ण — ये संसार के दो शाश्वत मार्ग माने गए हैं। एक मार्ग से जाने वाला वापस नहीं लौटता और दूसरे मार्ग से जाने वाला फिर लौटता है।",
  englishMeaning:
    "The bright and dark paths are considered the two eternal paths of the world. By one, the soul does not return; by the other, it returns again.",
  explanation:
    "भगवान दो प्रकार की गतियों का वर्णन करते हैं — एक मुक्ति की ओर ले जाती है और दूसरी पुनर्जन्म की ओर।"
},

{
  chapterNumber: 8,
  verseNumber: 27,
  sanskrit: `नैते सृती पार्थ जानन्योगी मुह्यति कश्चन |
तस्मात्सर्वेषु कालेषु योगयुक्तो भव अर्जुन ||८-२७||`,
  hindiMeaning:
    "हे पार्थ! इन दोनों मार्गों को जानने वाला योगी कभी भ्रमित नहीं होता। इसलिए हे अर्जुन! हर समय योग में स्थित रहो।",
  englishMeaning:
    "Knowing these two paths, no yogi is deluded. Therefore, remain steadfast in yoga at all times, O Arjuna.",
  explanation:
    "आध्यात्मिक ज्ञान मनुष्य को मृत्यु और जीवन के रहस्यों को समझने में सहायता करता है और उसे योग में स्थिर रहने की प्रेरणा देता है।"
},

{
  chapterNumber: 8,
  verseNumber: 28,
  sanskrit: `वेदेषु यज्ञेषु तपःसु चैव
दानेषु यत्पुण्यफलं प्रदिष्टम् |
अत्येति तत्सर्वमिदं विदित्वा
योगी परं स्थानमुपैति चाद्यम् ||८-२८||`,
  hindiMeaning:
    "योगी इस ज्ञान को जानकर वेदों के अध्ययन, यज्ञ, तप और दान से प्राप्त होने वाले सभी पुण्य फलों से ऊपर उठ जाता है और परम आदि स्थान को प्राप्त करता है।",
  englishMeaning:
    "The yogi who knows this surpasses all the results of merit prescribed in the Vedas, sacrifices, austerities and charity, and attains the supreme primordial abode.",
  explanation:
    "अध्यात्मिक ज्ञान और योग की परम उपलब्धि को सांसारिक पुण्य कर्मों के फल से भी श्रेष्ठ बताया गया है।"
}
];

const seedChapter8 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 8
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 8 verses 1-14 inserted successfully!`
    );

    console.log(
      `Total Chapter 8 shlokas inserted: ${shlokas.length}`
    );

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error(
      "Chapter 8 Seed Error:",
      error.message
    );

    await mongoose.disconnect();

    process.exit(1);
  }
};

seedChapter8();