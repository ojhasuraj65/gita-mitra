require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
{
  chapterNumber: 18,
  verseNumber: 41,
  sanskrit: `ब्राह्मणक्षत्रियविशां शूद्राणां च परन्तप |
कर्माणि प्रविभक्तानि स्वभावप्रभवैर्गुणैः ||१८-४१||`,
  hindiMeaning:
    "हे परन्तप! ब्राह्मण, क्षत्रिय, वैश्य और शूद्रों के कर्म उनके स्वभाव से उत्पन्न गुणों के अनुसार विभाजित किए गए हैं।",
  englishMeaning:
    "O Arjuna, the duties of Brahmanas, Kshatriyas, Vaishyas and Shudras are divided according to the qualities born of their own nature.",
  explanation:
    "भगवान बताते हैं कि विभिन्न प्रकार के कर्म मनुष्य के स्वभाव और गुणों के अनुसार निर्धारित होते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 42,
  sanskrit: `शमो दमस्तपः शौचं क्षान्तिरार्जवमेव च |
ज्ञानं विज्ञानमास्तिक्यं ब्रह्मकर्म स्वभावजम् ||१८-४२||`,
  hindiMeaning:
    "मन का संयम, इंद्रियों का नियंत्रण, तप, पवित्रता, क्षमा, सरलता, ज्ञान, विज्ञान और ईश्वर में श्रद्धा ब्राह्मण के स्वाभाविक कर्म हैं।",
  englishMeaning:
    "Serenity, self-control, austerity, purity, forgiveness, straightforwardness, knowledge, wisdom and faith are the natural duties of a Brahmana.",
  explanation:
    "यहाँ ब्राह्मण के स्वाभाविक गुण बताए गए हैं, जिनमें ज्ञान, संयम, पवित्रता और आध्यात्मिक श्रद्धा प्रमुख हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 43,
  sanskrit: `शौर्यं तेजो धृतिर्दाक्ष्यं युद्धे चाप्यपलायनम् |
दानमीश्वरभावश्च क्षात्रं कर्म स्वभावजम् ||१८-४३||`,
  hindiMeaning:
    "शौर्य, तेज, धैर्य, कुशलता, युद्ध से पीछे न हटना, दान और नेतृत्व की भावना क्षत्रिय के स्वाभाविक कर्म हैं।",
  englishMeaning:
    "Heroism, vigor, firmness, skill, courage in battle, generosity and leadership are the natural duties of a Kshatriya.",
  explanation:
    "क्षत्रिय के स्वभाव में साहस, नेतृत्व, दृढ़ता, रक्षा और उदारता जैसे गुण बताए गए हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 44,
  sanskrit: `कृषिगौरक्ष्यवाणिज्यं वैश्यकर्म स्वभावजम् |
परिचर्यात्मकं कर्म शूद्रस्यापि स्वभावजम् ||१८-४४||`,
  hindiMeaning:
    "कृषि, गौ-रक्षा और व्यापार वैश्य के स्वाभाविक कर्म हैं तथा सेवा करना शूद्र के स्वाभाविक कर्म के रूप में बताया गया है।",
  englishMeaning:
    "Agriculture, protection of cows and trade are the natural duties of a Vaishya, while service is the natural duty of a Shudra.",
  explanation:
    "भगवान विभिन्न स्वभावों के अनुसार कर्मों का वर्णन करते हैं और प्रत्येक कर्म को समाज के लिए उपयोगी बताते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 45,
  sanskrit: `स्वे स्वे कर्मण्यभिरतः संसिद्धिं लभते नरः |
स्वकर्मनिरतः सिद्धिं यथा विन्दति तच्छृणु ||१८-४५||`,
  hindiMeaning:
    "अपने-अपने कर्म में लगे हुए मनुष्य सिद्धि प्राप्त करता है। अपने कर्म में लगे व्यक्ति किस प्रकार सिद्धि प्राप्त करता है, वह सुनो।",
  englishMeaning:
    "A person devoted to his own duty attains perfection. Hear how one engaged in one's own duty attains perfection.",
  explanation:
    "मनुष्य को अपने कर्तव्य को निष्ठा और समर्पण के साथ करना चाहिए।"
},

