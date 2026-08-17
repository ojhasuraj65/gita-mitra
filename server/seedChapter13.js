require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 13,
    verseNumber: 1,
    sanskrit: `अर्जुन उवाच |
प्रकृतिं पुरुषं चैव क्षेत्रं क्षेत्रज्ञमेव च |
एतद्वेदितुमिच्छामि ज्ञानं ज्ञेयं च केशव ||१३-१||`,
    hindiMeaning:
      "अर्जुन ने कहा — हे केशव! मैं प्रकृति, पुरुष, क्षेत्र, क्षेत्रज्ञ, ज्ञान और ज्ञेय के विषय में जानना चाहता हूँ।",
    englishMeaning:
      "Arjuna said: O Keshava, I wish to understand nature, the individual self, the field, the knower of the field, knowledge and the object of knowledge.",
    explanation:
      "अर्जुन भगवान से शरीर, आत्मा, प्रकृति और वास्तविक ज्ञान के स्वरूप को समझने की इच्छा व्यक्त करते हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 2,
    sanskrit: `श्रीभगवानुवाच |
इदं शरीरं कौन्तेय क्षेत्रमित्यभिधीयते |
एतद्यो वेत्ति तं प्राहुः क्षेत्रज्ञ इति तद्विदः ||१३-२||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — हे कौन्तेय! यह शरीर क्षेत्र कहलाता है और जो इसे जानता है उसे ज्ञानी लोग क्षेत्रज्ञ कहते हैं।",
    englishMeaning:
      "The Supreme Lord said: O son of Kunti, this body is called the field, and one who knows this field is called the knower of the field.",
    explanation:
      "शरीर को क्षेत्र और शरीर को जानने वाली चेतना को क्षेत्रज्ञ कहा गया है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 3,
    sanskrit: `क्षेत्रज्ञं चापि मां विद्धि सर्वक्षेत्रेषु भारत |
क्षेत्रक्षेत्रज्ञयोर्ज्ञानं यत्तज्ज्ञानं मतं मम ||१३-३||`,
    hindiMeaning:
      "हे भारत! सभी शरीरों में क्षेत्रज्ञ मुझे ही जानो। क्षेत्र और क्षेत्रज्ञ का ज्ञान ही मेरे मत में वास्तविक ज्ञान है।",
    englishMeaning:
      "Know Me also as the knower of the field in all fields. Knowledge of the field and its knower is considered true knowledge by Me.",
    explanation:
      "भगवान बताते हैं कि सभी जीवों में स्थित परम चेतना का मूल स्रोत वही हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 4,
    sanskrit: `तत्क्षेत्रं यच्च यादृक्च यद्विकारि यतश्च यत् |
स च यो यत्प्रभावश्च तत्समासेन मे शृणु ||१३-४||`,
    hindiMeaning:
      "वह क्षेत्र क्या है, उसका स्वरूप कैसा है, उसमें कौन-कौन से परिवर्तन होते हैं और उसका प्रभाव क्या है — यह सब मुझसे संक्षेप में सुनो।",
    englishMeaning:
      "Now hear from Me briefly what the field is, what its nature is, its modifications, its origin and its influence.",
    explanation:
      "भगवान अब क्षेत्र अर्थात शरीर और उससे जुड़े तत्वों का विस्तार से वर्णन करने वाले हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 5,
    sanskrit: `ऋषिभिर्बहुधा गीतं छन्दोभिर्विविधैः पृथक् |
ब्रह्मसूत्रपदैश्चैव हेतुमद्भिर्विनिश्चितैः ||१३-५||`,
    hindiMeaning:
      "ऋषियों ने इस विषय का वर्णन अनेक प्रकार से किया है और विभिन्न वैदिक मंत्रों तथा ब्रह्मसूत्रों में भी इसका तर्कपूर्ण वर्णन मिलता है।",
    englishMeaning:
      "This truth has been described in many ways by sages, in various Vedic hymns, and also in the reasoned statements of the Brahma-sutras.",
    explanation:
      "क्षेत्र और आत्मा का ज्ञान केवल एक स्रोत तक सीमित नहीं है बल्कि विभिन्न वैदिक और दार्शनिक परंपराओं में समझाया गया है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 6,
    sanskrit: `महाभूतान्यहङ्कारो बुद्धिरव्यक्तमेव च |
