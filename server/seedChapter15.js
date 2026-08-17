require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 15,
    verseNumber: 1,
    sanskrit: `श्रीभगवानुवाच |
ऊर्ध्वमूलमधःशाखमश्वत्थं प्राहुरव्ययम् |
छन्दांसि यस्य पर्णानि यस्तं वेद स वेदवित् ||१५-१||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — इस संसार रूपी अविनाशी अश्वत्थ वृक्ष की जड़ ऊपर और शाखाएं नीचे हैं। जिसके पत्ते वेदों के मंत्र हैं। जो इस वृक्ष को जानता है, वही वास्तव में वेदों का ज्ञाता है।",
    englishMeaning:
      "The Supreme Lord said: There is an imperishable banyan tree with its roots upward and branches downward. Its leaves are the Vedic hymns. One who knows this tree truly knows the Vedas.",
    explanation:
      "भगवान संसार की तुलना ऐसे वृक्ष से करते हैं जिसकी जड़ परम सत्ता में है और जिसकी शाखाएं भौतिक संसार में फैली हुई हैं।"
  },

  {
    chapterNumber: 15,
    verseNumber: 2,
    sanskrit: `अधश्चोर्ध्वं प्रसृतास्तस्य शाखा गुणप्रवृद्धा विषयप्रवालाः |
अधश्च मूलान्यनुसन्ततानि कर्मानुबन्धीनि मनुष्यलोके ||१५-२||`,
    hindiMeaning:
      "इस वृक्ष की शाखाएं ऊपर और नीचे सभी दिशाओं में फैली हुई हैं तथा प्रकृति के तीन गुणों से बढ़ती हैं। इनके नए अंकुर विषय-वासनाएं हैं और नीचे की ओर इसकी जड़ें मनुष्य लोक में कर्मों से बंधी हुई हैं।",
    englishMeaning:
      "Its branches spread upward and downward, nourished by the three modes of nature, with sense objects as their shoots. Its roots extend downward into the human world, binding one through karma.",
    explanation:
      "भौतिक इच्छाएं और कर्म जीव को संसार के बंधन में बनाए रखते हैं।"
  },

  {
    chapterNumber: 15,
    verseNumber: 3,
    sanskrit: `न रूपमस्येह तथोपलभ्यते नान्तो न चादिर्न च सम्प्रतिष्ठा |
अश्वत्थमेनं सुविरूढमूलमसङ्गशस्त्रेण दृढेन छित्त्वा ||१५-३||`,
    hindiMeaning:
      "इस संसार रूपी वृक्ष का वास्तविक स्वरूप यहां स्पष्ट रूप से नहीं जाना जा सकता। इसका न आदि दिखाई देता है, न अंत और न ही इसका कोई स्थायी आधार। इसकी गहरी जड़ों वाले इस वृक्ष को दृढ़ वैराग्य रूपी शस्त्र से काटना चाहिए।",
    englishMeaning:
      "The true form of this tree cannot be perceived here, nor its beginning, end or foundation. This deeply rooted tree must be cut down with the strong weapon of detachment.",
    explanation:
      "भगवान संसार के मोह और आसक्ति से मुक्त होने के लिए वैराग्य को आवश्यक बताते हैं।"
  },

  {
    chapterNumber: 15,
    verseNumber: 4,
    sanskrit: `ततः पदं तत्परिमार्गितव्यं यस्मिन्गता न निवर्तन्ति भूयः |
तमेव चाद्यं पुरुषं प्रपद्ये यतः प्रवृत्तिः प्रसृता पुराणी ||१५-४||`,
    hindiMeaning:
      "उसके बाद उस परम पद की खोज करनी चाहिए जहां पहुंचकर जीव फिर इस संसार में वापस नहीं आता। उस आदि पुरुष की शरण लेनी चाहिए जिससे यह प्राचीन संसार रूपी प्रवाह उत्पन्न हुआ है।",
    englishMeaning:
      "Then one should seek that supreme destination from which there is no return. One should surrender to the Primeval Person from whom this ancient cosmic activity has expanded.",
    explanation:
      "सच्चा आध्यात्मिक लक्ष्य संसार के चक्र से बाहर निकलकर परम पुरुष की शरण प्राप्त करना है।"
  },

  {
    chapterNumber: 15,
    verseNumber: 5,
    sanskrit: `निर्मानमोहा जितसङ्गदोषा अध्यात्मनित्या विनिवृत्तकामाः |