{
  chapterNumber: 18,
  verseNumber: 46,
  sanskrit: `यतः प्रवृत्तिर्भूतानां येन सर्वमिदं ततम् |
स्वकर्मणा तमभ्यर्च्य सिद्धिं विन्दति मानवः ||१८-४६||`,
  hindiMeaning:
    "जिस परमात्मा से सभी प्राणियों की उत्पत्ति हुई है और जिसने पूरे संसार को व्याप्त किया है, अपने कर्म द्वारा उसकी पूजा करके मनुष्य सिद्धि प्राप्त करता है।",
  englishMeaning:
    "By worshiping through one's own work Him from whom all beings arise and by whom the entire universe is pervaded, a person attains perfection.",
  explanation:
    "अपने कर्तव्य को ईश्वर को समर्पित करना कर्म को आध्यात्मिक साधना बना देता है।"
},

{
  chapterNumber: 18,
  verseNumber: 47,
  sanskrit: `श्रेयान्स्वधर्मो विगुणः परधर्मात्स्वनुष्ठितात् |
स्वभावनियतं कर्म कुर्वन्नाप्नोति किल्बिषम् ||१८-४७||`,
  hindiMeaning:
    "दूसरे के धर्म को अच्छी तरह करने की अपेक्षा अपना धर्म, भले ही उसमें कुछ कमी हो, श्रेष्ठ है। अपने स्वभाव के अनुसार कर्म करने से मनुष्य पाप को प्राप्त नहीं होता।",
  englishMeaning:
    "It is better to perform one's own duty imperfectly than to perform another's duty perfectly. By performing work according to one's nature, one does not incur sin.",
  explanation:
    "मनुष्य को दूसरों की नकल करने के बजाय अपने स्वभाव और क्षमता के अनुसार अपना कर्तव्य करना चाहिए।"
},

{
  chapterNumber: 18,
  verseNumber: 48,
  sanskrit: `सहजं कर्म कौन्तेय सदोषमपि न त्यजेत् |
सर्वारम्भा हि दोषेण धूमेनाग्निरिवावृताः ||१८-४८||`,
  hindiMeaning:
    "हे कौन्तेय! अपने स्वाभाविक कर्म में दोष होने पर भी उसे त्यागना नहीं चाहिए, क्योंकि सभी कर्म किसी न किसी दोष से उसी प्रकार ढके होते हैं जैसे अग्नि धुएँ से ढकी होती है।",
  englishMeaning:
    "One should not abandon one's natural duty even if it appears faulty, for all undertakings are covered by some imperfection, just as fire is covered by smoke.",
  explanation:
    "कोई भी कर्म पूर्ण रूप से दोषरहित नहीं होता, इसलिए केवल कमियों के कारण अपने कर्तव्य का त्याग नहीं करना चाहिए।"
},

{
  chapterNumber: 18,
  verseNumber: 49,
  sanskrit: `असक्तबुद्धिः सर्वत्र जितात्मा विगतस्पृहः |
नैष्कर्म्यसिद्धिं परमां संन्यासेनाधिगच्छति ||१८-४९||`,
  hindiMeaning:
    "जिसकी बुद्धि सभी जगह आसक्ति से रहित है, जिसने अपने मन को जीत लिया है और जिसकी इच्छाएँ शांत हो गई हैं, वह संन्यास के द्वारा परम नैष्कर्म्य सिद्धि प्राप्त करता है।",
  englishMeaning:
    "One whose intellect is unattached everywhere, who has conquered the self and is free from desire, attains the supreme perfection of freedom from action through renunciation.",
  explanation:
    "कर्म करते हुए फल की आसक्ति छोड़ना आत्मिक उन्नति और मुक्ति की ओर ले जाता है।"
},

{
  chapterNumber: 18,
  verseNumber: 50,
  sanskrit: `सिद्धिं प्राप्तो यथा ब्रह्म तथाप्नोति निबोध मे |
समासेनैव कौन्तेय निष्ठा ज्ञानस्य या परा ||१८-५०||`,
  hindiMeaning:
    "हे कौन्तेय! सिद्धि प्राप्त करने वाला व्यक्ति जिस प्रकार ब्रह्म को प्राप्त करता है, ज्ञान की परम निष्ठा को संक्षेप में मुझसे सुनो।",
  englishMeaning:
    "Learn from Me briefly how one who has attained perfection reaches Brahman, the supreme state of knowledge.",
  explanation:
    "भगवान अब बताते हैं कि कर्म की सिद्धि से आगे बढ़कर मनुष्य किस प्रकार ब्रह्म की प्राप्ति कर सकता है।"
},