इन्द्रियाणि दशैकं च पञ्च चेन्द्रियगोचराः ||१३-६||`,
    hindiMeaning:
      "पाँच महाभूत, अहंकार, बुद्धि, अव्यक्त प्रकृति, दस इंद्रियाँ, मन और पाँच इंद्रिय विषय — ये क्षेत्र के तत्व हैं।",
    englishMeaning:
      "The great elements, ego, intelligence, the unmanifest, the ten senses, the mind and the five sense objects constitute the field.",
    explanation:
      "भगवान शरीर और भौतिक प्रकृति से जुड़े प्रमुख तत्वों की सूची बताते हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 7,
    sanskrit: `इच्छा द्वेषः सुखं दुःखं सङ्घातश्चेतना धृतिः |
एतत्क्षेत्रं समासेन सविकारमुदाहृतम् ||१३-७||`,
    hindiMeaning:
      "इच्छा, द्वेष, सुख, दुःख, शरीर का संघात, चेतना और धृति — इन सबको उनके परिवर्तनों सहित क्षेत्र कहा गया है।",
    englishMeaning:
      "Desire, hatred, happiness, distress, the bodily aggregate, consciousness and determination are described as the field with its modifications.",
    explanation:
      "मानसिक और शारीरिक अनुभव भी क्षेत्र के अंतर्गत आते हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 8,
    sanskrit: `अमानित्वमदम्भित्वमहिंसा क्षान्तिरार्जवम् |
आचार्योपासनं शौचं स्थैर्यमात्मविनिग्रहः ||१३-८||`,
    hindiMeaning:
      "विनम्रता, दिखावे का अभाव, अहिंसा, क्षमा, सरलता, गुरु की सेवा, शुद्धता, स्थिरता और आत्मसंयम ज्ञान के गुण हैं।",
    englishMeaning:
      "Humility, absence of pride, nonviolence, forgiveness, simplicity, service to the teacher, purity, steadiness and self-control are qualities of knowledge.",
    explanation:
      "भगवान वास्तविक ज्ञान के लिए आवश्यक आंतरिक गुणों का वर्णन करते हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 9,
    sanskrit: `इन्द्रियार्थेषु वैराग्यमनहङ्कार एव च |
जन्ममृत्युजराव्याधिदुःखदोषानुदर्शनम् ||१३-९||`,
    hindiMeaning:
      "इंद्रिय विषयों से वैराग्य, अहंकार का अभाव तथा जन्म, मृत्यु, वृद्धावस्था और रोग के दुःखों को समझना भी ज्ञान है।",
    englishMeaning:
      "Detachment from sense objects, absence of ego, and seeing the suffering inherent in birth, death, old age and disease are also knowledge.",
    explanation:
      "मनुष्य को संसार की अस्थिरता और शरीर की सीमाओं को समझकर वैराग्य विकसित करना चाहिए।",
  },

  {
    chapterNumber: 13,
    verseNumber: 10,
    sanskrit: `असक्तिरनभिष्वङ्गः पुत्रदारगृहादिषु |
नित्यं च समचित्तत्वमिष्टानिष्टोपपत्तिषु ||१३-१०||`,
    hindiMeaning:
      "पुत्र, पत्नी और घर आदि के प्रति अत्यधिक आसक्ति न रखना तथा प्रिय और अप्रिय परिस्थितियों में मन को समान रखना ज्ञान का अंग है।",
    englishMeaning:
      "Nonattachment and freedom from excessive identification with family and possessions, along with equanimity toward pleasant and unpleasant events, are aspects of knowledge.",
    explanation:
      "भगवान आसक्ति छोड़कर परिस्थितियों में समभाव बनाए रखने की शिक्षा देते हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 11,
    sanskrit: `मयि चानन्ययोगेन भक्तिरव्यभिचारिणी |
