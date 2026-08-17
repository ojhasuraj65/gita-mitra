require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 6,
    verseNumber: 1,
    sanskrit: `श्रीभगवानुवाच |
अनाश्रितः कर्मफलं कार्यं कर्म करोति यः |
स संन्यासी च योगी च न निरग्निर्न चाक्रियः ||६-१||`,
    hindiMeaning:
      "जो व्यक्ति कर्मफल की आशा किए बिना अपने कर्तव्य कर्म को करता है, वही सच्चा संन्यासी और योगी है। केवल अग्नि त्याग देने या कर्म न करने वाला व्यक्ति संन्यासी नहीं है।",
    englishMeaning:
      "One who performs the duty without depending on the fruits of action is truly a renunciant and a yogi. Mere abandonment of fire or inactivity does not make one a renunciant.",
    explanation:
      "Krishna explains that true renunciation means performing one's duties without attachment to their results."
  },

  {
    chapterNumber: 6,
    verseNumber: 2,
    sanskrit: `यं संन्यासमिति प्राहुर्योगं तं विद्धि पाण्डव |
न ह्यसंन्यस्तसङ्कल्पो योगी भवति कश्चन ||६-२||`,
    hindiMeaning:
      "हे अर्जुन! जिसे संन्यास कहा जाता है, उसी को योग समझो। जिसने अपनी इच्छाओं और संकल्पों का त्याग नहीं किया है, वह कभी योगी नहीं बन सकता।",
    englishMeaning:
      "Know that what is called renunciation is indeed yoga. No one can become a yogi without renouncing selfish desires and intentions.",
    explanation:
      "Real yoga requires freedom from selfish desires and attachment."
  },

  {
    chapterNumber: 6,
    verseNumber: 3,
    sanskrit: `आरुरुक्षोर्मुनेर्योगं कर्म कारणमुच्यते |
योगारूढस्य तस्यैव शमः कारणमुच्यते ||६-३||`,
    hindiMeaning:
      "जो योग को प्राप्त करना चाहता है, उसके लिए कर्म साधन कहा गया है। लेकिन योग में स्थित हो जाने के बाद मन की शांति और संयम ही साधन बन जाते हैं।",
    englishMeaning:
      "For one who wishes to attain yoga, action is said to be the means. For one who is established in yoga, tranquility and control of the mind become the means.",
    explanation:
      "Disciplined action helps a seeker progress toward yoga, while inner peace becomes essential after attaining steadiness."
  },

  {
    chapterNumber: 6,
    verseNumber: 4,
    sanskrit: `यदा हि नेन्द्रियार्थेषु न कर्मस्वनुषज्जते |
सर्वसङ्कल्पसंन्यासी योगारूढस्तदोच्यते ||६-४||`,
    hindiMeaning:
      "जब व्यक्ति न तो इन्द्रियों के विषयों में और न ही कर्मों में आसक्त रहता है तथा सभी सांसारिक इच्छाओं का त्याग कर देता है, तब उसे योग में स्थित कहा जाता है।",
    englishMeaning:
      "When a person is no longer attached to sense objects or actions and has renounced all selfish intentions, that person is said to be established in yoga.",
    explanation:
      "A yogi becomes steady by overcoming attachment to both sensory pleasures and selfish actions."
  },

  {
    chapterNumber: 6,
    verseNumber: 5,
    sanskrit: `उद्धरेदात्मनात्मानं नात्मानमवसादयेत् |
आत्मैव ह्यात्मनो बन्धुरात्मैव रिपुरात्मनः ||६-५||`,
    hindiMeaning:
      "मनुष्य को अपने मन के द्वारा स्वयं अपना उद्धार करना चाहिए और स्वयं को नीचे नहीं गिराना चाहिए। मनुष्य स्वयं अपना मित्र भी है और स्वयं अपना शत्रु भी।",
    englishMeaning:
      "One should uplift oneself by one's own mind and should not degrade oneself. The mind alone can be one's friend as well as one's enemy.",
    explanation:
      "A disciplined mind supports spiritual growth, while an uncontrolled mind becomes a source of suffering."
  },

  {
    chapterNumber: 6,
    verseNumber: 6,
    sanskrit: `बन्धुरात्मात्मनस्तस्य येनात्मैवात्मना जितः |
अनात्मनस्तु शत्रुत्वे वर्तेतात्मैव शत्रुवत् ||६-६||`,
    hindiMeaning:
      "जिसने अपने मन को जीत लिया है, उसके लिए मन मित्र के समान है। लेकिन जिसने मन को नियंत्रित नहीं किया है, उसके लिए वही मन शत्रु के समान व्यवहार करता है।",
    englishMeaning:
      "For one who has conquered the mind, the mind is the best of friends. But for one who has failed to control it, the mind acts like an enemy.",
    explanation:
      "Mastery over the mind transforms it into a powerful ally."
  },

  {
    chapterNumber: 6,
    verseNumber: 7,
    sanskrit: `जितात्मनः प्रशान्तस्य परमात्मा समाहितः |
शीतोष्णसुखदुःखेषु तथा मानापमानयोः ||६-७||`,
    hindiMeaning:
      "जिसने अपने मन को जीत लिया है और जो शांत है, वह परमात्मा में स्थित रहता है तथा सर्दी-गर्मी, सुख-दुःख और मान-अपमान में समान रहता है।",
    englishMeaning:
      "For one who has conquered the mind and is peaceful, the Supreme Self is constantly present. Such a person remains balanced in heat and cold, pleasure and pain, honor and dishonor.",
    explanation:
      "Spiritual steadiness is shown by remaining calm in opposite situations."
  },

  {
    chapterNumber: 6,
    verseNumber: 8,
    sanskrit: `ज्ञानविज्ञानतृप्तात्मा कूटस्थो विजितेन्द्रियः |
युक्त इत्युच्यते योगी समलोष्टाश्मकाञ्चनः ||६-८||`,
    hindiMeaning:
      "जो ज्ञान और अनुभव से संतुष्ट है, स्थिर है और जिसने इन्द्रियों को जीत लिया है, वह योगी कहलाता है। उसके लिए मिट्टी, पत्थर और सोना समान हैं।",
    englishMeaning:
      "A yogi who is satisfied with knowledge and realization, steady and self-controlled, is said to be united in yoga. Such a person regards earth, stone and gold alike.",
    explanation:
      "True wisdom removes excessive attachment to material value."
  },

  {
    chapterNumber: 6,
    verseNumber: 9,
    sanskrit: `सुहृन्मित्रार्युदासीनमध्यस्थद्वेष्यबन्धुषु |
साधुष्वपि च पापेषु समबुद्धिर्विशिष्यते ||६-९||`,
    hindiMeaning:
      "जो मित्र, शत्रु, उदासीन, मध्यस्थ, द्वेष करने वाले, संबंधियों, साधुओं और पापियों के प्रति समान बुद्धि रखता है, वह श्रेष्ठ माना जाता है।",
    englishMeaning:
      "One who regards friends, enemies, neutrals, relatives, the righteous and the sinful with equal vision is considered superior.",
    explanation:
      "A mature yogi develops an impartial and balanced vision toward others."
  },

  {
    chapterNumber: 6,
    verseNumber: 10,
    sanskrit: `योगी युञ्जीत सततमात्मानं रहसि स्थितः |
एकाकी यतचित्तात्मा निराशीरपरिग्रहः ||६-१०||`,
    hindiMeaning:
      "योगी को एकांत स्थान में रहकर, मन और शरीर को नियंत्रित करते हुए, आशा और संग्रह की भावना से मुक्त होकर निरंतर आत्मा को योग में लगाना चाहिए।",
    englishMeaning:
      "A yogi should constantly practice meditation in solitude, with controlled mind and body, free from expectations and possessiveness.",
    explanation:
      "Krishna begins describing the disciplined lifestyle required for meditation."
  },

  {
    chapterNumber: 6,
    verseNumber: 11,
    sanskrit: `शुचौ देशे प्रतिष्ठाप्य स्थिरमासनमात्मनः |
नात्युच्छ्रितं नातिनीचं चैलाजिनकुशोत्तरम् ||६-११||`,
    hindiMeaning:
      "योगी को शुद्ध स्थान में अपने लिए स्थिर आसन स्थापित करना चाहिए, जो न बहुत ऊँचा हो और न बहुत नीचा तथा जिसके ऊपर कुश, मृगचर्म और वस्त्र हों।",
    englishMeaning:
      "The yogi should establish a firm seat in a clean place, neither too high nor too low, with cloth, deerskin and kusha grass arranged beneath.",
    explanation:
      "Krishna gives practical guidance for creating a stable environment for meditation."
  },

  {
    chapterNumber: 6,
    verseNumber: 12,
    sanskrit: `तत्रैकाग्रं मनः कृत्वा यतचित्तेन्द्रियक्रियः |
उपविश्यासने युञ्ज्याद्योगमात्मविशुद्धये ||६-१२||`,
    hindiMeaning:
      "उस आसन पर बैठकर मन को एकाग्र करके और मन तथा इन्द्रियों की क्रियाओं को नियंत्रित करके आत्मशुद्धि के लिए योग का अभ्यास करना चाहिए।",
    englishMeaning:
      "Sitting there, the yogi should concentrate the mind and control the activities of the mind and senses, practicing yoga for purification of the self.",
    explanation:
      "Meditation is practiced to purify and steady the inner self."
  },

  {
    chapterNumber: 6,
    verseNumber: 13,
    sanskrit: `समं कायशिरोग्रीवं धारयन्नचलं स्थिरः |
सम्प्रेक्ष्य नासिकाग्रं स्वं दिशश्चानवलोकयन् ||६-१३||`,
    hindiMeaning:
      "शरीर, सिर और गर्दन को सीधा और स्थिर रखते हुए, दृष्टि को नासिका के अग्रभाग पर रखते हुए चारों ओर न देखते हुए ध्यान करना चाहिए।",
    englishMeaning:
      "Keeping the body, head and neck straight and steady, the yogi should focus the gaze toward the tip of the nose without looking around.",
    explanation:
      "Physical steadiness helps maintain concentration during meditation."
  },

  {
    chapterNumber: 6,
    verseNumber: 14,
    sanskrit: `प्रशान्तात्मा विगतभीर्ब्रह्मचारिव्रते स्थितः |
मनः संयम्य मच्चित्तो युक्त आसीत मत्परः ||६-१४||`,
    hindiMeaning:
      "शांत मन वाला, भय से मुक्त और ब्रह्मचर्य के व्रत में स्थित योगी अपने मन को नियंत्रित करके मेरा चिंतन करते हुए मुझमें स्थित रहे।",
    englishMeaning:
      "With a peaceful mind, fearless and established in discipline, the yogi should control the mind, fix consciousness on Me and remain devoted to Me.",
    explanation:
      "Meditation requires inner peace, discipline, fearlessness and devotion."
  },

  {
    chapterNumber: 6,
    verseNumber: 15,
    sanskrit: `युञ्जन्नेवं सदात्मानं योगी नियतमानसः |
शान्तिं निर्वाणपरमां मत्संस्थामधिगच्छति ||६-१५||`,
    hindiMeaning:
      "इस प्रकार निरंतर अपने मन को योग में लगाकर और मन को नियंत्रित करके योगी परम शांति को प्राप्त करता है, जो मेरे स्वरूप में स्थित है।",
    englishMeaning:
      "Thus, constantly controlling the mind and practicing yoga, the yogi attains supreme peace, abiding in Me.",
    explanation:
      "Consistent meditation and devotion lead to profound inner peace."
  },
  
  {
  chapterNumber: 6,
  verseNumber: 16,
  sanskrit: `नात्यश्नतस्तु योगोऽस्ति न चैकान्तमनश्नतः ।
न चातिस्वप्नशीलस्य जाग्रतो नैव चार्जुन ॥१६॥`,
  transliteration: `nātyaśnatastu yogo'sti na caikāntamanaśnataḥ,
na cātisvapnaśīlasya jāgrato naiva cārjuna.`,
  hindiMeaning: `हे अर्जुन! जो बहुत अधिक खाता है या बिल्कुल नहीं खाता, जो बहुत अधिक सोता है या अत्यधिक जागता रहता है, उसके लिए योग सिद्ध नहीं होता।`,
  englishMeaning: `O Arjuna, yoga is not attained by one who eats too much or eats too little, nor by one who sleeps too much or remains excessively awake.`,
  explanation: `आध्यात्मिक साधना के लिए भोजन और नींद में संतुलन आवश्यक है।`
},

