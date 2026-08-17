require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 9,
    verseNumber: 1,
    sanskrit: `श्रीभगवानुवाच |
इदं तु ते गुह्यतमं प्रवक्ष्याम्यनसूयवे |
ज्ञानं विज्ञानसहितं यज्ज्ञात्वा मोक्ष्यसेऽशुभात् ||९-१||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — हे अर्जुन! मैं तुम्हें यह अत्यंत गोपनीय ज्ञान और उसके अनुभव सहित विज्ञान बताऊंगा, जिसे जानकर तुम संसार के अशुभ बंधनों से मुक्त हो जाओगे।",
    englishMeaning:
      "The Supreme Lord said: I shall now explain to you this most confidential knowledge along with realization, knowing which you will be freed from worldly bondage.",
    explanation:
      "भगवान अर्जुन को परम गोपनीय आध्यात्मिक ज्ञान देने की शुरुआत करते हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 2,
    sanskrit: `राजविद्या राजगुह्यं पवित्रमिदमुत्तमम् |
प्रत्यक्षावगमं धर्म्यं सुसुखं कर्तुमव्ययम् ||९-२||`,
    hindiMeaning:
      "यह ज्ञान सभी विद्याओं का राजा और सभी रहस्यों का राजा है। यह अत्यंत पवित्र, प्रत्यक्ष अनुभव करने योग्य, धर्मयुक्त, सरल और अविनाशी है।",
    englishMeaning:
      "This knowledge is the king of all sciences and the most confidential of all secrets. It is supremely pure, directly realizable, righteous, easy to practice, and everlasting.",
    explanation:
      "भक्ति और आध्यात्मिक ज्ञान को सर्वोच्च और सरल मार्ग के रूप में बताया गया है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 3,
    sanskrit: `अश्रद्दधानाः पुरुषा धर्मस्यास्य परन्तप |
अप्राप्य मां निवर्तन्ते मृत्युसंसारवर्त्मनि ||९-३||`,
    hindiMeaning:
      "हे परंतप! जो लोग इस धर्म में श्रद्धा नहीं रखते, वे मुझे प्राप्त किए बिना जन्म-मृत्यु के संसार में बार-बार लौटते रहते हैं।",
    englishMeaning:
      "Those who have no faith in this path of devotion do not attain Me and return again to the path of birth and death.",
    explanation:
      "आध्यात्मिक मार्ग पर श्रद्धा को अत्यंत महत्वपूर्ण बताया गया है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 4,
    sanskrit: `मया ततमिदं सर्वं जगदव्यक्तमूर्तिना |
मत्स्थानि सर्वभूतानि न चाहं तेष्ववस्थितः ||९-४||`,
    hindiMeaning:
      "मेरे अव्यक्त स्वरूप से यह संपूर्ण जगत व्याप्त है। सभी प्राणी मुझमें स्थित हैं, लेकिन मैं उनमें सीमित रूप से स्थित नहीं हूं।",
    englishMeaning:
      "By My unmanifest form this entire universe is pervaded. All beings exist in Me, yet I am not confined within them.",
    explanation:
      "भगवान अपने सर्वव्यापी और भौतिक सीमाओं से परे स्वरूप को समझाते हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 5,
    sanskrit: `न च मत्स्थानि भूतानि पश्य मे योगमैश्वरम् |
भूतभृन्न च भूतस्थो ममात्मा भूतभावनः ||९-५||`,
    hindiMeaning:
      "वास्तव में सभी प्राणी मुझमें स्थित नहीं हैं। मेरे ईश्वरीय योग को देखो। मैं सभी प्राणियों का पालनकर्ता हूं, फिर भी उनसे बंधा हुआ नहीं हूं।",
    englishMeaning:
      "Yet all beings do not truly dwell in Me. Behold My divine mystery! I sustain all beings without being bound by them.",
    explanation:
      "भगवान अपनी दिव्य शक्ति द्वारा संसार को धारण करते हैं लेकिन संसार के बंधनों से परे रहते हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 6,
    sanskrit: `यथाकाशस्थितो नित्यं वायुः सर्वत्रगो महान् |