विविक्तदेशसेवित्वमरतिर्जनसंसदि ||१३-११||`,
    hindiMeaning:
      "मुझमें अनन्य और अविचल भक्ति, एकांत स्थान में रहने की प्रवृत्ति और सांसारिक भीड़ में अत्यधिक रुचि न रखना ज्ञान के गुण हैं।",
    englishMeaning:
      "Unwavering devotion to Me, seeking solitude, and lack of attachment to worldly crowds are qualities of knowledge.",
    explanation:
      "एकनिष्ठ भक्ति और आत्मचिंतन के लिए अनुकूल वातावरण आध्यात्मिक ज्ञान में सहायता करता है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 12,
    sanskrit: `अध्यात्मज्ञाननित्यत्वं तत्त्वज्ञानार्थदर्शनम् |
एतज्ज्ञानमिति प्रोक्तमज्ञानं यदतोऽन्यथा ||१३-१२||`,
    hindiMeaning:
      "आध्यात्मिक ज्ञान में निरंतर स्थित रहना और परम सत्य को जानने का उद्देश्य समझना ज्ञान कहलाता है। इसके विपरीत जो कुछ है वह अज्ञान है।",
    englishMeaning:
      "Constancy in spiritual knowledge and seeking the purpose of knowing the Absolute Truth are called knowledge; whatever is contrary to this is ignorance.",
    explanation:
      "सच्चा ज्ञान आत्मा और परम सत्य को समझने की दिशा में ले जाता है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 13,
    sanskrit: `ज्ञेयं यत्तत्प्रवक्ष्यामि यज्ज्ञात्वामृतमश्नुते |
अनादिमत्परं ब्रह्म न सत्तन्नासदुच्यते ||१३-१३||`,
    hindiMeaning:
      "अब मैं उस ज्ञेय तत्व का वर्णन करूंगा जिसे जानकर मनुष्य अमरत्व को प्राप्त करता है। वह अनादि परम ब्रह्म है, जिसे केवल सत या असत नहीं कहा जा सकता।",
    englishMeaning:
      "I shall now describe that which is to be known, knowing which one attains immortality. It is the beginningless Supreme Brahman, which cannot simply be described as being or non-being.",
    explanation:
      "भगवान उस परम सत्य का वर्णन शुरू करते हैं जिसे जानने से मनुष्य जन्म-मृत्यु से ऊपर उठ सकता है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 14,
    sanskrit: `सर्वतः पाणिपादं तत्सर्वतोऽक्षिशिरोमुखम् |
सर्वतः श्रुतिमल्लोके सर्वमावृत्य तिष्ठति ||१३-१४||`,
    hindiMeaning:
      "उस परम तत्व के हाथ-पैर, आंखें, सिर, मुख और कान सभी ओर हैं। वह पूरे संसार को व्याप्त करके स्थित है।",
    englishMeaning:
      "It has hands and feet everywhere, eyes, heads and mouths everywhere, and ears everywhere. It exists pervading the entire universe.",
    explanation:
      "परम चेतना की सर्वव्यापकता को समझाने के लिए भगवान यह रूपक प्रस्तुत करते हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 15,
    sanskrit: `सर्वेन्द्रियगुणाभासं सर्वेन्द्रियविवर्जितम् |
असक्तं सर्वभृच्चैव निर्गुणं गुणभोक्तृ च ||१३-१५||`,
    hindiMeaning:
      "वह सभी इंद्रियों के विषयों को प्रकाशित करता है, फिर भी स्वयं इंद्रियों से रहित है। वह आसक्ति रहित होकर सबका पालन करता है और प्रकृति के गुणों से परे होते हुए भी उनके अनुभव का आधार है।",
    englishMeaning:
      "It illuminates all the functions of the senses, yet is without the senses. It is unattached, sustains everything, is beyond the modes of nature, yet appears to experience them.",
    explanation:
      "परम चेतना इंद्रियों की गतिविधियों का आधार है लेकिन स्वयं भौतिक इंद्रियों से बंधी नहीं है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 16,
    sanskrit: `बहिरन्तश्च भूतानामचरं चरमेव च |