{
  chapterNumber: 6,
  verseNumber: 17,
  sanskrit: `युक्ताहारविहारस्य युक्तचेष्टस्य कर्मसु ।
युक्तस्वप्नावबोधस्य योगो भवति दुःखहा ॥१७॥`,
  transliteration: `yuktāhāravihārasya yuktaceṣṭasya karmasu,
yuktasvapnāvabodhasya yogo bhavati duḥkhahā.`,
  hindiMeaning: `जिसका भोजन, मनोरंजन, कर्म, सोना और जागना संतुलित है, उसके लिए योग दुःखों का नाश करने वाला बन जाता है।`,
  englishMeaning: `For one whose eating, recreation, actions, sleep and wakefulness are regulated, yoga becomes the destroyer of suffering.`,
  explanation: `जीवन में संतुलन मन को स्थिर और साधना को प्रभावी बनाता है।`
},

{
  chapterNumber: 6,
  verseNumber: 18,
  sanskrit: `यदा विनियतं चित्तमात्मन्येवावतिष्ठते ।
निःस्पृहः सर्वकामेभ्यो युक्त इत्युच्यते तदा ॥१८॥`,
  transliteration: `yadā viniyataṁ cittamātmanyevāvatiṣṭhate,
niḥspṛhaḥ sarvakāmebhyo yukta ityucyate tadā.`,
  hindiMeaning: `जब नियंत्रित मन आत्मा में ही स्थित हो जाता है और व्यक्ति सभी सांसारिक इच्छाओं से मुक्त हो जाता है, तब उसे योगी कहा जाता है।`,
  englishMeaning: `When the controlled mind rests in the Self and one becomes free from all desires, that person is said to be established in yoga.`,
  explanation: `योग का लक्ष्य मन को इच्छाओं के पीछे भटकने से रोकना है।`
},

