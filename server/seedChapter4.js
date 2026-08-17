require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 4,
    verseNumber: 1,
    sanskrit: `श्रीभगवानुवाच |
इमं विवस्वते योगं प्रोक्तवानहमव्ययम् |
विवस्वान्मनवे प्राह मनुरिक्ष्वाकवेऽब्रवीत् ||४-१||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — मैंने इस अविनाशी योग को सूर्यदेव विवस्वान को बताया था। विवस्वान ने इसे मनु को और मनु ने इक्ष्वाकु को बताया।",
    englishMeaning:
      "The Supreme Lord said: I taught this imperishable yoga to the sun-god Vivasvan. Vivasvan taught it to Manu, and Manu taught it to Ikshvaku.",
    explanation:
      "भगवान बताते हैं कि यह योग अत्यंत प्राचीन है और गुरु-शिष्य परंपरा के माध्यम से आगे बढ़ा।",
  },

  {
    chapterNumber: 4,
    verseNumber: 2,
    sanskrit: `एवं परम्पराप्राप्तमिमं राजर्षयो विदुः |
स कालेनेह महता योगो नष्टः परन्तप ||४-२||`,
    hindiMeaning:
      "इस प्रकार परंपरा से प्राप्त इस योग को राजर्षियों ने जाना। लेकिन लंबे समय के अंतराल में यह योग इस संसार में लुप्त हो गया।",
    englishMeaning:
      "This supreme science was thus received through the chain of disciplic succession, and the saintly kings understood it. But over time this knowledge was lost.",
    explanation:
      "आध्यात्मिक ज्ञान को गुरु-शिष्य परंपरा के माध्यम से सुरक्षित रखना आवश्यक है।",
  },

  {
    chapterNumber: 4,
    verseNumber: 3,
    sanskrit: `स एवायं मया तेऽद्य योगः प्रोक्तः पुरातनः |
भक्तोऽसि मे सखा चेति रहस्यं ह्येतदुत्तमम् ||४-३||`,
    hindiMeaning:
      "आज मैंने वही प्राचीन योग तुम्हें बताया है क्योंकि तुम मेरे भक्त और मित्र हो। यह अत्यंत श्रेष्ठ और गुप्त रहस्य है।",
    englishMeaning:
      "That same ancient yoga is today taught by Me to you because you are My devotee and friend. This is indeed the supreme secret.",
    explanation:
      "भगवान अर्जुन को यह ज्ञान इसलिए देते हैं क्योंकि अर्जुन उनके भक्त और मित्र हैं तथा इस ज्ञान को समझने के योग्य हैं।",
  },

  {
    chapterNumber: 4,
    verseNumber: 4,
    sanskrit: `अर्जुन उवाच |
अपरं भवतो जन्म परं जन्म विवस्वतः |
कथमेतद्विजानीयां त्वमादौ प्रोक्तवानिति ||४-४||`,
    hindiMeaning:
      "अर्जुन ने कहा — आपका जन्म तो हाल का है और विवस्वान का जन्म बहुत पहले हुआ था। फिर मैं यह कैसे समझूं कि आपने प्रारंभ में यह योग उन्हें बताया था?",
    englishMeaning:
      "Arjuna said: Your birth is later, while the birth of Vivasvan was much earlier. How am I to understand that You instructed this yoga to him in the beginning?",
    explanation:
      "अर्जुन भगवान के दिव्य स्वरूप और उनके प्राचीन अस्तित्व को लेकर प्रश्न करते हैं।",
  },

  {
    chapterNumber: 4,
    verseNumber: 5,
    sanskrit: `श्रीभगवानुवाच |