सूक्ष्मत्वात्तदविज्ञेयं दूरस्थं चान्तिके च तत् ||१३-१६||`,
    hindiMeaning:
      "वह सभी प्राणियों के बाहर और भीतर है, चर और अचर दोनों में स्थित है। सूक्ष्म होने के कारण उसे समझना कठिन है, वह दूर भी है और अत्यंत निकट भी।",
    englishMeaning:
      "It exists inside and outside all beings, moving and unmoving. Because of its subtlety it is difficult to perceive; it is far away and yet very near.",
    explanation:
      "परम सत्य की सर्वव्यापकता और सूक्ष्मता का वर्णन इस श्लोक में किया गया है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 17,
    sanskrit: `अविभक्तं च भूतेषु विभक्तमिव च स्थितम् |
भूतभर्तृ च तज्ज्ञेयं ग्रसिष्णु प्रभविष्णु च ||१३-१७||`,
    hindiMeaning:
      "वह सभी प्राणियों में अविभाजित होते हुए भी विभाजित जैसा दिखाई देता है। वही सभी प्राणियों का पालनकर्ता, संहारकर्ता और उत्पत्ति का कारण है।",
    englishMeaning:
      "Although undivided, it appears divided among beings. It is to be known as the sustainer, destroyer and creator of all beings.",
    explanation:
      "एक ही परम चेतना अनेक जीवों में अलग-अलग रूप में दिखाई देती है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 18,
    sanskrit: `ज्योतिषामपि तज्ज्योतिस्तमसः परमुच्यते |
ज्ञानं ज्ञेयं ज्ञानगम्यं हृदि सर्वस्य विष्ठितम् ||१३-१८||`,
    hindiMeaning:
      "वह सभी ज्योतियों का प्रकाश है और अंधकार से परे है। वही ज्ञान, ज्ञेय और ज्ञान द्वारा प्राप्त होने वाला परम लक्ष्य है तथा सभी के हृदय में स्थित है।",
    englishMeaning:
      "It is the light of all lights and beyond darkness. It is knowledge, the object of knowledge and the goal of knowledge, situated in the hearts of all.",
    explanation:
      "परम सत्य को सभी ज्ञान और चेतना के मूल प्रकाश के रूप में बताया गया है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 19,
    sanskrit: `इति क्षेत्रं तथा ज्ञानं ज्ञेयं चोक्तं समासतः |
मद्भक्त एतद्विज्ञाय मद्भावायोपपद्यते ||१३-१९||`,
    hindiMeaning:
      "इस प्रकार क्षेत्र, ज्ञान और ज्ञेय का संक्षेप में वर्णन किया गया। जो मेरा भक्त इन्हें समझ लेता है, वह मेरे स्वरूप को प्राप्त होने योग्य बन जाता है।",
    englishMeaning:
      "Thus the field, knowledge and the object of knowledge have been described briefly. My devotee who understands this becomes qualified to attain My nature.",
    explanation:
      "क्षेत्र और क्षेत्रज्ञ के ज्ञान को समझने से भक्त परम सत्य की ओर आगे बढ़ता है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 20,
    sanskrit: `प्रकृतिं पुरुषं चैव विद्ध्यनादी उभावपि |
विकारांश्च गुणांश्चैव विद्धि प्रकृतिसम्भवान् ||१३-२०||`,
    hindiMeaning:
      "प्रकृति और पुरुष दोनों को अनादि जानो और सभी विकार तथा तीनों गुण प्रकृति से उत्पन्न हुए हैं।",
    englishMeaning:
      "Know that both nature and the individual self are beginningless, and know that all modifications and the modes of nature arise from nature.",
    explanation:
      "भगवान प्रकृति और पुरुष के अनादि स्वरूप तथा प्रकृति से उत्पन्न होने वाले गुणों को समझाते हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 21,
    sanskrit: `कार्यकारणकर्तृत्वे हेतुः प्रकृतिरुच्यते |