{
  chapterNumber: 6,
  verseNumber: 19,
  sanskrit: `यथा दीपो निवातस्थो नेङ्गते सोपमा स्मृता ।
योगिनो यतचित्तस्य युञ्जतो योगमात्मनः ॥१९॥`,
  transliteration: `yathā dīpo nivātastho neṅgate sopamā smṛtā,
yogino yatacittasya yuñjato yogamātmanaḥ.`,
  hindiMeaning: `जिस प्रकार वायु रहित स्थान में दीपक की लौ स्थिर रहती है, उसी प्रकार नियंत्रित मन वाला योगी स्थिर रहता है।`,
  englishMeaning: `As a lamp in a windless place does not flicker, so is the controlled mind of a yogi practicing meditation.`,
  explanation: `स्थिर दीपक की लौ ध्यान में स्थिर मन का सुंदर उदाहरण है।`
},

{
  chapterNumber: 6,
  verseNumber: 20,
  sanskrit: `यत्रोपरमते चित्तं निरुद्धं योगसेवया ।
यत्र चैवात्मनात्मानं पश्यन्नात्मनि तुष्यति ॥२०॥`,
  transliteration: `yatroparamate cittaṁ niruddhaṁ yogasevayā,
yatra caivātmanātmānaṁ paśyannātmani tuṣyati.`,
  hindiMeaning: `योग के अभ्यास से जब मन शांत होकर रुक जाता है और व्यक्ति आत्मा में आत्मा को देखकर उसी में संतुष्ट होता है, वह अवस्था योग की है।`,
  englishMeaning: `When the mind becomes restrained through yoga and one finds satisfaction in the Self through the Self, one reaches the state of inner fulfillment.`,
  explanation: `सच्चा सुख बाहरी वस्तुओं में नहीं बल्कि आत्मिक शांति में मिलता है।`
},

