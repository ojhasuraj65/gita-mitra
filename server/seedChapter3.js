require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    verseNumber: 1,
    sanskrit: `अर्जुन उवाच ।
ज्यायसी चेत्कर्मणस्ते मता बुद्धिर्जनार्दन ।
तत्किं कर्मणि घोरे मां नियोजयसि केशव ॥३-१॥`,
    hindiMeaning:
      "अर्जुन कहते हैं कि यदि ज्ञान कर्म से श्रेष्ठ है, तो हे कृष्ण, आप मुझे इस कठिन कर्म में क्यों लगाते हैं? मुझे निश्चित मार्ग बताइए।",
    englishMeaning:
      "Arjuna asks why he is being directed toward difficult action if knowledge is considered superior to action, and asks for a clear path.",
    explanation:
      "Arjuna is confused about the relationship between knowledge and action."
  },

  {
    verseNumber: 2,
    sanskrit: `व्यामिश्रेणेव वाक्येन बुद्धिं मोहयसीव मे ।
तदेकं वद निश्चित्य येन श्रेयोऽहमाप्नुयाम् ॥३-२॥`,
    hindiMeaning:
      "आपकी मिश्रित बातों से मेरी बुद्धि भ्रमित हो रही है। कृपया वह एक निश्चित मार्ग बताइए जिससे मेरा कल्याण हो।",
    englishMeaning:
      "Arjuna says that Krishna's seemingly mixed statements confuse him and asks for one definite path to the highest good.",
    explanation:
      "Arjuna wants practical clarity instead of apparently conflicting teachings."
  },

  {
    verseNumber: 3,
    sanskrit: `श्रीभगवानुवाच ।
लोकेऽस्मिन् द्विविधा निष्ठा पुरा प्रोक्ता मयानघ ।
ज्ञानयोगेन सांख्यानां कर्मयोगेन योगिनाम् ॥३-३॥`,
    hindiMeaning:
      "श्रीकृष्ण कहते हैं कि इस संसार में दो मार्ग बताए गए हैं—ज्ञानयोग और कर्मयोग।",
    englishMeaning:
      "Krishna explains that two spiritual paths have been taught: the path of knowledge and the path of selfless action.",
    explanation:
      "Different people may progress through knowledge or disciplined action."
  },

  {
    verseNumber: 4,
    sanskrit: `न कर्मणामनारम्भान्नैष्कर्म्यं पुरुषोऽश्नुते ।
न च संन्यसनादेव सिद्धिं समधिगच्छति ॥३-४॥`,
    hindiMeaning:
      "केवल कर्म छोड़ देने से मनुष्य कर्मरहित अवस्था को प्राप्त नहीं होता और केवल संन्यास लेने से सिद्धि नहीं मिलती।",
    englishMeaning:
      "One does not attain freedom from action merely by avoiding work or by outward renunciation.",
    explanation:
      "True freedom comes from understanding and transforming one's attitude toward action."
  },

  {
    verseNumber: 5,
    sanskrit: `न हि कश्चित्क्षणमपि जातु तिष्ठत्यकर्मकृत् ।
कार्यते ह्यवशः कर्म सर्वः प्रकृतिजैर्गुणैः ॥३-५॥`,
    hindiMeaning:
      "कोई भी व्यक्ति एक क्षण भी बिना कर्म किए नहीं रह सकता; प्रकृति के गुण सभी को कर्म करने के लिए प्रेरित करते हैं।",
    englishMeaning:
      "No one can remain completely inactive even for a moment because the qualities of nature continually drive action.",
    explanation:
      "Action is unavoidable; the important issue is how one performs it."
  },

  {
    verseNumber: 6,
    sanskrit: `कर्मेन्द्रियाणि संयम्य य आस्ते मनसा स्मरन् ।
इन्द्रियार्थान्विमूढात्मा मिथ्याचारः स उच्यते ॥३-६॥`,
    hindiMeaning:
      "जो व्यक्ति बाहर से इन्द्रियों को रोकता है लेकिन मन में विषयों का चिंतन करता रहता है, वह स्वयं को धोखा देता है।",
    englishMeaning:
      "A person who restrains the organs of action outwardly but continues thinking about sense objects is acting hypocritically.",
    explanation:
      "External restraint without inner discipline is incomplete."
  },

  {
    verseNumber: 7,
    sanskrit: `यस्त्विन्द्रियाणि मनसा नियम्यारभतेऽर्जुन ।
कर्मेन्द्रियैः कर्मयोगमसक्तः स विशिष्यते ॥३-७॥`,
    hindiMeaning:
      "जो मन द्वारा इन्द्रियों को नियंत्रित करके बिना आसक्ति कर्मयोग का पालन करता है, वह श्रेष्ठ है।",
    englishMeaning:
      "One who controls the senses with the mind and performs action without attachment follows the superior path of Karma Yoga.",
    explanation:
      "Self-control combined with responsible action is praised."
  },

  {
    verseNumber: 8,
    sanskrit: `नियतं कुरु कर्म त्वं कर्म ज्यायो ह्यकर्मणः ।
शरीरयात्रापि च ते न प्रसिद्ध्येदकर्मणः ॥३-८॥`,
    hindiMeaning:
      "अपने निर्धारित कर्तव्य को करो, क्योंकि कर्म निष्क्रियता से श्रेष्ठ है। बिना कर्म के शरीर का निर्वाह भी संभव नहीं।",
    englishMeaning:
      "Perform your prescribed duty because action is better than inaction, and even ordinary life cannot continue without action.",
    explanation:
      "Duty should not be abandoned merely because action is difficult."
  },

  {
    verseNumber: 9,
    sanskrit: `यज्ञार्थात्कर्मणोऽन्यत्र लोकोऽयं कर्मबन्धनः ।
तदर्थं कर्म कौन्तेय मुक्तसङ्गः समाचर ॥३-९॥`,
    hindiMeaning:
      "यज्ञ अर्थात उच्च उद्देश्य के लिए किए गए कर्म को छोड़कर अन्य कर्म बंधन उत्पन्न करते हैं। इसलिए आसक्ति छोड़कर कर्म करो।",
    englishMeaning:
      "Actions performed for a higher purpose free one, while selfish action creates bondage. Therefore act without attachment.",
    explanation:
      "Karma Yoga turns ordinary work into selfless service."
  },

  {
    verseNumber: 10,
    sanskrit: `सहयज्ञाः प्रजाः सृष्ट्वा पुरोवाच प्रजापतिः ।
अनेन प्रसविष्यध्वमेष वोऽस्त्विष्टकामधुक् ॥३-१०॥`,
    hindiMeaning:
      "प्रजापति ने सृष्टि के साथ यज्ञ की व्यवस्था करके कहा कि इसके द्वारा तुम समृद्ध होओ और अपनी आवश्यकताओं को पूरा करो।",
    englishMeaning:
      "The Creator established beings together with sacrifice and taught that this principle would support their growth and well-being.",
    explanation:
      "Life is presented as a cycle of mutual contribution and responsibility."
  },

  {
    verseNumber: 11,
    sanskrit: `देवान्भावयतानेन ते देवा भावयन्तु वः ।
परस्परं भावयन्तः श्रेयः परमवाप्स्यथ ॥३-११॥`,
    hindiMeaning:
      "यज्ञ द्वारा देवताओं का पोषण करो और वे तुम्हारा पोषण करें। इस प्रकार परस्पर सहयोग से श्रेष्ठ कल्याण प्राप्त होगा।",
    englishMeaning:
      "Support the divine forces through sacrifice and let them support you; mutual cooperation leads toward greater good.",
    explanation:
      "The verse emphasizes reciprocity and harmony."
  },

  {
    verseNumber: 12,
    sanskrit: `इष्टान्भोगान्हि वो देवा दास्यन्ते यज्ञभाविताः ।
तैर्दत्तानप्रदायैभ्यो यो भुङ्क्ते स्तेन एव सः ॥३-१२॥`,
    hindiMeaning:
      "यज्ञ से प्रसन्न देवता आवश्यक वस्तुएँ प्रदान करते हैं। जो उन्हें वापस अर्पित किए बिना केवल स्वयं भोगता है, वह चोर के समान है।",
    englishMeaning:
      "Those who receive life's benefits through sacrifice should give back rather than selfishly consume everything.",
    explanation:
      "Receiving without contributing breaks the natural cycle of responsibility."
  },

  {
    verseNumber: 13,
    sanskrit: `यज्ञशिष्टाशिनः सन्तो मुच्यन्ते सर्वकिल्बिषैः ।
भुञ्जते ते त्वघं पापा ये पचन्त्यात्मकारणात् ॥३-१३॥`,
    hindiMeaning:
      "यज्ञ के बाद बचे हुए अन्न को ग्रहण करने वाले पवित्र होते हैं, जबकि केवल अपने लिए भोजन बनाने वाले स्वार्थ के बंधन में रहते हैं।",
    englishMeaning:
      "Those who share and partake of what remains after offering are purified, while those who live only for themselves remain bound by selfishness.",
    explanation:
      "The teaching encourages gratitude, sharing and service."
  },

  {
    verseNumber: 14,
    sanskrit: `अन्नाद्भवन्ति भूतानि पर्जन्यादन्नसम्भवः ।
यज्ञाद्भवति पर्जन्यो यज्ञः कर्मसमुद्भवः ॥३-१४॥`,
    hindiMeaning:
      "प्राणी अन्न से उत्पन्न होते हैं, अन्न वर्षा से उत्पन्न होता है, वर्षा यज्ञ से और यज्ञ कर्म से उत्पन्न होता है।",
    englishMeaning:
      "Living beings depend on food, food depends on rain, rain is connected with sacrifice, and sacrifice arises from action.",
    explanation:
      "This verse describes an interconnected cycle supporting life."
  },

  {
    verseNumber: 15,
    sanskrit: `कर्म ब्रह्मोद्भवं विद्धि ब्रह्माक्षरसमुद्भवम् ।
तस्मात्सर्वगतं ब्रह्म नित्यं यज्ञे प्रतिष्ठितम् ॥३-१५॥`,
    hindiMeaning:
      "कर्म ब्रह्म से उत्पन्न और ब्रह्म अविनाशी सत्य से संबंधित है। इसलिए यज्ञ में परम सत्य की उपस्थिति मानी गई है।",
    englishMeaning:
      "Action is connected with sacred order, which ultimately arises from the imperishable reality; therefore the divine is present in sacrifice.",
    explanation:
      "Selfless action is connected to the larger spiritual order."
  },

  {
    verseNumber: 16,
    sanskrit: `एवं प्रवर्तितं चक्रं नानुवर्तयतीह यः ।
अघायुरिन्द्रियारामो मोघं पार्थ स जीवति ॥३-१६॥`,
    hindiMeaning:
      "जो इस स्थापित जीवन-चक्र का पालन नहीं करता और केवल इन्द्रिय-सुख में लगा रहता है, उसका जीवन व्यर्थ जाता है।",
    englishMeaning:
      "One who ignores this cycle of responsibility and lives only for sensory enjoyment lives without fulfilling life's deeper purpose.",
    explanation:
      "Life becomes meaningful when individual actions contribute to a larger order."
  },

  {
    verseNumber: 17,
    sanskrit: `यस्त्वात्मरतिरेव स्यादात्मतृप्तश्च मानवः ।
आत्मन्येव च सन्तुष्टस्तस्य कार्यं न विद्यते ॥३-१७॥`,
    hindiMeaning:
      "जो व्यक्ति आत्मा में ही आनंद और संतोष पाता है, उसके लिए बाहरी इच्छाओं की पूर्ति आवश्यक नहीं रहती।",
    englishMeaning:
      "One who is content and fulfilled within the Self is no longer dependent on external achievements for satisfaction.",
    explanation:
      "Inner fulfillment reduces dependence on worldly rewards."
  },

  {
    verseNumber: 18,
    sanskrit: `नैव तस्य कृतेनार्थो नाकृतेनेह कश्चन ।
न चास्य सर्वभूतेषु कश्चिदर्थव्यपाश्रयः ॥३-१८॥`,
    hindiMeaning:
      "ऐसे आत्मतृप्त व्यक्ति को कर्म करने या न करने से कोई स्वार्थपूर्ण लाभ नहीं चाहिए और वह किसी पर निर्भर नहीं रहता।",
    englishMeaning:
      "Such a self-satisfied person has no selfish dependence on action or inaction and does not depend on others for fulfillment.",
    explanation:
      "Inner freedom removes selfish motivation."
  },

  {
    verseNumber: 19,
    sanskrit: `तस्मादसक्तः सततं कार्यं कर्म समाचर ।
असक्तो ह्याचरन् कर्म परं आप्नोति पूरुषः ॥३-१९॥`,
    hindiMeaning:
      "इसलिए बिना आसक्ति के अपने कर्तव्य को लगातार करते रहो। अनासक्त कर्म के द्वारा मनुष्य परम लक्ष्य को प्राप्त कर सकता है।",
    englishMeaning:
      "Therefore perform your duty continuously without attachment; selfless action can lead a person toward the highest goal.",
    explanation:
      "This is one of the central principles of Karma Yoga."
  },

  {
    verseNumber: 20,
    sanskrit: `कर्मणैव हि संसिद्धिमास्थिता जनकादयः ।
लोकसंग्रहमेवापि सम्पश्यन्कर्तुमर्हसि ॥३-२०॥`,
    hindiMeaning:
      "जनक आदि महापुरुषों ने कर्म द्वारा सिद्धि प्राप्त की। इसलिए लोगों के कल्याण और मार्गदर्शन के लिए कर्म करना चाहिए।",
    englishMeaning:
      "Great leaders such as Janaka attained perfection through action; one should also act for the welfare of society.",
    explanation:
      "Responsible action can serve both personal growth and social welfare."
  },

  {
    verseNumber: 21,
    sanskrit: `यद्यदाचरति श्रेष्ठस्तत्तदेवेतरो जनः ।
स यत्प्रमाणं कुरुते लोकस्तदनुवर्तते ॥३-२१॥`,
    hindiMeaning:
      "श्रेष्ठ व्यक्ति जैसा आचरण करता है, सामान्य लोग भी वैसा ही करते हैं। उसके द्वारा स्थापित आदर्श का लोग अनुसरण करते हैं।",
    englishMeaning:
      "Whatever a respected person does becomes an example for others, who tend to follow the standards he establishes.",
    explanation:
      "Leaders have a responsibility because their actions influence society."
  },

  {
    verseNumber: 22,
    sanskrit: `न मे पार्थास्ति कर्तव्यं त्रिषु लोकेषु किञ्चन ।
नानवाप्तमवाप्तव्यं वर्त एव च कर्मणि ॥३-२२॥`,
    hindiMeaning:
      "हे पार्थ, तीनों लोकों में मेरे लिए कोई व्यक्तिगत कर्तव्य शेष नहीं है, फिर भी मैं कर्म करता रहता हूँ।",
    englishMeaning:
      "Krishna says that although He has nothing personal to gain, He continues to act.",
    explanation:
      "Selfless action is performed not for personal need but for the larger good."
  },

  {
    verseNumber: 23,
    sanskrit: `यदि ह्यहं न वर्तेयं जातु कर्मण्यतन्द्रितः ।
मम वर्त्मानुवर्तन्ते मनुष्याः पार्थ सर्वशः ॥३-२३॥`,
    hindiMeaning:
      "यदि मैं कर्म करना छोड़ दूँ, तो लोग भी मेरे मार्ग का अनुसरण करके कर्म करना छोड़ सकते हैं।",
    englishMeaning:
      "If Krishna were to stop acting, people would follow that example and abandon their responsibilities.",
    explanation:
      "A leader's conduct can strongly influence the conduct of others."
  },

  {
    verseNumber: 24,
    sanskrit: `उत्सीदेयुरिमे लोका न कुर्यां कर्म चेदहम् ।
सङ्करस्य च कर्ता स्यामुपहन्यामिमाः प्रजाः ॥३-२४॥`,
    hindiMeaning:
      "यदि मैं कर्म न करूँ तो संसार की व्यवस्था बिगड़ जाएगी और लोगों के जीवन में अव्यवस्था उत्पन्न होगी।",
    englishMeaning:
      "If Krishna stopped performing His role, social order would suffer and confusion would spread.",
    explanation:
      "Responsible action helps preserve order and stability."
  },

  {
    verseNumber: 25,
    sanskrit: `सक्ताः कर्मण्यविद्वांसो यथा कुर्वन्ति भारत ।
कुर्याद्विद्वांस्तथासक्तश्चिकीर्षुर्लोकसंग्रहम् ॥३-२५॥`,
    hindiMeaning:
      "अज्ञानी लोग जिस प्रकार आसक्ति से कर्म करते हैं, उसी प्रकार ज्ञानी व्यक्ति भी कर्म करे, लेकिन बिना आसक्ति के और लोककल्याण की भावना से।",
    englishMeaning:
      "The wise should act diligently like ordinary people do, but without attachment and with the welfare of society in mind.",
    explanation:
      "Wisdom changes the motivation behind action rather than simply stopping action."
  },

  {
    verseNumber: 26,
    sanskrit: `न बुद्धिभेदं जनयेदज्ञानां कर्मसङ्गिनाम् ।
जोषयेत्सर्वकर्माणि विद्वान् युक्तः समाचरन् ॥३-२६॥`,
    hindiMeaning:
      "ज्ञानी व्यक्ति कर्म में लगे अज्ञानी लोगों की बुद्धि को भ्रमित न करे, बल्कि स्वयं उचित कर्म करके उन्हें सही मार्ग पर प्रेरित करे।",
    englishMeaning:
      "A wise person should not confuse those attached to action; instead, by acting properly, he should encourage them to perform their duties.",
    explanation:
      "Teaching should guide people gradually rather than create unnecessary confusion."
  },

  {
    verseNumber: 27,
    sanskrit: `प्रकृतेः क्रियमाणानि गुणैः कर्माणि सर्वशः ।
अहङ्कारविमूढात्मा कर्ताहमिति मन्यते ॥३-२७॥`,
    hindiMeaning:
      "प्रकृति के गुण ही सभी कर्म करवाते हैं, लेकिन अहंकार से मोहित व्यक्ति सोचता है कि मैं ही सब कुछ करने वाला हूँ।",
    englishMeaning:
      "The qualities of nature perform actions, while a person deluded by ego thinks, 'I alone am the doer.'",
    explanation:
      "Understanding nature and ego helps reduce the illusion of individual control."
  },

  {
    verseNumber: 28,
    sanskrit: `तत्त्ववित्तु महाबाहो गुणकर्मविभागयोः ।
गुणा गुणेषु वर्तन्त इति मत्वा न सज्जते ॥३-२८॥`,
    hindiMeaning:
      "जो तत्व को जानता है वह प्रकृति के गुणों और उनके कार्यों को समझकर उनसे आसक्त नहीं होता।",
    englishMeaning:
      "One who understands the interaction of nature's qualities knows that the qualities operate among themselves and therefore remains unattached.",
    explanation:
      "Knowledge allows a person to observe actions without becoming unnecessarily attached."
  },

  {
    verseNumber: 29,
    sanskrit: `प्रकृतेर्गुणसम्मूढाः सज्जन्ते गुणकर्मसु ।
तानकृत्स्नविदो मन्दान्कृत्स्नविन्न विचालयेत् ॥३-२९॥`,
    hindiMeaning:
      "प्रकृति के गुणों से मोहित लोग उनके कार्यों में आसक्त रहते हैं। पूर्ण ज्ञान वाला व्यक्ति उन्हें अचानक भ्रमित न करे।",
    englishMeaning:
      "Those influenced by nature's qualities remain attached to their activities; the wise should guide them without causing unnecessary disturbance.",
    explanation:
      "Spiritual guidance should be patient and appropriate to a person's level of understanding."
  },

  {
    verseNumber: 30,
    sanskrit: `मयि सर्वाणि कर्माणि संन्यस्याध्यात्मचेतसा ।
निराशीर्निर्ममो भूत्वा युध्यस्व विगतज्वरः ॥३-३०॥`,
    hindiMeaning:
      "सभी कर्म मुझे समर्पित करके, आशा और ममता से मुक्त होकर तथा चिंता छोड़कर अपना कर्तव्य करो।",
    englishMeaning:
      "Dedicate all actions to the Divine, free yourself from selfish expectation and possessiveness, and perform your duty with a calm mind.",
    explanation:
      "The ideal Karma Yogi acts with dedication but without egoistic attachment."
  },

  {
    verseNumber: 31,
    sanskrit: `ये मे मतमिदं नित्यमनुतिष्ठन्ति मानवाः ।
श्रद्धावन्तोऽनसूयन्तो मुच्यन्ते तेऽपि कर्मभिः ॥३-३१॥`,
    hindiMeaning:
      "जो लोग श्रद्धा के साथ इस शिक्षा का पालन करते हैं और दोष नहीं निकालते, वे कर्म के बंधन से मुक्त हो जाते हैं।",
    englishMeaning:
      "Those who faithfully follow this teaching without hostile criticism become free from the bondage created by action.",
    explanation:
      "Faithful practice transforms knowledge into spiritual freedom."
  },

  {
    verseNumber: 32,
    sanskrit: `ये त्वेतदभ्यसूयन्तो नानुतिष्ठन्ति मे मतम् ।
सर्वज्ञानविमूढांस्तान्विद्धि नष्टानचेतसः ॥३-३२॥`,
    hindiMeaning:
      "जो लोग इस शिक्षा को दोषपूर्ण मानकर इसका पालन नहीं करते, वे अपने ही अज्ञान के कारण मार्ग से भटक जाते हैं।",
    englishMeaning:
      "Those who reject this teaching without understanding it remain confused and lose the benefit of spiritual knowledge.",
    explanation:
      "Rejecting wisdom without understanding can prevent growth."
  },

  {
    verseNumber: 33,
    sanskrit: `सदृशं चेष्टते स्वस्याः प्रकृतेर्ज्ञानवानपि ।
प्रकृतिं यान्ति भूतानि निग्रहः किं करिष्यति ॥३-३३॥`,
    hindiMeaning:
      "ज्ञानी व्यक्ति भी अपनी प्रकृति के अनुसार कार्य करता है। सभी प्राणी अपनी प्रकृति का अनुसरण करते हैं; केवल बाहरी दबाव पर्याप्त नहीं।",
    englishMeaning:
      "Even a knowledgeable person acts according to nature; all beings are influenced by their inherent tendencies.",
    explanation:
      "Real transformation requires understanding and gradually mastering one's tendencies."
  },

  {
    verseNumber: 34,
    sanskrit: `इन्द्रियस्येन्द्रियस्यार्थे रागद्वेषौ व्यवस्थितौ ।
तयोर्न वशमागच्छेत्तौ ह्यस्य परिपन्थिनौ ॥३-३४॥`,
    hindiMeaning:
      "प्रत्येक इन्द्रिय के विषय में आकर्षण और द्वेष रहते हैं। मनुष्य को इनके वश में नहीं होना चाहिए क्योंकि ये उसके मार्ग में बाधक हैं।",
    englishMeaning:
      "Attachment and aversion exist toward sense objects; one should not become controlled by them because they obstruct inner freedom.",
    explanation:
      "Balanced awareness is better than being ruled by likes and dislikes."
  },

  {
    verseNumber: 35,
    sanskrit: `श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात् ।
स्वधर्मे निधनं श्रेयः परधर्मो भयावहः ॥३-३५॥`,
    hindiMeaning:
      "दूसरे के कर्तव्य को अच्छी तरह करने से अपना कर्तव्य अपूर्ण रूप से करना भी श्रेष्ठ है। अपने धर्म में मृत्यु भी कल्याणकारी है।",
    englishMeaning:
      "It is better to follow one's own duty imperfectly than to perform another's duty perfectly; following one's own path is safer.",
    explanation:
      "The verse emphasizes authenticity and responsibility according to one's proper role."
  },

  {
    verseNumber: 36,
    sanskrit: `अर्जुन उवाच ।
अथ केन प्रयुक्तोऽयं पापं चरति पूरुषः ।
अनिच्छन्नपि वार्ष्णेय बलादिव नियोजितः ॥३-३६॥`,
    hindiMeaning:
      "अर्जुन पूछते हैं कि मनुष्य अपनी इच्छा न होते हुए भी किस शक्ति से पाप करने के लिए प्रेरित हो जाता है?",
    englishMeaning:
      "Arjuna asks what force makes a person commit wrong actions even when he does not truly wish to do so.",
    explanation:
      "Arjuna asks about the inner force that overcomes good judgment."
  },

  {
    verseNumber: 37,
    sanskrit: `श्रीभगवानुवाच ।
काम एष क्रोध एष रजोगुणसमुद्भवः ।
महाशनो महापाप्मा विद्ध्येनमिह वैरिणम् ॥३-३७॥`,
    hindiMeaning:
      "श्रीकृष्ण कहते हैं कि इच्छा और उससे उत्पन्न क्रोध रजोगुण से पैदा होते हैं। यही मनुष्य के बड़े शत्रु हैं।",
    englishMeaning:
      "Krishna identifies desire and anger, arising from the quality of passion, as powerful enemies that lead a person toward wrongdoing.",
    explanation:
      "Uncontrolled desire can turn into anger when it is obstructed."
  },

  {
    verseNumber: 38,
    sanskrit: `धूमेनाव्रियते वह्निर्यथादर्शो मलेन च ।
यथोल्बेनावृतो गर्भस्तथा तेनेदमावृतम् ॥३-३८॥`,
    hindiMeaning:
      "जैसे धुएँ से अग्नि, धूल से दर्पण और गर्भ झिल्ली से ढका रहता है, वैसे ही इच्छा ज्ञान को ढक देती है।",
    englishMeaning:
      "Just as smoke covers fire, dust covers a mirror and a covering surrounds an embryo, desire obscures wisdom.",
    explanation:
      "Desire does not destroy wisdom completely; it hides its clarity."
  },

  {
    verseNumber: 39,
    sanskrit: `आवृतं ज्ञानमेतेन ज्ञानिनो नित्यवैरिणा ।
कामरूपेण कौन्तेय दुष्पूरेणानलेन च ॥३-३९॥`,
    hindiMeaning:
      "हे अर्जुन, कभी संतुष्ट न होने वाली इच्छा के रूप में यह शत्रु ज्ञानी व्यक्ति के ज्ञान को भी ढक देता है।",
    englishMeaning:
      "Desire, which is never fully satisfied, covers knowledge and becomes a constant enemy of wisdom.",
    explanation:
      "Uncontrolled desire can continually disturb even a knowledgeable person."
  },

  {
    verseNumber: 40,
    sanskrit: `इन्द्रियाणि मनो बुद्धिरस्याधिष्ठानमुच्यते ।
एतैर्विमोहयत्येष ज्ञानमावृत्य देहिनम् ॥३-४०॥`,
    hindiMeaning:
      "इन्द्रियाँ, मन और बुद्धि इच्छा के निवास स्थान माने गए हैं। इनके द्वारा इच्छा मनुष्य के ज्ञान को ढक देती है।",
    englishMeaning:
      "The senses, mind and intellect are described as places where desire operates and through them it obscures one's wisdom.",
    explanation:
      "Desire can influence perception, thought and judgment."
  },

  {
    verseNumber: 41,
    sanskrit: `तस्मात्त्वमिन्द्रियाण्यादौ नियम्य भरतर्षभ ।
पाप्मानं प्रजहि ह्येनं ज्ञानविज्ञाननाशनम् ॥३-४१॥`,
    hindiMeaning:
      "इसलिए पहले इन्द्रियों को नियंत्रित करो और उस इच्छा रूपी शत्रु को दूर करो जो ज्ञान और आत्मबोध को नष्ट करता है।",
    englishMeaning:
      "Therefore first control the senses and overcome the desire that obstructs knowledge and spiritual realization.",
    explanation:
      "Sense discipline is an important step toward mastering desire."
  },

  {
    verseNumber: 42,
    sanskrit: `इन्द्रियाणि पराण्याहुरिन्द्रियेभ्यः परं मनः ।
मनसस्तु परा बुद्धिर्यो बुद्धेः परतस्तु सः ॥३-४२॥`,
    hindiMeaning:
      "इन्द्रियों को शरीर से श्रेष्ठ, मन को इन्द्रियों से श्रेष्ठ और बुद्धि को मन से श्रेष्ठ कहा गया है; आत्मा बुद्धि से भी श्रेष्ठ है।",
    englishMeaning:
      "The senses are higher than the body, the mind is higher than the senses, intellect is higher than the mind, and the Self is higher than the intellect.",
    explanation:
      "The verse presents a hierarchy for understanding and mastering inner life."
  },

  {
    verseNumber: 43,
    sanskrit: `एवं बुद्धेः परं बुद्ध्वा संस्तभ्यात्मानमात्मना ।
जहि शत्रुं महाबाहो कामरूपं दुरासदम् ॥३-४३॥`,
    hindiMeaning:
      "इस प्रकार बुद्धि से भी श्रेष्ठ आत्मा को जानकर और आत्मबल से मन को नियंत्रित करके इच्छा रूपी कठिन शत्रु पर विजय प्राप्त करो।",
    englishMeaning:
      "Knowing the Self as higher than the intellect and mastering the lower self through the higher Self, overcome desire, the difficult enemy.",
    explanation:
      "Chapter 3 concludes by teaching self-mastery as the way to overcome desire."
  }
];

const seedChapter3 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 3
    });

    const data = shlokas.map((shloka) => ({
      chapterNumber: 3,
      verseNumber: shloka.verseNumber,
      sanskrit: shloka.sanskrit,
      transliteration: "",
      hindiMeaning: shloka.hindiMeaning,
      englishMeaning: shloka.englishMeaning,
      explanation: shloka.explanation
    }));

    await Shloka.insertMany(data);

    console.log("=================================");
    console.log("Chapter 3 inserted successfully!");
    console.log(`Total shlokas inserted: ${data.length}`);
    console.log("Sanskrit: YES");
    console.log("Hindi Meaning: YES");
    console.log("English Meaning: YES");
    console.log("Explanation: YES");
    console.log("=================================");

    await mongoose.disconnect();
    process.exit(0);

  } catch (error) {
    console.error("Chapter 3 Seed Error:", error.message);

    await mongoose.disconnect();
    process.exit(1);
  }
};

seedChapter3();