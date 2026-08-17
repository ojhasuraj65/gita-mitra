require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 11,
    verseNumber: 1,
    sanskrit: `अर्जुन उवाच |
मदनुग्रहाय परमं गुह्यमध्यात्मसंज्ञितम् |
यत्त्वयोक्तं वचस्तेन मोहोऽयं विगतो मम ||११-१||`,
    hindiMeaning:
      "अर्जुन ने कहा — मुझ पर कृपा करने के लिए आपने जो परम गुप्त आध्यात्मिक ज्ञान बताया, उससे मेरा मोह दूर हो गया है।",
    englishMeaning:
      "Arjuna said: By Your grace, the supreme and secret knowledge of the Self that You have taught has dispelled my delusion.",
    explanation:
      "भगवान के उपदेश से अर्जुन का भ्रम दूर हो चुका है और अब वह भगवान के विराट स्वरूप को देखना चाहता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 2,
    sanskrit: `भवाप्ययौ हि भूतानां श्रुतौ विस्तरशो मया |
त्वत्तः कमलपत्राक्ष माहात्म्यमपि चाव्ययम् ||११-२||`,
    hindiMeaning:
      "हे कमलनयन! मैंने आपसे प्राणियों की उत्पत्ति और विनाश तथा आपकी अविनाशी महिमा का विस्तार से वर्णन सुना है।",
    englishMeaning:
      "O lotus-eyed Lord, I have heard from You in detail about the origin and dissolution of beings and about Your eternal greatness.",
    explanation:
      "अर्जुन स्वीकार करता है कि उसने भगवान से सृष्टि के रहस्य और उनकी दिव्य महिमा को समझ लिया है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 3,
    sanskrit: `एवमेतद्यथात्थ त्वमात्मानं परमेश्वर |
द्रष्टुमिच्छामि ते रूपमैश्वरं पुरुषोत्तम ||११-३||`,
    hindiMeaning:
      "हे परमेश्वर! आपने अपने बारे में जैसा बताया है, मैं उसे सत्य मानता हूं। फिर भी हे पुरुषोत्तम, मैं आपके दिव्य ऐश्वर्यपूर्ण स्वरूप को देखना चाहता हूं।",
    englishMeaning:
      "O Supreme Lord, I accept everything You have described about Yourself as true. Yet I desire to behold Your divine cosmic form.",
    explanation:
      "अर्जुन अब भगवान के उस विराट स्वरूप का प्रत्यक्ष दर्शन करना चाहता है जिसके बारे में उसने सुना है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 4,
    sanskrit: `मन्यसे यदि तच्छक्यं मया द्रष्टुमिति प्रभो |
योगेश्वर ततो मे त्वं दर्शयात्मानमव्ययम् ||११-४||`,
    hindiMeaning:
      "हे प्रभु! यदि आप मानते हैं कि मैं आपके उस अविनाशी स्वरूप को देखने में सक्षम हूं, तो हे योगेश्वर, मुझे अपना वह दिव्य स्वरूप दिखाइए।",
    englishMeaning:
      "O Lord, if You consider me capable of seeing that imperishable form, then reveal Your divine form to me, O Lord of Yoga.",
    explanation:
      "अर्जुन भगवान से विनम्रतापूर्वक विराट स्वरूप के दर्शन की अनुमति मांगता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 5,
    sanskrit: `श्रीभगवानुवाच |
पश्य मे पार्थ रूपाणि शतशोऽथ सहस्रशः |
नानाविधानि दिव्यानि नानावर्णाकृतीनि च ||११-५||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — हे पार्थ! मेरे सैकड़ों और हजारों प्रकार के दिव्य रूपों को देखो, जो अनेक रंगों और आकृतियों वाले हैं।",
    englishMeaning:
      "The Supreme Lord said: O Partha, behold My hundreds and thousands of divine forms, of many different colors and shapes.",
    explanation:
      "भगवान अर्जुन को अपने अनंत और विविध दिव्य रूपों को देखने के लिए कहते हैं।",
  },

  {
    chapterNumber: 11,
    verseNumber: 6,
    sanskrit: `पश्यादित्यान्वसून्रुद्रानश्विनौ मरुतस्तथा |
बहून्यदृष्टपूर्वाणि पश्याश्चर्याणि भारत ||११-६||`,
    hindiMeaning:
      "हे भारत! आदित्यों, वसुओं, रुद्रों, अश्विनी कुमारों और मरुतों को तथा ऐसे अनेक अद्भुत रूपों को देखो जिन्हें पहले कभी नहीं देखा गया।",
    englishMeaning:
      "Behold the Adityas, Vasus, Rudras, Ashvins and Maruts, along with many wonderful forms never seen before.",
    explanation:
      "विराट स्वरूप में सभी दिव्य शक्तियों और देवताओं का समावेश दिखाई देता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 7,
    sanskrit: `इहैकस्थं जगत्कृत्स्नं पश्याद्य सचराचरम् |
मम देहे गुडाकेश यच्चान्यद्द्रष्टुमिच्छसि ||११-७||`,
    hindiMeaning:
      "हे गुडाकेश! आज मेरे शरीर में एक ही स्थान पर चर और अचर सहित सम्पूर्ण जगत को देखो और जो कुछ और देखना चाहते हो उसे भी देखो।",
    englishMeaning:
      "O Arjuna, behold within My body the entire universe, moving and unmoving, gathered together in one place, along with whatever else you wish to see.",
    explanation:
      "भगवान बताते हैं कि उनका विराट स्वरूप पूरे ब्रह्मांड को अपने भीतर समाहित करता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 8,
    sanskrit: `न तु मां शक्यसे द्रष्टुमनेनैव स्वचक्षुषा |