तथा सर्वाणि भूतानि मत्स्थानीत्युपधारय ||९-६||`,
    hindiMeaning:
      "जिस प्रकार विशाल वायु हमेशा आकाश में स्थित रहती है और हर जगह घूमती है, उसी प्रकार सभी प्राणी मुझमें स्थित हैं।",
    englishMeaning:
      "Just as the mighty wind, moving everywhere, always rests in space, so all beings exist within Me.",
    explanation:
      "आकाश और वायु के उदाहरण से भगवान अपने और जीवों के संबंध को समझाते हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 7,
    sanskrit: `सर्वभूतानि कौन्तेय प्रकृतिं यान्ति मामिकाम् |
कल्पक्षये पुनस्तानि कल्पादौ विसृजाम्यहम् ||९-७||`,
    hindiMeaning:
      "हे कौन्तेय! कल्प के अंत में सभी प्राणी मेरी प्रकृति में विलीन हो जाते हैं और कल्प के आरंभ में मैं उन्हें फिर से प्रकट करता हूं।",
    englishMeaning:
      "At the end of a cosmic cycle all beings enter My nature, and at the beginning of the next cycle I manifest them again.",
    explanation:
      "सृष्टि के निर्माण और विलय के चक्र को भगवान की शक्ति से जोड़ा गया है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 8,
    sanskrit: `प्रकृतिं स्वामवष्टभ्य विसृजामि पुनः पुनः |
भूतग्राममिमं कृत्स्नमवशं प्रकृतेर्वशात् ||९-८||`,
    hindiMeaning:
      "अपनी प्रकृति को अधीन करके मैं बार-बार इस संपूर्ण प्राणी समूह को उसकी प्रकृति के अनुसार उत्पन्न करता हूं।",
    englishMeaning:
      "Controlling My own nature, I repeatedly bring forth this entire multitude of beings, who are subject to the laws of nature.",
    explanation:
      "सृष्टि का संचालन प्रकृति के नियमों के अनुसार भगवान की शक्ति से होता है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 9,
    sanskrit: `न च मां तानि कर्माणि निबध्नन्ति धनञ्जय |
उदासीनवदासीनमसक्तं तेषु कर्मसु ||९-९||`,
    hindiMeaning:
      "हे धनंजय! ये सभी कर्म मुझे बांध नहीं सकते क्योंकि मैं उन कर्मों में आसक्त हुए बिना उदासीन के समान स्थित रहता हूं।",
    englishMeaning:
      "These actions do not bind Me, O Dhananjaya, because I remain detached from them, as one who is neutral.",
    explanation:
      "भगवान कर्म करते हुए भी उनके फल और बंधन से पूर्णतः मुक्त रहते हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 10,
    sanskrit: `मयाध्यक्षेण प्रकृतिः सूयते सचराचरम् |
हेतुनानेन कौन्तेय जगद्विपरिवर्तते ||९-१०||`,
    hindiMeaning:
      "हे कौन्तेय! मेरी अध्यक्षता में प्रकृति चर और अचर सभी प्राणियों को उत्पन्न करती है और इसी कारण संसार का चक्र चलता रहता है।",
    englishMeaning:
      "Under My supervision, nature produces all moving and non-moving beings. By this process the universe continues to operate.",
    explanation:
      "प्रकृति भगवान की अध्यक्षता में सृष्टि के कार्य को संचालित करती है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 11,
    sanskrit: `अवजानन्ति मां मूढा मानुषीं तनुमाश्रितम् |