बहूनि मे व्यतीतानि जन्मानि तव चार्जुन |
तान्यहं वेद सर्वाणि न त्वं वेत्थ परन्तप ||४-५||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — हे अर्जुन! मेरे और तुम्हारे अनेक जन्म बीत चुके हैं। मुझे वे सभी जन्म ज्ञात हैं, लेकिन तुम्हें उनका ज्ञान नहीं है।",
    englishMeaning:
      "The Supreme Lord said: O Arjuna, many births of Mine and yours have passed. I remember all of them, but you do not remember them.",
    explanation:
      "भगवान अपने दिव्य स्वरूप और जीव के सामान्य जन्म-मरण के अंतर को बताते हैं।",
  },

  {
    chapterNumber: 4,
    verseNumber: 6,
    sanskrit: `अजोऽपि सन्नव्ययात्मा भूतानामीश्वरोऽपि सन् |
प्रकृतिं स्वामधिष्ठाय सम्भवाम्यात्ममायया ||४-६||`,
    hindiMeaning:
      "यद्यपि मैं अजन्मा और अविनाशी हूं तथा सभी प्राणियों का ईश्वर हूं, फिर भी अपनी प्रकृति को अधीन करके अपनी योगमाया से प्रकट होता हूं।",
    englishMeaning:
      "Although I am unborn and imperishable, and although I am the Lord of all beings, I appear by My own divine power.",
    explanation:
      "भगवान बताते हैं कि उनका अवतार सामान्य जीवों की तरह कर्म के कारण नहीं होता, बल्कि वे अपनी दिव्य शक्ति से प्रकट होते हैं।",
  },

  {
    chapterNumber: 4,
    verseNumber: 7,
    sanskrit: `यदा यदा हि धर्मस्य ग्लानिर्भवति भारत |
अभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम् ||४-७||`,
    hindiMeaning:
      "हे भारत! जब-जब धर्म की हानि और अधर्म की वृद्धि होती है, तब-तब मैं स्वयं को प्रकट करता हूं।",
    englishMeaning:
      "Whenever there is a decline of righteousness and an increase of unrighteousness, I manifest Myself.",
    explanation:
      "भगवान धर्म की रक्षा और अधर्म के नाश के लिए समय-समय पर अवतार लेते हैं।",
  },

  {
    chapterNumber: 4,
    verseNumber: 8,
    sanskrit: `परित्राणाय साधूनां विनाशाय च दुष्कृताम् |
धर्मसंस्थापनार्थाय सम्भवामि युगे युगे ||४-८||`,
    hindiMeaning:
      "साधुओं की रक्षा, दुष्टों के विनाश और धर्म की स्थापना के लिए मैं प्रत्येक युग में प्रकट होता हूं।",
    englishMeaning:
      "I appear to protect the righteous, destroy the wicked, and establish the principles of righteousness. I manifest Myself age after age.",
    explanation:
      "भगवान के अवतार का मुख्य उद्देश्य धर्म की रक्षा, अधर्म का विनाश और संसार में संतुलन स्थापित करना है।",
  },

  {
    chapterNumber: 4,
    verseNumber: 9,
    sanskrit: `जन्म कर्म च मे दिव्यमेवं यो वेत्ति तत्त्वतः |
त्यक्त्वा देहं पुनर्जन्म नैति मामेति सोऽर्जुन ||४-९||`,
    hindiMeaning:
      "हे अर्जुन! जो मेरे दिव्य जन्म और कर्मों के सत्य को जानता है, वह शरीर त्यागने के बाद पुनर्जन्म को प्राप्त नहीं होता बल्कि मुझे प्राप्त होता है।",
    englishMeaning:
      "One who understands the divine nature of My birth and activities in truth does not take birth again after leaving the body, but attains Me.",
    explanation:
      "भगवान के दिव्य स्वरूप और कर्मों को वास्तविक ज्ञान से समझने वाला व्यक्ति जन्म-मरण के चक्र से मुक्त हो जाता है।",
  },

  {
    chapterNumber: 4,
    verseNumber: 10,
    sanskrit: `वीतरागभयक्रोधा मन्मया मामुपाश्रिताः |
बहवो ज्ञानतपसा पूता मद्भावमागताः ||४-१०||`,
    hindiMeaning:
      "जिन लोगों ने आसक्ति, भय और क्रोध को त्यागकर मेरा आश्रय लिया और ज्ञान रूपी तपस्या से स्वयं को शुद्ध किया, उन्होंने मेरे दिव्य स्वरूप को प्राप्त किया।",
    englishMeaning:
      "Freed from attachment, fear and anger, and absorbed in Me, many have attained My divine nature through the purification of knowledge and spiritual discipline.",
    explanation:
      "भक्ति, ज्ञान और आत्मसंयम के द्वारा मनुष्य अपने भीतर की आसक्ति, भय और क्रोध को दूर कर सकता है।",
  },

  {
    chapterNumber: 4,
    verseNumber: 11,
    sanskrit: `ये यथा मां प्रपद्यन्ते तांस्तथैव भजाम्यहम् |
मम वर्त्मानुवर्तन्ते मनुष्याः पार्थ सर्वशः ||४-११||`,
    hindiMeaning:
      "जो जिस प्रकार मेरी शरण में आते हैं, मैं उन्हें उसी प्रकार स्वीकार करता हूं। हे अर्जुन! सभी मनुष्य किसी न किसी रूप में मेरे ही मार्ग का अनुसरण करते हैं।",
    englishMeaning:
      "As people surrender to Me, I reciprocate with them accordingly. Everyone follows My path in all respects, O Arjuna.",
    explanation:
      "भगवान बताते हैं कि मनुष्य जिस भावना और मार्ग से उनकी ओर बढ़ता है, उसी के अनुसार उसे आध्यात्मिक अनुभव प्राप्त होता है।",
  },

  {
    chapterNumber: 4,
    verseNumber: 12,
    sanskrit: `काङ्क्षन्तः कर्मणां सिद्धिं यजन्त इह देवताः |
क्षिप्रं हि मानुषे लोके सिद्धिर्भवति कर्मजा ||४-१२||`,
    hindiMeaning:
      "जो लोग अपने कर्मों में सफलता चाहते हैं, वे इस संसार में देवताओं की पूजा करते हैं, क्योंकि मनुष्य के संसार में कर्मों से प्राप्त सफलता शीघ्र मिलती है।",
    englishMeaning:
      "Those who desire success in their actions worship the demigods, because success born of action comes quickly in the human world.",
    explanation:
      "मनुष्य अपनी इच्छाओं की पूर्ति के लिए विभिन्न साधनों का सहारा लेता है, लेकिन स्थायी आध्यात्मिक लक्ष्य इससे अलग है।",
  },

  {
  chapterNumber: 4,
  verseNumber: 13,
  sanskrit: `चातुर्वर्ण्यं मया सृष्टं गुणकर्मविभागशः |
तस्य कर्तारमपि मां विद्ध्यकर्तारमव्ययम् ||४-१३||`,
  hindiMeaning:
    "चारों वर्णों की व्यवस्था मैंने गुण और कर्म के विभाग के अनुसार बनाई है। यद्यपि मैं इसका कर्ता हूं, फिर भी मुझे अविनाशी और अकर्ता जानो।",
  englishMeaning:
    "The fourfold order was created by Me according to qualities and actions. Although I am its creator, know Me as the imperishable non-doer.",
  explanation:
    "यह श्लोक बताता है कि मनुष्य की भूमिका उसके गुण और कर्म के अनुसार समझी जाती है।"
},