दिव्यं ददामि ते चक्षुः पश्य मे योगमैश्वरम् ||११-८||`,
    hindiMeaning:
      "तुम मुझे इन सामान्य आंखों से नहीं देख सकते। इसलिए मैं तुम्हें दिव्य दृष्टि देता हूं; अब मेरे योगमय ऐश्वर्य को देखो।",
    englishMeaning:
      "You cannot behold Me with your ordinary eyes. Therefore I grant you divine vision; behold My majestic divine power.",
    explanation:
      "विराट स्वरूप के दर्शन के लिए सामान्य भौतिक दृष्टि पर्याप्त नहीं थी, इसलिए भगवान अर्जुन को दिव्य दृष्टि प्रदान करते हैं।",
  },

  {
    chapterNumber: 11,
    verseNumber: 9,
    sanskrit: `सञ्जय उवाच |
एवमुक्त्वा ततो राजन्महायोगेश्वरो हरिः |
दर्शयामास पार्थाय परमं रूपमैश्वरम् ||११-९||`,
    hindiMeaning:
      "संजय ने कहा — हे राजन्! ऐसा कहकर महान योगेश्वर भगवान कृष्ण ने अर्जुन को अपना परम ऐश्वर्यपूर्ण स्वरूप दिखाया।",
    englishMeaning:
      "Sanjaya said: O King, having spoken thus, the great Lord of Yoga revealed His supreme divine form to Arjuna.",
    explanation:
      "संजय धृतराष्ट्र को बताते हैं कि भगवान ने अर्जुन को अपना विराट स्वरूप दिखाया।",
  },

  {
    chapterNumber: 11,
    verseNumber: 10,
    sanskrit: `अनेकवक्त्रनयनमनेकाद्भुतदर्शनम् |
अनेकदिव्याभरणं दिव्यानेकोद्यतायुधम् ||११-१०||`,
    hindiMeaning:
      "उस विराट रूप में अनेक मुख, आंखें, अद्भुत दृश्य, अनेक दिव्य आभूषण और अनेक दिव्य अस्त्र दिखाई दे रहे थे।",
    englishMeaning:
      "The cosmic form had countless faces and eyes, many wondrous sights, divine ornaments and numerous divine weapons.",
    explanation:
      "विराट स्वरूप की अनंतता और अद्भुतता का वर्णन किया गया है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 11,
    sanskrit: `दिव्यमाल्याम्बरधरं दिव्यगन्धानुलेपनम् |
सर्वाश्चर्यमयं देवमनन्तं विश्वतोमुखम् ||११-११||`,
    hindiMeaning:
      "वह दिव्य मालाओं और वस्त्रों से सुशोभित, दिव्य सुगंध से युक्त, सभी आश्चर्यों से पूर्ण, अनंत और चारों दिशाओं में मुख वाले देवस्वरूप थे।",
    englishMeaning:
      "He wore divine garlands and garments, was anointed with heavenly fragrances, and was wondrous, infinite and facing everywhere.",
    explanation:
      "भगवान के विराट रूप में दिव्यता, अनंतता और सर्वव्यापकता दिखाई देती है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 12,
    sanskrit: `दिवि सूर्यसहस्रस्य भवेद्युगपदुत्थिता |
यदि भाः सदृशी सा स्याद्भासस्तस्य महात्मनः ||११-१२||`,
    hindiMeaning:
      "यदि आकाश में एक साथ हजार सूर्य उदित हो जाएं, तो उनका प्रकाश भी उस महान स्वरूप के तेज के समान शायद ही हो।",
    englishMeaning:
      "If the radiance of a thousand suns were to arise simultaneously in the sky, it might resemble the brilliance of that mighty Being.",
    explanation:
      "यह उपमा भगवान के विराट स्वरूप की असीम ज्योति और तेज को समझाने के लिए दी गई है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 13,
    sanskrit: `तत्रैकस्थं जगत्कृत्स्नं प्रविभक्तमनेकधा |
अपश्यद्देवदेवस्य शरीरे पाण्डवस्तदा ||११-१३||`,
    hindiMeaning:
      "तब अर्जुन ने देवताओं के देव भगवान के शरीर में अनेक प्रकार से विभाजित सम्पूर्ण जगत को एक ही स्थान पर देखा।",
    englishMeaning:
      "Arjuna then saw the entire universe, divided into many forms yet gathered together in one place, within the body of the Lord of Lords.",
    explanation:
      "अर्जुन को भगवान के शरीर में सम्पूर्ण ब्रह्मांड का एक साथ दर्शन हुआ।",
  },

  {
    chapterNumber: 11,
    verseNumber: 14,
    sanskrit: `ततः स विस्मयाविष्टो हृष्टरोमा धनञ्जयः |
प्रणम्य शिरसा देवं कृताञ्जलिरभाषत ||११-१४||`,
    hindiMeaning:
      "यह देखकर अर्जुन आश्चर्य से भर गए, उनके रोम खड़े हो गए और उन्होंने सिर झुकाकर भगवान को प्रणाम किया तथा हाथ जोड़कर कहा।",
    englishMeaning:
      "Filled with wonder and with his hair standing on end, Arjuna bowed his head to the Lord and spoke with folded hands.",
    explanation:
      "विराट स्वरूप के दर्शन से अर्जुन अत्यंत विस्मित और भाव-विभोर हो जाते हैं।",
  },

  {
    chapterNumber: 11,
    verseNumber: 15,
    sanskrit: `अर्जुन उवाच |
पश्यामि देवांस्तव देव देहे
सर्वांस्तथा भूतविशेषसङ्घान् |
ब्रह्माणमीशं कमलासनस्थ
मृषींश्च सर्वानुरगांश्च दिव्यान् ||११-१५||`,
    hindiMeaning:
      "अर्जुन ने कहा — हे देव! मैं आपके शरीर में सभी देवताओं, विभिन्न प्रकार के प्राणियों, कमलासन पर विराजमान ब्रह्मा, ऋषियों और दिव्य सर्पों को देख रहा हूं।",
    englishMeaning:
      "Arjuna said: O Lord, I see within Your body all the gods, various beings, Brahma seated on the lotus, the sages and the divine serpents.",
    explanation:
      "अर्जुन विराट स्वरूप में सभी देवताओं और जीवों का दर्शन करता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 16,
    sanskrit: `अनेकबाहूदरवक्त्रनेत्रं