{
  chapterNumber: 18,
  verseNumber: 51,
  sanskrit: `बुद्ध्या विशुद्धया युक्तो धृत्यात्मानं नियम्य च |
शब्दादीन्विषयांस्त्यक्त्वा रागद्वेषौ व्युदस्य च ||१८-५१||`,
  hindiMeaning:
    "शुद्ध बुद्धि से युक्त होकर, धैर्य के द्वारा मन को नियंत्रित करके, शब्द आदि विषयों को त्यागकर और राग-द्वेष को दूर करके मनुष्य आध्यात्मिक उन्नति करता है।",
  englishMeaning:
    "Endowed with purified intellect, controlling the self with firmness, abandoning the objects of the senses and casting aside attachment and hatred, one progresses spiritually.",
  explanation:
    "आत्मज्ञान के लिए बुद्धि की शुद्धता, इंद्रिय संयम और राग-द्वेष से मुक्ति आवश्यक है।"
},

{
  chapterNumber: 18,
  verseNumber: 52,
  sanskrit: `विविक्तसेवी लघ्वाशी यतवाक्कायमानसः |
ध्यानयोगपरो नित्यं वैराग्यं समुपाश्रितः ||१८-५२||`,
  hindiMeaning:
    "एकांत का सेवन करने वाला, अल्प आहार करने वाला, वाणी, शरीर और मन को संयमित रखने वाला, निरंतर ध्यानयोग में लगा हुआ और वैराग्य का आश्रय लेने वाला व्यक्ति आध्यात्मिक सिद्धि की ओर बढ़ता है।",
  englishMeaning:
    "Dwelling in solitude, eating lightly, controlling speech, body and mind, always devoted to meditation and taking refuge in detachment, one progresses toward spiritual perfection.",
  explanation:
    "ध्यान, संयम, एकांत और वैराग्य मन को भीतर की ओर केंद्रित करने में सहायता करते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 53,
  sanskrit: `अहङ्कारं बलं दर्पं कामं क्रोधं परिग्रहम् |
विमुच्य निर्ममः शान्तो ब्रह्मभूयाय कल्पते ||१८-५३||`,
  hindiMeaning:
    "अहंकार, शक्ति का अभिमान, दर्प, कामना, क्रोध और संग्रह की भावना को छोड़कर, ममता रहित और शांत होकर मनुष्य ब्रह्मभाव को प्राप्त करने योग्य बनता है।",
  englishMeaning:
    "Abandoning ego, force, pride, desire, anger and possessiveness, becoming free from the sense of ownership and peaceful, one becomes fit to attain Brahman.",
  explanation:
    "अहंकार, क्रोध, कामना और ममता से मुक्त होकर मनुष्य ब्रह्मज्ञान के योग्य बनता है।"
},

{
  chapterNumber: 18,
  verseNumber: 54,
  sanskrit: `ब्रह्मभूतः प्रसन्नात्मा न शोचति न काङ्क्षति |
समः सर्वेषु भूतेषु मद्भक्तिं लभते पराम् ||१८-५४||`,
  hindiMeaning:
    "ब्रह्मभाव को प्राप्त व्यक्ति प्रसन्नचित्त रहता है, न शोक करता है और न किसी वस्तु की इच्छा करता है। वह सभी प्राणियों में समान भाव रखता है और मेरी परम भक्ति प्राप्त करता है।",
  englishMeaning:
    "One who has become Brahman-realized is joyful, neither grieving nor desiring. Being equal toward all beings, one attains My supreme devotion.",
  explanation:
    "आत्मज्ञान से मनुष्य शोक और इच्छा से मुक्त होकर सभी प्राणियों के प्रति समान भाव रखता है।"
},