पुरुषः सुखदुःखानां भोक्तृत्वे हेतुरुच्यते ||१३-२१||`,
    hindiMeaning:
      "कार्य और कारण की उत्पत्ति में प्रकृति कारण मानी जाती है, जबकि सुख और दुःख के अनुभव में पुरुष को भोक्ता माना जाता है।",
    englishMeaning:
      "Nature is said to be the cause of the body and its instruments, while the individual self is the cause of experiencing happiness and distress.",
    explanation:
      "प्रकृति शरीर और उसके साधनों को उत्पन्न करती है, जबकि चेतन पुरुष उनके अनुभव का आधार है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 22,
    sanskrit: `पुरुषः प्रकृतिस्थो हि भुङ्क्ते प्रकृतिजान्गुणान् |
कारणं गुणसङ्गोऽस्य सदसद्योनिजन्मसु ||१३-२२||`,
    hindiMeaning:
      "प्रकृति में स्थित पुरुष प्रकृति से उत्पन्न तीनों गुणों का अनुभव करता है। गुणों के साथ उसकी आसक्ति ही विभिन्न योनियों में जन्म का कारण बनती है।",
    englishMeaning:
      "The individual self situated in nature experiences the modes born of nature. Attachment to these modes is the cause of birth in higher and lower forms.",
    explanation:
      "प्रकृति के गुणों के प्रति आसक्ति जीव को जन्म-मृत्यु के चक्र में बांधती है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 23,
    sanskrit: `उपद्रष्टानुमन्ता च भर्ता भोक्ता महेश्वरः |
परमात्मेति चाप्युक्तो देहेऽस्मिन्पुरुषः परः ||१३-२३||`,
    hindiMeaning:
      "इस शरीर में परम पुरुष साक्षी, अनुमति देने वाला, पालनकर्ता, भोक्ता और महान ईश्वर के रूप में स्थित है। उसे परमात्मा कहा जाता है।",
    englishMeaning:
      "Within this body also dwells the Supreme Person as the witness, permitter, supporter, enjoyer and Supreme Lord. He is called the Paramatma.",
    explanation:
      "भगवान शरीर में स्थित परमात्मा को साक्षी और पालनकर्ता के रूप में बताते हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 24,
    sanskrit: `य एवं वेत्ति पुरुषं प्रकृतिं च गुणैः सह |
सर्वथा वर्तमानोऽपि न स भूयोऽभिजायते ||१३-२४||`,
    hindiMeaning:
      "जो पुरुष, प्रकृति और उसके गुणों को इस प्रकार जान लेता है, वह किसी भी प्रकार का जीवन जीते हुए पुनः जन्म नहीं लेता।",
    englishMeaning:
      "One who understands the individual self, nature and its modes in this way is not born again, regardless of how he may live or act.",
    explanation:
      "प्रकृति, पुरुष और गुणों के वास्तविक ज्ञान से मनुष्य जन्म-मृत्यु के बंधन से मुक्त हो सकता है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 25,
    sanskrit: `ध्यानेनात्मनि पश्यन्ति केचिदात्मानमात्मना |
अन्ये सांख्येन योगेन कर्मयोगेन चापरे ||१३-२५||`,
    hindiMeaning:
      "कुछ लोग ध्यान के द्वारा अपने भीतर आत्मा का दर्शन करते हैं, कुछ सांख्य योग द्वारा और अन्य कर्मयोग द्वारा आत्मा को समझते हैं।",
    englishMeaning:
      "Some perceive the self within through meditation, others through the path of knowledge, and still others through the path of selfless action.",
    explanation:
      "भगवान बताते हैं कि आत्मज्ञान प्राप्त करने के लिए अलग-अलग आध्यात्मिक मार्ग उपलब्ध हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 26,
    sanskrit: `अन्ये त्वेवमजानन्तः श्रुत्वान्येभ्य उपासते |
