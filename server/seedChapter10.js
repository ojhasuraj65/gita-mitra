require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 10,
    verseNumber: 1,
    sanskrit: `श्रीभगवानुवाच |
भूय एव महाबाहो शृणु मे परमं वचः |
यत्तेऽहं प्रीयमाणाय वक्ष्यामि हितकाम्यया ||१०-१||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — हे महाबाहु अर्जुन! मेरे परम वचनों को फिर सुनो। तुम्हारे हित की इच्छा से मैं तुम्हें यह ज्ञान बताऊंगा क्योंकि तुम मुझे प्रिय हो।",
    englishMeaning:
      "The Supreme Lord said: O mighty-armed Arjuna, hear My supreme words again. Desiring your welfare, I shall speak to you because you are dear to Me.",
    explanation:
      "भगवान अर्जुन को प्रेमपूर्वक अपनी दिव्य महिमा का ज्ञान प्रदान करना आरंभ करते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 2,
    sanskrit: `न मे विदुः सुरगणाः प्रभवं न महर्षयः |
अहमादिर्हि देवानां महर्षीणां च सर्वशः ||१०-२||`,
    hindiMeaning:
      "देवता और महान ऋषि भी मेरी उत्पत्ति को नहीं जानते, क्योंकि मैं सभी देवताओं और महर्षियों का आदि कारण हूं।",
    englishMeaning:
      "Neither the hosts of gods nor the great sages know My origin, for I am the source of all the gods and great sages.",
    explanation:
      "भगवान बताते हैं कि वे सभी दिव्य शक्तियों और ऋषियों के मूल कारण हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 3,
    sanskrit: `यो मामजमनादिं च वेत्ति लोकमहेश्वरम् |
असम्मूढः स मर्त्येषु सर्वपापैः प्रमुच्यते ||१०-३||`,
    hindiMeaning:
      "जो मुझे अजन्मा, अनादि और समस्त लोकों का महान ईश्वर जानता है, वह मोह से मुक्त होकर सभी पापों से मुक्त हो जाता है।",
    englishMeaning:
      "One who knows Me as unborn, beginningless and the Supreme Lord of all worlds is freed from delusion and all sins.",
    explanation:
      "भगवान के वास्तविक दिव्य स्वरूप को जानना अज्ञान और मोह से मुक्ति का मार्ग है।"
  },

  {
    chapterNumber: 10,
    verseNumber: 4,
    sanskrit: `बुद्धिर्ज्ञानमसम्मोहः क्षमा सत्यं दमः शमः |
सुखं दुःखं भवोऽभावो भयं चाभयमेव च ||१०-४||`,
    hindiMeaning:
      "बुद्धि, ज्ञान, मोह से मुक्ति, क्षमा, सत्य, इंद्रिय संयम, मन का संयम, सुख, दुःख, जन्म, मृत्यु, भय और अभय आदि सभी भाव मुझसे उत्पन्न होते हैं।",
    englishMeaning:
      "Intelligence, knowledge, freedom from delusion, forgiveness, truthfulness, control of the senses and mind, happiness, sorrow, birth, death, fear and fearlessness all arise from Me.",
    explanation:
      "जीवन में दिखाई देने वाले विभिन्न मानसिक और अस्तित्वगत गुणों का मूल भगवान को बताया गया है।"
  },

  {
    chapterNumber: 10,
    verseNumber: 5,
    sanskrit: `अहिंसा समता तुष्टिस्तपो दानं यशोऽयशः |
भवन्ति भावा भूतानां मत्त एव पृथग्विधाः ||१०-५||`,
    hindiMeaning:
      "अहिंसा, समता, संतोष, तप, दान, यश और अपयश जैसे विभिन्न भाव भी मुझसे ही उत्पन्न होते हैं।",
    englishMeaning:
      "Nonviolence, equanimity, contentment, austerity, charity, fame and infamy arise from Me in different ways among beings.",
    explanation:
      "भगवान बताते हैं कि मनुष्य के अनेक सद्गुण और जीवन की विभिन्न अवस्थाएं भी उनकी शक्ति से उत्पन्न होती हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 6,
    sanskrit: `महर्षयः सप्त पूर्वे चत्वारो मनवस्तथा |