{
  chapterNumber: 18,
  verseNumber: 55,
  sanskrit: `भक्त्या मामभिजानाति यावान्यश्चास्मि तत्त्वतः |
ततो मां तत्त्वतो ज्ञात्वा विशते तदनन्तरम् ||१८-५५||`,
  hindiMeaning:
    "भक्ति के द्वारा मनुष्य मुझे वास्तव में जान सकता है कि मैं कौन हूं और मेरा वास्तविक स्वरूप क्या है। मुझे तत्वतः जानकर वह मेरे स्वरूप में प्रवेश करता है।",
  englishMeaning:
    "Through devotion one truly understands Me as I am. Having known Me in truth, one enters into My divine nature.",
  explanation:
    "भगवान बताते हैं कि सच्ची भक्ति के द्वारा ही उनके वास्तविक स्वरूप को जाना जा सकता है।"
},

{
  chapterNumber: 18,
  verseNumber: 56,
  sanskrit: `सर्वकर्माण्यपि सदा कुर्वाणो मद्व्यपाश्रयः |
मत्प्रसादादवाप्नोति शाश्वतं पदमव्ययम् ||१८-५६||`,
  hindiMeaning:
    "मेरे आश्रय में रहने वाला मनुष्य सभी कर्म करता हुआ भी मेरी कृपा से शाश्वत और अविनाशी पद को प्राप्त करता है।",
  englishMeaning:
    "Though performing all kinds of actions, one who takes refuge in Me attains by My grace the eternal and imperishable state.",
  explanation:
    "भगवान का आश्रय लेकर अपने सभी कर्म करने वाला व्यक्ति उनकी कृपा से परम अवस्था को प्राप्त करता है।"
},

{
  chapterNumber: 18,
  verseNumber: 57,
  sanskrit: `चेतसा सर्वकर्माणि मयि संन्यस्य मत्परः |
बुद्धियोगमुपाश्रित्य मच्चित्तः सततं भव ||१८-५७||`,
  hindiMeaning:
    "मन से सभी कर्म मुझे समर्पित करके, मुझे ही परम लक्ष्य मानकर और बुद्धियोग का आश्रय लेकर अपना चित्त निरंतर मुझमें लगाओ।",
  englishMeaning:
    "Mentally surrender all actions to Me, regard Me as the supreme goal, take refuge in the yoga of intelligence and keep your consciousness absorbed in Me.",
  explanation:
    "कर्म करते हुए मन और बुद्धि को भगवान में समर्पित रखने की शिक्षा दी गई है।"
},

{
  chapterNumber: 18,
  verseNumber: 58,
  sanskrit: `मच्चित्तः सर्वदुर्गाणि मत्प्रसादात्तरिष्यसि |
अथ चेत्त्वमहङ्कारान्न श्रोष्यसि विनङ्क्ष्यसि ||१८-५८||`,
  hindiMeaning:
    "यदि तुम्हारा चित्त मुझमें रहेगा तो मेरी कृपा से तुम सभी कठिनाइयों को पार कर जाओगे। लेकिन यदि अहंकार के कारण मेरी बात नहीं मानोगे तो तुम्हारा पतन होगा।",
  englishMeaning:
    "If your consciousness is fixed on Me, you will cross over all difficulties by My grace. But if, out of ego, you do not listen, you will be lost.",
  explanation:
    "भगवान के प्रति समर्पण कठिन परिस्थितियों से पार पाने में सहायता करता है, जबकि अहंकार मनुष्य को पतन की ओर ले जा सकता है।"
},

{
  chapterNumber: 18,
  verseNumber: 59,
  sanskrit: `यदहङ्कारमाश्रित्य न योत्स्य इति मन्यसे |
मिथ्यैष व्यवसायस्ते प्रकृतिस्त्वां नियोक्ष्यति ||१८-५९||`,
  hindiMeaning:
    "यदि अहंकार के कारण तुम सोचते हो कि मैं युद्ध नहीं करूंगा, तो तुम्हारा यह निर्णय व्यर्थ है, क्योंकि तुम्हारा स्वभाव तुम्हें अपने कर्तव्य के लिए प्रेरित करेगा।",
  englishMeaning:
    "If, taking shelter in ego, you think, 'I will not fight,' your determination is in vain, for your own nature will compel you to act.",
  explanation:
    "मनुष्य अपने स्वभाव और कर्तव्य से पूरी तरह भाग नहीं सकता।"
},

