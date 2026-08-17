require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [

{
  chapterNumber: 18,
  verseNumber: 1,
  sanskrit: `अर्जुन उवाच |
संन्यासस्य महाबाहो तत्त्वमिच्छामि वेदितुम् |
त्यागस्य च हृषीकेश पृथक्केशिनिषूदन ||१८-१||`,
  hindiMeaning:
    "अर्जुन ने कहा — हे महाबाहो! मैं संन्यास और त्याग के तत्व को अलग-अलग जानना चाहता हूं।",
  englishMeaning:
    "Arjuna said: O mighty-armed Krishna, I wish to understand the true nature of renunciation and abandonment separately.",
  explanation:
    "अर्जुन संन्यास और त्याग के बीच का वास्तविक अंतर जानना चाहते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 2,
  sanskrit: `श्रीभगवानुवाच |
काम्यानां कर्मणां न्यासं संन्यासं कवयो विदुः |
सर्वकर्मफलत्यागं प्राहुस्त्यागं विचक्षणाः ||१८-२||`,
  hindiMeaning:
    "श्रीभगवान ने कहा — ज्ञानी पुरुष कामना से किए जाने वाले कर्मों के त्याग को संन्यास और सभी कर्मों के फलों के त्याग को त्याग कहते हैं।",
  englishMeaning:
    "The Supreme Lord said: The wise understand renunciation as giving up desire-driven actions, while the learned call abandonment the renunciation of the fruits of all actions.",
  explanation:
    "भगवान संन्यास और त्याग की मूल परिभाषा बताते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 3,
  sanskrit: `त्याज्यं दोषवदित्येके कर्म प्राहुर्मनीषिणः |
यज्ञदानतपःकर्म न त्याज्यमिति चापरे ||१८-३||`,
  hindiMeaning:
    "कुछ विद्वान कर्म को दोषयुक्त मानकर त्यागने योग्य कहते हैं, जबकि अन्य कहते हैं कि यज्ञ, दान और तप के कर्मों को कभी नहीं छोड़ना चाहिए।",
  englishMeaning:
    "Some thinkers say that action should be abandoned as undesirable, while others say that sacrifice, charity, and austerity should never be abandoned.",
  explanation:
    "कर्म के त्याग को लेकर अलग-अलग मतों का वर्णन किया गया है।"
},

{
  chapterNumber: 18,
  verseNumber: 4,
  sanskrit: `निश्चयं शृणु मे तत्र त्यागे भरतसत्तम |
त्यागो हि पुरुषव्याघ्र त्रिविधः सम्प्रकीर्तितः ||१८-४||`,
  hindiMeaning:
    "हे भरतश्रेष्ठ! अब त्याग के विषय में मेरा निश्चित मत सुनो। त्याग भी तीन प्रकार का कहा गया है।",
  englishMeaning:
    "O best of the Bharatas, hear My definite conclusion about renunciation. Renunciation is also said to be of three kinds.",
  explanation:
    "भगवान अब सात्त्विक, राजसिक और तामसिक त्याग का वर्णन करने वाले हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 5,
  sanskrit: `यज्ञदानतपःकर्म न त्याज्यं कार्यमेव तत् |
यज्ञो दानं तपश्चैव पावनानि मनीषिणाम् ||१८-५||`,
  hindiMeaning:
    "यज्ञ, दान और तप के कर्मों को त्यागना नहीं चाहिए। ये कर्म मनुष्यों को पवित्र करने वाले हैं।",
  englishMeaning:
    "Acts of sacrifice, charity, and austerity should not be abandoned. They are purifying for the wise.",
  explanation:
    "भगवान बताते हैं कि यज्ञ, दान और तप आत्मशुद्धि के लिए आवश्यक हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 6,
  sanskrit: `एतान्यपि तु कर्माणि सङ्गं त्यक्त्वा फलानि च |
कर्तव्यानीति मे पार्थ निश्चितं मतमुत्तमम् ||१८-६||`,
  hindiMeaning:
    "हे पार्थ! इन कर्मों को भी आसक्ति और फल की इच्छा छोड़कर करना चाहिए। यही मेरा निश्चित और श्रेष्ठ मत है।",
  englishMeaning:
    "O Partha, these actions should also be performed by giving up attachment and the fruits of action. This is My definite and highest conclusion.",
  explanation:
    "कर्म छोड़ना नहीं बल्कि उसके प्रति आसक्ति और फल की इच्छा छोड़ना वास्तविक त्याग है।"
},

{
  chapterNumber: 18,
  verseNumber: 7,
  sanskrit: `नियतस्य तु संन्यासः कर्मणो नोपपद्यते |
मोहात्तस्य परित्यागस्तामसः परिकीर्तितः ||१८-७||`,
  hindiMeaning:
    "नियत कर्म का त्याग उचित नहीं है। मोह के कारण अपने कर्तव्य को छोड़ देना तामसिक त्याग कहलाता है।",
  englishMeaning:
    "Renunciation of prescribed duty is not proper. Abandoning one's duty out of delusion is called tamasic renunciation.",
  explanation:
    "कर्तव्य से भागना आध्यात्मिक त्याग नहीं है।"
},

{
  chapterNumber: 18,
  verseNumber: 8,
  sanskrit: `दुःखमित्येव यत्कर्म कायक्लेशभयात्त्यजेत् |
स कृत्वा राजसं त्यागं नैव त्यागफलं लभेत् ||१८-८||`,
  hindiMeaning:
    "जो व्यक्ति कर्म को कष्टदायक समझकर शरीर को होने वाले कष्ट के भय से छोड़ देता है, उसका त्याग राजसिक है और उसे त्याग का वास्तविक फल नहीं मिलता।",
  englishMeaning:
    "One who abandons action because it is troublesome or fears bodily discomfort performs rajasic renunciation and does not gain the true fruit of renunciation.",
  explanation:
    "कष्ट या परेशानी के डर से कर्तव्य छोड़ना राजसिक त्याग है।"
},

{
  chapterNumber: 18,
  verseNumber: 9,
  sanskrit: `कार्यमित्येव यत्कर्म नियतं क्रियतेऽर्जुन |
सङ्गं त्यक्त्वा फलं चैव स त्यागः सात्त्विको मतः ||१८-९||`,
  hindiMeaning:
    "हे अर्जुन! जो नियत कर्म केवल कर्तव्य समझकर आसक्ति और फल की इच्छा छोड़कर किया जाता है, वही सात्त्विक त्याग है।",
  englishMeaning:
    "O Arjuna, performing prescribed duty simply because it ought to be done, giving up attachment and the fruits of action, is considered sattvic renunciation.",
  explanation:
    "सात्त्विक त्याग में व्यक्ति अपना कर्तव्य करता है लेकिन परिणाम से आसक्त नहीं होता।"
},

{
  chapterNumber: 18,
  verseNumber: 10,
  sanskrit: `न द्वेष्ट्यकुशलं कर्म कुशले नानुषज्जते |
त्यागी सत्त्वसमाविष्टो मेधावी छिन्नसंशयः ||१८-१०||`,
  hindiMeaning:
    "सात्त्विक त्यागी न तो अप्रिय कर्म से द्वेष करता है और न ही प्रिय कर्म में आसक्त होता है। वह बुद्धिमान और संशयरहित होता है।",
  englishMeaning:
    "The sattvic renouncer neither hates unpleasant action nor becomes attached to pleasant action. Such a person is wise and free from doubt.",
  explanation:
    "सच्चा त्यागी कर्म को पसंद और नापसंद के आधार पर नहीं देखता।"
},

{
  chapterNumber: 18,
  verseNumber: 11,
  sanskrit: `न हि देहभृता शक्यं त्यक्तुं कर्माण्यशेषतः |
यस्तु कर्मफलत्यागी स त्यागीत्यभिधीयते ||१८-११||`,
  hindiMeaning:
    "शरीर धारण करने वाले मनुष्य के लिए सभी कर्मों को पूरी तरह छोड़ना संभव नहीं है। जो कर्मों के फल का त्याग करता है, वही वास्तविक त्यागी कहलाता है।",
  englishMeaning:
    "For an embodied being, it is not possible to completely abandon all actions. One who renounces the fruits of action is truly called a renouncer.",
  explanation:
    "जीवन में कर्म करना स्वाभाविक है; इसलिए फल की आसक्ति छोड़ना ही वास्तविक त्याग है।"
},

{
  chapterNumber: 18,
  verseNumber: 12,
  sanskrit: `अनिष्टमिष्टं मिश्रं च त्रिविधं कर्मणः फलम् |
भवत्यत्यागिनां प्रेत्य न तु संन्यासिनां क्वचित् ||१८-१२||`,
  hindiMeaning:
    "जो लोग कर्मफल का त्याग नहीं करते, उन्हें मृत्यु के बाद कर्मों के अनिष्ट, इष्ट और मिश्रित तीन प्रकार के फल प्राप्त होते हैं। लेकिन सच्चे संन्यासी को ऐसा फल नहीं बांधता।",
  englishMeaning:
    "Those who do not renounce the fruits of action receive threefold results — undesirable, desirable, and mixed. But such results do not bind true renouncers.",
  explanation:
    "कर्मफल की आसक्ति ही मनुष्य को कर्मों के परिणामों से बांधती है।"
},

{
  chapterNumber: 18,
  verseNumber: 13,
  sanskrit: `पञ्चैतानि महाबाहो कारणानि निबोध मे |
साङ्ख्ये कृतान्ते प्रोक्तानि सिद्धये सर्वकर्मणाम् ||१८-१३||`,
  hindiMeaning:
    "हे महाबाहो! सभी कर्मों की सिद्धि के लिए पांच कारण बताए गए हैं। उन्हें मुझसे समझो।",
  englishMeaning:
    "O mighty-armed one, learn from Me the five causes described in the Sankhya teaching for the accomplishment of all actions.",
  explanation:
    "भगवान अब बताते हैं कि किसी भी कर्म के पीछे केवल व्यक्ति स्वयं ही कारण नहीं होता।"
},

{
  chapterNumber: 18,
  verseNumber: 14,
  sanskrit: `अधिष्ठानं तथा कर्ता करणं च पृथग्विधम् |
विविधाश्च पृथक्चेष्टा दैवं चैवात्र पञ्चमम् ||१८-१४||`,
  hindiMeaning:
    "कर्म के पांच कारण हैं — शरीर या आधार, कर्ता, विभिन्न इंद्रियां और साधन, विभिन्न प्रकार की चेष्टाएं तथा पांचवां दैव।",
  englishMeaning:
    "The five causes are the body or basis, the doer, the various instruments, the different activities, and divine providence.",
  explanation:
    "किसी कर्म की सफलता अनेक परिस्थितियों और कारणों पर निर्भर करती है।"
},

{
  chapterNumber: 18,
  verseNumber: 15,
  sanskrit: `शरीरवाङ्मनोभिर्यत्कर्म प्रारभते नरः |
न्याय्यं वा विपरीतं वा पञ्चैते तस्य हेतवः ||१८-१५||`,
  hindiMeaning:
    "मनुष्य शरीर, वाणी और मन से जो भी कर्म करता है, चाहे वह उचित हो या अनुचित, उसके पीछे ये पांच कारण होते हैं।",
  englishMeaning:
    "Whatever action a person performs through body, speech, or mind, whether right or wrong, has these five causes.",
  explanation:
    "कर्म को केवल व्यक्ति की इच्छा का परिणाम मानना अधूरा दृष्टिकोण है।"
},

{
  chapterNumber: 18,
  verseNumber: 16,
  sanskrit: `तत्रैवं सति कर्तारमात्मानं केवलं तु यः |
पश्यत्यकृतबुद्धित्वान्न स पश्यति दुर्मतिः ||१८-१६||`,
  hindiMeaning:
    "इन सभी कारणों के होते हुए जो व्यक्ति केवल आत्मा को ही कर्ता मानता है, उसकी बुद्धि शुद्ध नहीं है और वह वास्तविकता को नहीं देखता।",
  englishMeaning:
    "One who, despite these causes, considers the self alone to be the sole doer does not truly understand because of an undeveloped intellect.",
  explanation:
    "अहंकार के कारण मनुष्य स्वयं को ही सभी कर्मों का एकमात्र कर्ता मान लेता है।"
},

{
  chapterNumber: 18,
  verseNumber: 17,
  sanskrit: `यस्य नाहङ्कृतो भावो बुद्धिर्यस्य न लिप्यते |
हत्वापि स इमाँल्लोकान्न हन्ति न निबध्यते ||१८-१७||`,
  hindiMeaning:
    "जिस व्यक्ति में अहंकार का भाव नहीं है और जिसकी बुद्धि कर्मों से लिप्त नहीं होती, वह कर्म करने पर भी वास्तव में बंधन में नहीं पड़ता।",
  englishMeaning:
    "One who is free from ego and whose intellect is unattached is not bound by action, even while acting in the world.",
  explanation:
    "अहंकार और फल की आसक्ति से मुक्त होकर किया गया कर्म बंधन का कारण नहीं बनता।"
},

{
  chapterNumber: 18,
  verseNumber: 18,
  sanskrit: `ज्ञानं ज्ञेयं परिज्ञाता त्रिविधा कर्मचोदना |
करणं कर्म कर्तेति त्रिविधः कर्मसङ्ग्रहः ||१८-१८||`,
  hindiMeaning:
    "ज्ञान, ज्ञेय और ज्ञाता — ये कर्म की प्रेरणा के तीन आधार हैं। करण, कर्म और कर्ता — ये कर्म के तीन अंग हैं।",
  englishMeaning:
    "Knowledge, the object of knowledge, and the knower are the threefold impulse behind action. The instruments, action, and the doer constitute the threefold basis of action.",
  explanation:
    "कर्म को समझने के लिए ज्ञान, ज्ञाता, ज्ञेय तथा साधन, कर्म और कर्ता की भूमिका समझना आवश्यक है।"
},

{
  chapterNumber: 18,
  verseNumber: 19,
  sanskrit: `ज्ञानं कर्म च कर्ता च त्रिधैव गुणभेदतः |
प्रोच्यते गुणसङ्ख्याने यथावच्छृणु तान्यपि ||१८-१९||`,
  hindiMeaning:
    "ज्ञान, कर्म और कर्ता — तीनों ही प्रकृति के तीन गुणों के अनुसार तीन प्रकार के होते हैं। अब उनके भेद सुनो।",
  englishMeaning:
    "Knowledge, action, and the doer are each of three kinds according to the three modes of nature. Hear their distinctions.",
  explanation:
    "अब भगवान ज्ञान, कर्म और कर्ता के सात्त्विक, राजसिक और तामसिक भेद बताते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 20,
  sanskrit: `सर्वभूतेषु येनैकं भावमव्ययमीक्षते |
अविभक्तं विभक्तेषु तज्ज्ञानं विद्धि सात्त्विकम् ||१८-२०||`,
  hindiMeaning:
    "जिस ज्ञान के द्वारा मनुष्य सभी प्राणियों में एक अविनाशी और अविभाजित तत्व को देखता है, उस ज्ञान को सात्त्विक जानो।",
  englishMeaning:
    "Know that knowledge to be sattvic by which one sees the one imperishable reality present equally in all beings.",
  explanation:
    "सात्त्विक ज्ञान विविधता में एकता और सभी प्राणियों में एक ही परम तत्व को देखने की दृष्टि देता है।"
},
{
  chapterNumber: 18,
  verseNumber: 21,
  sanskrit: `पृथक्त्वेन तु यज्ज्ञानं नानाभावान्पृथग्विधान् |
  वेत्ति सर्वेषु भूतेषु तज्ज्ञानं विद्धि राजसम् ||१८-२१||`,
  hindiMeaning:
  "जिस ज्ञान के द्वारा मनुष्य सभी प्राणियों में अनेक प्रकार के अलग-अलग भावों को अलग-अलग देखता है, उस ज्ञान को राजसिक जानो।",
  englishMeaning:
  "That knowledge by which one sees many diverse entities as separate from one another is known to be in the mode of passion.",
  explanation:
  "राजसिक ज्ञान विविधता और अलगाव को प्रमुखता से देखता है तथा वस्तुओं की एकता के गहरे सत्य को नहीं पहचानता।"
},

{
  chapterNumber: 18,
  verseNumber: 22,
  sanskrit: `यत्तु कृत्स्नवदेकस्मिन्कार्ये सक्तमहैतुकम् |
  अतत्त्वार्थवदल्पं च तत्तामसमुदाहृतम् ||१८-२२||`,
  hindiMeaning:
  "जो ज्ञान किसी एक छोटे से कार्य या वस्तु को ही सब कुछ मानकर उसमें आसक्त रहता है और वास्तविक सत्य को नहीं समझता, वह तामसिक ज्ञान कहलाता है।",
  englishMeaning:
  "That knowledge which clings to one particular thing as if it were the whole, without understanding the truth, is said to be in the mode of ignorance.",
  explanation:
  "तामसिक ज्ञान सीमित दृष्टि वाला होता है और व्यक्ति को व्यापक सत्य को समझने से रोकता है।"
},

{
  chapterNumber: 18,
  verseNumber: 23,
  sanskrit: `नियतं सङ्गरहितमरागद्वेषतः कृतम् |
  अफलप्रेप्सुना कर्म यत्तत्सात्त्विकमुच्यते ||१८-२३||`,
  hindiMeaning:
  "जो कर्म शास्त्रानुसार कर्तव्य समझकर, आसक्ति और राग-द्वेष से रहित होकर तथा फल की इच्छा के बिना किया जाता है, वह सात्त्विक कर्म कहलाता है।",
  englishMeaning:
  "Action performed as duty, without attachment, without attraction or aversion, and without desire for its fruits is called action in the mode of goodness.",
  explanation:
  "सात्त्विक कर्म कर्तव्य भावना से किया जाता है और उसमें व्यक्तिगत लाभ या फल की आसक्ति नहीं होती।"
},

{
  chapterNumber: 18,
  verseNumber: 24,
  sanskrit: `यत्तु कामेप्सुना कर्म साहङ्कारेण वा पुनः |
  क्रियते बहुलायासं तद्राजसमुदाहृतम् ||१८-२४||`,
  hindiMeaning:
  "जो कर्म फल की इच्छा रखने वाले व्यक्ति द्वारा अहंकारपूर्वक और बहुत अधिक प्रयास के साथ किया जाता है, वह राजसिक कर्म कहलाता है।",
  englishMeaning:
  "Action performed with great effort by one who seeks to fulfill desires or acts with ego is said to be in the mode of passion.",
  explanation:
  "राजसिक कर्म में फल की इच्छा, अहंकार और अत्यधिक व्यक्तिगत प्रयास प्रमुख होते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 25,
  sanskrit: `अनुबन्धं क्षयं हिंसामनपेक्ष्य च पौरुषम् |
  मोहादारभ्यते कर्म यत्तत्तामसमुच्यते ||१८-२५||`,
  hindiMeaning:
  "जो कर्म परिणाम, हानि, हिंसा और अपनी सामर्थ्य की परवाह किए बिना मोहवश आरंभ किया जाता है, वह तामसिक कर्म कहलाता है।",
  englishMeaning:
  "Action undertaken in ignorance, without considering consequences, loss, harm, or one's own ability, is called action in the mode of ignorance.",
  explanation:
  "तामसिक कर्म विवेक के अभाव में किया जाता है और उसके परिणामों पर विचार नहीं किया जाता।"
},

{
  chapterNumber: 18,
  verseNumber: 26,
  sanskrit: `मुक्तसङ्गोऽनहंवादी धृत्युत्साहसमन्वितः |
  सिद्ध्यसिद्ध्योर्निर्विकारः कर्ता सात्त्विक उच्यते ||१८-२६||`,
  hindiMeaning:
  "जो कर्ता आसक्ति से मुक्त, अहंकार रहित, धैर्य और उत्साह से युक्त तथा सफलता और असफलता में समान रहता है, वह सात्त्विक कर्ता कहलाता है।",
  englishMeaning:
  "The doer who is free from attachment and ego, endowed with determination and enthusiasm, and unaffected by success or failure is called a doer in the mode of goodness.",
  explanation:
  "सात्त्विक कर्ता अपने कर्तव्य को बिना अहंकार और आसक्ति के करता है तथा परिणामों से विचलित नहीं होता।"
},

{
  chapterNumber: 18,
  verseNumber: 27,
  sanskrit: `रागी कर्मफलप्रेप्सुर्लुब्धो हिंसात्मकोऽशुचिः |
  हर्षशोकान्वितः कर्ता राजसः परिकीर्तितः ||१८-२७||`,
  hindiMeaning:
  "जो कर्ता कर्मफल की इच्छा रखने वाला, लोभी, हिंसक, अशुद्ध तथा हर्ष और शोक से प्रभावित रहता है, वह राजसिक कर्ता कहलाता है।",
  englishMeaning:
  "The doer who is attached to the fruits of action, greedy, violent, impure, and affected by joy and sorrow is called a doer in the mode of passion.",
  explanation:
  "राजसिक कर्ता अपने कर्म के परिणामों से अत्यधिक जुड़ा रहता है और सफलता-असफलता के अनुसार उसका मन बदलता रहता है।"
},

{
  chapterNumber: 18,
  verseNumber: 28,
  sanskrit: `अयुक्तः प्राकृतः स्तब्धः शठो नैष्कृतिकोलसः |
  विषादी दीर्घसूत्री च कर्ता तामस उच्यते ||१८-२८||`,
  hindiMeaning:
  "जो कर्ता अनुशासनहीन, अज्ञानी, हठी, कपटी, दूसरों को हानि पहुंचाने वाला, आलसी, निराश और कार्यों को टालने वाला है, वह तामसिक कर्ता कहलाता है।",
  englishMeaning:
  "The doer who is undisciplined, vulgar, stubborn, deceitful, malicious, lazy, despondent, and procrastinating is called a doer in the mode of ignorance.",
  explanation:
  "तामसिक कर्ता में आलस्य, अज्ञान, हठ और काम को टालने जैसी प्रवृत्तियां होती हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 29,
  sanskrit: `बुद्धेर्भेदं धृतेश्चैव गुणतस्त्रिविधं शृणु |
  प्रोच्यमानमशेषेण पृथक्त्वेन धनञ्जय ||१८-२९||`,
  hindiMeaning:
  "हे धनंजय! अब तुम बुद्धि और धृति के गुणों के अनुसार होने वाले तीन प्रकार के भेदों को मुझसे विस्तारपूर्वक सुनो।",
  englishMeaning:
  "Hear from Me, O Dhananjaya, the threefold distinctions of intellect and determination according to the modes of nature.",
  explanation:
  "भगवान अब बुद्धि और धृति के सात्त्विक, राजसिक और तामसिक तीन प्रकारों का वर्णन करते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 30,
  sanskrit: `प्रवृत्तिं च निवृत्तिं च कार्याकार्ये भयाभये |
  बन्धं मोक्षं च या वेत्ति बुद्धिः सा पार्थ सात्त्विकी ||१८-३०||`,
  hindiMeaning:
  "हे पार्थ! जो बुद्धि प्रवृत्ति और निवृत्ति, कर्तव्य और अकर्तव्य, भय और अभय तथा बंधन और मोक्ष को सही रूप से जानती है, वह सात्त्विक बुद्धि है।",
  englishMeaning:
  "That intellect which understands action and renunciation, what ought to be done and what ought not to be done, fear and fearlessness, bondage and liberation is in the mode of goodness.",
  explanation:
  "सात्त्विक बुद्धि सही और गलत, कर्तव्य और अकर्तव्य तथा बंधन और मुक्ति में उचित विवेक करती है।"
},

{
  chapterNumber: 18,
  verseNumber: 31,
  sanskrit: `यया धर्ममधर्मं च कार्यं चाकार्यमेव च |
  अयथावत्प्रजानाति बुद्धिः सा पार्थ राजसी ||१८-३१||`,
  hindiMeaning:
  "हे पार्थ! जिस बुद्धि द्वारा धर्म और अधर्म तथा कर्तव्य और अकर्तव्य को सही रूप में नहीं समझा जाता, वह राजसिक बुद्धि है।",
  englishMeaning:
  "That intellect which does not correctly distinguish between righteousness and unrighteousness and between what should and should not be done is in the mode of passion.",
  explanation:
  "राजसिक बुद्धि में विवेक होता है, लेकिन इच्छाओं और स्वार्थ के कारण निर्णय स्पष्ट नहीं रहता।"
},

{
  chapterNumber: 18,
  verseNumber: 32,
  sanskrit: `अधर्मं धर्ममिति या मन्यते तमसावृता |
  सर्वार्थान्विपरीतांश्च बुद्धिः सा पार्थ तामसी ||१८-३२||`,
  hindiMeaning:
  "हे पार्थ! जो बुद्धि अज्ञान से ढकी हुई होकर अधर्म को धर्म और सभी बातों को विपरीत रूप में समझती है, वह तामसिक बुद्धि है।",
  englishMeaning:
  "That intellect which, covered by darkness, considers unrighteousness to be righteousness and sees all things in a distorted way is in the mode of ignorance.",
  explanation:
  "तामसिक बुद्धि विवेक को ढक देती है और व्यक्ति सही को गलत तथा गलत को सही समझ सकता है।"
},

{
  chapterNumber: 18,
  verseNumber: 33,
  sanskrit: `धृत्या यया धारयते मनःप्राणेन्द्रियक्रियाः |
  योगेनाव्यभिचारिण्या धृतिः सा पार्थ सात्त्विकी ||१८-३३||`,
  hindiMeaning:
  "हे पार्थ! जिस अविचल धृति द्वारा मन, प्राण और इंद्रियों की क्रियाओं को योग के माध्यम से नियंत्रित रखा जाता है, वह सात्त्विक धृति है।",
  englishMeaning:
  "That unwavering determination by which one controls the activities of the mind, life force, and senses through yoga is determination in the mode of goodness.",
  explanation:
  "सात्त्विक धृति व्यक्ति को अपने मन और इंद्रियों पर नियंत्रण रखने तथा अपने लक्ष्य पर स्थिर रहने की शक्ति देती है।"
},

{
  chapterNumber: 18,
  verseNumber: 34,
  sanskrit: `यया तु धर्मकामार्थान्धृत्या धारयतेऽर्जुन |
  प्रसङ्गेन फलाकाङ्क्षी धृतिः सा पार्थ राजसी ||१८-३४||`,
  hindiMeaning:
  "हे अर्जुन! जिस धृति द्वारा मनुष्य धर्म, काम और अर्थ को फल की इच्छा तथा आसक्ति के साथ धारण करता है, वह राजसिक धृति है।",
  englishMeaning:
  "That determination by which one holds to duty, pleasure, and wealth with attachment to their fruits is in the mode of passion.",
  explanation:
  "राजसिक धृति व्यक्ति को सांसारिक लक्ष्यों और उनके परिणामों से जोड़कर रखती है।"
},

{
  chapterNumber: 18,
  verseNumber: 35,
  sanskrit: `यया स्वप्नं भयं शोकं विषादं मदमेव च |
  न विमुञ्चति दुर्मेधा धृतिः सा पार्थ तामसी ||१८-३५||`,
  hindiMeaning:
  "हे पार्थ! जिस धृति के कारण मूर्ख व्यक्ति निद्रा, भय, शोक, निराशा और अहंकार को छोड़ नहीं पाता, वह तामसिक धृति है।",
  englishMeaning:
  "That determination by which a foolish person does not give up sleep, fear, grief, despair, and arrogance is in the mode of ignorance.",
  explanation:
  "तामसिक धृति व्यक्ति को नकारात्मक आदतों और मानसिक अवस्थाओं में बांधे रखती है।"
},

{
  chapterNumber: 18,
  verseNumber: 36,
  sanskrit: `सुखं त्विदानीं त्रिविधं शृणु मे भरतर्षभ |
  अभ्यासाद्रमते यत्र दुःखान्तं च निगच्छति ||१८-३६||`,
  hindiMeaning:
  "हे भरतश्रेष्ठ! अब तुम मुझसे तीन प्रकार के सुख के विषय में सुनो, जिसमें अभ्यास के कारण मनुष्य आनंद प्राप्त करता है और अंततः दुखों का अंत होता है।",
  englishMeaning:
  "Now hear from Me, O best of the Bharatas, about the three kinds of happiness, in which one rejoices through practice and comes to the end of suffering.",
  explanation:
  "भगवान बताते हैं कि सुख भी प्रकृति के तीन गुणों के अनुसार तीन प्रकार का होता है।"
},

{
  chapterNumber: 18,
  verseNumber: 37,
  sanskrit: `यत्तदग्रे विषमिव परिणामेऽमृतोपमम् |
  तत्सुखं सात्त्विकं प्रोक्तमात्मबुद्धिप्रसादजम् ||१८-३७||`,
  hindiMeaning:
  "जो सुख आरंभ में विष के समान कठिन लगता है लेकिन परिणाम में अमृत के समान होता है और आत्मज्ञान से उत्पन्न होता है, वह सात्त्विक सुख कहलाता है।",
  englishMeaning:
  "That happiness which is like poison in the beginning but like nectar in the end, arising from clarity of the self, is said to be in the mode of goodness.",
  explanation:
  "आध्यात्मिक अनुशासन और आत्मसंयम प्रारंभ में कठिन लग सकते हैं, लेकिन उनका परिणाम स्थायी शांति और आनंद होता है।"
},

{
  chapterNumber: 18,
  verseNumber: 38,
  sanskrit: `विषयेन्द्रियसंयोगाद्यत्तदग्रेऽमृतोपमम् |
  परिणामे विषमिव तत्सुखं राजसं स्मृतम् ||१८-३८||`,
  hindiMeaning:
  "जो सुख इंद्रियों और विषयों के संपर्क से आरंभ में अमृत के समान लगता है लेकिन अंत में विष के समान परिणाम देता है, वह राजसिक सुख है।",
  englishMeaning:
  "That happiness which arises from contact between the senses and their objects, seeming like nectar at first but like poison in the end, is in the mode of passion.",
  explanation:
  "इंद्रिय सुख तुरंत आनंद दे सकता है, लेकिन उसकी आसक्ति बाद में दुख और असंतोष का कारण बन सकती है।"
},

{
  chapterNumber: 18,
  verseNumber: 39,
  sanskrit: `यदग्रे चानुबन्धे च सुखं मोहनमात्मनः |
  निद्रालस्यप्रमादोत्थं तत्तामसमुदाहृतम् ||१८-३९||`,
  hindiMeaning:
  "जो सुख आरंभ और अंत दोनों में आत्मा को मोह में डालता है तथा निद्रा, आलस्य और प्रमाद से उत्पन्न होता है, वह तामसिक सुख कहलाता है।",
  englishMeaning:
  "That happiness which deludes the self both at the beginning and in its consequences, arising from sleep, laziness, and negligence, is said to be in the mode of ignorance.",
  explanation:
  "आलस्य, अत्यधिक निद्रा और प्रमाद से मिलने वाला सुख व्यक्ति की उन्नति को रोकता है।"
},

{
  chapterNumber: 18,
  verseNumber: 40,
  sanskrit: `न तदस्ति पृथिव्यां वा दिवि देवेषु वा पुनः |
  सत्त्वं प्रकृतिजैर्मुक्तं यदेभिः स्यात्त्रिभिर्गुणैः ||१८-४०||`,
  hindiMeaning:
  "पृथ्वी पर, स्वर्ग में या देवताओं में ऐसा कोई भी प्राणी नहीं है जो प्रकृति से उत्पन्न इन तीनों गुणों — सत्त्व, रज और तम — से मुक्त हो।",
  englishMeaning:
  "There is no being on earth, in heaven, or among the gods who is free from these three modes born of material nature.",
  explanation:
  "भगवान बताते हैं कि प्रकृति के तीन गुण सभी जीवों को प्रभावित करते हैं। आध्यात्मिक साधना का उद्देश्य इन गुणों से ऊपर उठना है।"
},
];

const seedChapter18 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    // Sirf 41-78 ko replace karega
    // 1-40 safe rahenge
    await Shloka.deleteMany({
      chapterNumber: 18,
      verseNumber: { $gte: 41, $lte: 78 }
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 18 verses inserted successfully!`
    );

    console.log(
      `Total verses in this file: ${shlokas.length}`
    );

    await mongoose.disconnect();

    process.exit(0);

  } catch (error) {
    console.error(
      "Chapter 18 Seed Error:",
      error.message
    );

    await mongoose.disconnect();

    process.exit(1);
  }
};

seedChapter18();