पश्यामि त्वां सर्वतोऽनन्तरूपम् |
नान्तं न मध्यं न पुनस्तवादिं
पश्यामि विश्वेश्वर विश्वरूप ||११-१६||`,
    hindiMeaning:
      "मैं आपको अनगिनत भुजाओं, पेटों, मुखों और आंखों वाले अनंत रूप में हर दिशा में देख रहा हूं। हे विश्वेश्वर! मुझे आपके न आदि का, न मध्य का और न अंत का दर्शन हो रहा है।",
    englishMeaning:
      "I see You everywhere with countless arms, bellies, faces and eyes. O Lord of the universe, I see neither Your beginning, middle nor end.",
    explanation:
      "भगवान का विराट रूप सीमाओं से परे और अनंत है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 17,
    sanskrit: `किरीटिनं गदिनं चक्रिणं च
तेजोराशिं सर्वतो दीप्तिमन्तम् |
पश्यामि त्वां दुर्निरीक्ष्यं समन्ताद्
दीप्तानलार्कद्युतिमप्रमेयम् ||११-१७||`,
    hindiMeaning:
      "मैं आपको मुकुट, गदा और चक्र धारण किए हुए, चारों ओर से प्रकाशित, अग्नि और सूर्य के समान तेजस्वी और असीम रूप में देख रहा हूं।",
    englishMeaning:
      "I see You crowned, holding a mace and discus, blazing with radiance in every direction, difficult to behold and shining like fire and the sun.",
    explanation:
      "अर्जुन भगवान के अत्यंत तेजस्वी और अद्भुत स्वरूप का वर्णन करता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 18,
    sanskrit: `त्वमक्षरं परमं वेदितव्यं
त्वमस्य विश्वस्य परं निधानम् |
त्वमव्ययः शाश्वतधर्मगोप्ता
सनातनस्त्वं पुरुषो मतो मे ||११-१८||`,
    hindiMeaning:
      "आप ही जानने योग्य परम अक्षर ब्रह्म हैं। आप इस विश्व के परम आधार हैं। आप अविनाशी और सनातन धर्म के रक्षक हैं। मेरे मत में आप सनातन पुरुष हैं।",
    englishMeaning:
      "You are the imperishable Supreme Reality to be known. You are the ultimate foundation of the universe, the eternal protector of righteousness and the everlasting Supreme Person.",
    explanation:
      "अर्जुन भगवान को परम सत्य, विश्व के आधार और सनातन पुरुष के रूप में पहचानता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 19,
    sanskrit: `अनादिमध्यान्तमनन्तवीर्य
मनन्तबाहुं शशिसूर्यनेत्रम् |
पश्यामि त्वां दीप्तहुताशवक्त्रं
स्वतेजसा विश्वमिदं तपन्तम् ||११-१९||`,
    hindiMeaning:
      "मैं आपको आदि, मध्य और अंत से रहित, अनंत शक्ति वाले, अनंत भुजाओं वाले, सूर्य और चंद्रमा को नेत्रों के समान धारण किए हुए तथा अग्निमय मुख वाले देख रहा हूं।",
    englishMeaning:
      "I see You without beginning, middle or end, with infinite power and countless arms, with the sun and moon as Your eyes and blazing mouths radiating Your own splendor.",
    explanation:
      "विराट रूप की अनंत शक्ति और प्रकाश का वर्णन किया गया है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 20,
    sanskrit: `द्यावापृथिव्योरिदमन्तरं हि
व्याप्तं त्वयैकेन दिशश्च सर्वाः |
दृष्ट्वाद्भुतं रूपमुग्रं तवेदं
लोकत्रयं प्रव्यथितं महात्मन् ||११-२०||`,
    hindiMeaning:
      "आकाश और पृथ्वी के बीच का पूरा स्थान तथा सभी दिशाएं आपसे ही व्याप्त हैं। आपके इस अद्भुत और भयंकर रूप को देखकर तीनों लोक भय से व्याकुल हो रहे हैं।",
    englishMeaning:
      "The space between heaven and earth and all directions are filled by You alone. Seeing Your wondrous and terrifying form, the three worlds are greatly disturbed.",
    explanation:
      "भगवान का विराट स्वरूप सम्पूर्ण ब्रह्मांड में व्याप्त दिखाई देता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 21,
    sanskrit: `अमी हि त्वां सुरसङ्घा विशन्ति
केचिद्भीताः प्राञ्जलयो गृणन्ति |
स्वस्तीत्युक्त्वा महर्षिसिद्धसङ्घाः
स्तुवन्ति त्वां स्तुतिभिः पुष्कलाभिः ||११-२१||`,
    hindiMeaning:
      "देवताओं के समूह आपके भीतर प्रवेश कर रहे हैं। कुछ भयभीत होकर हाथ जोड़कर आपकी स्तुति कर रहे हैं। महर्षि और सिद्धजन मंगल की कामना करते हुए अनेक स्तुतियों से आपकी प्रशंसा कर रहे हैं।",
    englishMeaning:
      "Hosts of gods enter You; some, frightened, praise You with folded hands. Great sages and perfected beings glorify You with abundant hymns.",
    explanation:
      "विराट रूप देखकर देवता और सिद्धजन अलग-अलग भावों से भगवान की स्तुति करते हैं।",
  },

  {
    chapterNumber: 11,
    verseNumber: 22,
    sanskrit: `रुद्रादित्या वसवो ये च साध्या
विश्वेऽश्विनौ मरुतश्चोष्मपाश्च |
गन्धर्वयक्षासुरसिद्धसङ्घा
वीक्षन्ते त्वां विस्मिताश्चैव सर्वे ||११-२२||`,
    hindiMeaning:
      "रुद्र, आदित्य, वसु, साध्य, विश्वेदेव, अश्विनी कुमार, मरुत, पितर, गंधर्व, यक्ष, असुर और सिद्धों के समूह सभी आपको आश्चर्य से देख रहे हैं।",
    englishMeaning:
      "Rudras, Adityas, Vasus, Sadhyas, Vishvedevas, Ashvins, Maruts, ancestors, Gandharvas, Yakshas, Asuras and Siddhas all behold You in wonder.",
    explanation:
      "समस्त दिव्य शक्तियां भगवान के विराट स्वरूप का दर्शन कर रही हैं।",
  },

  {
    chapterNumber: 11,
    verseNumber: 23,
    sanskrit: `रूपं महत्ते बहुवक्त्रनेत्रं