{
  chapterNumber: 4,
  verseNumber: 14,
  sanskrit: `न मां कर्माणि लिम्पन्ति न मे कर्मफले स्पृहा |
इति मां योऽभिजानाति कर्मभिर्न स बध्यते ||४-१४||`,
  hindiMeaning:
    "कर्म मुझे लिप्त नहीं करते और न ही मुझे कर्मों के फल की इच्छा है। जो मुझे इस प्रकार जानता है, वह भी कर्मों से बंधता नहीं है।",
  englishMeaning:
    "Actions do not bind Me, nor do I have desire for their fruits. One who knows Me in this way is not bound by actions.",
  explanation:
    "निष्काम भाव से कर्म करने पर व्यक्ति कर्म के बंधन से मुक्त रह सकता है।"
},

{
  chapterNumber: 4,
  verseNumber: 15,
  sanskrit: `एवं ज्ञात्वा कृतं कर्म पूर्वैरपि मुमुक्षुभिः |
कुरु कर्मैव तस्मात्त्वं पूर्वैः पूर्वतरं कृतम् ||४-१५||`,
  hindiMeaning:
    "इस सत्य को जानकर प्राचीन काल के मुक्ति चाहने वाले लोगों ने भी कर्म किए। इसलिए तुम भी अपने पूर्वजों द्वारा किए गए कर्मों के अनुसार अपना कर्तव्य करो।",
  englishMeaning:
    "Knowing this, seekers of liberation in ancient times performed action. Therefore, perform your duty as the ancients did.",
  explanation:
    "ज्ञान प्राप्त करने के बाद भी अपने कर्तव्य से भागना उचित नहीं है।"
},

{
  chapterNumber: 4,
  verseNumber: 16,
  sanskrit: `किं कर्म किमकर्मेति कवयोऽप्यत्र मोहिताः |
तत्ते कर्म प्रवक्ष्यामि यज्ज्ञात्वा मोक्ष्यसेऽशुभात् ||४-१६||`,
  hindiMeaning:
    "कर्म क्या है और अकर्म क्या है, इस विषय में बुद्धिमान लोग भी भ्रमित होते हैं। इसलिए मैं तुम्हें कर्म का वास्तविक ज्ञान बताऊंगा, जिसे जानकर तुम अशुभ से मुक्त हो जाओगे।",
  englishMeaning:
    "Even the wise are confused about what is action and what is inaction. I shall explain action to you, knowing which you will be freed from evil.",
  explanation:
    "कर्म की वास्तविक प्रकृति को समझना आध्यात्मिक जीवन में बहुत महत्वपूर्ण है।"
},