परं भावमजानन्तो मम भूतमहेश्वरम् ||९-११||`,
    hindiMeaning:
      "मूर्ख लोग मेरे मानव रूप को देखकर मेरा अनादर करते हैं क्योंकि वे मेरे परम दिव्य स्वरूप और सभी प्राणियों के महान ईश्वर होने को नहीं जानते।",
    englishMeaning:
      "Foolish people disregard Me when I appear in human form because they do not know My supreme divine nature as the Lord of all beings.",
    explanation:
      "भगवान के मानव रूप के पीछे छिपे दिव्य स्वरूप को न समझने की भूल बताई गई है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 12,
    sanskrit: `मोघाशा मोघकर्माणो मोघज्ञाना विचेतसः |
राक्षसीमासुरीं चैव प्रकृतिं मोहिनीं श्रिताः ||९-१२||`,
    hindiMeaning:
      "ऐसे लोगों की आशाएं, कर्म और ज्ञान व्यर्थ हो जाते हैं क्योंकि वे मोह उत्पन्न करने वाली आसुरी और राक्षसी प्रकृति का आश्रय लेते हैं।",
    englishMeaning:
      "Their hopes, actions and knowledge become fruitless because they take shelter of deluding, demonic and destructive tendencies.",
    explanation:
      "आसुरी प्रवृत्तियां मनुष्य को आध्यात्मिक सत्य से दूर कर देती हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 13,
    sanskrit: `महात्मानस्तु मां पार्थ दैवीं प्रकृतिमाश्रिताः |
भजन्त्यनन्यमनसो ज्ञात्वा भूतादिमव्ययम् ||९-१३||`,
    hindiMeaning:
      "लेकिन हे पार्थ! महात्मा लोग दैवी प्रकृति का आश्रय लेकर मुझे सभी प्राणियों का अविनाशी मूल जानकर एकनिष्ठ मन से मेरी भक्ति करते हैं।",
    englishMeaning:
      "But the great souls, taking shelter of divine nature, worship Me with undivided minds, knowing Me as the eternal source of all beings.",
    explanation:
      "महात्मा लोग दैवी गुणों के साथ भगवान की एकनिष्ठ भक्ति करते हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 14,
    sanskrit: `सततं कीर्तयन्तो मां यतन्तश्च दृढव्रताः |
नमस्यन्तश्च मां भक्त्या नित्ययुक्ता उपासते ||९-१४||`,
    hindiMeaning:
      "वे निरंतर मेरा कीर्तन करते हैं, दृढ़ संकल्प के साथ प्रयास करते हैं और भक्ति से मुझे प्रणाम करते हुए निरंतर मेरी उपासना करते हैं।",
    englishMeaning:
      "Always chanting My glories, striving with determination, bowing to Me with devotion, they worship Me continually.",
    explanation:
      "निरंतर भक्ति, स्मरण, कीर्तन और समर्पण को भक्त के प्रमुख गुण बताया गया है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 15,
    sanskrit: `ज्ञानयज्ञेन चाप्यन्ये यजन्तो मामुपासते |
एकत्वेन पृथक्त्वेन बहुधा विश्वतोमुखम् ||९-१५||`,
    hindiMeaning:
      "कुछ लोग ज्ञान के यज्ञ द्वारा मेरी उपासना करते हैं और मुझे एक, अनेक तथा विश्वरूप में देखते हुए मेरी आराधना करते हैं।",
    englishMeaning:
      "Others worship Me through the sacrifice of knowledge, seeing Me as one, as many, and as the universal form.",
    explanation:
      "विभिन्न आध्यात्मिक दृष्टिकोणों के माध्यम से भगवान की उपासना की जा सकती है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 16,
    sanskrit: `अहं क्रतुरहं यज्ञः स्वधाहमहमौषधम् |