मद्भावा मानसा जाता येषां लोक इमाः प्रजाः ||१०-६||`,
    hindiMeaning:
      "सात महर्षि, उनसे पहले के चार ऋषि और मनु मेरे ही स्वरूप से तथा मेरे मन से उत्पन्न हुए हैं। उन्हीं से संसार की सभी प्रजा उत्पन्न हुई है।",
    englishMeaning:
      "The seven great sages, the four ancient sages and the Manus were born from My mind and My divine nature. From them all beings in the world have descended.",
    explanation:
      "भगवान अपनी सृष्टि के प्रमुख आध्यात्मिक स्रोतों का वर्णन करते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 7,
    sanskrit: `एतां विभूतिं योगं च मम यो वेत्ति तत्त्वतः |
सोऽविकम्पेन योगेन युज्यते नात्र संशयः ||१०-७||`,
    hindiMeaning:
      "जो व्यक्ति मेरी इन विभूतियों और योग को तत्व से जानता है, वह अचल भक्ति योग में स्थित हो जाता है। इसमें कोई संदेह नहीं है।",
    englishMeaning:
      "One who truly knows My divine manifestations and mystic power becomes firmly established in unwavering yoga.",
    explanation:
      "भगवान की विभूतियों का वास्तविक ज्ञान मनुष्य की भक्ति को दृढ़ करता है।"
  },

  {
    chapterNumber: 10,
    verseNumber: 8,
    sanskrit: `अहं सर्वस्य प्रभवो मत्तः सर्वं प्रवर्तते |
इति मत्वा भजन्ते मां बुधा भावसमन्विताः ||१०-८||`,
    hindiMeaning:
      "मैं ही समस्त सृष्टि का मूल कारण हूं और मुझसे ही सब कुछ प्रवर्तित होता है। यह जानकर ज्ञानीजन प्रेम और श्रद्धा से मेरी भक्ति करते हैं।",
    englishMeaning:
      "I am the source of all creation, and everything proceeds from Me. Knowing this, the wise worship Me with deep devotion.",
    explanation:
      "संपूर्ण सृष्टि के मूल स्रोत के रूप में भगवान को जानकर ज्ञानी भक्तिपूर्वक उनकी आराधना करते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 9,
    sanskrit: `मच्चित्ता मद्गतप्राणा बोधयन्तः परस्परम् |
कथयन्तश्च मां नित्यं तुष्यन्ति च रमन्ति च ||१०-९||`,
    hindiMeaning:
      "जिनका मन मुझमें लगा रहता है और जिनके प्राण मुझे समर्पित हैं, वे मेरे विषय में एक-दूसरे को ज्ञान देते हुए सदैव संतुष्ट और आनंदित रहते हैं।",
    englishMeaning:
      "With their minds fixed on Me and their lives devoted to Me, My devotees enlighten one another about Me and remain satisfied and joyful.",
    explanation:
      "भक्त भगवान के चिंतन और उनके गुणों की चर्चा में आनंद प्राप्त करते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 10,
    sanskrit: `तेषां सततयुक्तानां भजतां प्रीतिपूर्वकम् |
ददामि बुद्धियोगं तं येन मामुपयान्ति ते ||१०-१०||`,
    hindiMeaning:
      "जो भक्त प्रेमपूर्वक निरंतर मेरी भक्ति करते हैं, उन्हें मैं वह बुद्धियोग प्रदान करता हूं जिसके द्वारा वे मुझे प्राप्त कर सकते हैं।",
    englishMeaning:
      "To those who are constantly devoted to Me and worship Me with love, I give the wisdom by which they can attain Me.",
    explanation:
      "सच्चे भक्तों को भगवान स्वयं ऐसा विवेक प्रदान करते हैं जो उन्हें आध्यात्मिक मार्ग पर आगे बढ़ाता है।"
  },

  {
    chapterNumber: 10,
    verseNumber: 11,
    sanskrit: `तेषामेवानुकम्पार्थमहमज्ञानजं तमः |