तेऽपि चातितरन्त्येव मृत्युं श्रुतिपरायणाः ||१३-२६||`,
    hindiMeaning:
      "कुछ लोग इन मार्गों को स्वयं नहीं समझ पाते, लेकिन दूसरों से सुनकर श्रद्धापूर्वक उनकी उपासना करते हैं। वे भी श्रवण और श्रद्धा के कारण मृत्यु के संसार से पार हो जाते हैं।",
    englishMeaning:
      "Others, not knowing these paths themselves, worship after hearing from others. They too cross beyond mortality by faithfully following what they have heard.",
    explanation:
      "श्रद्धापूर्वक आध्यात्मिक ज्ञान सुनना और उसका पालन करना भी मुक्ति का मार्ग बन सकता है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 27,
    sanskrit: `यावत्सञ्जायते किञ्चित्सत्त्वं स्थावरजङ्गमम् |
क्षेत्रक्षेत्रज्ञसंयोगात्तद्विद्धि भरतर्षभ ||१३-२७||`,
    hindiMeaning:
      "हे भरतश्रेष्ठ! संसार में जितने भी चर और अचर प्राणी उत्पन्न होते हैं, वे क्षेत्र और क्षेत्रज्ञ के संयोग से उत्पन्न होते हैं।",
    englishMeaning:
      "O best of the Bharatas, know that whatever being comes into existence, moving or unmoving, arises from the union of the field and the knower of the field.",
    explanation:
      "जीवित प्राणियों के अस्तित्व में शरीर और चेतना दोनों की भूमिका होती है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 28,
    sanskrit: `समं सर्वेषु भूतेषु तिष्ठन्तं परमेश्वरम् |
विनश्यत्स्वविनश्यन्तं यः पश्यति स पश्यति ||१३-२८||`,
    hindiMeaning:
      "जो व्यक्ति सभी प्राणियों में समान रूप से स्थित अविनाशी परमेश्वर को देखता है, जबकि शरीर नष्ट होते रहते हैं, वही वास्तव में देखता है।",
    englishMeaning:
      "One who sees the Supreme Lord equally present in all beings, imperishable within the perishing, truly sees.",
    explanation:
      "सच्ची दृष्टि वह है जिसमें मनुष्य सभी जीवों में एक ही परम चेतना को देखता है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 29,
    sanskrit: `समं पश्यन्हि सर्वत्र समवस्थितमीश्वरम् |
न हिनस्त्यात्मनात्मानं ततो याति परां गतिम् ||१३-२९||`,
    hindiMeaning:
      "जो सभी जगह परमेश्वर को समान रूप से स्थित देखता है, वह अपने द्वारा अपने आत्मा का विनाश नहीं करता और परम गति को प्राप्त होता है।",
    englishMeaning:
      "Seeing the Lord equally present everywhere, one does not degrade the self by the self and thus attains the supreme destination.",
    explanation:
      "सभी में परमात्मा को देखने से हिंसा, द्वेष और अज्ञान समाप्त होने लगते हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 30,
    sanskrit: `प्रकृत्यैव च कर्माणि क्रियमाणानि सर्वशः |
यः पश्यति तथात्मानमकर्तारं स पश्यति ||१३-३०||`,
    hindiMeaning:
      "जो यह देखता है कि सभी कर्म वास्तव में प्रकृति द्वारा किए जाते हैं और आत्मा स्वयं कर्ता नहीं है, वही वास्तविकता को देखता है।",
    englishMeaning:
      "One who sees that all actions are performed by nature and that the self is not the doer truly sees.",
    explanation:
      "शरीर और प्रकृति के स्तर पर होने वाले कर्मों तथा आत्मा के वास्तविक स्वरूप में अंतर समझना आवश्यक है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 31,
    sanskrit: `यदा भूतपृथग्भावमेकस्थमनुपश्यति |