{
  chapterNumber: 6,
  verseNumber: 21,
  sanskrit: `सुखमात्यन्तिकं यत्तद्बुद्धिग्राह्यमतीन्द्रियम् ।
वेत्ति यत्र न चैवायं स्थितश्चलति तत्त्वतः ॥२१॥`,
  transliteration: `sukhamātyantikaṁ yattadbuddhigrāhyamatīndriyam,
vetti yatra na caivāyaṁ sthitaścalati tattvataḥ.`,
  hindiMeaning: `योगी उस परम आनंद को अनुभव करता है जो इंद्रियों से परे है और बुद्धि द्वारा अनुभव किया जाता है। उस सत्य में स्थित होकर वह विचलित नहीं होता।`,
  englishMeaning: `The yogi experiences supreme happiness beyond the senses and, established in truth, does not deviate from it.`,
  explanation: `आत्मिक आनंद इंद्रिय सुख से अलग और अधिक स्थायी होता है।`
},

{
  chapterNumber: 6,
  verseNumber: 22,
  sanskrit: `यं लब्ध्वा चापरं लाभं मन्यते नाधिकं ततः ।
यस्मिन्स्थितो न दुःखेन गुरुणापि विचाल्यते ॥२२॥`,
  transliteration: `yaṁ labdhvā cāparaṁ lābhaṁ manyate nādhikaṁ tataḥ,
yasminsthito na duḥkhena guruṇāpi vicālyate.`,
  hindiMeaning: `जिस अवस्था को प्राप्त करके व्यक्ति किसी अन्य लाभ को उससे बड़ा नहीं मानता और जिसमें स्थित होकर बड़े से बड़ा दुःख भी उसे विचलित नहीं कर सकता।`,
  englishMeaning: `Having attained this state, one considers no other gain greater, and even great sorrow cannot disturb the person established in it.`,
  explanation: `आत्मिक स्थिरता व्यक्ति को कठिन परिस्थितियों में भी मजबूत बनाए रखती है।`
},

{
  chapterNumber: 6,
  verseNumber: 23,
  sanskrit: `तं विद्याद्दुःखसंयोगवियोगं योगसंज्ञितम् ।
स निश्चयेन योक्तव्यो योगोऽनिर्विण्णचेतसा ॥२३॥`,
  transliteration: `taṁ vidyādduḥkhasaṁyogaviyogaṁ yogasaṁjñitam,
sa niścayena yoktavyo yogo'nirviṇṇacetasā.`,
  hindiMeaning: `दुःख से वियोग को ही योग कहा जाता है। इस योग का अभ्यास दृढ़ निश्चय और बिना निराश हुए करना चाहिए।`,
  englishMeaning: `Yoga should be understood as freedom from the connection with suffering and practiced with determination and without discouragement.`,
  explanation: `योग के मार्ग पर धैर्य और दृढ़ संकल्प बहुत आवश्यक हैं।`
},

{
  chapterNumber: 6,
  verseNumber: 24,
  sanskrit: `संकल्पप्रभवान्कामांस्त्यक्त्वा सर्वानशेषतः ।
मनसैवेन्द्रियग्रामं विनियम्य समन्ततः ॥२४॥`,
  transliteration: `saṁkalpaprabhavānkāmāṁstyaktvā sarvānaśeṣataḥ,
manasaivendriyagrāmaṁ viniyamya samantataḥ.`,
  hindiMeaning: `मन में उत्पन्न होने वाली सभी इच्छाओं को पूरी तरह त्यागकर और मन के द्वारा सभी इंद्रियों को नियंत्रित करना चाहिए।`,
  englishMeaning: `One should completely abandon desires born of mental imagination and restrain all the senses through the mind.`,
  explanation: `इच्छाओं और इंद्रियों पर नियंत्रण ध्यान की नींव है।`
},

{
  chapterNumber: 6,
  verseNumber: 25,
  sanskrit: `शनैः शनैरुपरमेद्बुद्ध्या धृतिगृहीतया ।
आत्मसंस्थं मनः कृत्वा न किंचिदपि चिन्तयेत् ॥२५॥`,
  transliteration: `śanaiḥ śanairuparamedbuddhyā dhṛtigṛhītayā,
ātmasaṁsthaṁ manaḥ kṛtvā na kiṁcidapi cintayet.`,
  hindiMeaning: `दृढ़ बुद्धि के द्वारा धीरे-धीरे मन को शांत करना चाहिए और उसे आत्मा में स्थिर करके अन्य किसी विषय का चिंतन नहीं करना चाहिए।`,
  englishMeaning: `Gradually withdraw the mind with a firm intellect, establish it in the Self, and avoid thinking about anything else.`,
  explanation: `मन को एकदम नियंत्रित करने के बजाय धीरे-धीरे अभ्यास करना चाहिए।`
},

{
  chapterNumber: 6,
  verseNumber: 26,
  sanskrit: `यतो यतो निश्चरति मनश्चञ्चलमस्थिरम् ।
ततस्ततो नियम्यैतदात्मन्येव वशं नयेत् ॥२६॥`,
  transliteration: `yato yato niścarati manaścañcalamasthiram,
tatastato niyamyaitadātmanyeva vaśaṁ nayet.`,
  hindiMeaning: `मन जहाँ-जहाँ भटकता है, वहाँ से उसे नियंत्रित करके बार-बार आत्मा में ही स्थिर करना चाहिए।`,
  englishMeaning: `Whenever the restless mind wanders away, one should restrain it and bring it back under the control of the Self.`,
  explanation: `ध्यान के दौरान मन भटके तो निराश नहीं होना चाहिए; उसे वापस लाना ही अभ्यास है।`
},