{
  chapterNumber: 4,
  verseNumber: 17,
  sanskrit: `कर्मणो ह्यपि बोद्धव्यं बोद्धव्यं च विकर्मणः |
अकर्मणश्च बोद्धव्यं गहना कर्मणो गतिः ||४-१७||`,
  hindiMeaning:
    "कर्म को जानना चाहिए, विकर्म को भी जानना चाहिए और अकर्म को भी जानना चाहिए, क्योंकि कर्म की गति अत्यंत गहन है।",
  englishMeaning:
    "One must understand action, forbidden action, and inaction, for the nature of action is very difficult to understand.",
  explanation:
    "कर्म के परिणाम और उसकी आध्यात्मिक प्रकृति को समझना सरल नहीं है।"
},

{
  chapterNumber: 4,
  verseNumber: 18,
  sanskrit: `कर्मण्यकर्म यः पश्येदकर्मणि च कर्म यः |
स बुद्धिमान्मनुष्येषु स युक्तः कृत्स्नकर्मकृत् ||४-१८||`,
  hindiMeaning:
    "जो कर्म में अकर्म और अकर्म में कर्म को देखता है, वही मनुष्यों में बुद्धिमान है और वही वास्तव में योगी है।",
  englishMeaning:
    "One who sees inaction in action and action in inaction is truly wise and is a perfect performer of all actions.",
  explanation:
    "बाहरी कर्म से अधिक महत्वपूर्ण उसके पीछे की भावना और चेतना है।"
},

{
  chapterNumber: 4,
  verseNumber: 19,
  sanskrit: `यस्य सर्वे समारम्भाः कामसङ्कल्पवर्जिताः |
ज्ञानाग्निदग्धकर्माणं तमाहुः पण्डितं बुधाः ||४-१९||`,
  hindiMeaning:
    "जिसके सभी कर्म इच्छा और संकल्प से मुक्त हैं और जिसके कर्म ज्ञान की अग्नि में भस्म हो चुके हैं, उसे ज्ञानी पुरुष पंडित कहते हैं।",
  englishMeaning:
    "One whose actions are free from selfish desire and whose actions are burned by the fire of knowledge is called wise.",
  explanation:
    "निष्काम कर्म और ज्ञान मनुष्य को कर्मबंधन से मुक्त करते हैं।"
},

{
  chapterNumber: 4,
  verseNumber: 20,
  sanskrit: `त्यक्त्वा कर्मफलासङ्गं नित्यतृप्तो निराश्रयः |
कर्मण्यभिप्रवृत्तोऽपि नैव किञ्चित्करोति सः ||४-२०||`,
  hindiMeaning:
    "जो कर्मों के फल की आसक्ति त्यागकर सदा संतुष्ट और किसी बाहरी आश्रय पर निर्भर नहीं रहता, वह कर्म करते हुए भी वास्तव में बंधता नहीं है।",
  englishMeaning:
    "Abandoning attachment to the fruits of action, ever satisfied and independent, one may act without being bound by action.",
  explanation:
    "फल की चिंता छोड़कर कर्तव्य करना मन को स्वतंत्र और शांत बनाता है।"
},

{
  chapterNumber: 4,
  verseNumber: 21,
  sanskrit: `निराशीर्यतचित्तात्मा त्यक्तसर्वपरिग्रहः |
शारीरं केवलं कर्म कुर्वन्नाप्नोति किल्बिषम् ||४-२१||`,
  hindiMeaning:
    "जिसने इच्छाओं और आसक्ति को त्याग दिया है तथा अपने मन और इंद्रियों को नियंत्रित किया है, वह केवल शरीर-निर्वाह के लिए कर्म करते हुए पाप से नहीं बंधता।",
  englishMeaning:
    "Free from expectations, controlling the mind and senses, and giving up possessiveness, one incurs no sin by performing necessary bodily actions.",
  explanation:
    "संयम और अनासक्ति के साथ किया गया आवश्यक कर्म बंधन उत्पन्न नहीं करता।"
},