द्वन्द्वैर्विमुक्ताः सुखदुःखसंज्ञैर् गच्छन्त्यमूढाः पदमव्ययं तत् ||१५-५||`,
    hindiMeaning:
      "जो अहंकार और मोह से मुक्त हैं, जिन्होंने आसक्ति के दोष को जीत लिया है, जो निरंतर आत्मज्ञान में स्थित हैं, इच्छाओं से मुक्त हैं और सुख-दुख के द्वंद्वों से ऊपर उठ चुके हैं, वे उस अविनाशी परम पद को प्राप्त करते हैं।",
    englishMeaning:
      "Those free from pride and delusion, who have conquered attachment, are always devoted to spiritual realization, free from desires and liberated from the dualities of pleasure and pain, attain the imperishable destination.",
    explanation:
      "अहंकार, मोह, इच्छाओं और द्वंद्वों से मुक्त होकर मनुष्य परम अवस्था को प्राप्त कर सकता है।"
  },

  {
    chapterNumber: 15,
    verseNumber: 6,
    sanskrit: `न तद्भासयते सूर्यो न शशाङ्को न पावकः |
यद्गत्वा न निवर्तन्ते तद्धाम परमं मम ||१५-६||`,
    hindiMeaning:
      "उस परम धाम को सूर्य, चंद्रमा या अग्नि प्रकाशित नहीं करते। वहां पहुंचकर जीव फिर इस संसार में वापस नहीं आता। वही मेरा परम धाम है।",
    englishMeaning:
      "That supreme abode of Mine is not illumined by the sun, moon or fire. Those who reach it never return to this material world.",
    explanation:
      "भगवान अपने परम धाम को भौतिक प्रकाश से परे और जन्म-मृत्यु के चक्र से मुक्त अवस्था बताते हैं।"
  },

  {
    chapterNumber: 15,
    verseNumber: 7,
    sanskrit: `ममैवांशो जीवलोके जीवभूतः सनातनः |
मनःषष्ठानीन्द्रियाणि प्रकृतिस्थानि कर्षति ||१५-७||`,
    hindiMeaning:
      "इस संसार में जीव मेरा ही सनातन अंश है। वह प्रकृति में स्थित मन और पांचों इंद्रियों को अपनी ओर आकर्षित करता है।",
    englishMeaning:
      "The living beings in this world are My eternal fragments. They struggle with the mind and the five senses situated in material nature.",
    explanation:
      "भगवान जीवात्मा को अपना सनातन अंश बताते हैं, जो प्रकृति के मन और इंद्रियों के साथ संघर्ष करता है।"
  },

  {
    chapterNumber: 15,
    verseNumber: 8,
    sanskrit: `शरीरं यदवाप्नोति यच्चाप्युत्क्रामतीश्वरः |
गृहीत्वैतानि संयाति वायुर्गन्धानिवाशयात् ||१५-८||`,
    hindiMeaning:
      "जब जीवात्मा एक शरीर को प्राप्त करता है या उसे छोड़ता है, तब वह मन और इंद्रियों को अपने साथ ले जाता है, जैसे वायु फूलों से सुगंध को लेकर जाती है।",
    englishMeaning:
      "When the living being obtains or leaves a body, it carries the mind and senses with it, just as the wind carries fragrances from their sources.",
    explanation:
      "शरीर बदलने पर जीवात्मा अपने सूक्ष्म मन और इंद्रियों के संस्कारों को साथ लेकर आगे बढ़ता है।"
  },

  {
    chapterNumber: 15,
    verseNumber: 9,
    sanskrit: `श्रोत्रं चक्षुः स्पर्शनं च रसनं घ्राणमेव च |
अधिष्ठाय मनश्चायं विषयानुपसेवते ||१५-९||`,
    hindiMeaning:
      "जीवात्मा कान, आंख, त्वचा, जीभ, नाक और मन का आश्रय लेकर इंद्रियों के विषयों का अनुभव करता है।",
    englishMeaning:
      "Using the ears, eyes, skin, tongue, nose and mind, the living being experiences the objects of the senses.",
    explanation:
      "जीवात्मा मन और इंद्रियों के माध्यम से भौतिक संसार का अनुभव करता है।"
  },

  {
    chapterNumber: 15,
    verseNumber: 10,
    sanskrit: `उत्क्रामन्तं स्थितं वापि भुञ्जानं वा गुणान्वितम् |
विमूढा नानुपश्यन्ति पश्यन्ति ज्ञानचक्षुषः ||१५-१०||`,
    hindiMeaning:
      "जीवात्मा शरीर छोड़ते समय, शरीर में रहते समय या इंद्रिय विषयों का अनुभव करते समय क्या कर रहा है, इसे अज्ञानी नहीं देख पाते। लेकिन ज्ञान की आंखों वाले लोग इसे देख सकते हैं।",
    englishMeaning:
      "The deluded do not perceive the living being when it leaves, stays in the body or experiences the modes of nature. Those with the eyes of knowledge can perceive it.",
    explanation:
      "आत्मज्ञान के बिना जीवात्मा की वास्तविक स्थिति समझना कठिन है।"
  },

  {
    chapterNumber: 15,
    verseNumber: 11,
    sanskrit: `यतन्तो योगिनश्चैनं पश्यन्त्यात्मन्यवस्थितम् |