मन्त्रोऽहमहमेवाज्यमहमग्निरहं हुतम् ||९-१६||`,
    hindiMeaning:
      "मैं ही वैदिक कर्मकांड हूं, यज्ञ हूं, पितरों को दिया जाने वाला अर्पण हूं, औषधि हूं, मंत्र हूं, घी हूं, अग्नि हूं और आहुति भी मैं ही हूं।",
    englishMeaning:
      "I am the ritual, the sacrifice, the offering to ancestors, the medicinal herb, the mantra, the clarified butter, the fire and the offering itself.",
    explanation:
      "भगवान बताते हैं कि यज्ञ और उपासना में प्रयुक्त सभी तत्वों के मूल में वही हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 17,
    sanskrit: `पिताहमस्य जगतो माता धाता पितामहः |
वेद्यं पवित्रमोङ्कार ऋक्साम यजुरेव च ||९-१७||`,
    hindiMeaning:
      "मैं इस जगत का पिता, माता, पालनकर्ता और पितामह हूं। मैं जानने योग्य तत्व, पवित्र ॐ तथा ऋग्वेद, सामवेद और यजुर्वेद भी हूं।",
    englishMeaning:
      "I am the father, mother, sustainer and grandfather of this universe. I am the object of knowledge, the purifier, Om, and the Rig, Sama and Yajur Vedas.",
    explanation:
      "भगवान स्वयं को समस्त सृष्टि के मूल और ज्ञान के परम विषय के रूप में बताते हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 18,
    sanskrit: `गतिर्भर्ता प्रभुः साक्षी निवासः शरणं सुहृत् |
प्रभवः प्रलयः स्थानं निधानं बीजमव्ययम् ||९-१८||`,
    hindiMeaning:
      "मैं ही लक्ष्य, पालनकर्ता, स्वामी, साक्षी, निवास, शरण और हितैषी हूं। मैं ही उत्पत्ति, प्रलय, आधार, आश्रय और अविनाशी बीज हूं।",
    englishMeaning:
      "I am the goal, sustainer, Lord, witness, abode, refuge and friend. I am the origin, dissolution, foundation, resting place and imperishable seed.",
    explanation:
      "भगवान जीवन के प्रत्येक स्तर पर परम आश्रय और आधार के रूप में वर्णित हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 19,
    sanskrit: `तपाम्यहमहं वर्षं निगृह्णाम्युत्सृजामि च |
अमृतं चैव मृत्युश्च सदसच्चाहमर्जुन ||९-१९||`,
    hindiMeaning:
      "हे अर्जुन! मैं ही सूर्य के रूप में तपता हूं, वर्षा को रोकता और बरसाता हूं। मैं अमृत भी हूं और मृत्यु भी तथा सत और असत भी मैं ही हूं।",
    englishMeaning:
      "I give heat, send forth and withhold the rain. I am immortality and death, and I am both being and non-being.",
    explanation:
      "भगवान प्रकृति की विभिन्न शक्तियों और जीवन-मृत्यु दोनों में अपनी उपस्थिति बताते हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 20,
    sanskrit: `त्रैविद्या मां सोमपाः पूतपापा यज्ञैरिष्ट्वा स्वर्गतिं प्रार्थयन्ते |
ते पुण्यमासाद्य सुरेन्द्रलोकमश्नन्ति दिव्यान्दिवि देवभोगान् ||९-२०||`,
    hindiMeaning:
      "तीनों वेदों के ज्ञाता लोग यज्ञ करके स्वर्ग की इच्छा करते हैं। पुण्य प्राप्त करके वे इंद्रलोक में जाकर दिव्य सुखों का भोग करते हैं।",
    englishMeaning:
      "Those who know the three Vedas and perform sacrifices seeking heaven attain the realm of Indra and enjoy celestial pleasures there.",
    explanation:
      "सकाम कर्मों द्वारा प्राप्त होने वाले स्वर्गीय सुखों का वर्णन किया गया है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 21,
    sanskrit: `ते तं भुक्त्वा स्वर्गलोकं विशालं क्षीणे पुण्ये मर्त्यलोकं विशन्ति |