{
  chapterNumber: 6,
  verseNumber: 27,
  sanskrit: `प्रशान्तमनसं ह्येनं योगिनं सुखमुत्तमम् ।
उपैति शान्तरजसं ब्रह्मभूतमकल्मषम् ॥२७॥`,
  transliteration: `praśāntamanasaṁ hyenaṁ yoginaṁ sukhamuttamam,
upaiti śāntarajasaṁ brahmabhūtamakalmaṣam.`,
  hindiMeaning: `जिस योगी का मन शांत है, जिसकी रजोगुण की अशांति समाप्त हो गई है और जो पवित्र है, उसे परम सुख प्राप्त होता है।`,
  englishMeaning: `Supreme happiness comes to the yogi whose mind is peaceful, whose passion has subsided, and who is purified.`,
  explanation: `मन की शांति और पवित्रता से उच्चतम आनंद प्राप्त होता है।`
},

{
  chapterNumber: 6,
  verseNumber: 28,
  sanskrit: `युञ्जन्नेवं सदात्मानं योगी विगतकल्मषः ।
सुखेन ब्रह्मसंस्पर्शमत्यन्तं सुखमश्नुते ॥२८॥`,
  transliteration: `yuñjannevaṁ sadātmānaṁ yogī vigatakalmaṣaḥ,
sukhena brahmasaṁsparśamatyantaṁ sukhamaśnute.`,
  hindiMeaning: `इस प्रकार निरंतर आत्मा में स्थित रहने वाला पापरहित योगी सहज ही ब्रह्म के संपर्क से परम आनंद प्राप्त करता है।`,
  englishMeaning: `The purified yogi who constantly practices this way easily attains supreme happiness through realization of Brahman.`,
  explanation: `निरंतर साधना से योगी परम आध्यात्मिक आनंद प्राप्त करता है।`
},

{
  chapterNumber: 6,
  verseNumber: 29,
  sanskrit: `सर्वभूतस्थमात्मानं सर्वभूतानि चात्मनि ।
ईक्षते योगयुक्तात्मा सर्वत्र समदर्शनः ॥२९॥`,
  transliteration: `sarvabhūtasthamātmānaṁ sarvabhūtāni cātmani,
īkṣate yogayuktātmā sarvatra samadarśanaḥ.`,
  hindiMeaning: `योग में स्थित व्यक्ति सभी प्राणियों में आत्मा को और आत्मा में सभी प्राणियों को समान रूप से देखता है।`,
  englishMeaning: `The yogi sees the Self dwelling in all beings and all beings within the Self, with equal vision everywhere.`,
  explanation: `सच्ची आध्यात्मिक दृष्टि सभी जीवों में एकता देखती है।`
},

{
  chapterNumber: 6,
  verseNumber: 30,
  sanskrit: `यो मां पश्यति सर्वत्र सर्वं च मयि पश्यति ।
तस्याहं न प्रणश्यामि स च मे न प्रणश्यति ॥३०॥`,
  transliteration: `yo māṁ paśyati sarvatra sarvaṁ ca mayi paśyati,
tasyāhaṁ na praṇaśyāmi sa ca me na praṇaśyati.`,
  hindiMeaning: `जो मुझे हर जगह देखता है और सब कुछ मुझमें देखता है, वह मुझसे कभी दूर नहीं होता और मैं उससे कभी दूर नहीं होता।`,
  englishMeaning: `One who sees Me everywhere and sees everything in Me is never separated from Me, nor am I separated from that person.`,
  explanation: `ईश्वर की सर्वव्यापकता को अनुभव करना भक्ति और योग की गहरी अवस्था है।`
},

{
  chapterNumber: 6,
  verseNumber: 31,
  sanskrit: `सर्वभूतस्थितं यो मां भजत्येकत्वमास्थितः ।
सर्वथा वर्तमानोऽपि स योगी मयि वर्तते ॥३१॥`,
  transliteration: `sarvabhūtasthitaṁ yo māṁ bhajatyekatvamāsthitaḥ,
sarvathā vartamāno'pi sa yogī mayi vartate.`,
  hindiMeaning: `जो योगी सभी प्राणियों में स्थित मुझे एकत्व भाव से भजता है, वह सभी परिस्थितियों में रहते हुए भी मुझमें स्थित रहता है।`,
  englishMeaning: `The yogi who worships Me as present in all beings and established in unity dwells in Me even while performing all activities.`,
  explanation: `ईश्वर को सभी प्राणियों में देखने से जीवन का हर कर्म आध्यात्मिक बन जाता है।`
},

{
  chapterNumber: 6,
  verseNumber: 32,
  sanskrit: `आत्मौपम्येन सर्वत्र समं पश्यति योऽर्जुन ।
सुखं वा यदि वा दुःखं स योगी परमो मतः ॥३२॥`,
  transliteration: `ātmaupamyena sarvatra samaṁ paśyati yo'rjuna,
sukhaṁ vā yadi vā duḥkhaṁ sa yogī paramo mataḥ.`,
  hindiMeaning: `हे अर्जुन! जो व्यक्ति अपने समान सभी को देखकर दूसरों के सुख और दुःख को भी अपने समान समझता है, वह श्रेष्ठ योगी है।`,
  englishMeaning: `O Arjuna, the supreme yogi is one who sees others as equal to oneself and regards their happiness and suffering as one's own.`,
  explanation: `सच्ची करुणा और समानता श्रेष्ठ योगी के गुण हैं।`
},