{
  chapterNumber: 4,
  verseNumber: 22,
  sanskrit: `यदृच्छालाभसन्तुष्टो द्वन्द्वातीतो विमत्सरः |
समः सिद्धावसिद्धौ च कृत्वापि न निबध्यते ||४-२२||`,
  hindiMeaning:
    "जो बिना अधिक अपेक्षा के प्राप्त वस्तु से संतुष्ट रहता है, द्वंद्वों से ऊपर उठ चुका है और सफलता-असफलता में समान रहता है, वह कर्म करके भी बंधता नहीं।",
  englishMeaning:
    "Content with whatever comes naturally, free from duality and envy, and equipoised in success and failure, one is not bound even while acting.",
  explanation:
    "सफलता और असफलता में समान भाव रखना कर्मयोग की महत्वपूर्ण विशेषता है।"
},

{
  chapterNumber: 4,
  verseNumber: 23,
  sanskrit: `गतसङ्गस्य मुक्तस्य ज्ञानावस्थितचेतसः |
यज्ञायाचरतः कर्म समग्रं प्रविलीयते ||४-२३||`,
  hindiMeaning:
    "जिसकी आसक्ति समाप्त हो गई है, जो मुक्त है और जिसका चित्त ज्ञान में स्थित है, उसके यज्ञभाव से किए गए कर्म पूरी तरह विलीन हो जाते हैं।",
  englishMeaning:
    "For one who is free from attachment, liberated, and established in knowledge, actions performed as sacrifice completely dissolve.",
  explanation:
    "जब कर्म व्यक्तिगत स्वार्थ के बजाय समर्पण की भावना से किया जाता है तो उसका बंधन समाप्त हो जाता है।"
},

{
  chapterNumber: 4,
  verseNumber: 24,
  sanskrit: `ब्रह्मार्पणं ब्रह्म हविर्ब्रह्माग्नौ ब्रह्मणा हुतम् |
ब्रह्मैव तेन गन्तव्यं ब्रह्मकर्मसमाधिना ||४-२४||`,
  hindiMeaning:
    "अर्पण ब्रह्म है, हवि ब्रह्म है, ब्रह्मरूपी अग्नि में ब्रह्म द्वारा आहुति दी जाती है। जो ब्रह्म में कर्म की समाधि रखता है, वह ब्रह्म को ही प्राप्त होता है।",
  englishMeaning:
    "The offering is Brahman, the oblation is Brahman, and it is offered by Brahman into the fire of Brahman. One who is absorbed in Brahman through action attains Brahman.",
  explanation:
    "जब हर कर्म में परम सत्य का अनुभव किया जाता है तब कर्म आध्यात्मिक साधना बन जाता है।"
},

{
  chapterNumber: 4,
  verseNumber: 25,
  sanskrit: `दैवमेवापरे यज्ञं योगिनः पर्युपासते |
ब्रह्माग्नावपरे यज्ञं यज्ञेनैवोपजुह्वति ||४-२५||`,
  hindiMeaning:
    "कुछ योगी देवताओं की उपासना रूपी यज्ञ करते हैं और कुछ ब्रह्मरूपी अग्नि में आत्मा को यज्ञ के रूप में अर्पित करते हैं।",
  englishMeaning:
    "Some yogis worship the divine through sacrifice, while others offer themselves into the fire of Brahman through the sacrifice of knowledge.",
  explanation:
    "आध्यात्मिक साधना के अनेक मार्ग हो सकते हैं, लेकिन उनका उद्देश्य आत्मशुद्धि है।"
},

{
  chapterNumber: 4,
  verseNumber: 26,
  sanskrit: `श्रोत्रादीनीन्द्रियाण्यन्ये संयमाग्निषु जुह्वति |
शब्दादीन्विषयानन्य इन्द्रियाग्निषु जुह्वति ||४-२६||`,
  hindiMeaning:
    "कुछ साधक अपनी श्रवण आदि इंद्रियों को संयम की अग्नि में अर्पित करते हैं और कुछ शब्द आदि विषयों को इंद्रियरूपी अग्नि में अर्पित करते हैं।",
  englishMeaning:
    "Some offer their senses into the fire of restraint, while others offer the objects of the senses into the fire of the senses.",
  explanation:
    "इंद्रियों पर नियंत्रण भी एक प्रकार की आध्यात्मिक साधना है।"
},