एवं त्रयीधर्ममनुप्रपन्ना गतागतं कामकामा लभन्ते ||९-२१||`,
    hindiMeaning:
      "स्वर्ग के विशाल सुखों का भोग करने के बाद जब उनका पुण्य समाप्त हो जाता है, तब वे फिर मनुष्य लोक में लौट आते हैं। इस प्रकार इच्छाओं से प्रेरित लोग जन्म-मृत्यु के चक्र में घूमते रहते हैं।",
    englishMeaning:
      "After enjoying the vast pleasures of heaven, when their merit is exhausted they return to the mortal world. Thus those who seek material desires repeatedly come and go.",
    explanation:
      "सांसारिक पुण्य से मिलने वाले स्वर्गीय सुख स्थायी नहीं होते।"
  },

  {
    chapterNumber: 9,
    verseNumber: 22,
    sanskrit: `अनन्याश्चिन्तयन्तो मां ये जनाः पर्युपासते |
तेषां नित्याभियुक्तानां योगक्षेमं वहाम्यहम् ||९-२२||`,
    hindiMeaning:
      "जो लोग अनन्य भाव से मेरा चिंतन करते हुए मेरी उपासना करते हैं, उनके योग और क्षेम का भार मैं स्वयं उठाता हूं।",
    englishMeaning:
      "Those who worship Me with exclusive devotion and constantly meditate on Me, I personally take care of their needs and preservation.",
    explanation:
      "अनन्य भक्ति करने वाले भक्तों के प्रति भगवान अपनी विशेष कृपा और संरक्षण का आश्वासन देते हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 23,
    sanskrit: `येऽप्यन्यदेवताभक्ता यजन्ते श्रद्धयान्विताः |
तेऽपि मामेव कौन्तेय यजन्त्यविधिपूर्वकम् ||९-२३||`,
    hindiMeaning:
      "हे कौन्तेय! जो लोग श्रद्धा से अन्य देवताओं की पूजा करते हैं, वे भी वास्तव में मेरी ही पूजा करते हैं, लेकिन सही ज्ञान के अनुसार नहीं।",
    englishMeaning:
      "Even those who faithfully worship other deities are in fact worshipping Me, O son of Kunti, though not according to the proper understanding.",
    explanation:
      "भगवान सभी उपासनाओं के अंतिम आधार के रूप में स्वयं को बताते हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 24,
    sanskrit: `अहं हि सर्वयज्ञानां भोक्ता च प्रभुरेव च |
न तु मामभिजानन्ति तत्त्वेनातश्च्यवन्ति ते ||९-२४||`,
    hindiMeaning:
      "मैं ही सभी यज्ञों का भोक्ता और स्वामी हूं, लेकिन जो लोग मुझे वास्तविक स्वरूप में नहीं जानते वे अपने आध्यात्मिक लक्ष्य से दूर हो जाते हैं।",
    englishMeaning:
      "I am the enjoyer and Lord of all sacrifices, but those who do not know Me in truth fall away from the spiritual goal.",
    explanation:
      "भगवान की वास्तविक पहचान को समझना आध्यात्मिक उन्नति के लिए आवश्यक है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 25,
    sanskrit: `यान्ति देवव्रता देवान्पितॄन्यान्ति पितृव्रताः |
भूतानि यान्ति भूतेज्या यान्ति मद्याजिनोऽपि माम् ||९-२५||`,
    hindiMeaning:
      "देवताओं की पूजा करने वाले देवताओं को, पितरों की पूजा करने वाले पितरों को, भूत-प्रेत आदि की पूजा करने वाले उन्हीं को प्राप्त होते हैं और मेरे भक्त मुझे प्राप्त होते हैं।",
    englishMeaning:
      "Worshippers of the gods go to the gods, worshippers of ancestors go to the ancestors, worshippers of spirits go to them, and My devotees come to Me.",
    explanation:
      "मनुष्य की उपासना और उसकी श्रद्धा उसके अंतिम आध्यात्मिक लक्ष्य को प्रभावित करती है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 26,
    sanskrit: `पत्रं पुष्पं फलं तोयं यो मे भक्त्या प्रयच्छति |