नाशयाम्यात्मभावस्थो ज्ञानदीपेन भास्वता ||१०-११||`,
    hindiMeaning:
      "उन पर कृपा करने के लिए मैं उनके हृदय में स्थित होकर अज्ञान से उत्पन्न अंधकार को ज्ञान के प्रकाशमय दीप से नष्ट कर देता हूं।",
    englishMeaning:
      "Out of compassion for them, I dwelling within their hearts destroy the darkness born of ignorance with the radiant lamp of knowledge.",
    explanation:
      "भगवान की कृपा से भक्त के भीतर ज्ञान का प्रकाश उत्पन्न होता है और अज्ञान दूर होता है।"
  },

  {
    chapterNumber: 10,
    verseNumber: 12,
    sanskrit: `अर्जुन उवाच |
परं ब्रह्म परं धाम पवित्रं परमं भवान् |
पुरुषं शाश्वतं दिव्यमादिदेवमजं विभुम् ||१०-१२||`,
    hindiMeaning:
      "अर्जुन ने कहा — आप परम ब्रह्म, परम धाम, परम पवित्र, शाश्वत दिव्य पुरुष, आदि देव, अजन्मा और सर्वव्यापक हैं।",
    englishMeaning:
      "Arjuna said: You are the Supreme Brahman, the supreme abode, the supreme purifier, the eternal divine Person, the primordial God, unborn and all-pervading.",
    explanation:
      "अर्जुन भगवान के सर्वोच्च और दिव्य स्वरूप को स्वीकार करते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 13,
    sanskrit: `आहुस्त्वामृषयः सर्वे देवर्षिर्नारदस्तथा |
असितो देवलो व्यासः स्वयं चैव ब्रवीषि मे ||१०-१३||`,
    hindiMeaning:
      "सभी ऋषि, देवर्षि नारद, असित, देवल और व्यास भी आपको परम सत्य बताते हैं और अब आप स्वयं भी मुझे यही बता रहे हैं।",
    englishMeaning:
      "All the sages, divine sage Narada, Asita, Devala and Vyasa have declared You to be the Supreme Truth, and now You Yourself are telling me this.",
    explanation:
      "अर्जुन बताते हैं कि महान ऋषियों और स्वयं भगवान के वचनों से उनके विश्वास की पुष्टि होती है।"
  },

  {
    chapterNumber: 10,
    verseNumber: 14,
    sanskrit: `सर्वमेतदृतं मन्ये यन्मां वदसि केशव |
न हि ते भगवन्व्यक्तिं विदुर्देवा न दानवाः ||१०-१४||`,
    hindiMeaning:
      "हे केशव! आप जो कुछ मुझे बता रहे हैं, मैं उसे पूर्ण सत्य मानता हूं। हे भगवान! देवता और दानव भी आपके वास्तविक स्वरूप को नहीं जानते।",
    englishMeaning:
      "O Keshava, I accept as truth all that You tell me. Neither the gods nor the demons know Your true nature.",
    explanation:
      "अर्जुन भगवान के वचनों पर पूर्ण विश्वास व्यक्त करते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 15,
    sanskrit: `स्वयमेवात्मनात्मानं वेत्थ त्वं पुरुषोत्तम |
भूतभावन भूतेश देवदेव जगत्पते ||१०-१५||`,
    hindiMeaning:
      "हे पुरुषोत्तम, सभी प्राणियों के उत्पन्नकर्ता, प्राणियों के स्वामी, देवताओं के देव और जगत के स्वामी! आप स्वयं ही अपने स्वरूप को पूर्णतः जानते हैं।",
    englishMeaning:
      "O Supreme Person, source of all beings, Lord of all beings, God of gods and Lord of the universe, You alone know Yourself fully.",
    explanation:
      "अर्जुन स्वीकार करते हैं कि भगवान के वास्तविक स्वरूप को भगवान स्वयं ही पूर्ण रूप से जानते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 16,
    sanskrit: `वक्तुमर्हस्यशेषेण दिव्या ह्यात्मविभूतयः |