{
  chapterNumber: 4,
  verseNumber: 27,
  sanskrit: `सर्वाणीन्द्रियकर्माणि प्राणकर्माणि चापरे |
आत्मसंयमयोगाग्नौ जुह्वति ज्ञानदीपिते ||४-२७||`,
  hindiMeaning:
    "कुछ साधक ज्ञान से प्रकाशित आत्मसंयम की अग्नि में अपनी सभी इंद्रिय और प्राण संबंधी क्रियाओं को अर्पित करते हैं।",
  englishMeaning:
    "Others offer all the activities of the senses and life forces into the fire of self-control, kindled by knowledge.",
  explanation:
    "ज्ञान और आत्मसंयम के द्वारा मनुष्य अपनी इंद्रियों और जीवन-ऊर्जा को सही दिशा दे सकता है।"
},

{
  chapterNumber: 4,
  verseNumber: 28,
  sanskrit: `द्रव्ययज्ञास्तपोयज्ञा योगयज्ञास्तथापरे |
स्वाध्यायज्ञानयज्ञाश्च यतयः संशितव्रताः ||४-२८||`,
  hindiMeaning:
    "कुछ साधक द्रव्य का यज्ञ करते हैं, कुछ तप का, कुछ योग का और कुछ स्वाध्याय तथा ज्ञान का यज्ञ करते हैं।",
  englishMeaning:
    "Some perform sacrifice through material offerings, austerity, yoga, study of scriptures, and cultivation of knowledge.",
  explanation:
    "अलग-अलग प्रकार की साधनाएं मनुष्य को आत्मशुद्धि और ज्ञान की ओर ले जा सकती हैं।"
},

{
  chapterNumber: 4,
  verseNumber: 29,
  sanskrit: `अपाने जुह्वति प्राणं प्राणेऽपानं तथापरे |
प्राणापानगती रुद्ध्वा प्राणायामपरायणाः ||४-२९||`,
  hindiMeaning:
    "कुछ साधक प्राण को अपान में और अपान को प्राण में अर्पित करते हैं तथा प्राण और अपान की गति को नियंत्रित करके प्राणायाम में स्थित रहते हैं।",
  englishMeaning:
    "Others practice breath control by offering the outgoing breath into the incoming breath and the incoming breath into the outgoing breath.",
  explanation:
    "प्राणायाम और श्वास का संयम मन तथा शरीर को स्थिर करने की साधना के रूप में बताया गया है।"
},

{
  chapterNumber: 4,
  verseNumber: 30,
  sanskrit: `अपरे नियताहाराः प्राणान्प्राणेषु जुह्वति |
सर्वेऽप्येते यज्ञविदो यज्ञक्षपितकल्मषाः ||४-३०||`,
  hindiMeaning:
    "कुछ साधक नियमित आहार द्वारा प्राणों को प्राणों में अर्पित करते हैं। ये सभी यज्ञ को जानने वाले साधक यज्ञ द्वारा अपने पापों को नष्ट करते हैं।",
  englishMeaning:
    "Others regulate their food and offer the life forces into the life forces. All these practitioners of sacrifice become purified through sacrifice.",
  explanation:
    "संयमित जीवन और साधना व्यक्ति के भीतर शुद्धता विकसित करते हैं।"
},

{
  chapterNumber: 4,
  verseNumber: 31,
  sanskrit: `यज्ञशिष्टामृतभुजो यान्ति ब्रह्म सनातनम् |
नायं लोकोऽस्त्ययज्ञस्य कुतोऽन्यः कुरुसत्तम ||४-३१||`,
  hindiMeaning:
    "यज्ञ के शेष अमृत को ग्रहण करने वाले सनातन ब्रह्म को प्राप्त होते हैं। हे कुरुश्रेष्ठ! जो यज्ञ नहीं करता उसके लिए यह संसार भी सुखद नहीं है, फिर परलोक कैसे हो सकता है?",
  englishMeaning:
    "Those who partake of the remnants of sacrifice attain the eternal Brahman. For one who does not sacrifice, even this world is not truly fulfilling, what then of the next?",
  explanation:
    "त्याग, सेवा और समर्पण से जीवन में शुद्धता और संतोष आता है।"
},

{
  chapterNumber: 4,
  verseNumber: 32,
  sanskrit: `एवं बहुविधा यज्ञा वितता ब्रह्मणो मुखे |
कर्मजान्विद्धि तान्सर्वानेवं ज्ञात्वा विमोक्ष्यसे ||४-३२||`,
  hindiMeaning:
    "इस प्रकार ब्रह्म की वाणी में अनेक प्रकार के यज्ञ बताए गए हैं। इन सभी को कर्म से उत्पन्न जानकर इस सत्य को समझने पर तुम मुक्त हो जाओगे।",
  englishMeaning:
    "Thus many kinds of sacrifice are described in the Vedas. Know them all as arising from action, and knowing this, you will attain liberation.",
  explanation:
    "विभिन्न यज्ञ और साधनाएं कर्म के माध्यम से आत्मशुद्धि की ओर ले जाती हैं।"
},