यतन्तोऽप्यकृतात्मानो नैनं पश्यन्त्यचेतसः ||१५-११||`,
    hindiMeaning:
      "प्रयत्न करने वाले योगी आत्मा को अपने भीतर स्थित देखते हैं। लेकिन जिनका मन शुद्ध और संयमित नहीं है, वे प्रयास करने पर भी आत्मा को नहीं देख पाते।",
    englishMeaning:
      "Yogis who strive perceive the Self situated within themselves, but those whose minds are uncontrolled cannot perceive it even though they try.",
    explanation:
      "आत्मा का अनुभव करने के लिए मन की शुद्धता, संयम और आध्यात्मिक साधना आवश्यक है।"
  },

  {
    chapterNumber: 15,
    verseNumber: 12,
    sanskrit: `यदादित्यगतं तेजो जगद्भासयतेऽखिलम् |
यच्चन्द्रमसि यच्चाग्नौ तत्तेजो विद्धि मामकम् ||१५-१२||`,
    hindiMeaning:
      "सूर्य में स्थित जो प्रकाश पूरे संसार को प्रकाशित करता है तथा जो प्रकाश चंद्रमा और अग्नि में है, उसे मेरा ही तेज जानो।",
    englishMeaning:
      "The light of the sun that illuminates the entire world, and the light in the moon and fire, know that light to be Mine.",
    explanation:
      "प्रकृति में दिखाई देने वाला प्रकाश भी परम सत्ता की शक्ति का ही एक रूप है।"
  },

  {
    chapterNumber: 15,
    verseNumber: 13,
    sanskrit: `गामाविश्य च भूतानि धारयाम्यहमोजसा |
पुष्णामि चौषधीः सर्वाः सोमो भूत्वा रसात्मकः ||१५-१३||`,
    hindiMeaning:
      "मैं पृथ्वी में प्रवेश करके अपनी शक्ति से सभी जीवों को धारण करता हूं और चंद्रमा के रूप में सभी वनस्पतियों को उनके रस से पोषण देता हूं।",
    englishMeaning:
      "Entering the earth, I sustain all beings with My energy, and becoming the moon, I nourish all plants with their essential essence.",
    explanation:
      "भगवान प्रकृति के पोषण और जीवन को बनाए रखने वाली शक्ति के रूप में स्वयं को बताते हैं।"
  },

  {
    chapterNumber: 15,
    verseNumber: 14,
    sanskrit: `अहं वैश्वानरो भूत्वा प्राणिनां देहमाश्रितः |
प्राणापानसमायुक्तः पचाम्यन्नं चतुर्विधम् ||१५-१४||`,
    hindiMeaning:
      "मैं सभी प्राणियों के शरीर में वैश्वानर अग्नि के रूप में स्थित होकर प्राण और अपान के साथ चार प्रकार के भोजन को पचाता हूं।",
    englishMeaning:
      "I am the digestive fire in the bodies of all living beings. Joined with the life and outgoing breaths, I digest the four kinds of food.",
    explanation:
      "भगवान शरीर की पाचन शक्ति को भी अपनी दिव्य शक्ति का एक रूप बताते हैं।"
  },

  {
    chapterNumber: 15,
    verseNumber: 15,
    sanskrit: `सर्वस्य चाहं हृदि सन्निविष्टो मत्तः स्मृतिर्ज्ञानमपोहनं च |
वेदैश्च सर्वैरहमेव वेद्यो वेदान्तकृद्वेदविदेव चाहम् ||१५-१५||`,
    hindiMeaning:
      "मैं सभी के हृदय में स्थित हूं। मुझसे ही स्मृति, ज्ञान और विस्मरण प्राप्त होते हैं। सभी वेदों द्वारा जानने योग्य मैं ही हूं। मैं वेदान्त का रचयिता और वेदों का ज्ञाता हूं।",
    englishMeaning:
      "I am seated in the heart of everyone. From Me come memory, knowledge and forgetfulness. I am the object to be known through all the Vedas, the author of Vedanta and the knower of the Vedas.",
    explanation:
      "भगवान बताते हैं कि ज्ञान और चेतना का परम स्रोत वही हैं और वेदों का अंतिम उद्देश्य उन्हें जानना है।"
  },

  {
    chapterNumber: 15,
    verseNumber: 16,
    sanskrit: `द्वाविमौ पुरुषौ लोके क्षरश्चाक्षर एव च |