तदहं भक्त्युपहृतमश्नामि प्रयतात्मनः ||९-२६||`,
    hindiMeaning:
      "जो भक्त प्रेम और भक्ति से मुझे पत्र, पुष्प, फल या जल अर्पित करता है, मैं उसके उस प्रेमपूर्वक अर्पण को स्वीकार करता हूं।",
    englishMeaning:
      "Whoever offers Me with devotion a leaf, a flower, a fruit or water, I accept that offering made with love by the pure-hearted.",
    explanation:
      "भगवान बताते हैं कि भक्ति में वस्तु का मूल्य नहीं बल्कि श्रद्धा और प्रेम का महत्व है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 27,
    sanskrit: `यत्करोषि यदश्नासि यज्जुहोषि ददासि यत् |
यत्तपस्यसि कौन्तेय तत्कुरुष्व मदर्पणम् ||९-२७||`,
    hindiMeaning:
      "हे कौन्तेय! तुम जो भी कर्म करते हो, जो खाते हो, जो यज्ञ करते हो, जो दान देते हो और जो तप करते हो, वह सब मुझे अर्पित करो।",
    englishMeaning:
      "Whatever you do, whatever you eat, whatever you offer in sacrifice, whatever you give in charity and whatever austerity you perform, offer it all to Me.",
    explanation:
      "जीवन के सभी कर्मों को भगवान को समर्पित करके कर्मबंधन से बचने की शिक्षा दी गई है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 28,
    sanskrit: `शुभाशुभफलैरेवं मोक्ष्यसे कर्मबन्धनैः |
संन्यासयोगयुक्तात्मा विमुक्तो मामुपैष्यसि ||९-२८||`,
    hindiMeaning:
      "इस प्रकार कर्मों के शुभ और अशुभ फल के बंधन से मुक्त होकर तुम संन्यास योग से युक्त होकर मुझे प्राप्त करोगे।",
    englishMeaning:
      "Thus you will be freed from the bonds of good and bad results of actions. With your mind united with renunciation, you will attain Me.",
    explanation:
      "कर्मों के फल को भगवान को समर्पित करने से कर्मबंधन से मुक्ति प्राप्त होती है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 29,
    sanskrit: `समोऽहं सर्वभूतेषु न मे द्वेष्योऽस्ति न प्रियः |
ये भजन्ति तु मां भक्त्या मयि ते तेषु चाप्यहम् ||९-२९||`,
    hindiMeaning:
      "मैं सभी प्राणियों के प्रति समान हूं। न कोई मेरा शत्रु है और न कोई विशेष प्रिय। लेकिन जो भक्तिपूर्वक मेरी भक्ति करते हैं, वे मुझमें रहते हैं और मैं उनमें रहता हूं।",
    englishMeaning:
      "I am equal to all beings. No one is hateful or especially dear to Me. But those who worship Me with devotion dwell in Me, and I dwell in them.",
    explanation:
      "भगवान सभी के प्रति समान हैं, लेकिन भक्त और भगवान के बीच प्रेमपूर्ण संबंध विशेष होता है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 30,
    sanskrit: `अपि चेत्सुदुराचारो भजते मामनन्यभाक् |
साधुरेव स मन्तव्यः सम्यग्व्यवसितो हि सः ||९-३०||`,
    hindiMeaning:
      "यदि कोई अत्यंत दुराचारी व्यक्ति भी अनन्य भाव से मेरी भक्ति करता है, तो उसे साधु ही समझना चाहिए क्योंकि उसने सही संकल्प कर लिया है।",
    englishMeaning:
      "Even if a person of very improper conduct worships Me with exclusive devotion, he should be regarded as saintly because he is rightly resolved.",
    explanation:
      "सच्ची और अनन्य भक्ति मनुष्य के भीतर परिवर्तन और आध्यात्मिक सुधार की शक्ति रखती है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 31,
    sanskrit: `क्षिप्रं भवति धर्मात्मा शश्वच्छान्तिं निगच्छति |