{
  chapterNumber: 4,
  verseNumber: 33,
  sanskrit: `श्रेयान्द्रव्यमयाद्यज्ञाज्ज्ञानयज्ञः परन्तप |
सर्वं कर्माखिलं पार्थ ज्ञाने परिसमाप्यते ||४-३३||`,
  hindiMeaning:
    "हे परंतप! द्रव्य से किए गए यज्ञ की अपेक्षा ज्ञान का यज्ञ श्रेष्ठ है, क्योंकि सभी कर्म अंततः ज्ञान में ही पूर्ण होते हैं।",
  englishMeaning:
    "The sacrifice of knowledge is superior to sacrifice involving material objects, because all actions ultimately culminate in knowledge.",
  explanation:
    "भौतिक वस्तुओं के दान से अधिक महत्वपूर्ण सही ज्ञान प्राप्त करना और उसे जीवन में उतारना है।"
},

{
  chapterNumber: 4,
  verseNumber: 34,
  sanskrit: `तद्विद्धि प्रणिपातेन परिप्रश्नेन सेवया |
उपदेक्ष्यन्ति ते ज्ञानं ज्ञानिनस्तत्त्वदर्शिनः ||४-३४||`,
  hindiMeaning:
    "उस ज्ञान को विनम्रता से प्रणाम करके, उचित प्रश्न पूछकर और सेवा करके प्राप्त करो। तत्वदर्शी ज्ञानी तुम्हें वह ज्ञान प्रदान करेंगे।",
  englishMeaning:
    "Learn that knowledge by approaching the wise with humility, asking sincere questions, and serving them. Those who know the truth will teach you.",
  explanation:
    "सच्चे ज्ञान के लिए विनम्रता, जिज्ञासा और योग्य गुरु का मार्गदर्शन आवश्यक है।"
},

{
  chapterNumber: 4,
  verseNumber: 35,
  sanskrit: `यज्ज्ञात्वा न पुनर्मोहमेवं यास्यसि पाण्डव |
येन भूतान्यशेषाणि द्रक्ष्यस्यात्मन्यथो मयि ||४-३५||`,
  hindiMeaning:
    "हे पाण्डव! उस ज्ञान को प्राप्त करके तुम फिर मोह में नहीं पड़ोगे और उस ज्ञान से सभी प्राणियों को अपने भीतर तथा मुझमें स्थित देखोगे।",
  englishMeaning:
    "Having attained this knowledge, you will never again fall into delusion, and you will see all beings within yourself and also in Me.",
  explanation:
    "आध्यात्मिक ज्ञान से भेदभाव और अज्ञान का मोह कम होता है।"
},

{
  chapterNumber: 4,
  verseNumber: 36,
  sanskrit: `अपि चेदसि पापेभ्यः सर्वेभ्यः पापकृत्तमः |
सर्वं ज्ञानप्लवेनैव वृजिनं सन्तरिष्यसि ||४-३६||`,
  hindiMeaning:
    "यदि तुम सभी पापियों से भी अधिक पाप करने वाले हो, तो भी ज्ञानरूपी नौका के द्वारा सभी पापों से पार जा सकते हो।",
  englishMeaning:
    "Even if you are the most sinful of all sinners, you can cross over all wrongdoing by the boat of knowledge.",
  explanation:
    "सच्चा ज्ञान व्यक्ति को अज्ञान और गलत कर्मों से ऊपर उठने की शक्ति देता है।"
},

{
  chapterNumber: 4,
  verseNumber: 37,
  sanskrit: `यथैधांसि समिद्धोऽग्निर्भस्मसात्कुरुतेऽर्जुन |
ज्ञानाग्निः सर्वकर्माणि भस्मसात्कुरुते तथा ||४-३७||`,
  hindiMeaning:
    "हे अर्जुन! जिस प्रकार प्रज्वलित अग्नि ईंधन को भस्म कर देती है, उसी प्रकार ज्ञान की अग्नि सभी कर्मों को भस्म कर देती है।",
  englishMeaning:
    "Just as a blazing fire turns fuel into ashes, the fire of knowledge burns all actions and their binding effects to ashes.",
  explanation:
    "आत्मज्ञान अज्ञान से उत्पन्न कर्मबंधन को समाप्त करने में सक्षम है।"
},

