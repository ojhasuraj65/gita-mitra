require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    verseNumber: 4,
    sanskrit:
      "अत्र शूरा महेष्वासा भीमार्जुनसमा युधि । युयुधानो विराटश्च द्रुपदश्च महारथः ॥",
    hindiMeaning:
      "यहाँ युद्ध में भीम और अर्जुन के समान पराक्रमी महान धनुर्धर योद्धा हैं।",
    englishMeaning:
      "There are mighty warriors here, equal in strength to Bhima and Arjuna.",
    explanation:
      "दुर्योधन पाण्डव सेना के प्रमुख योद्धाओं का वर्णन करता है।",
  },

  {
    verseNumber: 5,
    sanskrit:
      "धृष्टकेतुश्चेकितानः काशिराजश्च वीर्यवान् । पुरुजित्कुन्तिभोजश्च शैब्यश्च नरपुङ्गवः ॥",
    hindiMeaning:
      "धृष्टकेतु, चेकितान, वीर काशीराज, पुरुजित, कुन्तिभोज और शैब्य जैसे महान योद्धा भी उपस्थित हैं।",
    englishMeaning:
      "There are also great warriors such as Dhrishtaketu, Chekitana, the King of Kashi and others.",
    explanation:
      "दुर्योधन पाण्डव पक्ष के अन्य वीर योद्धाओं का उल्लेख करता है।",
  },

  {
    verseNumber: 6,
    sanskrit:
      "युधामन्युश्च विक्रान्त उत्तमौजाश्च वीर्यवान् । सौभद्रो द्रौपदेयाश्च सर्व एव महारथाः ॥",
    hindiMeaning:
      "युधामन्यु, पराक्रमी उत्तमौजा, अभिमन्यु और द्रौपदी के पुत्र सभी महान रथी हैं।",
    englishMeaning:
      "Yudhamanyu, Uttamauja, Abhimanyu and the sons of Draupadi are all great warriors.",
    explanation:
      "यहाँ पाण्डव सेना के प्रमुख योद्धाओं की शक्ति बताई गई है।",
  },

  {
    verseNumber: 7,
    sanskrit:
      "अस्माकं तु विशिष्टा ये तान्निबोध द्विजोत्तम । नायका मम सैन्यस्य संज्ञार्थं तान्ब्रवीमि ते ॥",
    hindiMeaning:
      "हे श्रेष्ठ ब्राह्मण, अब मेरी सेना के प्रमुख योद्धाओं के बारे में भी सुनिए।",
    englishMeaning:
      "O best of the twice-born, know also the distinguished leaders of my army.",
    explanation:
      "अब दुर्योधन अपनी सेना के प्रमुख योद्धाओं का वर्णन शुरू करता है।",
  },

  {
    verseNumber: 8,
    sanskrit:
      "भवान्भीष्मश्च कर्णश्च कृपश्च समितिञ्जयः । अश्वत्थामा विकर्णश्च सौमदत्तिस्तथैव च ॥",
    hindiMeaning:
      "आप, भीष्म, कर्ण, कृपाचार्य, अश्वत्थामा, विकर्ण और सोमदत्त के पुत्र हमारी सेना के प्रमुख योद्धा हैं।",
    englishMeaning:
      "You, Bhishma, Karna, Kripa, Ashvatthama, Vikarna and the son of Somadatta are among my chief warriors.",
    explanation:
      "दुर्योधन अपनी सेना के प्रमुख और शक्तिशाली योद्धाओं की सूची देता है।",
  },

  {
    verseNumber: 9,
    sanskrit:
      "अन्ये च बहवः शूरा मदर्थे त्यक्तजीविताः । नानाशस्त्रप्रहरणाः सर्वे युद्धविशारदाः ॥",
    hindiMeaning:
      "और भी अनेक वीर योद्धा हैं जो मेरे लिए अपना जीवन त्यागने को तैयार हैं।",
    englishMeaning:
      "There are many other brave warriors ready to sacrifice their lives for my cause.",
    explanation:
      "दुर्योधन अपनी सेना की निष्ठा और युद्ध-कौशल पर जोर देता है।",
  },

  {
    verseNumber: 10,
    sanskrit:
      "अपर्याप्तं तदस्माकं बलं भीष्माभिरक्षितम् । पर्याप्तं त्विदमेतेषां बलं भीमाभिरक्षितम् ॥",
    hindiMeaning:
      "भीष्म द्वारा सुरक्षित हमारी सेना बहुत विशाल है, जबकि भीम द्वारा सुरक्षित उनकी सेना सीमित है।",
    englishMeaning:
      "Our army, protected by Bhishma, is vast, while their army, protected by Bhima, is comparatively limited.",
    explanation:
      "दुर्योधन दोनों सेनाओं की शक्ति की तुलना करता है।",
  },

  {
    verseNumber: 11,
    sanskrit:
      "अयनेषु च सर्वेषु यथाभागमवस्थिताः । भीष्ममेवाभिरक्षन्तु भवन्तः सर्व एव हि ॥",
    hindiMeaning:
      "आप सभी अपने-अपने स्थान पर स्थित होकर हर ओर से भीष्म की रक्षा करें।",
    englishMeaning:
      "Therefore, all of you, stationed at your respective positions, protect Bhishma from all sides.",
    explanation:
      "दुर्योधन अपने योद्धाओं को भीष्म की रक्षा करने का आदेश देता है।",
  },

  {
    verseNumber: 12,
    sanskrit:
      "तस्य सञ्जनयन्हर्षं कुरुवृद्धः पितामहः । सिंहनादं विनद्योच्चैः शङ्खं दध्मौ प्रतापवान् ॥",
    hindiMeaning:
      "कुरुवंश के वृद्ध पितामह भीष्म ने दुर्योधन में उत्साह उत्पन्न करने के लिए जोर से सिंहनाद करते हुए शंख बजाया।",
    englishMeaning:
      "Bhishma, the great elder of the Kurus, roared like a lion and blew his conch to encourage Duryodhana.",
    explanation:
      "भीष्म युद्ध का उत्साह बढ़ाने के लिए शंख बजाते हैं।",
  },

  {
    verseNumber: 13,
    sanskrit:
      "ततः शङ्खाश्च भेर्यश्च पणवानकगोमुखाः । सहसैवाभ्यहन्यन्त स शब्दस्तुमुलोऽभवत् ॥",
    hindiMeaning:
      "इसके बाद शंख, नगाड़े, ढोल और अन्य युद्ध वाद्य एक साथ बज उठे और भयंकर ध्वनि होने लगी।",
    englishMeaning:
      "Then conches, drums and other war instruments were sounded together, creating a tremendous noise.",
    explanation:
      "युद्धभूमि में दोनों पक्षों के वाद्य बजने लगते हैं।",
  },

  {
    verseNumber: 14,
    sanskrit:
      "ततः श्वेतैर्हयैर्युक्ते महति स्यन्दने स्थितौ । माधवः पाण्डवश्चैव दिव्यौ शङ्खौ प्रदध्मतुः ॥",
    hindiMeaning:
      "इसके बाद श्वेत घोड़ों से जुड़े महान रथ पर बैठे श्रीकृष्ण और अर्जुन ने अपने दिव्य शंख बजाए।",
    englishMeaning:
      "Then Krishna and Arjuna, seated in their magnificent chariot drawn by white horses, blew their divine conches.",
    explanation:
      "कृष्ण और अर्जुन भी युद्ध का शंखनाद करते हैं।",
  },

  {
    verseNumber: 15,
    sanskrit:
      "पाञ्चजन्यं हृषीकेशो देवदत्तं धनञ्जयः । पौण्ड्रं दध्मौ महाशङ्खं भीमकर्मा वृकोदरः ॥",
    hindiMeaning:
      "श्रीकृष्ण ने पाञ्चजन्य, अर्जुन ने देवदत्त और भीम ने पौण्ड्र नामक महान शंख बजाया।",
    englishMeaning:
      "Krishna blew Panchajanya, Arjuna blew Devadatta, and Bhima blew his mighty conch Paundra.",
    explanation:
      "कृष्ण, अर्जुन और भीम के शंखों के नाम बताए गए हैं।",
  },

  {
    verseNumber: 16,
    sanskrit:
      "अनन्तविजयं राजा कुन्तीपुत्रो युधिष्ठिरः । नकुलः सहदेवश्च सुघोषमणिपुष्पकौ ॥",
    hindiMeaning:
      "राजा युधिष्ठिर ने अनन्तविजय, नकुल ने सुघोष और सहदेव ने मणिपुष्पक शंख बजाए।",
    englishMeaning:
      "Yudhishthira blew Anantavijaya, Nakula blew Sughosha and Sahadeva blew Manipushpaka.",
    explanation:
      "पाण्डवों के अन्य भाइयों के शंखों के नाम बताए जाते हैं।",
  },

  {
    verseNumber: 17,
    sanskrit:
      "काश्यश्च परमेष्वासः शिखण्डी च महारथः । धृष्टद्युम्नो विराटश्च सात्यकिश्चापराजितः ॥",
    hindiMeaning:
      "महान धनुर्धर काशीराज, शिखण्डी, धृष्टद्युम्न, विराट और अजेय सात्यकि ने भी शंख बजाए।",
    englishMeaning:
      "The great archer King of Kashi, Shikhandi, Dhrishtadyumna, Virata and the invincible Satyaki also blew their conches.",
    explanation:
      "पाण्डव पक्ष के अन्य प्रमुख योद्धाओं का उल्लेख है।",
  },

  {
    verseNumber: 18,
    sanskrit:
      "द्रुपदो द्रौपदेयाश्च सर्वशः पृथिवीपते । सौभद्रश्च महाबाहुः शङ्खान्दध्मुः पृथक्पृथक् ॥",
    hindiMeaning:
      "हे राजन्, द्रुपद, द्रौपदी के पुत्र और महाबाहु अभिमन्यु ने भी अलग-अलग शंख बजाए।",
    englishMeaning:
      "O King, Drupada, the sons of Draupadi and mighty-armed Abhimanyu also blew their respective conches.",
    explanation:
      "पाण्डव सेना के प्रमुख योद्धा युद्ध के लिए तैयार हैं।",
  },

  {
    verseNumber: 19,
    sanskrit:
      "स घोषो धार्तराष्ट्राणां हृदयानि व्यदारयत् । नभश्च पृथिवीं चैव तुमुलोऽभ्यनुनादयन् ॥",
    hindiMeaning:
      "उस भयंकर शंखनाद ने धृतराष्ट्र के पुत्रों के हृदयों को कंपा दिया और आकाश तथा पृथ्वी को गुंजा दिया।",
    englishMeaning:
      "The tremendous sound shook the hearts of Dhritarashtra's sons and echoed through the heavens and earth.",
    explanation:
      "पाण्डवों के शंखनाद से कौरव सेना में भय उत्पन्न होता है।",
  },

  {
    verseNumber: 20,
    sanskrit:
      "अथ व्यवस्थितान्दृष्ट्वा धार्तराष्ट्रान्कपिध्वजः । प्रवृत्ते शस्त्रसम्पाते धनुरुद्यम्य पाण्डवः ॥",
    hindiMeaning:
      "तब अर्जुन ने युद्ध के लिए तैयार धृतराष्ट्र के पुत्रों को देखकर अपना धनुष उठाया।",
    englishMeaning:
      "Seeing the sons of Dhritarashtra ready for battle, Arjuna raised his bow.",
    explanation:
      "अर्जुन युद्धभूमि में सामने खड़ी सेना को देखते हैं।",
  },

  {
    verseNumber: 21,
    sanskrit:
      "हृषीकेशं तदा वाक्यमिदमाह महीपते । सेनयोरुभयोर्मध्ये रथं स्थापय मेऽच्युत ॥",
    hindiMeaning:
      "अर्जुन ने श्रीकृष्ण से कहा कि हे अच्युत, मेरा रथ दोनों सेनाओं के बीच में ले चलिए।",
    englishMeaning:
      "Arjuna asked Krishna to place his chariot between the two armies.",
    explanation:
      "अर्जुन युद्ध से पहले दोनों सेनाओं को देखना चाहते हैं।",
  },

  {
    verseNumber: 22,
    sanskrit:
      "यावदेतान्निरीक्षेऽहं योद्धुकामानवस्थितान् । कैर्मया सह योद्धव्यमस्मिन् रणसमुद्यमे ॥",
    hindiMeaning:
      "मैं उन योद्धाओं को देखना चाहता हूँ जिनके साथ मुझे इस युद्ध में लड़ना है।",
    englishMeaning:
      "I wish to see those who have assembled here to fight and with whom I must battle.",
    explanation:
      "अर्जुन युद्ध में अपने विरोधियों को पहचानना चाहते हैं।",
  },

  {
    verseNumber: 23,
    sanskrit:
      "योत्स्यमानानवेक्षेऽहं य एतेऽत्र समागताः । धार्तराष्ट्रस्य दुर्बुद्धेर्युद्धे प्रियचिकीर्षवः ॥",
    hindiMeaning:
      "मैं उन लोगों को देखना चाहता हूँ जो दुर्योधन का साथ देने के लिए यहाँ आए हैं।",
    englishMeaning:
      "I wish to see those who have gathered to support the ill-minded Duryodhana in battle.",
    explanation:
      "अर्जुन उन सभी योद्धाओं को देखना चाहते हैं जो कौरवों का समर्थन कर रहे हैं।",
  },

  {
    verseNumber: 24,
    sanskrit:
      "सञ्जय उवाच । एवमुक्तो हृषीकेशो गुडाकेशेन भारत । सेनयोरुभयोर्मध्ये स्थापयित्वा रथोत्तमम् ॥",
    hindiMeaning:
      "संजय ने कहा कि अर्जुन के कहने पर श्रीकृष्ण ने दोनों सेनाओं के बीच उनका श्रेष्ठ रथ खड़ा कर दिया।",
    englishMeaning:
      "Sanjaya said that Krishna placed the excellent chariot between the two armies as requested by Arjuna.",
    explanation:
      "श्रीकृष्ण अर्जुन की इच्छा पूरी करते हुए रथ को दोनों सेनाओं के बीच ले जाते हैं।",
  },

  {
    verseNumber: 25,
    sanskrit:
      "भीष्मद्रोणप्रमुखतः सर्वेषां च महीक्षिताम् । उवाच पार्थ पश्यैतान्समवेतान्कुरूनिति ॥",
    hindiMeaning:
      "कृष्ण ने भीष्म, द्रोण और अन्य राजाओं के सामने रथ खड़ा करके कहा कि हे पार्थ, इन एकत्रित कुरुओं को देखो।",
    englishMeaning:
      "Krishna placed the chariot before Bhishma, Drona and the other kings and asked Arjuna to behold the assembled Kurus.",
    explanation:
      "कृष्ण अर्जुन को युद्धभूमि में उपस्थित अपने संबंधियों को देखने के लिए कहते हैं।",
  },

  {
    verseNumber: 26,
    sanskrit:
      "तत्रापश्यत्स्थितान्पार्थः पितॄनथ पितामहान् । आचार्यान्मातुलान्भ्रातॄन्पुत्रान्पौत्रान्सखींस्तथा ॥",
    hindiMeaning:
      "अर्जुन ने वहाँ अपने पिता तुल्य लोगों, पितामहों, गुरुओं, मामाओं, भाइयों, पुत्रों, पौत्रों और मित्रों को देखा।",
    englishMeaning:
      "Arjuna saw fathers, grandfathers, teachers, uncles, brothers, sons, grandsons and friends standing there.",
    explanation:
      "अपने प्रिय संबंधियों को देखकर अर्जुन भावुक हो जाते हैं।",
  },

  {
    verseNumber: 27,
    sanskrit:
      "श्वशुरान्सुहृदश्चैव सेनयोरुभयोरपि । तान्समीक्ष्य स कौन्तेयः सर्वान्बन्धूनवस्थितान् ॥",
    hindiMeaning:
      "अर्जुन ने दोनों सेनाओं में अपने ससुर और शुभचिंतक सहित सभी संबंधियों को देखा।",
    englishMeaning:
      "Arjuna saw his fathers-in-law, well-wishers and relatives standing in both armies.",
    explanation:
      "अर्जुन को दोनों पक्षों में अपने परिवार और परिचित दिखाई देते हैं।",
  },

  {
    verseNumber: 28,
    sanskrit:
      "कृपया परयाविष्टो विषीदन्निदमब्रवीत् । दृष्ट्वेमं स्वजनं कृष्ण युयुत्सुं समुपस्थितम् ॥",
    hindiMeaning:
      "अपने स्वजनों को युद्ध के लिए सामने देखकर अर्जुन अत्यंत करुणा से भरकर दुखी हो गए।",
    englishMeaning:
      "Overcome with compassion and sorrow, Arjuna spoke after seeing his relatives ready for battle.",
    explanation:
      "यहीं से अर्जुन का मानसिक संकट स्पष्ट रूप से शुरू होता है।",
  },

  {
    verseNumber: 29,
    sanskrit:
      "सीदन्ति मम गात्राणि मुखं च परिशुष्यति । वेपथुश्च शरीरे मे रोमहर्षश्च जायते ॥",
    hindiMeaning:
      "मेरे अंग शिथिल हो रहे हैं, मुख सूख रहा है, शरीर कांप रहा है और रोमांच हो रहा है।",
    englishMeaning:
      "My limbs are failing, my mouth is drying, my body trembles and my hair stands on end.",
    explanation:
      "अर्जुन युद्ध को लेकर शारीरिक और मानसिक तनाव अनुभव करते हैं।",
  },

  {
    verseNumber: 30,
    sanskrit:
      "गाण्डीवं स्रंसते हस्तात्त्वक्चैव परिदह्यते । न च शक्नोम्यवस्थातुं भ्रमतीव च मे मनः ॥",
    hindiMeaning:
      "मेरा गांडीव हाथ से गिर रहा है, त्वचा जल रही है और मेरा मन भ्रमित हो रहा है।",
    englishMeaning:
      "My bow Gandiva is slipping from my hand, my skin burns, and my mind seems confused.",
    explanation:
      "अर्जुन की चिंता और मानसिक अस्थिरता बढ़ती जा रही है।",
  },

  {
    verseNumber: 31,
    sanskrit:
      "निमित्तानि च पश्यामि विपरीतानि केशव । न च श्रेयोऽनुपश्यामि हत्वा स्वजनमाहवे ॥",
    hindiMeaning:
      "हे केशव, मुझे सभी संकेत विपरीत दिखाई दे रहे हैं और स्वजनों को मारकर मुझे कोई कल्याण दिखाई नहीं देता।",
    englishMeaning:
      "O Krishna, I see adverse omens and no good can come from killing my own people.",
    explanation:
      "अर्जुन को युद्ध का परिणाम अशुभ दिखाई देता है।",
  },

  {
    verseNumber: 32,
    sanskrit:
      "न काङ्क्षे विजयं कृष्ण न च राज्यं सुखानि च । किं नो राज्येन गोविन्द किं भोगैर्जीवितेन वा ॥",
    hindiMeaning:
      "हे कृष्ण, मुझे न विजय चाहिए, न राज्य और न ही सुख। राज्य, भोग और जीवन का क्या लाभ है?",
    englishMeaning:
      "O Krishna, I desire neither victory, kingdom nor pleasures. What use are kingdom and life?",
    explanation:
      "अर्जुन युद्ध से मिलने वाली सांसारिक उपलब्धियों को निरर्थक मानने लगते हैं।",
  },

  {
    verseNumber: 33,
    sanskrit:
      "येषामर्थे काङ्क्षितं नो राज्यं भोगाः सुखानि च । त इमेऽवस्थिता युद्धे प्राणांस्त्यक्त्वा धनानि च ॥",
    hindiMeaning:
      "जिनके लिए हम राज्य और सुख चाहते हैं, वही लोग अपने प्राण और धन छोड़कर युद्ध में खड़े हैं।",
    englishMeaning:
      "Those for whose sake we desire kingdom and pleasures are standing here ready to give up their lives and wealth.",
    explanation:
      "अर्जुन समझते हैं कि जिनके लिए सुख चाहिए, उन्हीं को युद्ध में खोना पड़ेगा।",
  },

  {
    verseNumber: 34,
    sanskrit:
      "आचार्याः पितरः पुत्रास्तथैव च पितामहाः । मातुलाः श्वशुराः पौत्राः श्यालाः सम्बन्धिनस्तथा ॥",
    hindiMeaning:
      "यहाँ गुरु, पिता, पुत्र, पितामह, मामा, ससुर, पौत्र और अन्य संबंधी उपस्थित हैं।",
    englishMeaning:
      "Teachers, fathers, sons, grandfathers, uncles, fathers-in-law, grandsons and other relatives are present.",
    explanation:
      "अर्जुन युद्धभूमि में उपस्थित अपने सभी पारिवारिक संबंधों को याद करते हैं।",
  },

  {
    verseNumber: 35,
    sanskrit:
      "एतान्न हन्तुमिच्छामि घ्नतोऽपि मधुसूदन । अपि त्रैलोक्यराज्यस्य हेतोः किं नु महीकृते ॥",
    hindiMeaning:
      "हे मधुसूदन, मैं इन्हें मारना नहीं चाहता, चाहे इसके बदले मुझे तीनों लोकों का राज्य ही क्यों न मिले।",
    englishMeaning:
      "O Madhusudana, I do not wish to kill them even for sovereignty over the three worlds, much less for an earthly kingdom.",
    explanation:
      "अर्जुन अपने संबंधियों की हत्या को किसी भी लाभ से अधिक बड़ा नुकसान मानते हैं।",
  },

  {
    verseNumber: 36,
    sanskrit:
      "निहत्य धार्तराष्ट्रान्नः का प्रीतिः स्याज्जनार्दन । पापमेवाश्रयेदस्मान्हत्वैतानाततायिनः ॥",
    hindiMeaning:
      "हे जनार्दन, धृतराष्ट्र के पुत्रों को मारकर हमें कौन सा आनंद मिलेगा? उन्हें मारने से हमें पाप ही लगेगा।",
    englishMeaning:
      "O Janardana, what joy could come from killing Dhritarashtra's sons? Killing them would only bring sin.",
    explanation:
      "अर्जुन युद्ध को नैतिक रूप से गलत मानने लगते हैं।",
  },

  {
    verseNumber: 37,
    sanskrit:
      "तस्मान्नार्हा वयं हन्तुं धार्तराष्ट्रान्स्वबान्धवान् । स्वजनं हि कथं हत्वा सुखिनः स्याम माधव ॥",
    hindiMeaning:
      "इसलिए हमें अपने ही संबंधियों को नहीं मारना चाहिए। अपने लोगों को मारकर हम कैसे सुखी रह सकते हैं?",
    englishMeaning:
      "Therefore, we should not kill our own relatives. How could we be happy after killing our own people?",
    explanation:
      "अर्जुन अपने स्वजनों की हत्या को सुख के विरुद्ध मानते हैं।",
  },

  {
    verseNumber: 38,
    sanskrit:
      "यद्यप्येते न पश्यन्ति लोभोपहतचेतसः । कुलक्षयकृतं दोषं मित्रद्रोहे च पातकम् ॥",
    hindiMeaning:
      "लोभ से जिनकी बुद्धि नष्ट हो गई है, वे कुल के नाश और मित्रों से द्रोह का दोष नहीं देखते।",
    englishMeaning:
      "Those whose minds are overcome by greed do not see the wrong caused by destruction of the family.",
    explanation:
      "अर्जुन कहते हैं कि लोभ के कारण कौरव इस युद्ध के परिणाम नहीं समझ रहे हैं।",
  },

  {
    verseNumber: 39,
    sanskrit:
      "कथं न ज्ञेयमस्माभिः पापादस्मान्निवर्तितुम् । कुलक्षयकृतं दोषं प्रपश्यद्भिर्जनार्दन ॥",
    hindiMeaning:
      "लेकिन हे जनार्दन, जब हम कुल के नाश का दोष देख रहे हैं तो हमें इस पाप से क्यों नहीं हटना चाहिए?",
    englishMeaning:
      "Why should we not turn away from this sin when we clearly see the destruction it will cause?",
    explanation:
      "अर्जुन स्वयं को युद्ध से पीछे हटने के लिए उचित कारण देते हैं।",
  },

  {
    verseNumber: 40,
    sanskrit:
      "कुलक्षये प्रणश्यन्ति कुलधर्माः सनातनाः । धर्मे नष्टे कुलं कृत्स्नमधर्मोऽभिभवत्युत ॥",
    hindiMeaning:
      "कुल के नष्ट होने पर उसके सनातन धर्म नष्ट हो जाते हैं और धर्म के नष्ट होने पर अधर्म बढ़ जाता है।",
    englishMeaning:
      "When a family is destroyed, its traditional duties perish, and when dharma is lost, adharma prevails.",
    explanation:
      "अर्जुन को परिवार और परंपराओं के नष्ट होने की चिंता है।",
  },

  {
    verseNumber: 41,
    sanskrit:
      "अधर्माभिभवात्कृष्ण प्रदुष्यन्ति कुलस्त्रियः । स्त्रीषु दुष्टासु वार्ष्णेय जायते वर्णसङ्करः ॥",
    hindiMeaning:
      "अधर्म के बढ़ने से परिवार की स्त्रियों की स्थिति बिगड़ती है और सामाजिक व्यवस्था में अव्यवस्था उत्पन्न होती है।",
    englishMeaning:
      "When adharma prevails, family structures become corrupted and social disorder follows.",
    explanation:
      "अर्जुन युद्ध के कारण सामाजिक और पारिवारिक व्यवस्था के टूटने की आशंका व्यक्त करते हैं।",
  },

  {
    verseNumber: 42,
    sanskrit:
      "सङ्करो नरकायैव कुलघ्नानां कुलस्य च । पतन्ति पितरो ह्येषां लुप्तपिण्डोदकक्रियाः ॥",
    hindiMeaning:
      "ऐसी सामाजिक अव्यवस्था से परिवार और परिवार को नष्ट करने वालों का पतन होता है तथा पूर्वजों के धार्मिक कर्म भी समाप्त हो जाते हैं।",
    englishMeaning:
      "Such disorder leads to the downfall of the family and the loss of traditional rites performed for ancestors.",
    explanation:
      "अर्जुन पारिवारिक धार्मिक परंपराओं के समाप्त होने की चिंता करते हैं।",
  },

  {
    verseNumber: 43,
    sanskrit:
      "दोषैरेतैः कुलघ्नानां वर्णसङ्करकारकैः । उत्साद्यन्ते जातिधर्माः कुलधर्माश्च शाश्वताः ॥",
    hindiMeaning:
      "इन दोषों के कारण परिवार और समाज के पारंपरिक धर्म तथा कर्तव्य नष्ट हो जाते हैं।",
    englishMeaning:
      "Such faults destroy the traditional duties of families and society.",
    explanation:
      "अर्जुन सामाजिक व्यवस्था के विघटन की आशंका बताते हैं।",
  },

  {
    verseNumber: 44,
    sanskrit:
      "उत्सन्नकुलधर्माणां मनुष्याणां जनार्दन । नर्के नियतं वासो भवतीत्यनुशुश्रुम ॥",
    hindiMeaning:
      "हे जनार्दन, हमने सुना है कि जिन लोगों के कुलधर्म नष्ट हो जाते हैं उनका पतन होता है।",
    englishMeaning:
      "O Janardana, we have heard that those whose family traditions are destroyed suffer greatly.",
    explanation:
      "अर्जुन अपने विचारों को धार्मिक परंपराओं के आधार पर प्रस्तुत करते हैं।",
  },

  {
    verseNumber: 45,
    sanskrit:
      "अहो बत महत्पापं कर्तुं व्यवसिता वयम् । यद्राज्यसुखलोभेन हन्तुं स्वजनमुद्यताः ॥",
    hindiMeaning:
      "हाय! हम राज्य और सुख के लोभ में अपने ही लोगों को मारने जैसा बड़ा पाप करने जा रहे हैं।",
    englishMeaning:
      "Alas, we are prepared to commit a great sin by attempting to kill our own people for the sake of kingdom and pleasure.",
    explanation:
      "अर्जुन स्वीकार करते हैं कि राज्य के लोभ में अपने स्वजनों से युद्ध करना गलत है।",
  },

  {
    verseNumber: 46,
    sanskrit:
      "यदि मामप्रतीकारमशस्त्रं शस्त्रपाणयः । धार्तराष्ट्रा रणे हन्युस्तन्मे क्षेमतरं भवेत् ॥",
    hindiMeaning:
      "यदि धृतराष्ट्र के पुत्र मुझे बिना प्रतिरोध किए और बिना हथियार के ही मार दें, तो भी वह मेरे लिए अधिक कल्याणकारी होगा।",
    englishMeaning:
      "It would be better for me to be killed unarmed and without resistance by the sons of Dhritarashtra.",
    explanation:
      "अर्जुन युद्ध करने के बजाय स्वयं मारे जाने को भी स्वीकार करने की बात कहते हैं।",
  },

  {
    verseNumber: 47,
    sanskrit:
      "सञ्जय उवाच । एवमुक्त्वार्जुनः सङ्ख्ये रथोपस्थ उपाविशत् । विसृज्य सशरं चापं शोकसंविग्नमानसः ॥",
    hindiMeaning:
      "संजय ने कहा कि ऐसा कहकर अर्जुन ने धनुष-बाण छोड़ दिए और शोक से व्याकुल होकर रथ में बैठ गए।",
    englishMeaning:
      "Sanjaya said that Arjuna, overwhelmed with sorrow, cast aside his bow and arrows and sat down in the chariot.",
    explanation:
      "अध्याय के अंत में अर्जुन युद्ध करने से मानसिक रूप से पीछे हट जाते हैं।",
  },
];


const seedChapter1 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    for (const shloka of shlokas) {
      await Shloka.findOneAndUpdate(
        {
          chapterNumber: 1,
          verseNumber: shloka.verseNumber,
        },
        {
          chapterNumber: 1,
          verseNumber: shloka.verseNumber,
          sanskrit: shloka.sanskrit,
          transliteration: "",
          hindiMeaning: shloka.hindiMeaning,
          englishMeaning: shloka.englishMeaning,
          explanation: shloka.explanation,
        },
        {
          upsert: true,
          new: true,
        }
      );
    }

    console.log("Chapter 1 verses 4-47 inserted/updated successfully!");

    const count = await Shloka.countDocuments({
      chapterNumber: 1,
    });

    console.log(`Total Chapter 1 shlokas in database: ${count}`);

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error("Seed Error:", error.message);

    process.exit(1);
  }
};


seedChapter1();