{
  chapterNumber: 6,
  verseNumber: 33,
  sanskrit: `अर्जुन उवाच ।
योऽयं योगस्त्वया प्रोक्तः साम्येन मधुसूदन ।
एतस्याहं न पश्यामि चञ्चलत्वात्स्थितिं स्थिराम् ॥३३॥`,
  transliteration: `arjuna uvāca,
yo'yaṁ yogastvayā proktaḥ sāmyena madhusūdana,
etasyāhaṁ na paśyāmi cañcalatvātsthitiṁ sthirām.`,
  hindiMeaning: `अर्जुन ने कहा: हे मधुसूदन! आपने जो समभाव वाला योग बताया है, मन की चंचलता के कारण मुझे उसमें स्थिर रहना कठिन लगता है।`,
  englishMeaning: `Arjuna said: O Madhusudana, because of the restless nature of the mind, I do not see how this yoga of equanimity can remain steady.`,
  explanation: `अर्जुन मन को नियंत्रित करने की व्यावहारिक कठिनाई सामने रखते हैं।`
},

{
  chapterNumber: 6,
  verseNumber: 34,
  sanskrit: `चञ्चलं हि मनः कृष्ण प्रमाथि बलवद्दृढम् ।
तस्याहं निग्रहं मन्ये वायोरिव सुदुष्करम् ॥३४॥`,
  transliteration: `cañcalaṁ hi manaḥ kṛṣṇa pramāthi balavaddṛḍham,
tasyāhaṁ nigrahaṁ manye vāyoriva suduṣkaram.`,
  hindiMeaning: `हे कृष्ण! मन बहुत चंचल, अशांत, शक्तिशाली और हठी है। इसे नियंत्रित करना मुझे वायु को रोकने के समान कठिन लगता है।`,
  englishMeaning: `O Krishna, the mind is restless, turbulent, powerful and obstinate. I consider controlling it as difficult as controlling the wind.`,
  explanation: `मन की चंचलता ध्यान के मार्ग में सबसे बड़ी चुनौतियों में से एक है।`
},

{
  chapterNumber: 6,
  verseNumber: 35,
  sanskrit: `श्रीभगवानुवाच ।
असंशयं महाबाहो मनो दुर्निग्रहं चलम् ।
अभ्यासेन तु कौन्तेय वैराग्येण च गृह्यते ॥३५॥`,
  transliteration: `śrībhagavānuvāca,
asaṁśayaṁ mahābāho mano durnigrahaṁ calam,
abhyāsena tu kaunteya vairāgyeṇa ca gṛhyate.`,
  hindiMeaning: `श्रीभगवान ने कहा: हे महाबाहु! निस्संदेह मन चंचल और कठिनता से नियंत्रित होने वाला है, लेकिन अभ्यास और वैराग्य से इसे नियंत्रित किया जा सकता है।`,
  englishMeaning: `The Blessed Lord said: Without doubt the mind is restless and difficult to control, but it can be restrained through practice and detachment.`,
  explanation: `नियमित अभ्यास और आसक्ति का त्याग मन को नियंत्रित करने के मुख्य साधन हैं।`
},

{
  chapterNumber: 6,
  verseNumber: 36,
  sanskrit: `असंयतात्मना योगो दुष्प्राप इति मे मतिः ।
वश्यात्मना तु यतता शक्योऽवाप्तुमुपायतः ॥३६॥`,
  transliteration: `asaṁyatātmanā yogo duṣprāpa iti me matiḥ,
vaśyātmanā tu yatatā śakyo'vāptumupāyataḥ.`,
  hindiMeaning: `जिसका मन नियंत्रित नहीं है उसके लिए योग कठिन है, लेकिन जिसने अपने मन को वश में किया है और प्रयास करता है, वह उचित साधना से योग प्राप्त कर सकता है।`,
  englishMeaning: `Yoga is difficult for one whose mind is uncontrolled, but it can be attained by one who controls the mind and strives through proper means.`,
  explanation: `आत्मसंयम और निरंतर प्रयास योग की सफलता के लिए आवश्यक हैं।`
},

{
  chapterNumber: 6,
  verseNumber: 37,
  sanskrit: `अर्जुन उवाच ।
अयतिः श्रद्धयोपेतो योगाच्चलितमानसः ।
अप्राप्य योगसंसिद्धिं कां गतिं कृष्ण गच्छति ॥३७॥`,
  transliteration: `arjuna uvāca,
ayatiḥ śraddhayopeto yogāccalitamānasaḥ,
aprāpya yogasaṁsiddhiṁ kāṁ gatiṁ kṛṣṇa gacchati.`,
  hindiMeaning: `अर्जुन ने पूछा: हे कृष्ण! जो श्रद्धावान है लेकिन जिसका मन योग से भटक जाता है और जो योग की पूर्ण सिद्धि प्राप्त नहीं कर पाता, उसका क्या होता है?`,
  englishMeaning: `Arjuna asked: O Krishna, what happens to one who has faith but whose mind deviates from yoga and who fails to attain perfection in yoga?`,
  explanation: `अर्जुन जानना चाहते हैं कि अधूरी आध्यात्मिक साधना का परिणाम क्या होता है।`
},