महाबाहो बहुबाहूरुपादम् |
बहूदरं बहुदंष्ट्राकरालं
दृष्ट्वा लोकाः प्रव्यथितास्तथाहम् ||११-२३||`,
    hindiMeaning:
      "हे महाबाहो! आपके अनेक मुख, आंखें, भुजाएं, जंघाएं, पैर, पेट और भयंकर दांतों वाले विशाल रूप को देखकर सभी लोक और मैं भी भयभीत हो रहे हैं।",
    englishMeaning:
      "O mighty-armed Lord, seeing Your immense form with many faces, eyes, arms, thighs, feet, bellies and terrible teeth, the worlds and I are greatly frightened.",
    explanation:
      "विराट स्वरूप की भयंकरता देखकर अर्जुन के मन में भय उत्पन्न होता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 24,
    sanskrit: `नभःस्पृशं दीप्तमनेकवर्णं
व्यात्ताननं दीप्तविशालनेत्रम् |
दृष्ट्वा हि त्वां प्रव्यथितान्तरात्मा
धृतिं न विन्दामि शमं च विष्णो ||११-२४||`,
    hindiMeaning:
      "हे विष्णु! आकाश को स्पर्श करते हुए, अनेक रंगों से प्रकाशित, खुले हुए मुख और विशाल तेजस्वी आंखों वाले आपको देखकर मेरा अंतर्मन भय से व्याकुल है और मुझे धैर्य व शांति नहीं मिल रही।",
    englishMeaning:
      "O Vishnu, seeing You touching the sky, blazing with many colors, with open mouths and huge radiant eyes, my inner self is disturbed and I find neither courage nor peace.",
    explanation:
      "विराट स्वरूप का प्रभाव इतना तीव्र है कि अर्जुन की मानसिक शांति समाप्त हो जाती है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 25,
    sanskrit: `दंष्ट्राकरालानि च ते मुखानि
दृष्ट्वैव कालानलसन्निभानि |
दिशो न जाने न लभे च शर्म
प्रसीद देवेश जगन्निवास ||११-२५||`,
    hindiMeaning:
      "आपके कालाग्नि के समान भयंकर दांतों वाले मुखों को देखकर मैं दिशाओं को नहीं पहचान पा रहा हूं और मुझे शांति नहीं मिल रही। हे देवेश, मुझ पर प्रसन्न हों।",
    englishMeaning:
      "Seeing Your terrible mouths with fearful teeth, resembling the fire of destruction, I cannot recognize the directions and find no peace. O Lord of Lords, be gracious to me.",
    explanation:
      "अर्जुन भगवान से अपनी भयभीत अवस्था में कृपा करने की प्रार्थना करता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 26,
    sanskrit: `अमी च त्वां धृतराष्ट्रस्य पुत्राः
सर्वे सहैवावनिपालसङ्घैः |
भीष्मो द्रोणः सूतपुत्रस्तथासौ
सहास्मदीयैरपि योधमुख्यैः ||११-२६||`,
    hindiMeaning:
      "धृतराष्ट्र के सभी पुत्र, उनके साथ राजाओं के समूह, भीष्म, द्रोण, कर्ण और हमारी ओर के प्रमुख योद्धा भी आपके भयंकर मुखों में प्रवेश कर रहे हैं।",
    englishMeaning:
      "I see the sons of Dhritarashtra, along with many kings, Bhishma, Drona, Karna and the chief warriors on our side also entering Your terrible mouths.",
    explanation:
      "अर्जुन युद्धभूमि के प्रमुख योद्धाओं को भगवान के विराट रूप में प्रवेश करते हुए देखता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 27,
    sanskrit: `वक्त्राणि ते त्वरमाणा विशन्ति
दंष्ट्राकरालानि भयानकानि |
केचिद्विलग्ना दशनान्तरेषु
सन्दृश्यन्ते चूर्णितैरुत्तमाङ्गैः ||११-२७||`,
    hindiMeaning:
      "वे सभी भयावह दांतों वाले आपके मुखों में तेजी से प्रवेश कर रहे हैं। कुछ आपके दांतों के बीच फंसे हुए दिखाई देते हैं और उनके सिर चूर्णित हो रहे हैं।",
    englishMeaning:
      "They rush into Your terrifying mouths with fearful teeth. Some are caught between Your teeth, their heads crushed.",
    explanation:
      "अर्जुन को युद्ध के परिणाम और योद्धाओं के विनाश का विराट दृश्य दिखाई देता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 28,
    sanskrit: `यथा नदीनां बहवोऽम्बुवेगाः
समुद्रमेवाभिमुखा द्रवन्ति |
तथा तवामी नरलोकवीरा
विशन्ति वक्त्राण्यभिविज्वलन्ति ||११-२८||`,
    hindiMeaning:
      "जिस प्रकार अनेक नदियों की जलधाराएं समुद्र की ओर जाती हैं, उसी प्रकार ये मनुष्यों के वीर आपके प्रज्वलित मुखों में प्रवेश कर रहे हैं।",
    englishMeaning:
      "As many rivers flow toward the ocean, so these warriors of the human world enter Your blazing mouths.",
    explanation:
      "अर्जुन योद्धाओं के भगवान के विराट स्वरूप में प्रवेश को नदियों के समुद्र में मिलने के समान देखता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 29,
    sanskrit: `यथा प्रदीप्तं ज्वलनं पतङ्गा
विशन्ति नाशाय समृद्धवेगाः |
तथैव नाशाय विशन्ति लोकास्
तवापि वक्त्राणि समृद्धवेगाः ||११-२९||`,
    hindiMeaning:
      "जिस प्रकार पतंगे नष्ट होने के लिए तेजी से जलती हुई अग्नि में प्रवेश करते हैं, उसी प्रकार ये लोग भी अपने विनाश के लिए आपके मुखों में तेजी से प्रवेश कर रहे हैं।",
    englishMeaning:
      "As moths rush rapidly into a blazing fire to perish, so these people rush into Your mouths toward their destruction.",
    explanation:
      "यह उपमा युद्ध में होने वाले विनाश की अनिवार्यता को दर्शाती है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 30,
    sanskrit: `लेलिह्यसे ग्रसमानः समन्ताल्