{
  chapterNumber: 18,
  verseNumber: 60,
  sanskrit: `स्वभावजेन कौन्तेय निबद्धः स्वेन कर्मणा |
कर्तुं नेच्छसि यन्मोहात्करिष्यस्यवशोऽपि तत् ||१८-६०||`,
  hindiMeaning:
    "हे कौन्तेय! अपने स्वभाव से उत्पन्न कर्म द्वारा बंधे होने के कारण जिस कर्म को तुम मोहवश करना नहीं चाहते, उसे भी अंततः अपनी इच्छा के विरुद्ध करना पड़ेगा।",
  englishMeaning:
    "O Arjuna, bound by your own nature-born duty, you will be compelled to perform the action that you do not wish to do out of delusion.",
  explanation:
    "भगवान समझाते हैं कि मनुष्य का स्वभाव और उसके संस्कार उसे उसके कर्तव्य की ओर प्रेरित करते हैं।"
},
{
  chapterNumber: 18,
  verseNumber: 61,
  sanskrit: `ईश्वरः सर्वभूतानां हृद्देशेऽर्जुन तिष्ठति |
भ्रामयन्सर्वभूतानि यन्त्रारूढानि मायया ||१८-६१||`,
  hindiMeaning:
    "हे अर्जुन! ईश्वर सभी प्राणियों के हृदय में स्थित हैं और अपनी माया से सभी प्राणियों को ऐसे घुमा रहे हैं जैसे वे किसी यंत्र पर आरूढ़ हों।",
  englishMeaning:
    "The Supreme Lord dwells in the hearts of all beings, O Arjuna, and by His divine power causes them to move as if mounted on a machine.",
  explanation:
    "भगवान बताते हैं कि परमात्मा प्रत्येक जीव के हृदय में स्थित हैं और समस्त जीवों की गतिविधियों के साक्षी और नियंता हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 62,
  sanskrit: `तमेव शरणं गच्छ सर्वभावेन भारत |
तत्प्रसादात्परां शान्तिं स्थानं प्राप्स्यसि शाश्वतम् ||१८-६२||`,
  hindiMeaning:
    "हे भारत! तुम सम्पूर्ण भाव से उसी परमात्मा की शरण में जाओ। उसकी कृपा से तुम परम शांति और शाश्वत स्थान को प्राप्त करोगे।",
  englishMeaning:
    "Take refuge in Him alone with your whole being, O Bharata. By His grace you will attain supreme peace and the eternal abode.",
  explanation:
    "पूर्ण समर्पण और ईश्वर की शरण ग्रहण करने से मनुष्य को परम शांति और शाश्वत आध्यात्मिक अवस्था प्राप्त होती है।"
},

{
  chapterNumber: 18,
  verseNumber: 63,
  sanskrit: `इति ते ज्ञानमाख्यातं गुह्याद्गुह्यतरं मया |
विमृश्यैतदशेषेण यथेच्छसि तथा कुरु ||१८-६३||`,
  hindiMeaning:
    "इस प्रकार मैंने तुम्हें अत्यंत गुप्त ज्ञान बता दिया है। अब तुम इस पर पूर्ण रूप से विचार करके जैसा उचित समझो वैसा करो।",
  englishMeaning:
    "Thus I have explained to you knowledge more confidential than all secrets. Reflect on it fully and then act as you wish.",
  explanation:
    "भगवान अर्जुन को स्वतंत्र विचार करने का अवसर देते हैं और निर्णय लेने की स्वतंत्रता प्रदान करते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 64,
  sanskrit: `सर्वगुह्यतमं भूयः शृणु मे परमं वचः |
इष्टोऽसि मे दृढमिति ततो वक्ष्यामि ते हितम् ||१८-६४||`,
  hindiMeaning:
    "तुम मुझे अत्यंत प्रिय हो, इसलिए मैं तुम्हें फिर से अपना परम और सबसे गुप्त वचन बताऊंगा, जो तुम्हारे हित के लिए है।",
  englishMeaning:
    "Hear again My supreme and most confidential instruction. You are very dear to Me, and therefore I shall speak what is beneficial for you.",
  explanation:
    "भगवान अर्जुन के प्रति अपने प्रेम और स्नेह के कारण उन्हें अंतिम और अत्यंत महत्वपूर्ण उपदेश देने जा रहे हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 65,
  sanskrit: `मन्मना भव मद्भक्तो मद्याजी मां नमस्कुरु |
मामेवैष्यसि सत्यं ते प्रतिजाने प्रियोऽसि मे ||१८-६५||`,
  hindiMeaning:
    "मुझमें मन लगाओ, मेरे भक्त बनो, मेरी पूजा करो और मुझे प्रणाम करो। इस प्रकार तुम निश्चित रूप से मुझे प्राप्त करोगे। तुम मुझे प्रिय हो, इसलिए मैं तुमसे यह सत्य प्रतिज्ञा करता हूं।",
  englishMeaning:
    "Fix your mind on Me, become My devotee, worship Me and offer your obeisances to Me. You will surely come to Me. I promise you this because you are dear to Me.",
  explanation:
    "मन, भक्ति, पूजा और समर्पण के माध्यम से भगवान की प्राप्ति का सरल मार्ग बताया गया है।"
},