{
  chapterNumber: 6,
  verseNumber: 38,
  sanskrit: `कच्चिन्नोभयविभ्रष्टश्छिन्नाभ्रमिव नश्यति ।
अप्रतिष्ठो महाबाहो विमूढो ब्रह्मणः पथि ॥३८॥`,
  transliteration: `kaccinnobhayavibhraṣṭaśchinnābhramiva naśyati,
apratiṣṭho mahābāho vimūḍho brahmaṇaḥ pathi.`,
  hindiMeaning: `हे महाबाहु! क्या ऐसा व्यक्ति दोनों मार्गों से भटककर और ब्रह्म के मार्ग में अस्थिर होकर कटे हुए बादल की तरह नष्ट हो जाता है?`,
  englishMeaning: `Does such a person, having fallen from both paths and lacking a firm foundation on the path to Brahman, perish like a scattered cloud?`,
  explanation: `अर्जुन को डर है कि अधूरी साधना कहीं व्यर्थ न चली जाए।`
},

{
  chapterNumber: 6,
  verseNumber: 39,
  sanskrit: `एतन्मे संशयं कृष्ण छेत्तुमर्हस्यशेषतः ।
त्वदन्यः संशयस्यास्य छेत्ता न ह्युपपद्यते ॥३९॥`,
  transliteration: `etanme saṁśayaṁ kṛṣṇa chettumarhasyaśeṣataḥ,
tvadanyaḥ saṁśayasyāsya chettā na hyupapadyate.`,
  hindiMeaning: `हे कृष्ण! मेरे इस संदेह को पूरी तरह दूर करने की कृपा करें, क्योंकि आपके अतिरिक्त कोई और इसे दूर करने वाला नहीं है।`,
  englishMeaning: `O Krishna, please completely remove this doubt of mine, for no one other than You can dispel it.`,
  explanation: `अर्जुन अपने प्रश्न का स्पष्ट समाधान कृष्ण से चाहते हैं।`
},

{
  chapterNumber: 6,
  verseNumber: 40,
  sanskrit: `श्रीभगवानुवाच ।
पार्थ नैवेह नामुत्र विनाशस्तस्य विद्यते ।
न हि कल्याणकृत्कश्चिद्दुर्गतिं तात गच्छति ॥४०॥`,
  transliteration: `śrībhagavānuvāca,
pārtha naiveha nāmutra vināśastasya vidyate,
na hi kalyāṇakṛtkaścid durgatiṁ tāta gacchati.`,
  hindiMeaning: `श्रीभगवान ने कहा: हे पार्थ! ऐसे व्यक्ति का इस लोक या परलोक में कभी नाश नहीं होता। हे प्रिय! शुभ कर्म करने वाला कोई भी व्यक्ति दुर्गति को प्राप्त नहीं होता।`,
  englishMeaning: `The Blessed Lord said: O Partha, such a person is never destroyed in this world or the next. One who performs good actions never meets with an evil destiny.`,
  explanation: `आध्यात्मिक प्रयास कभी व्यर्थ नहीं जाता।`
},

{
  chapterNumber: 6,
  verseNumber: 41,
  sanskrit: `प्राप्य पुण्यकृताँल्लोकानुषित्वा शाश्वतीः समाः ।
शुचीनां श्रीमतां गेहे योगभ्रष्टोऽभिजायते ॥४१॥`,
  transliteration: `prāpya puṇyakṛtāṁllokānuṣitvā śāśvatīḥ samāḥ,
śucīnāṁ śrīmatāṁ gehe yogabhraṣṭo'bhijāyate.`,
  hindiMeaning: `योग से विचलित व्यक्ति पुण्यात्माओं के लोकों को प्राप्त करके वहाँ लंबे समय तक रहने के बाद पवित्र और समृद्ध परिवार में जन्म लेता है।`,
  englishMeaning: `After reaching the worlds of the virtuous and residing there for a long time, one who fell from yoga is born into a pure and prosperous family.`,
  explanation: `पूर्व की आध्यात्मिक साधना आगे के जीवन में भी लाभ देती है।`
},

{
  chapterNumber: 6,
  verseNumber: 42,
  sanskrit: `अथ वा योगिनामेव कुले भवति धीमताम् ।
एतद्धि दुर्लभतरं लोके जन्म यदीदृशम् ॥४२॥`,
  transliteration: `atha vā yogināmeva kule bhavati dhīmatām,
etaddhi durlabhataraṁ loke janma yadīdṛśam.`,
  hindiMeaning: `या वह बुद्धिमान योगियों के परिवार में जन्म लेता है। इस प्रकार का जन्म संसार में अत्यंत दुर्लभ माना गया है।`,
  englishMeaning: `Alternatively, such a person may be born into a family of wise yogis. Such a birth is exceedingly rare in this world.`,
  explanation: `आध्यात्मिक वातावरण साधना को आगे बढ़ाने में विशेष सहायता करता है।`
},

