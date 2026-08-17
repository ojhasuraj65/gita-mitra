require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

const shlokas = [
  {
    chapterNumber: 1,
    verseNumber: 1,
    sanskrit:
      "धृतराष्ट्र उवाच । धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः । मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय ॥",

    transliteration:
      "dhṛtarāṣṭra uvāca dharma-kṣetre kuru-kṣetre samavetā yuyutsavaḥ māmakāḥ pāṇḍavāś caiva kim akurvata sañjaya",

    hindiMeaning:
      "धृतराष्ट्र ने कहा—हे संजय! धर्मभूमि कुरुक्षेत्र में युद्ध की इच्छा से एकत्र हुए मेरे और पाण्डु के पुत्रों ने क्या किया?",

    englishMeaning:
      "Dhritarashtra asked what his sons and the sons of Pandu did after assembling on the holy field of Kurukshetra, desiring to fight.",

    explanation:
      "यह भगवद्गीता का पहला श्लोक है। धृतराष्ट्र संजय से कुरुक्षेत्र में एकत्र हुई दोनों सेनाओं के बारे में पूछते हैं।",
  },

  {
    chapterNumber: 1,
    verseNumber: 2,
    sanskrit:
      "सञ्जय उवाच । दृष्ट्वा तु पाण्डवानीकं व्यूढं दुर्योधनस्तदा । आचार्यमुपसङ्गम्य राजा वचनमब्रवीत् ॥",

    transliteration:
      "sañjaya uvāca dṛṣṭvā tu pāṇḍavānīkaṁ vyūḍhaṁ duryodhanas tadā ācāryam upasaṅgamya rājā vacanam abravīt",

    hindiMeaning:
      "संजय ने कहा—पाण्डवों की सेना को व्यूह में व्यवस्थित देखकर राजा दुर्योधन अपने आचार्य द्रोणाचार्य के पास जाकर बोले।",

    englishMeaning:
      "Sanjaya said: Seeing the army of the Pandavas arranged in military formation, King Duryodhana approached his teacher Drona and spoke.",

    explanation:
      "दुर्योधन पाण्डवों की सुव्यवस्थित सेना को देखकर अपने गुरु द्रोणाचार्य के पास जाता है।",
  },

  {
    chapterNumber: 1,
    verseNumber: 3,
    sanskrit:
      "पश्यैतां पाण्डुपुत्राणामाचार्य महतीं चमूम् । व्यूढां द्रुपदपुत्रेण तव शिष्येण धीमता ॥",

    transliteration:
      "paśyaitāṁ pāṇḍu-putrāṇām ācārya mahatīṁ camūm vyūḍhāṁ drupada-putreṇa tava śiṣyeṇa dhīmatā",

    hindiMeaning:
      "हे आचार्य! पाण्डु के पुत्रों की इस विशाल सेना को देखिए, जिसे आपके बुद्धिमान शिष्य द्रुपदपुत्र धृष्टद्युम्न ने व्यवस्थित किया है।",

    englishMeaning:
      "O teacher, behold this mighty army of the sons of Pandu, arranged by your intelligent disciple, the son of Drupada.",

    explanation:
      "दुर्योधन द्रोणाचार्य को पाण्डवों की विशाल सेना की ओर ध्यान दिलाता है और उसके कुशल संगठन का उल्लेख करता है।",
  },
];

const seedShlokas = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Shloka.deleteMany({
      chapterNumber: 1,
    });

    await Shloka.insertMany(shlokas);

    console.log("Chapter 1 shlokas inserted successfully!");

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error("Seed Error:", error.message);

    process.exit(1);
  }
};

seedShlokas();