{
  chapterNumber: 18,
  verseNumber: 66,
  sanskrit: `सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज |
अहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः ||१८-६६||`,
  hindiMeaning:
    "सभी प्रकार के धर्मों और कर्तव्यों के अहंकारपूर्ण आग्रह को त्यागकर केवल मेरी शरण में आओ। मैं तुम्हें सभी पापों से मुक्त कर दूंगा; तुम शोक मत करो।",
  englishMeaning:
    "Abandon all varieties of duties and simply surrender unto Me. I shall liberate you from all sinful reactions; do not fear.",
  explanation:
    "यह भगवद्गीता के सबसे प्रसिद्ध उपदेशों में से एक है, जिसमें भगवान पूर्ण शरणागति और समर्पण का संदेश देते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 67,
  sanskrit: `इदं ते नातपस्काय नाभक्ताय कदाचन |
न चाशुश्रूषवे वाच्यं न च मां योऽभ्यसूयति ||१८-६७||`,
  hindiMeaning:
    "यह ज्ञान उस व्यक्ति को कभी नहीं बताना चाहिए जो तपस्वी नहीं है, भक्त नहीं है, सुनने की इच्छा नहीं रखता या मेरे प्रति द्वेष रखता है।",
  englishMeaning:
    "This knowledge should never be spoken to one who lacks discipline, devotion, willingness to hear, or who is envious of Me.",
  explanation:
    "आध्यात्मिक ज्ञान योग्य और श्रद्धावान व्यक्ति को ही देना चाहिए ताकि उसका सही सम्मान और उपयोग हो सके।"
},

{
  chapterNumber: 18,
  verseNumber: 68,
  sanskrit: `य इमं परमं गुह्यं मद्भक्तेष्वभिधास्यति |
भक्तिं मयि परां कृत्वा मामेवैष्यत्यसंशयः ||१८-६८||`,
  hindiMeaning:
    "जो व्यक्ति मेरे भक्तों को इस परम गुप्त ज्ञान का उपदेश करता है और मेरे प्रति परम भक्ति रखता है, वह निस्संदेह मुझे प्राप्त होगा।",
  englishMeaning:
    "One who teaches this supreme secret to My devotees, having rendered the highest devotion to Me, will surely attain Me.",
  explanation:
    "भगवान के ज्ञान और संदेश को श्रद्धापूर्वक दूसरों तक पहुंचाना महान भक्ति का कार्य माना गया है।"
},