क्षरः सर्वाणि भूतानि कूटस्थोऽक्षर उच्यते ||१५-१६||`,
    hindiMeaning:
      "इस संसार में दो प्रकार के पुरुष हैं — क्षर और अक्षर। सभी भौतिक प्राणी क्षर हैं और जो स्थिर तथा अविनाशी है उसे अक्षर कहा जाता है।",
    englishMeaning:
      "There are two kinds of beings in the world: the perishable and the imperishable. All material beings are perishable, while the unchanging self is called imperishable.",
    explanation:
      "भगवान भौतिक शरीर और अविनाशी आत्मा के बीच अंतर स्पष्ट करते हैं।"
  },

  {
    chapterNumber: 15,
    verseNumber: 17,
    sanskrit: `उत्तमः पुरुषस्त्वन्यः परमात्मेत्युदाहृतः |
यो लोकत्रयमाविश्य बिभर्त्यव्यय ईश्वरः ||१५-१७||`,
    hindiMeaning:
      "इन दोनों से परे एक परम पुरुष है, जिसे परमात्मा कहा जाता है। वही अविनाशी ईश्वर तीनों लोकों में प्रवेश करके उनका पालन करता है।",
    englishMeaning:
      "But beyond these is the Supreme Person, called the Paramatma, the imperishable Lord who enters the three worlds and sustains them.",
    explanation:
      "भगवान क्षर और अक्षर दोनों से परे परम पुरुष अर्थात परमात्मा का वर्णन करते हैं।"
  },

  {
    chapterNumber: 15,
    verseNumber: 18,
    sanskrit: `यस्मात्क्षरमतीतोऽहमक्षरादपि चोत्तमः |
अतोऽस्मि लोके वेदे च प्रथितः पुरुषोत्तमः ||१५-१८||`,
    hindiMeaning:
      "क्योंकि मैं क्षर से परे और अक्षर से भी श्रेष्ठ हूं, इसलिए संसार और वेदों में मुझे पुरुषोत्तम कहा गया है।",
    englishMeaning:
      "Because I am beyond the perishable and superior even to the imperishable, I am celebrated in the world and in the Vedas as Purushottama, the Supreme Person.",
    explanation:
      "भगवान स्वयं को क्षर और अक्षर दोनों से श्रेष्ठ पुरुषोत्तम के रूप में स्थापित करते हैं।"
  },

  {
    chapterNumber: 15,
    verseNumber: 19,
    sanskrit: `यो मामेवमसम्मूढो जानाति पुरुषोत्तमम् |
स सर्वविद्भजति मां सर्वभावेन भारत ||१५-१९||`,
    hindiMeaning:
      "हे भारत! जो मोह से मुक्त होकर मुझे पुरुषोत्तम के रूप में जानता है, वह सब कुछ जानने वाला होकर अपने संपूर्ण भाव से मेरी भक्ति करता है।",
    englishMeaning:
      "O Bharata, one who knows Me without delusion as Purushottama, the Supreme Person, knows everything and worships Me with all his heart.",
    explanation:
      "पुरुषोत्तम के वास्तविक स्वरूप को जानने वाला व्यक्ति पूर्ण श्रद्धा और भक्ति के साथ भगवान की शरण लेता है।"
  },

  {
    chapterNumber: 15,
    verseNumber: 20,
    sanskrit: `इति गुह्यतमं शास्त्रमिदमुक्तं मयानघ |
एतद्बुद्ध्वा बुद्धिमान्स्यात्कृतकृत्यश्च भारत ||१५-२०||`,
    hindiMeaning:
      "हे निष्पाप अर्जुन! मैंने तुम्हें यह अत्यंत गुप्त शास्त्र बताया है। इसे जानकर मनुष्य बुद्धिमान और अपने जीवन के परम उद्देश्य को पूरा करने वाला बन जाता है।",
    englishMeaning:
      "O sinless one, this most confidential teaching has been revealed by Me. Understanding it, a person becomes wise and fulfills the ultimate purpose of life.",
    explanation:
      "अध्याय के अंत में भगवान बताते हैं कि पुरुषोत्तम के ज्ञान को समझना जीवन के परम उद्देश्य की पूर्ति करता है।"
  }
];

const seedChapter15 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 15
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 15 inserted successfully! ${shlokas.length} shlokas added.`
    );

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error(
      "Chapter 15 Seed Error:",
      error.message
    );

    await mongoose.disconnect();

    process.exit(1);
  }
};

seedChapter15();