{
  chapterNumber: 6,
  verseNumber: 43,
  sanskrit: `तत्र तं बुद्धिसंयोगं लभते पौर्वदेहिकम् ।
यतते च ततो भूयः संसिद्धौ कुरुनन्दन ॥४३॥`,
  transliteration: `tatra taṁ buddhisaṁyogaṁ labhate paurvadehikam,
yatate ca tato bhūyaḥ saṁsiddhau kurunandana.`,
  hindiMeaning: `ऐसे जन्म में उसे पिछले जीवन की आध्यात्मिक बुद्धि फिर प्राप्त होती है और वह आगे पूर्ण सिद्धि के लिए प्रयास करता है।`,
  englishMeaning: `There the person regains the spiritual understanding from the previous life and strives further toward perfection.`,
  explanation: `पूर्व साधना के संस्कार आगे के जीवन में फिर जागृत हो सकते हैं।`
},

{
  chapterNumber: 6,
  verseNumber: 44,
  sanskrit: `पूर्वाभ्यासेन तेनैव ह्रियते ह्यवशोऽपि सः ।
जिज्ञासुरपि योगस्य शब्दब्रह्मातिवर्तते ॥४४॥`,
  transliteration: `pūrvābhyāsena tenaiva hriyate hyavaśo'pi saḥ,
jijñāsurapi yogasya śabdabrahmātivartate.`,
  hindiMeaning: `पिछले अभ्यास के प्रभाव से वह व्यक्ति अनायास ही योग की ओर आकर्षित होता है और योग को जानने की इच्छा रखने वाला भी वैदिक कर्मकांड की सीमाओं से आगे बढ़ जाता है।`,
  englishMeaning: `Carried forward by previous practice, a person is naturally drawn toward yoga and even a seeker of yoga goes beyond mere ritualistic knowledge.`,
  explanation: `पूर्व अभ्यास आध्यात्मिक यात्रा को आगे बढ़ाने में सहायता करता है।`
},

{
  chapterNumber: 6,
  verseNumber: 45,
  sanskrit: `प्रयत्नाद्यतमानस्तु योगी संशुद्धकिल्बिषः ।
अनेकजन्मसंसिद्धस्ततो याति परां गतिम् ॥४५॥`,
  transliteration: `prayatnādyatamānastu yogī saṁśuddhakilbiṣaḥ,
anekajanmasaṁsiddhastato yāti parāṁ gatim.`,
  hindiMeaning: `प्रयत्नपूर्वक साधना करने वाला, पापों से शुद्ध हुआ और अनेक जन्मों में सिद्धि प्राप्त करने वाला योगी अंततः परम गति को प्राप्त करता है।`,
  englishMeaning: `The yogi who strives diligently, becomes purified and attains perfection through many births eventually reaches the supreme state.`,
  explanation: `निरंतर प्रयास और शुद्धि अंततः परम आध्यात्मिक उपलब्धि तक ले जाते हैं।`
},

{
  chapterNumber: 6,
  verseNumber: 46,
  sanskrit: `तपस्विभ्योऽधिको योगी ज्ञानिभ्योऽपि मतोऽधिकः ।
कर्मिभ्यश्चाधिको योगी तस्माद्योगी भवार्जुन ॥४६॥`,
  transliteration: `tapasvibhyo'dhiko yogī jñānibhyo'pi mato'dhikaḥ,
karmibhyaścādhiko yogī tasmādyogī bhavārjuna.`,
  hindiMeaning: `योगी तपस्वियों से श्रेष्ठ, ज्ञानियों से भी श्रेष्ठ और कर्मकांड में लगे लोगों से भी श्रेष्ठ माना गया है। इसलिए हे अर्जुन! तुम योगी बनो।`,
  englishMeaning: `A yogi is considered superior to ascetics, scholars of knowledge and ritualistic workers. Therefore, O Arjuna, become a yogi.`,
  explanation: `कृष्ण अर्जुन को योग के मार्ग को अपनाने के लिए प्रेरित करते हैं।`
},

{
  chapterNumber: 6,
  verseNumber: 47,
  sanskrit: `योगिनामपि सर्वेषां मद्गतेनान्तरात्मना ।
श्रद्धावान्भजते यो मां स मे युक्ततमो मतः ॥४७॥`,
  transliteration: `yogināmapi sarveṣāṁ madgatenāntarātmanā,
śraddhāvānbhajate yo māṁ sa me yuktatamo mataḥ.`,
  hindiMeaning: `सभी योगियों में वह योगी मुझे सबसे अधिक प्रिय और श्रेष्ठ है जो श्रद्धा के साथ अपने अंतर्मन को मुझमें लगाकर मेरी भक्ति करता है।`,
  englishMeaning: `Among all yogis, the one who worships Me with faith and whose inner self is devoted to Me is considered by Me to be the most perfectly united.`,
  explanation: `अध्याय का अंतिम संदेश श्रद्धा, भक्ति और ईश्वर में मन की पूर्ण एकाग्रता पर केंद्रित है।`
}
];

const seedChapter6 = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    for (const shloka of shlokas) {
      await Shloka.findOneAndUpdate(
        {
          chapterNumber: shloka.chapterNumber,
          verseNumber: shloka.verseNumber
        },
        shloka,
        {
          upsert: true,
          returnDocument: "after"
        }
      );
    }

    console.log(
      `Chapter 6 verses 1-${shlokas.length} inserted/updated successfully!`
    );

    const count = await Shloka.countDocuments({
      chapterNumber: 6
    });

    console.log(`Total Chapter 6 shlokas in database: ${count}`);

    await mongoose.disconnect();
  } catch (error) {
    console.error("Chapter 6 Seed Error:", error.message);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedChapter6();