{
  chapterNumber: 18,
  verseNumber: 69,
  sanskrit: `न च तस्मान्मनुष्येषु कश्चिन्मे प्रियकृत्तमः |
भविता न च मे तस्मादन्यः प्रियतरो भुवि ||१८-६९||`,
  hindiMeaning:
    "मनुष्यों में उससे बढ़कर मेरा प्रिय कार्य करने वाला कोई नहीं है और न ही पृथ्वी पर भविष्य में उससे अधिक प्रिय कोई होगा।",
  englishMeaning:
    "Among humanity, there is no one who performs a more pleasing service to Me than one who shares this wisdom, nor will there ever be anyone dearer to Me.",
  explanation:
    "भगवान उनके प्रति विशेष प्रेम व्यक्त करते हैं जो उनके दिव्य ज्ञान को भक्तिभाव से दूसरों तक पहुंचाते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 70,
  sanskrit: `अध्येष्यते च य इमं धर्म्यं संवादमावयोः |
ज्ञानयज्ञेन तेनाहमिष्टः स्यामिति मे मतिः ||१८-७०||`,
  hindiMeaning:
    "जो व्यक्ति हम दोनों के इस पवित्र संवाद का अध्ययन करेगा, उसके द्वारा मैं ज्ञान-यज्ञ से पूजित होऊंगा — ऐसा मेरा मत है।",
  englishMeaning:
    "One who studies this sacred dialogue between us worships Me through the sacrifice of knowledge. Such is My conviction.",
  explanation:
    "भगवान भगवद्गीता के अध्ययन को ज्ञान-यज्ञ के समान पवित्र मानते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 71,
  sanskrit: `श्रद्धावाननसूयश्च शृणुयादपि यो नरः |
सोऽपि मुक्तः शुभाँल्लोकान्प्राप्नुयात्पुण्यकर्मणाम् ||१८-७१||`,
  hindiMeaning:
    "जो मनुष्य श्रद्धा और बिना दोषदृष्टि के इस ज्ञान को सुनता है, वह भी पापों से मुक्त होकर पुण्यात्माओं के शुभ लोकों को प्राप्त करता है।",
  englishMeaning:
    "Even one who listens to this teaching with faith and without envy becomes liberated from sinful reactions and attains the auspicious worlds of the righteous.",
  explanation:
    "श्रद्धापूर्वक भगवद्गीता का श्रवण भी आध्यात्मिक उन्नति का साधन बताया गया है।"
},

{
  chapterNumber: 18,
  verseNumber: 72,
  sanskrit: `कच्चिदेतच्छ्रुतं पार्थ त्वयैकाग्रेण चेतसा |
कच्चिदज्ञानसम्मोहः प्रनष्टस्ते धनञ्जय ||१८-७२||`,
  hindiMeaning:
    "हे पार्थ! क्या तुमने इस ज्ञान को एकाग्रचित्त होकर सुना? हे धनंजय! क्या तुम्हारा अज्ञान और मोह नष्ट हो गया है?",
  englishMeaning:
    "Have you heard this teaching with an attentive mind, O Arjuna? Has your ignorance and delusion been destroyed, O Dhananjaya?",
  explanation:
    "भगवान यह सुनिश्चित करना चाहते हैं कि अर्जुन ने उनके उपदेश को समझ लिया है और उसका मोह दूर हो गया है।"
},

{
  chapterNumber: 18,
  verseNumber: 73,
  sanskrit: `अर्जुन उवाच |
नष्टो मोहः स्मृतिर्लब्धा त्वत्प्रसादान्मयाच्युत |
स्थितोऽस्मि गतसन्देहः करिष्ये वचनं तव ||१८-७३||`,
  hindiMeaning:
    "अर्जुन ने कहा — हे अच्युत! आपकी कृपा से मेरा मोह नष्ट हो गया है और मुझे अपना ज्ञान एवं स्मृति वापस मिल गई है। अब मैं संदेह रहित होकर स्थित हूं और आपकी आज्ञा का पालन करूंगा।",
  englishMeaning:
    "Arjuna said: O Infallible One, by Your grace my delusion is destroyed and I have regained my memory. I am now free from doubt and will act according to Your instruction.",
  explanation:
    "अर्जुन का मोह समाप्त हो जाता है और वह अपने कर्तव्य को समझकर भगवान की आज्ञा के अनुसार कर्म करने के लिए तैयार हो जाता है।"
},