याभिर्विभूतिभिर्लोकानिमांस्त्वं व्याप्य तिष्ठसि ||१०-१६||`,
    hindiMeaning:
      "आप अपनी उन दिव्य विभूतियों को पूर्ण रूप से बताने योग्य हैं जिनके द्वारा आप इन सभी लोकों में व्याप्त होकर स्थित हैं।",
    englishMeaning:
      "Please describe fully Your divine manifestations by which You pervade and sustain all these worlds.",
    explanation:
      "अर्जुन भगवान की दिव्य विभूतियों के विषय में विस्तार से जानना चाहते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 17,
    sanskrit: `कथं विद्यामहं योगिंस्त्वां सदा परिचिन्तयन् |
केषु केषु च भावेषु चिन्त्योऽसि भगवन्मया ||१०-१७||`,
    hindiMeaning:
      "हे योगेश्वर! मैं निरंतर आपका चिंतन किस प्रकार करूं और किन-किन रूपों में आपको स्मरण करूं?",
    englishMeaning:
      "O Lord of Yoga, how may I know You by constant meditation, and in what forms should I contemplate You?",
    explanation:
      "अर्जुन पूछते हैं कि संसार में भगवान की उपस्थिति को किन रूपों में पहचाना और स्मरण किया जा सकता है।"
  },

  {
    chapterNumber: 10,
    verseNumber: 18,
    sanskrit: `विस्तरेणात्मनो योगं विभूतिं च जनार्दन |
भूयः कथय तृप्तिर्हि शृण्वतो नास्ति मेऽमृतम् ||१०-१८||`,
    hindiMeaning:
      "हे जनार्दन! अपनी योगशक्ति और दिव्य विभूतियों का विस्तार से फिर वर्णन कीजिए। आपके अमृतमय वचनों को सुनकर मुझे कभी तृप्ति नहीं होती।",
    englishMeaning:
      "O Janardana, please describe again in detail Your mystic power and divine manifestations. I am never satiated by hearing Your nectar-like words.",
    explanation:
      "अर्जुन भगवान की शिक्षाओं को सुनने में अत्यंत आनंद अनुभव करते हैं और अधिक जानना चाहते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 19,
    sanskrit: `श्रीभगवानुवाच |