लोकान्समग्रान्वदनैर्ज्वलद्भिः |
तेजोभिरापूर्य जगत्समग्रं
भासस्तवोग्राः प्रतपन्ति विष्णो ||११-३०||`,
    hindiMeaning:
      "हे विष्णु! आप अपने प्रज्वलित मुखों से चारों ओर से सभी लोकों को निगल रहे हैं। आपके भयंकर तेज से सम्पूर्ण जगत प्रकाशित और तप्त हो रहा है।",
    englishMeaning:
      "O Vishnu, You are devouring all the worlds from every side with Your blazing mouths. Your fierce radiance fills and scorches the entire universe.",
    explanation:
      "भगवान के विराट रूप में सृजन के साथ-साथ संहार की शक्ति भी दिखाई देती है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 31,
    sanskrit: `आख्याहि मे को भवानुग्ररूपो
नमोऽस्तु ते देववर प्रसीद |
विज्ञातुमिच्छामि भवन्तमाद्यं
न हि प्रजानामि तव प्रवृत्तिम् ||११-३१||`,
    hindiMeaning:
      "हे देवश्रेष्ठ! इस उग्र रूप वाले आप कौन हैं? आपको नमस्कार है, मुझ पर कृपा करें। मैं आपको आदि पुरुष के रूप में जानना चाहता हूं, क्योंकि मैं आपके इस कार्य को नहीं समझ पा रहा हूं।",
    englishMeaning:
      "Tell me who You are in this fierce form. O Supreme Lord, I bow to You; be gracious. I wish to know You, the Primal Being, for I do not understand Your purpose.",
    explanation:
      "अर्जुन भगवान से उनके भयंकर विराट रूप का वास्तविक उद्देश्य पूछता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 32,
    sanskrit: `श्रीभगवानुवाच |