{
  chapterNumber: 18,
  verseNumber: 74,
  sanskrit: `सञ्जय उवाच |
इत्यहं वासुदेवस्य पार्थस्य च महात्मनः |
संवादमिममश्रौषमद्भुतं रोमहर्षणम् ||१८-७४||`,
  hindiMeaning:
    "संजय ने कहा — इस प्रकार मैंने भगवान वासुदेव और महात्मा अर्जुन के इस अद्भुत और रोमांच उत्पन्न करने वाले संवाद को सुना।",
  englishMeaning:
    "Sanjaya said: Thus I have heard this wonderful and thrilling dialogue between Lord Vasudeva and the great soul Arjuna.",
  explanation:
    "संजय भगवान कृष्ण और अर्जुन के दिव्य संवाद को याद करते हुए उसके अद्भुत प्रभाव का वर्णन करते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 75,
  sanskrit: `व्यासप्रसादाच्छ्रुतवानेतद्गुह्यमहं परम् |
योगं योगेश्वरात्कृष्णात्साक्षात्कथयतः स्वयम् ||१८-७५||`,
  hindiMeaning:
    "व्यास जी की कृपा से मैंने स्वयं योगेश्वर भगवान श्रीकृष्ण के मुख से इस परम गुप्त योग को प्रत्यक्ष सुना है।",
  englishMeaning:
    "By the grace of Vyasa, I have heard this supreme and most confidential yoga directly from Krishna, the Lord of Yoga, speaking Himself.",
  explanation:
    "संजय बताते हैं कि व्यास जी की कृपा से उन्हें भगवान कृष्ण और अर्जुन का दिव्य संवाद सुनने का अवसर मिला।"
},

{
  chapterNumber: 18,
  verseNumber: 76,
  sanskrit: `राजन्संस्मृत्य संस्मृत्य संवादमिममद्भुतम् |
केशवार्जुनयोः पुण्यं हृष्यामि च मुहुर्मुहुः ||१८-७६||`,
  hindiMeaning:
    "हे राजन! भगवान केशव और अर्जुन के इस पवित्र और अद्भुत संवाद को बार-बार स्मरण करके मैं बार-बार आनंदित होता हूं।",
  englishMeaning:
    "O King, remembering again and again this sacred and wonderful dialogue between Krishna and Arjuna, I rejoice again and again.",
  explanation:
    "संजय इस दिव्य संवाद को स्मरण करके आध्यात्मिक आनंद और प्रसन्नता का अनुभव करते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 77,
  sanskrit: `तच्च संस्मृत्य संस्मृत्य रूपमत्यद्भुतं हरेः |
विस्मयो मे महान् राजन्हृष्यामि च पुनः पुनः ||१८-७७||`,
  hindiMeaning:
    "हे राजन! भगवान हरि के उस अत्यंत अद्भुत विश्वरूप को बार-बार स्मरण करके मुझे महान आश्चर्य होता है और मैं बार-बार आनंदित होता हूं।",
  englishMeaning:
    "Remembering again and again the exceedingly wonderful form of Lord Hari, I am filled with great wonder, O King, and rejoice again and again.",
  explanation:
    "संजय भगवान के विश्वरूप को याद करके आश्चर्य और आध्यात्मिक आनंद से भर जाते हैं।"
},

{
  chapterNumber: 18,
  verseNumber: 78,
  sanskrit: `यत्र योगेश्वरः कृष्णो यत्र पार्थो धनुर्धरः |
तत्र श्रीर्विजयो भूतिर्ध्रुवा नीतिर्मतिर्मम ||१८-७८||`,
  hindiMeaning:
    "जहाँ योगेश्वर श्रीकृष्ण हैं और जहाँ धनुषधारी अर्जुन हैं, वहाँ निश्चित रूप से श्री, विजय, ऐश्वर्य और स्थिर नीति रहती है — ऐसा मेरा मत है।",
  englishMeaning:
    "Wherever there is Krishna, the Lord of Yoga, and wherever there is Arjuna, the wielder of the bow, there will certainly be prosperity, victory, glory and righteous conduct. This is my conviction.",
  explanation:
    "भगवद्गीता का अंतिम संदेश है कि जहाँ ईश्वर का मार्गदर्शन और धर्म के लिए कर्म करने की भावना होती है, वहाँ विजय, समृद्धि और कल्याण निश्चित रूप से होते हैं।"
}
];

const seedChapter18Part2 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    // Sirf 41-78 delete honge
    await Shloka.deleteMany({
      chapterNumber: 18,
      verseNumber: { $gte: 41, $lte: 78 }
    });

    console.log("Existing 41-78 removed");

    // 41-78 insert
    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 18 verses 41-78 inserted successfully!`
    );

    console.log(
      `Inserted: ${shlokas.length} verses`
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

seedChapter18Part2();