{
  chapterNumber: 4,
  verseNumber: 38,
  sanskrit: `न हि ज्ञानेन सदृशं पवित्रमिह विद्यते |
तत्स्वयं योगसंसिद्धः कालेनात्मनि विन्दति ||४-३८||`,
  hindiMeaning:
    "इस संसार में ज्ञान के समान पवित्र करने वाला कुछ भी नहीं है। योग में सिद्ध हुआ व्यक्ति समय के साथ उस ज्ञान को अपने भीतर अनुभव करता है।",
  englishMeaning:
    "There is nothing in this world as purifying as knowledge. One who is perfected in yoga eventually experiences that knowledge within.",
  explanation:
    "ज्ञान मनुष्य को भीतर से शुद्ध करता है और आत्मबोध की ओर ले जाता है।"
},

{
  chapterNumber: 4,
  verseNumber: 39,
  sanskrit: `श्रद्धावान्लभते ज्ञानं तत्परः संयतेन्द्रियः |
ज्ञानं लब्ध्वा परां शान्तिमचिरेणाधिगच्छति ||४-३९||`,
  hindiMeaning:
    "श्रद्धावान, ज्ञान के प्रति समर्पित और इंद्रियों को नियंत्रित करने वाला व्यक्ति ज्ञान प्राप्त करता है। ज्ञान प्राप्त करके वह शीघ्र ही परम शांति को प्राप्त होता है।",
  englishMeaning:
    "One who has faith, dedication, and control over the senses gains knowledge. Having attained knowledge, one quickly reaches supreme peace.",
  explanation:
    "श्रद्धा, अनुशासन और इंद्रियसंयम ज्ञान प्राप्त करने के लिए आवश्यक गुण हैं।"
},

{
  chapterNumber: 4,
  verseNumber: 40,
  sanskrit: `अज्ञश्चाश्रद्दधानश्च संशयात्मा विनश्यति |
नायं लोकोऽस्ति न परो न सुखं संशयात्मनः ||४-४०||`,
  hindiMeaning:
    "अज्ञानी, श्रद्धाहीन और संदेह से भरा व्यक्ति नष्ट हो जाता है। संशयग्रस्त व्यक्ति के लिए न यह संसार सुखद है, न परलोक और न ही उसे वास्तविक सुख प्राप्त होता है।",
  englishMeaning:
    "The ignorant, faithless, and doubtful person is lost. For one filled with doubt, there is neither happiness in this world nor in the next.",
  explanation:
    "अत्यधिक संशय मनुष्य को निर्णय और आध्यात्मिक प्रगति दोनों से दूर कर देता है।"
},

{
  chapterNumber: 4,
  verseNumber: 41,
  sanskrit: `योगसंन्यस्तकर्माणं ज्ञानसञ्छिन्नसंशयम् |
आत्मवन्तं न कर्माणि निबध्नन्ति धनञ्जय ||४-४१||`,
  hindiMeaning:
    "हे धनंजय! जिसने योग द्वारा कर्मों का त्याग किया है, ज्ञान द्वारा अपने संशयों को काट दिया है और आत्मसंयमी है, उसे कर्म बांध नहीं सकते।",
  englishMeaning:
    "O Dhananjaya, actions do not bind one who has renounced attachment to actions through yoga, whose doubts are destroyed by knowledge, and who is established in the Self.",
  explanation:
    "योग, ज्ञान और आत्मसंयम से कर्मबंधन समाप्त किया जा सकता है।"
},

{
  chapterNumber: 4,
  verseNumber: 42,
  sanskrit: `तस्मादज्ञानसम्भूतं हृत्स्थं ज्ञानासिनात्मनः |
छित्त्वैनं संशयं योगमातिष्ठोत्तिष्ठ भारत ||४-४२||`,
  hindiMeaning:
    "इसलिए हे भारत! अपने हृदय में स्थित अज्ञान से उत्पन्न संशय को ज्ञानरूपी तलवार से काटकर योग में स्थित हो जाओ और उठ खड़े हो।",
  englishMeaning:
    "Therefore, O Bharata, cut away the doubt born of ignorance with the sword of knowledge, establish yourself in yoga, and arise.",
  explanation:
    "भगवान अर्जुन को ज्ञान और योग के सहारे अपने संशय को दूर करके कर्तव्य के लिए उठने का संदेश देते हैं।"
},

];

const seedChapter4 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 4,
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 4 inserted successfully! ${shlokas.length} shlokas added.`
    );

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Chapter 4 Seed Error:", error.message);

    await mongoose.disconnect();
    process.exit(1);
  }
};

seedChapter4();