कालोऽस्मि लोकक्षयकृत्प्रवृद्धो
लोकान्समाहर्तुमिह प्रवृत्तः |
ऋतेऽपि त्वां न भविष्यन्ति सर्वे
येऽवस्थिताः प्रत्यनीकेषु योधाः ||११-३२||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — मैं बढ़ा हुआ काल हूं, जो लोकों का संहार करने आया हूं। तुम्हारे बिना भी विपक्ष में खड़े ये सभी योद्धा नष्ट होने वाले हैं।",
    englishMeaning:
      "The Supreme Lord said: I am Time, the mighty force of destruction, engaged in destroying the worlds. Even without you, all these warriors opposing you will cease to exist.",
    explanation:
      "भगवान बताते हैं कि समय सभी प्राणियों के विनाश का कारण है और युद्ध का परिणाम पहले ही निश्चित है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 33,
    sanskrit: `तस्मात्त्वमुत्तिष्ठ यशो लभस्व
जित्वा शत्रून्भुङ्क्ष्व राज्यं समृद्धम् |
मयैवैते निहताः पूर्वमेव
निमित्तमात्रं भव सव्यसाचिन् ||११-३३||`,
    hindiMeaning:
      "इसलिए उठो, यश प्राप्त करो, शत्रुओं को जीतकर समृद्ध राज्य का भोग करो। ये सभी मेरे द्वारा पहले ही मारे जा चुके हैं; हे सव्यसाची, तुम केवल निमित्त बनो।",
    englishMeaning:
      "Therefore arise, gain glory, conquer your enemies and enjoy the prosperous kingdom. They have already been slain by Me; be merely the instrument, O Arjuna.",
    explanation:
      "भगवान अर्जुन को अपने कर्तव्य से पीछे न हटने और स्वयं को ईश्वर के कार्य का साधन मानने की शिक्षा देते हैं।",
  },

  {
    chapterNumber: 11,
    verseNumber: 34,
    sanskrit: `द्रोणं च भीष्मं च जयद्रथं च
कर्णं तथान्यानपि योधवीरान् |
मया हतांस्त्वं जहि मा व्यथिष्ठा
युध्यस्व जेतासि रणे सपत्नान् ||११-३४||`,
    hindiMeaning:
      "द्रोण, भीष्म, जयद्रथ, कर्ण और अन्य महान योद्धा मेरे द्वारा पहले ही मारे जा चुके हैं। इसलिए भय मत करो; युद्ध करो और अपने शत्रुओं पर विजय प्राप्त करो।",
    englishMeaning:
      "Drona, Bhishma, Jayadratha, Karna and other great warriors have already been slain by Me. Do not fear; fight and you will conquer your enemies.",
    explanation:
      "भगवान अर्जुन को युद्ध में अपना कर्तव्य पूरा करने के लिए प्रेरित करते हैं।",
  },

  {
    chapterNumber: 11,
    verseNumber: 35,
    sanskrit: `सञ्जय उवाच |
एतच्छ्रुत्वा वचनं केशवस्य
कृताञ्जलिर्वेपमानः किरीटी |
नमस्कृत्वा भूय एवाह कृष्णं
सगद्गदं भीतभीतः प्रणम्य ||११-३५||`,
    hindiMeaning:
      "संजय ने कहा — कृष्ण के ये वचन सुनकर अर्जुन कांपते हुए हाथ जोड़कर, प्रणाम करके भयभीत और भावुक होकर फिर भगवान कृष्ण से बोलने लगा।",
    englishMeaning:
      "Sanjaya said: Hearing Krishna's words, Arjuna trembled, bowed with folded hands and, overwhelmed with fear and emotion, again addressed Krishna.",
    explanation:
      "भगवान के 'काल' स्वरूप को सुनकर अर्जुन का भय और श्रद्धा दोनों बढ़ जाते हैं।",
  },

  {
    chapterNumber: 11,
    verseNumber: 36,
    sanskrit: `अर्जुन उवाच |
स्थाने हृषीकेश तव प्रकीर्त्या
जगत्प्रहृष्यत्यनुरज्यते च |
रक्षांसि भीतानि दिशो द्रवन्ति
सर्वे नमस्यन्ति च सिद्धसङ्घाः ||११-३६||`,
    hindiMeaning:
      "अर्जुन ने कहा — हे हृषीकेश! आपके नाम और महिमा का कीर्तन सुनकर जगत प्रसन्न और अनुरक्त होता है। राक्षस भयभीत होकर भागते हैं और सिद्धजन आपको नमस्कार करते हैं।",
    englishMeaning:
      "Arjuna said: O Hrishikesha, it is fitting that the world rejoices and becomes devoted upon hearing Your glory. Demons flee in fear, while perfected beings bow before You.",
    explanation:
      "अर्जुन भगवान की महिमा को देखकर समझता है कि देवता उन्हें सम्मान देते हैं और दुष्ट शक्तियां उनसे भयभीत होती हैं।",
  },

  {
    chapterNumber: 11,
    verseNumber: 37,
    sanskrit: `कस्माच्च ते न नमेरन्महात्मन्
गरीयसे ब्रह्मणोऽप्यादिकर्त्रे |
अनन्त देवेश जगन्निवास
त्वमक्षरं सदसत्तत्परं यत् ||११-३७||`,
    hindiMeaning:
      "हे महात्मन्! आप ब्रह्मा से भी श्रेष्ठ और आदि कर्ता हैं, इसलिए आपको कौन नमस्कार नहीं करेगा? हे अनंत, देवेश और जगत के आधार, आप अक्षर हैं तथा सत और असत से भी परे हैं।",
    englishMeaning:
      "O Great Lord, why should anyone not bow to You, the primal Creator greater even than Brahma? O Infinite Lord, You are the imperishable reality beyond both being and non-being.",
    explanation:
      "अर्जुन भगवान को समस्त सृष्टि के मूल कारण और सर्वोच्च सत्य के रूप में स्वीकार करता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 38,
    sanskrit: `त्वमादिदेवः पुरुषः पुराणस्
त्वमस्य विश्वस्य परं निधानम् |
वेत्तासि वेद्यं च परं च धाम
त्वया ततं विश्वमनन्तरूप ||११-३८||`,
    hindiMeaning:
      "आप आदि देव और सनातन पुरुष हैं। आप इस विश्व के परम आधार हैं। आप ज्ञाता और जानने योग्य परम तत्व हैं तथा परम धाम हैं। हे अनंत रूप वाले, यह विश्व आपसे व्याप्त है।",
    englishMeaning:
      "You are the primal Deity and the ancient Person, the supreme foundation of this universe, the knower and the object of knowledge, and the supreme abode. The universe is pervaded by You.",
    explanation:
      "भगवान को ज्ञान, ज्ञाता और परम लक्ष्य — तीनों का आधार बताया गया है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 39,
    sanskrit: `वायुर्यमोऽग्निर्वरुणः शशाङ्कः
प्रजापतिस्त्वं प्रपितामहश्च |
नमो नमस्तेऽस्तु सहस्रकृत्वः
पुनश्च भूयोऽपि नमो नमस्ते ||११-३९||`,
    hindiMeaning:
      "आप वायु, यम, अग्नि, वरुण, चंद्रमा, प्रजापति और प्रपितामह हैं। आपको हजारों बार नमस्कार है; बार-बार आपको नमस्कार है।",
    englishMeaning:
      "You are Vayu, Yama, Agni, Varuna, the moon, Prajapati and the great-grandfather. My repeated salutations to You again and again.",
    explanation:
      "अर्जुन भगवान को अनेक देव शक्तियों के मूल स्वरूप के रूप में देखता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 40,
    sanskrit: `नमः पुरस्तादथ पृष्ठतस्ते
नमोऽस्तु ते सर्वत एव सर्व |
अनन्तवीर्यामितविक्रमस्त्वं
सर्वं समाप्नोषि ततोऽसि सर्वः ||११-४०||`,
    hindiMeaning:
      "आपको आगे से, पीछे से और चारों ओर से नमस्कार है। आपकी शक्ति और पराक्रम अनंत हैं। आप सबको व्याप्त किए हुए हैं, इसलिए आप ही सब कुछ हैं।",
    englishMeaning:
      "Salutations to You from the front and behind and from every side. Your power and valor are infinite. You pervade everything; therefore You are everything.",
    explanation:
      "अर्जुन भगवान की सर्वव्यापकता और अनंत शक्ति को स्वीकार करता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 41,
    sanskrit: `सखेति मत्वा प्रसभं यदुक्तं
हे कृष्ण हे यादव हे सखेति |
अजानता महिमानं तवेदं
मया प्रमादात्प्रणयेन वापि ||११-४१||`,
    hindiMeaning:
      "आपको अपना मित्र मानकर मैंने अज्ञानवश या प्रेम के कारण आपको 'हे कृष्ण', 'हे यादव', 'हे सखा' कहकर जो कुछ असम्मानजनक कहा है, उसके लिए क्षमा चाहता हूं।",
    englishMeaning:
      "Thinking of You merely as my friend, I may have addressed You as Krishna, Yadava or friend, without understanding Your greatness, either through affection or carelessness.",
    explanation:
      "अर्जुन को भगवान की वास्तविक दिव्यता का अनुभव होने पर अपने पुराने मित्रवत व्यवहार के लिए संकोच होता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 42,
    sanskrit: `यच्चावहासार्थमसत्कृतोऽसि
विहारशय्यासनभोजनेषु |
एकोऽथवाप्यच्युत तत्समक्षं
तत्क्षामये त्वामहमप्रमेयम् ||११-४२||`,
    hindiMeaning:
      "हे अच्युत! खेलते, विश्राम करते, बैठते या भोजन करते समय मैंने मजाक में आपका जो अनादर किया हो, उसके लिए मैं आपसे क्षमा मांगता हूं।",
    englishMeaning:
      "O Achyuta, whatever disrespect I may have shown You in jest while resting, sitting, eating or enjoying activities, I ask forgiveness from You, the immeasurable Lord.",
    explanation:
      "अर्जुन भगवान से अपने मित्रवत व्यवहार में हुई सभी भूलों के लिए क्षमा मांगता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 43,
    sanskrit: `पितासि लोकस्य चराचरस्य
त्वमस्य पूज्यश्च गुरुर्गरीयान् |
न त्वत्समोऽस्त्यभ्यधिकः कुतोऽन्यो
लोकत्रयेऽप्यप्रतिमप्रभाव ||११-४३||`,
    hindiMeaning:
      "आप इस चर-अचर जगत के पिता, पूजनीय और महान गुरु हैं। तीनों लोकों में आपके समान कोई नहीं और आपसे बढ़कर भी कोई नहीं है।",
    englishMeaning:
      "You are the father of the moving and unmoving world, the most worthy teacher and the most revered. None is equal or superior to You in the three worlds.",
    explanation:
      "अर्जुन अब भगवान को केवल मित्र नहीं बल्कि समस्त जगत के पिता और गुरु के रूप में स्वीकार करता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 44,
    sanskrit: `तस्मात्प्रणम्य प्रणिधाय कायं
प्रसादये त्वामहमीशमीड्यम् |
पितेव पुत्रस्य सखेव सख्युः
प्रियः प्रियायार्हसि देव सोढुम् ||११-४४||`,
    hindiMeaning:
      "इसलिए मैं शरीर से प्रणाम करके आपसे कृपा की प्रार्थना करता हूं। जैसे पिता पुत्र की, मित्र मित्र की और प्रिय व्यक्ति अपने प्रिय की भूलों को सहन करता है, वैसे ही आप मेरी भूलों को क्षमा करें।",
    englishMeaning:
      "Therefore I bow before You and seek Your grace. As a father forgives a son, a friend forgives a friend, or a beloved forgives the beloved, please forgive my faults.",
    explanation:
      "अर्जुन भगवान से अपने अपराधों को क्षमा करने और कृपा करने की प्रार्थना करता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 45,
    sanskrit: `अदृष्टपूर्वं हृषितोऽस्मि दृष्ट्वा
भयेन च प्रव्यथितं मनो मे |
तदेव मे दर्शय देव रूपं
प्रसीद देवेश जगन्निवास ||११-४५||`,
    hindiMeaning:
      "मैंने पहले कभी न देखा हुआ यह रूप देखकर प्रसन्न भी हूं और मेरा मन भय से व्याकुल भी है। इसलिए हे देवेश! मुझे अपना वही परिचित रूप दिखाइए और मुझ पर कृपा करें।",
    englishMeaning:
      "I am delighted to have seen what was never seen before, yet my mind is distressed with fear. Therefore, O Lord of Lords, please show me Your familiar form again.",
    explanation:
      "अर्जुन विराट स्वरूप के दर्शन से प्रभावित है, लेकिन अब वह भगवान का शांत और परिचित स्वरूप देखना चाहता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 46,
    sanskrit: `किरीटिनं गदिनं चक्रहस्तम्
इच्छामि त्वां द्रष्टुमहं तथैव |
तेनैव रूपेण चतुर्भुजेन
सहस्रबाहो भव विश्वमूर्ते ||११-४६||`,
    hindiMeaning:
      "हे सहस्रबाहु और विश्वरूप! मैं आपको मुकुटधारी, गदा और चक्र धारण किए हुए उसी चतुर्भुज रूप में देखना चाहता हूं।",
    englishMeaning:
      "O Lord of countless arms and cosmic form, I wish to see You again with crown, mace and discus, in Your four-armed form.",
    explanation:
      "अर्जुन भगवान से विराट रूप के स्थान पर उनका शांत चतुर्भुज स्वरूप देखने की इच्छा व्यक्त करता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 47,
    sanskrit: `श्रीभगवानुवाच |
मया प्रसन्नेन तवार्जुनेदं
रूपं परं दर्शितमात्मयोगात् |
तेजोमयं विश्वमनन्तमाद्यं
यन्मे त्वदन्येन न दृष्टपूर्वम् ||११-४७||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — हे अर्जुन! मेरी कृपा से मैंने अपनी योगशक्ति द्वारा तुम्हें यह परम, तेजोमय, अनंत और आदिरूप दिखाया है, जिसे तुमसे पहले किसी ने नहीं देखा।",
    englishMeaning:
      "The Supreme Lord said: O Arjuna, being pleased with you, I have shown this supreme, radiant, infinite and primal form through My own divine power, which no one before you has seen.",
    explanation:
      "भगवान बताते हैं कि विराट स्वरूप का दर्शन उनकी विशेष कृपा से अर्जुन को प्राप्त हुआ है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 48,
    sanskrit: `न वेदयज्ञाध्ययनैर्न दानैर्
न च क्रियाभिर्न तपोभिरुग्रैः |
एवंरूपः शक्य अहं नृलोके
द्रष्टुं त्वदन्येन कुरुप्रवीर ||११-४८||`,
    hindiMeaning:
      "हे कुरुश्रेष्ठ! न वेदों के अध्ययन, न यज्ञ, न दान, न कर्म और न कठोर तपस्या से मनुष्य इस रूप में मुझे देख सकता है; तुम्हारे अतिरिक्त किसी ने ऐसा दर्शन नहीं किया।",
    englishMeaning:
      "O best of the Kurus, this form cannot be seen in the human world through Vedic study, sacrifices, charity, rituals or severe austerities. No one other than you has seen it.",
    explanation:
      "विराट रूप का दर्शन केवल सामान्य धार्मिक कर्मों से नहीं बल्कि भगवान की विशेष कृपा से संभव होता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 49,
    sanskrit: `मा ते व्यथा मा च विमूढभावो
दृष्ट्वा रूपं घोरमीदृङ्ममेदम् |
व्यपेतभीः प्रीतमनाः पुनस्त्वं
तदेव मे रूपमिदं प्रपश्य ||११-४९||`,
    hindiMeaning:
      "मेरे इस भयंकर रूप को देखकर तुम्हें भय या भ्रम नहीं होना चाहिए। भय छोड़कर प्रसन्न मन से अब तुम मेरे उसी परिचित रूप को देखो।",
    englishMeaning:
      "Do not be afraid or confused by seeing this terrible form of Mine. Become free from fear and, with a peaceful mind, behold My familiar form again.",
    explanation:
      "भगवान अर्जुन को आश्वस्त करते हैं कि अब वह भय छोड़कर शांत रूप का दर्शन करे।",
  },

  {
    chapterNumber: 11,
    verseNumber: 50,
    sanskrit: `सञ्जय उवाच |
इत्यर्जुनं वासुदेवस्तथोक्त्वा
स्वकं रूपं दर्शयामास भूयः |
आश्वासयामास च भीतमेनं
भूत्वा पुनः सौम्यवपुर्महात्मा ||११-५०||`,
    hindiMeaning:
      "संजय ने कहा — ऐसा कहकर वासुदेव ने फिर अपना परिचित रूप दिखाया और भयभीत अर्जुन को अपने शांत स्वरूप से आश्वस्त किया।",
    englishMeaning:
      "Sanjaya said: Having spoken thus, Vasudeva again revealed His own familiar form and comforted the frightened Arjuna by assuming His gentle form.",
    explanation:
      "भगवान पुनः अपने सौम्य स्वरूप में आते हैं और अर्जुन का भय दूर करते हैं।",
  },

  {
    chapterNumber: 11,
    verseNumber: 51,
    sanskrit: `अर्जुन उवाच |
दृष्ट्वेदं मानुषं रूपं तव सौम्यं जनार्दन |
इदानीमस्मि संवृत्तः सचेताः प्रकृतिं गतः ||११-५१||`,
    hindiMeaning:
      "अर्जुन ने कहा — हे जनार्दन! आपके इस सौम्य मानवीय रूप को देखकर अब मेरा मन शांत हो गया है और मैं अपनी सामान्य चेतना में लौट आया हूं।",
    englishMeaning:
      "Arjuna said: O Janardana, seeing Your gentle human form, my mind is now calm and I have returned to my normal state.",
    explanation:
      "भगवान का शांत रूप देखकर अर्जुन का भय समाप्त हो जाता है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 52,
    sanskrit: `श्रीभगवानुवाच |
सुदुर्दर्शमिदं रूपं दृष्टवानसि यन्मम |
देवा अप्यस्य रूपस्य नित्यं दर्शनकाङ्क्षिणः ||११-५२||`,
    hindiMeaning:
      "श्रीभगवान ने कहा — तुमने मेरे जिस रूप का दर्शन किया है, उसका दर्शन अत्यंत दुर्लभ है। देवता भी सदैव इस रूप को देखने की इच्छा रखते हैं।",
    englishMeaning:
      "The Supreme Lord said: This form of Mine that you have seen is extremely difficult to behold. Even the gods always long to see it.",
    explanation:
      "भगवान बताते हैं कि उनका विराट स्वरूप अत्यंत दुर्लभ है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 53,
    sanskrit: `नाहं वेदैर्न तपसा न दानेन न चेज्यया |
शक्य एवंविधो द्रष्टुं दृष्टवानसि मां यथा ||११-५३||`,
    hindiMeaning:
      "न वेदों के अध्ययन, न तपस्या, न दान और न यज्ञ द्वारा मुझे उस रूप में देखा जा सकता है जैसा तुमने मुझे देखा है।",
    englishMeaning:
      "I cannot be seen in this form merely through the Vedas, austerity, charity or sacrifice, as you have seen Me.",
    explanation:
      "भगवान स्पष्ट करते हैं कि केवल बाहरी धार्मिक साधनों से विराट स्वरूप का दर्शन संभव नहीं है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 54,
    sanskrit: `भक्त्या त्वनन्यया शक्य अहमेवंविधोऽर्जुन |
ज्ञातुं द्रष्टुं च तत्त्वेन प्रवेष्टुं च परन्तप ||११-५४||`,
    hindiMeaning:
      "हे अर्जुन! केवल अनन्य भक्ति के द्वारा ही मुझे इस रूप में तत्त्व से जाना, देखा और प्राप्त किया जा सकता है।",
    englishMeaning:
      "O Arjuna, by undivided devotion alone can I be truly known, seen in this form and attained.",
    explanation:
      "अध्याय का मुख्य संदेश सामने आता है कि भगवान की वास्तविक प्राप्ति के लिए अनन्य भक्ति आवश्यक है।",
  },

  {
    chapterNumber: 11,
    verseNumber: 55,
    sanskrit: `मत्कर्मकृन्मत्परमो मद्भक्तः सङ्गवर्जितः |
निर्वैरः सर्वभूतेषु यः स मामेति पाण्डव ||११-५५||`,
    hindiMeaning:
      "हे पाण्डव! जो मेरे लिए कर्म करता है, मुझे ही परम लक्ष्य मानता है, मेरा भक्त है, आसक्ति से रहित है और सभी प्राणियों के प्रति निर्वैर है, वह मुझे प्राप्त होता है।",
    englishMeaning:
      "He who performs actions for Me, considers Me the Supreme goal, is devoted to Me, free from attachment and without hatred toward any being, comes to Me, O Arjuna.",
    explanation:
      "यह पूरे अध्याय का सार है — भगवान के लिए कर्म करना, उन्हें परम लक्ष्य मानना, भक्ति रखना, आसक्ति छोड़ना और सभी प्राणियों के प्रति प्रेमपूर्ण भाव रखना।",
  },
];

const seedChapter11 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    // Delete old Chapter 11 shlokas
    await Shloka.deleteMany({
      chapterNumber: 11,
    });

    // Insert all 55 shlokas
    await Shloka.insertMany(shlokas);

    console.log(
      "========================================"
    );

    console.log(
      `Chapter 11 inserted successfully!`
    );

    console.log(
      `Total Chapter 11 shlokas: ${shlokas.length}`
    );

    console.log(
      "========================================"
    );

    await mongoose.disconnect();

    process.exit(0);

  } catch (error) {

    console.error(
      "Chapter 11 Seed Error:",
      error.message
    );

    await mongoose.disconnect();

    process.exit(1);
  }
};

seedChapter11();