कौन्तेय प्रतिजानीहि न मे भक्तः प्रणश्यति ||९-३१||`,
    hindiMeaning:
      "वह शीघ्र ही धर्मात्मा बन जाता है और स्थायी शांति प्राप्त करता है। हे कौन्तेय! तुम निश्चयपूर्वक घोषणा करो कि मेरा भक्त कभी नष्ट नहीं होता।",
    englishMeaning:
      "He quickly becomes righteous and attains lasting peace. O son of Kunti, declare that My devotee never perishes.",
    explanation:
      "भगवान अपने भक्त की रक्षा और उसके आध्यात्मिक उत्थान का आश्वासन देते हैं।"
  },

  {
    chapterNumber: 9,
    verseNumber: 32,
    sanskrit: `मां हि पार्थ व्यपाश्रित्य येऽपि स्यु: पापयोनयः |
स्त्रियो वैश्यास्तथा शूद्रास्तेऽपि यान्ति परां गतिम् ||९-३२||`,
    hindiMeaning:
      "हे पार्थ! जो भी मेरी शरण लेते हैं, वे चाहे किसी भी सामाजिक या जन्मगत स्थिति में हों, वे भी परम गति को प्राप्त कर सकते हैं।",
    englishMeaning:
      "Those who take refuge in Me can attain the supreme destination, regardless of their social or birth circumstances.",
    explanation:
      "भगवान की भक्ति सभी के लिए उपलब्ध आध्यात्मिक मार्ग के रूप में प्रस्तुत की गई है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 33,
    sanskrit: `किं पुनर्ब्राह्मणाः पुण्या भक्ता राजर्षयस्तथा |
अनित्यमसुखं लोकमिमं प्राप्य भजस्व माम् ||९-३३||`,
    hindiMeaning:
      "फिर पुण्यात्मा ब्राह्मण और भक्त राजर्षियों की तो बात ही क्या है! इसलिए इस अनित्य और दुःखमय संसार में आकर मेरी भक्ति करो।",
    englishMeaning:
      "How much more so for righteous Brahmanas and devoted royal sages! Therefore, having come into this temporary and joyless world, engage in My devotion.",
    explanation:
      "मनुष्य जीवन की अनित्यता को समझकर भगवान की भक्ति करने की प्रेरणा दी गई है।"
  },

  {
    chapterNumber: 9,
    verseNumber: 34,
    sanskrit: `मन्मना भव मद्भक्तो मद्याजी मां नमस्कुरु |
मामेवैष्यसि युक्त्वैवमात्मानं मत्परायणः ||९-३४||`,
    hindiMeaning:
      "अपने मन को मुझमें लगाओ, मेरे भक्त बनो, मेरी पूजा करो और मुझे प्रणाम करो। इस प्रकार मुझे अपना परम लक्ष्य मानकर तुम निश्चित रूप से मुझे प्राप्त करोगे।",
    englishMeaning:
      "Fix your mind on Me, become My devotee, worship Me and offer obeisances to Me. Thus devoted to Me as the supreme goal, you will surely attain Me.",
    explanation:
      "अध्याय का सार भगवान के प्रति मन, भक्ति, पूजा और पूर्ण समर्पण में बताया गया है।"
  }
];

const seedChapter9 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 9
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 9 inserted successfully! ${shlokas.length} shlokas added.`
    );

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error(
      "Chapter 9 Seed Error:",
      error.message
    );

    await mongoose.disconnect();

    process.exit(1);
  }
};

seedChapter9();