तत एव च विस्तारं ब्रह्म सम्पद्यते तदा ||१३-३१||`,
    hindiMeaning:
      "जब व्यक्ति सभी प्राणियों की अलग-अलग स्थितियों को एक ही परम सत्य में स्थित देखता है और उसी से उनका विस्तार समझता है, तब वह ब्रह्म को प्राप्त होता है।",
    englishMeaning:
      "When one sees the diverse existence of beings situated in the One and their expansion from That alone, one attains Brahman.",
    explanation:
      "विविधता के पीछे स्थित एकता को देखना आध्यात्मिक ज्ञान की उच्च अवस्था है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 32,
    sanskrit: `अनादित्वान्निर्गुणत्वात्परमात्मायमव्ययः |
शरीरस्थोऽपि कौन्तेय न करोति न लिप्यते ||१३-३२||`,
    hindiMeaning:
      "हे कौन्तेय! परमात्मा अनादि, निर्गुण और अविनाशी है। शरीर में स्थित होते हुए भी वह न कर्म करता है और न कर्मों से लिप्त होता है।",
    englishMeaning:
      "Because the Supreme Self is beginningless, beyond the modes and imperishable, it neither acts nor becomes entangled even though dwelling in the body.",
    explanation:
      "परमात्मा शरीर में उपस्थित होकर भी भौतिक कर्मों के बंधन से परे रहता है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 33,
    sanskrit: `यथा सर्वगतं सौक्ष्म्यादाकाशं नोपलिप्यते |
सर्वत्रावस्थितो देहे तथात्मा नोपलिप्यते ||१३-३३||`,
    hindiMeaning:
      "जिस प्रकार सूक्ष्म होने के कारण आकाश सब जगह रहते हुए भी किसी वस्तु से लिप्त नहीं होता, उसी प्रकार आत्मा शरीर में स्थित होकर भी उससे लिप्त नहीं होती।",
    englishMeaning:
      "Just as space, because of its subtlety, is not tainted though it exists everywhere, so the self is not tainted though present in every body.",
    explanation:
      "आकाश का उदाहरण देकर भगवान आत्मा की निर्लिप्तता समझाते हैं।",
  },

  {
    chapterNumber: 13,
    verseNumber: 34,
    sanskrit: `यथा प्रकाशयत्येकः कृत्स्नं लोकमिमं रविः |
क्षेत्रं क्षेत्री तथा कृत्स्नं प्रकाशयति भारत ||१३-३४||`,
    hindiMeaning:
      "हे भारत! जिस प्रकार एक सूर्य पूरे संसार को प्रकाशित करता है, उसी प्रकार क्षेत्रज्ञ पूरे क्षेत्र अर्थात शरीर को चेतना से प्रकाशित करता है।",
    englishMeaning:
      "O Bharata, just as one sun illuminates the entire world, so the knower of the field illuminates the entire field with consciousness.",
    explanation:
      "सूर्य के उदाहरण से शरीर में चेतना की उपस्थिति को समझाया गया है।",
  },

  {
    chapterNumber: 13,
    verseNumber: 35,
    sanskrit: `क्षेत्रक्षेत्रज्ञयोरेवमन्तरं ज्ञानचक्षुषा |
भूतप्रकृतिमोक्षं च ये विदुर्यान्ति ते परम् ||१३-३५||`,
    hindiMeaning:
      "जो ज्ञान की दृष्टि से क्षेत्र और क्षेत्रज्ञ के अंतर को तथा प्रकृति से जीव की मुक्ति के मार्ग को समझ लेते हैं, वे परम सत्य को प्राप्त होते हैं।",
    englishMeaning:
      "Those who understand with the eyes of knowledge the distinction between the field and its knower, and the way to liberation from material nature, attain the Supreme.",
    explanation:
      "अध्याय का निष्कर्ष यह है कि क्षेत्र और क्षेत्रज्ञ के अंतर को समझकर मनुष्य प्रकृति के बंधन से मुक्त होकर परम लक्ष्य को प्राप्त कर सकता है।",
  },
];

const seedChapter13 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 13,
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 13 inserted successfully! ${shlokas.length} shlokas added.`
    );

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error("Chapter 13 Seed Error:", error.message);

    await mongoose.disconnect();

    process.exit(1);
  }
};

seedChapter13();