हन्त ते कथयिष्यामि दिव्या ह्यात्मविभूतयः |
प्राधान्यतः कुरुश्रेष्ठ नास्त्यन्तो विस्तरस्य मे ||१०-१९||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — हे कुरुश्रेष्ठ! अब मैं तुम्हें अपनी प्रमुख दिव्य विभूतियां बताऊंगा, क्योंकि मेरी विभूतियों का कोई अंत नहीं है।",
    englishMeaning:
      "The Supreme Lord said: O best of the Kurus, I shall now tell you My principal divine manifestations, for there is no end to their extent.",
    explanation:
      "भगवान स्पष्ट करते हैं कि उनकी अनंत विभूतियों में से केवल प्रमुख विभूतियों का वर्णन किया जा सकता है।"
  },

  {
    chapterNumber: 10,
    verseNumber: 20,
    sanskrit: `अहमात्मा गुडाकेश सर्वभूताशयस्थितः |
अहमादिश्च मध्यं च भूतानामन्त एव च ||१०-२०||`,
    hindiMeaning:
      "हे गुडाकेश! मैं सभी प्राणियों के हृदय में स्थित आत्मा हूं। मैं सभी प्राणियों का आदि, मध्य और अंत हूं।",
    englishMeaning:
      "O conqueror of sleep, I am the Self seated in the hearts of all beings. I am their beginning, middle and end.",
    explanation:
      "भगवान स्वयं को सभी जीवों के भीतर स्थित परम चेतना और उनके अस्तित्व के आदि-मध्य-अंत के रूप में बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 21,
    sanskrit: `आदित्यानामहं विष्णुर्ज्योतिषां रविरंशुमान् |
मरीचिर्मरुतामस्मि नक्षत्राणामहं शशी ||१०-२१||`,
    hindiMeaning:
      "आदित्यों में मैं विष्णु हूं, ज्योतियों में तेजस्वी सूर्य हूं, मरुतों में मरीचि हूं और नक्षत्रों में मैं चंद्रमा हूं।",
    englishMeaning:
      "Among the Adityas I am Vishnu; among luminous objects I am the radiant Sun; among the Maruts I am Marici; among the stars I am the Moon.",
    explanation:
      "भगवान प्रकृति और देवताओं में अपनी श्रेष्ठतम अभिव्यक्तियों को बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 22,
    sanskrit: `वेदानां सामवेदोऽस्मि देवानामस्मि वासवः |
इन्द्रियाणां मनश्चास्मि भूतानामस्मि चेतना ||१०-२२||`,
    hindiMeaning:
      "वेदों में मैं सामवेद हूं, देवताओं में इंद्र हूं, इंद्रियों में मन हूं और सभी प्राणियों में चेतना हूं।",
    englishMeaning:
      "Among the Vedas I am the Sama Veda; among the gods I am Indra; among the senses I am the mind; and among living beings I am consciousness.",
    explanation:
      "ज्ञान, शक्ति और चेतना के श्रेष्ठ रूपों को भगवान अपनी विभूति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 23,
    sanskrit: `रुद्राणां शङ्करश्चास्मि वित्तेशो यक्षरक्षसाम् |
वसूनां पावकश्चास्मि मेरुः शिखरिणामहम् ||१०-२३||`,
    hindiMeaning:
      "रुद्रों में मैं शंकर हूं, यक्ष और राक्षसों में कुबेर हूं, वसुओं में अग्नि हूं और पर्वतों में मेरु हूं।",
    englishMeaning:
      "Among the Rudras I am Shankara; among Yakshas and Rakshasas I am Kubera; among the Vasus I am Fire; and among mountains I am Meru.",
    explanation:
      "भगवान विभिन्न दिव्य समूहों में सबसे श्रेष्ठ और प्रभावशाली रूपों को अपनी विभूति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 24,
    sanskrit: `पुरोधसां च मुख्यं मां विद्धि पार्थ बृहस्पतिम् |
सेनानीनामहं स्कन्दः सरसामस्मि सागरः ||१०-२४||`,
    hindiMeaning:
      "हे पार्थ! पुरोहितों में मुझे बृहस्पति जानो, सेनापतियों में स्कंद और जलाशयों में समुद्र हूं।",
    englishMeaning:
      "Among priests know Me to be Brihaspati; among military commanders I am Skanda; and among bodies of water I am the ocean.",
    explanation:
      "भगवान नेतृत्व, शक्ति और विशालता के श्रेष्ठ रूपों को अपनी अभिव्यक्ति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 25,
    sanskrit: `महर्षीणां भृगुरहं गिरामस्म्येकमक्षरम् |
यज्ञानां जपयज्ञोऽस्मि स्थावराणां हिमालयः ||१०-२५||`,
    hindiMeaning:
      "महर्षियों में मैं भृगु हूं, वाणियों में एक अक्षर ॐ हूं, यज्ञों में जपयज्ञ हूं और स्थावरों में हिमालय हूं।",
    englishMeaning:
      "Among great sages I am Bhrigu; among words I am the single syllable Om; among sacrifices I am the sacrifice of chanting; among immovable things I am the Himalayas.",
    explanation:
      "भगवान आध्यात्मिक साधना, पवित्र ध्वनि और प्रकृति की महानता में अपनी विभूति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 26,
    sanskrit: `अश्वत्थः सर्ववृक्षाणां देवर्षीणां च नारदः |
गन्धर्वाणां चित्ररथः सिद्धानां कपिलो मुनिः ||१०-२६||`,
    hindiMeaning:
      "सभी वृक्षों में मैं पीपल हूं, देवर्षियों में नारद, गंधर्वों में चित्ररथ और सिद्धों में कपिल मुनि हूं।",
    englishMeaning:
      "Among all trees I am the sacred Ashvattha; among divine sages I am Narada; among Gandharvas I am Chitraratha; and among perfected beings I am Kapila.",
    explanation:
      "भगवान वृक्षों, ऋषियों और दिव्य प्राणियों में अपनी श्रेष्ठ अभिव्यक्तियों का वर्णन करते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 27,
    sanskrit: `उच्चैःश्रवसमश्वानां विद्धि माममृतोद्भवम् |
ऐरावतं गजेन्द्राणां नराणां च नराधिपम् ||१०-२७||`,
    hindiMeaning:
      "घोड़ों में मुझे अमृत से उत्पन्न उच्चैःश्रवा जानो, हाथियों में ऐरावत और मनुष्यों में राजा हूं।",
    englishMeaning:
      "Among horses know Me as Ucchaihshrava, born of the nectar; among elephants I am Airavata; and among humans I am the king.",
    explanation:
      "भगवान श्रेष्ठता, शक्ति और नेतृत्व के प्रतीकों में अपनी उपस्थिति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 28,
    sanskrit: `आयुधानामहं वज्रं धेनूनामस्मि कामधुक् |
प्रजनश्चास्मि कन्दर्पः सर्पाणामस्मि वासुकिः ||१०-२८||`,
    hindiMeaning:
      "शस्त्रों में मैं वज्र हूं, गायों में कामधेनु, संतान उत्पत्ति में कामदेव और सर्पों में वासुकि हूं।",
    englishMeaning:
      "Among weapons I am the thunderbolt; among cows I am Kamadhenu; among causes of procreation I am Kandarpa; among serpents I am Vasuki.",
    explanation:
      "भगवान शक्ति, समृद्धि और सृजन की श्रेष्ठ अभिव्यक्तियों को अपनी विभूति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 29,
    sanskrit: `अनन्तश्चास्मि नागानां वरुणो यादसामहम् |
पितॄणामर्यमा चास्मि यमः संयमतामहम् ||१०-२९||`,
    hindiMeaning:
      "नागों में मैं अनंत हूं, जलचरों में वरुण, पितरों में अर्यमा और संयम रखने वालों में यम हूं।",
    englishMeaning:
      "Among Nagas I am Ananta; among aquatic beings I am Varuna; among ancestors I am Aryama; and among rulers of discipline I am Yama.",
    explanation:
      "भगवान व्यवस्था, अनुशासन और विशालता के विभिन्न रूपों को अपनी विभूति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 30,
    sanskrit: `प्रह्लादश्चास्मि दैत्यानां कालः कलयतामहम् |
मृगाणां च मृगेन्द्रोऽहं वैनतेयश्च पक्षिणाम् ||१०-३०||`,
    hindiMeaning:
      "दैत्यों में मैं प्रह्लाद हूं, गणना करने वालों में काल हूं, पशुओं में सिंह और पक्षियों में गरुड़ हूं।",
    englishMeaning:
      "Among the Daityas I am Prahlada; among those who measure I am time; among animals I am the lion; and among birds I am Garuda.",
    explanation:
      "भगवान विपरीत परिस्थितियों में भी भक्ति, शक्ति और श्रेष्ठता के रूप में अपनी उपस्थिति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 31,
    sanskrit: `पवनः पवतामस्मि रामः शस्त्रभृतामहम् |
झषाणां मकरश्चास्मि स्रोतसामस्मि जाह्नवी ||१०-३१||`,
    hindiMeaning:
      "शुद्ध करने वालों में मैं वायु हूं, शस्त्रधारियों में राम हूं, जलचरों में मगर हूं और नदियों में गंगा हूं।",
    englishMeaning:
      "Among purifiers I am the wind; among warriors I am Rama; among aquatic creatures I am the crocodile; among rivers I am the Ganga.",
    explanation:
      "भगवान शुद्धता, वीरता और पवित्रता के श्रेष्ठ प्रतीकों को अपनी विभूति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 32,
    sanskrit: `सर्गाणामादिरन्तश्च मध्यं चैवाहमर्जुन |
अध्यात्मविद्या विद्यानां वादः प्रवदतामहम् ||१०-३२||`,
    hindiMeaning:
      "हे अर्जुन! सभी सृष्टियों का आदि, मध्य और अंत मैं हूं। विद्याओं में अध्यात्मविद्या और वाद-विवाद करने वालों में सत्य की खोज वाला वाद मैं हूं।",
    englishMeaning:
      "Of all creations I am the beginning, middle and end. Among sciences I am spiritual knowledge, and among discussions I am the reasoning that seeks truth.",
    explanation:
      "भगवान सभी ज्ञान और सृष्टि के प्रत्येक चरण में अपनी उपस्थिति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 33,
    sanskrit: `अक्षराणामकारोऽस्मि द्वन्द्वः सामासिकस्य च |
अहमेवाक्षयः कालो धाताहं विश्वतोमुखः ||१०-३३||`,
    hindiMeaning:
      "अक्षरों में मैं अकार हूं, समासों में द्वंद्व समास हूं, मैं अविनाशी काल हूं और सभी दिशाओं में मुख वाला धाता हूं।",
    englishMeaning:
      "Among letters I am the letter A; among compounds I am the dual compound; I am inexhaustible time and the creator facing in all directions.",
    explanation:
      "भगवान भाषा, समय और सृष्टि की व्यवस्था में अपनी अनंत उपस्थिति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 34,
    sanskrit: `मृत्युः सर्वहरश्चाहमुद्भवश्च भविष्यताम् |
कीर्तिः श्रीर्वाक्च नारीणां स्मृतिर्मेधा धृतिः क्षमा ||१०-३४||`,
    hindiMeaning:
      "मैं सबको हर लेने वाली मृत्यु हूं और भविष्य में उत्पन्न होने वालों का उद्भव भी हूं। स्त्रियों में कीर्ति, श्री, वाणी, स्मृति, मेधा, धृति और क्षमा हूं।",
    englishMeaning:
      "I am all-devouring death and also the origin of those who are yet to be born. Among feminine qualities I am fame, prosperity, speech, memory, intelligence, steadfastness and forgiveness.",
    explanation:
      "भगवान जीवन और मृत्यु दोनों के साथ-साथ महान मानवीय गुणों को अपनी विभूति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 35,
    sanskrit: `बृहत्साम तथा साम्नां गायत्री छन्दसामहम् |
मासानां मार्गशीर्षोऽहमृतूनां कुसुमाकरः ||१०-३५||`,
    hindiMeaning:
      "सामवेद के गीतों में मैं बृहत्साम हूं, छंदों में गायत्री हूं, महीनों में मार्गशीर्ष और ऋतुओं में वसंत हूं।",
    englishMeaning:
      "Among the hymns I am the Brihat-sama; among meters I am the Gayatri; among months I am Margashirsha; and among seasons I am spring.",
    explanation:
      "भगवान संगीत, छंद, समय और ऋतु की सुंदरतम अभिव्यक्तियों में अपनी उपस्थिति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 36,
    sanskrit: `द्यूतं छलयतामस्मि तेजस्तेजस्विनामहम् |
जयोऽस्मि व्यवसायोऽस्मि सत्त्वं सत्त्ववतामहम् ||१०-३६||`,
    hindiMeaning:
      "छल करने वालों में मैं जुआ हूं, तेजस्वियों में तेज हूं, विजेताओं में विजय, दृढ़ निश्चय करने वालों में प्रयास और सात्त्विक लोगों में सात्त्विकता हूं।",
    englishMeaning:
      "Among the deceptive I am gambling; I am the brilliance of the brilliant, victory of the victorious, determination of the determined and goodness of the good.",
    explanation:
      "भगवान बताते हैं कि विभिन्न परिस्थितियों में दिखाई देने वाली विशेष शक्ति और प्रभाव भी उनकी ही ऊर्जा है।"
  },

  {
    chapterNumber: 10,
    verseNumber: 37,
    sanskrit: `वृष्णीनां वासुदेवोऽस्मि पाण्डवानां धनञ्जयः |
मुनीनामप्यहं व्यासः कवीनामुशनाः कविः ||१०-३७||`,
    hindiMeaning:
      "वृष्णिवंशियों में मैं वासुदेव हूं, पांडवों में धनंजय अर्जुन हूं, मुनियों में व्यास और कवियों में शुक्राचार्य हूं।",
    englishMeaning:
      "Among the Vrishnis I am Vasudeva; among the Pandavas I am Arjuna; among sages I am Vyasa; and among poets I am Ushana.",
    explanation:
      "भगवान अर्जुन और अपने अन्य महान भक्तों तथा ज्ञानी व्यक्तियों में भी अपनी दिव्य विभूति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 38,
    sanskrit: `दण्डो दमयतामस्मि नीतिरस्मि जिगीषताम् |
मौनं चैवास्मि गुह्यानां ज्ञानं ज्ञानवतामहम् ||१०-३८||`,
    hindiMeaning:
      "दंड देने वालों में मैं दंड हूं, विजय चाहने वालों में नीति हूं, रहस्यों में मौन हूं और ज्ञानी लोगों में ज्ञान हूं।",
    englishMeaning:
      "Among those who discipline I am the proper punishment; among those seeking victory I am strategy; among secrets I am silence; and among the wise I am knowledge.",
    explanation:
      "भगवान अनुशासन, नीति, मौन और ज्ञान के श्रेष्ठ रूपों को अपनी शक्ति बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 39,
    sanskrit: `यच्चापि सर्वभूतानां बीजं तदहमर्जुन |
न तदस्ति विना यत्स्यान्मया भूतं चराचरम् ||१०-३९||`,
    hindiMeaning:
      "हे अर्जुन! सभी प्राणियों का जो बीज है, वह मैं हूं। ऐसा कोई चर या अचर प्राणी नहीं है जो मेरे बिना अस्तित्व में रह सके।",
    englishMeaning:
      "O Arjuna, I am the seed of all beings. There is no moving or unmoving being that can exist without Me.",
    explanation:
      "भगवान स्वयं को सभी जीवों के मूल कारण और अस्तित्व के आधार के रूप में बताते हैं।"
  },

  {
    chapterNumber: 10,
    verseNumber: 40,
    sanskrit: `नान्तोऽस्ति मम दिव्यानां विभूतीनां परन्तप |
एष तूद्देशतः प्रोक्तो विभूतेर्विस्तरो मया ||१०-४०||`,
    hindiMeaning:
      "हे परंतप! मेरी दिव्य विभूतियों का कोई अंत नहीं है। मैंने केवल अपनी विभूतियों का संक्षेप में वर्णन किया है।",
    englishMeaning:
      "O conqueror of enemies, there is no end to My divine manifestations. What I have described is only a brief indication of the extent of My glories.",
    explanation:
      "भगवान स्पष्ट करते हैं कि उनकी विभूतियां अनंत हैं और उनका वर्णन केवल उदाहरण के रूप में किया गया है।"
  },

  {
    chapterNumber: 10,
    verseNumber: 41,
    sanskrit: `यद्यद्विभूतिमत्सत्त्वं श्रीमदूर्जितमेव वा |
तत्तदेवावगच्छ त्वं मम तेजोंऽशसम्भवम् ||१०-४१||`,
    hindiMeaning:
      "जो भी वस्तु वैभवशाली, सुंदर, शक्तिशाली या प्रभावशाली दिखाई देती है, उसे मेरे तेज के एक अंश से उत्पन्न समझो।",
    englishMeaning:
      "Whatever being is glorious, prosperous or powerful, know that it has arisen from a portion of My divine splendor.",
    explanation:
      "संसार में दिखाई देने वाली असाधारण सुंदरता, शक्ति और वैभव को भगवान की दिव्य ऊर्जा की अभिव्यक्ति समझना चाहिए।"
  },

  {
    chapterNumber: 10,
    verseNumber: 42,
    sanskrit: `अथवा बहुनैतेन किं ज्ञातेन तवार्जुन |
विष्टभ्याहमिदं कृत्स्नमेकांशेन स्थितो जगत् ||१०-४२||`,
    hindiMeaning:
      "हे अर्जुन! इतने विस्तार से जानने की आवश्यकता ही क्या है? मैं अपनी एक छोटी सी दिव्य शक्ति से इस संपूर्ण जगत को धारण करके स्थित हूं।",
    englishMeaning:
      "But what need is there for all this detailed knowledge, O Arjuna? I support and pervade this entire universe with just a fraction of My divine power.",
    explanation:
      "अध्याय के अंत में भगवान बताते हैं कि संपूर्ण ब्रह्मांड उनकी अनंत शक्ति के केवल एक अंश से ही धारण होता है।"
  }
];

const seedChapter10 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 10
    });

    await Shloka.insertMany(shlokas);

    console.log(
      `Chapter 10 verses 1-42 inserted successfully!`
    );

    console.log(
      `Total Chapter 10 shlokas inserted: ${shlokas.length}`
    );

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error(
      "Chapter 10 Seed Error:",
      error.message
    );

    await mongoose.disconnect();

    process.exit(1);
  }
};

seedChapter10();