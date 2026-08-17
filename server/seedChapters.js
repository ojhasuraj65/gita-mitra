require("dotenv").config();

const mongoose = require("mongoose");
const Chapter = require("./models/Chapter");

const chapters = [
  {
    chapterNumber: 1,
    name: "Arjuna's Dilemma",
    sanskritName: "अर्जुनविषादयोग",
    description: "Arjuna's confusion and sorrow before the great battle.",
    totalVerses: 47,
  },
  {
    chapterNumber: 2,
    name: "The Yoga of Knowledge",
    sanskritName: "सांख्ययोग",
    description: "Krishna explains the nature of the soul, duty and wisdom.",
    totalVerses: 72,
  },
  {
    chapterNumber: 3,
    name: "The Yoga of Action",
    sanskritName: "कर्मयोग",
    description: "The importance of selfless action and performing one's duty.",
    totalVerses: 43,
  },
  {
    chapterNumber: 4,
    name: "The Yoga of Knowledge and Renunciation",
    sanskritName: "ज्ञानकर्मसंन्यासयोग",
    description: "Krishna explains divine knowledge, action and incarnation.",
    totalVerses: 42,
  },
  {
    chapterNumber: 5,
    name: "The Yoga of Renunciation",
    sanskritName: "कर्मसंन्यासयोग",
    description: "The relationship between renunciation and selfless action.",
    totalVerses: 29,
  },
  {
    chapterNumber: 6,
    name: "The Yoga of Meditation",
    sanskritName: "आत्मसंयमयोग",
    description: "The practice of meditation and control of the mind.",
    totalVerses: 47,
  },
  {
    chapterNumber: 7,
    name: "Knowledge and Realization",
    sanskritName: "ज्ञानविज्ञानयोग",
    description: "Understanding the divine nature and relationship with the Supreme.",
    totalVerses: 30,
  },
  {
    chapterNumber: 8,
    name: "The Yoga of the Imperishable",
    sanskritName: "अक्षरब्रह्मयोग",
    description: "The eternal nature of Brahman and remembrance of the Divine.",
    totalVerses: 28,
  },
  {
    chapterNumber: 9,
    name: "The Yoga of Royal Knowledge",
    sanskritName: "राजविद्याराजगुह्ययोग",
    description: "The supreme knowledge and the deepest spiritual secret.",
    totalVerses: 34,
  },
  {
    chapterNumber: 10,
    name: "The Yoga of Divine Manifestations",
    sanskritName: "विभूतियोग",
    description: "Krishna describes His divine manifestations throughout creation.",
    totalVerses: 42,
  },
  {
    chapterNumber: 11,
    name: "The Vision of the Universal Form",
    sanskritName: "विश्वरूपदर्शनयोग",
    description: "Arjuna receives the divine vision of Krishna's universal form.",
    totalVerses: 55,
  },
  {
    chapterNumber: 12,
    name: "The Yoga of Devotion",
    sanskritName: "भक्तियोग",
    description: "Krishna explains devotion and the qualities of a true devotee.",
    totalVerses: 20,
  },
  {
    chapterNumber: 13,
    name: "The Field and the Knower",
    sanskritName: "क्षेत्रक्षेत्रज्ञविभागयोग",
    description: "The distinction between the body, consciousness and the knower.",
    totalVerses: 35,
  },
  {
    chapterNumber: 14,
    name: "The Three Modes of Nature",
    sanskritName: "गुणत्रयविभागयोग",
    description: "Understanding sattva, rajas and tamas.",
    totalVerses: 27,
  },
  {
    chapterNumber: 15,
    name: "The Yoga of the Supreme Person",
    sanskritName: "पुरुषोत्तमयोग",
    description: "The nature of the Supreme Person and eternal spiritual reality.",
    totalVerses: 20,
  },
  {
    chapterNumber: 16,
    name: "Divine and Demonic Qualities",
    sanskritName: "दैवासुरसम्पद्विभागयोग",
    description: "The distinction between divine and destructive qualities.",
    totalVerses: 24,
  },
  {
    chapterNumber: 17,
    name: "The Threefold Faith",
    sanskritName: "श्रद्धात्रयविभागयोग",
    description: "Different types of faith, food, worship and spiritual practice.",
    totalVerses: 28,
  },
  {
    chapterNumber: 18,
    name: "The Yoga of Liberation",
    sanskritName: "मोक्षसंन्यासयोग",
    description: "The final teachings of Krishna on duty, renunciation and liberation.",
    totalVerses: 78,
  },
];

const seedChapters = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected");

    await Chapter.deleteMany();

    await Chapter.insertMany(chapters);

    console.log("18 Chapters inserted successfully!");

    await mongoose.disconnect();

    process.exit(0);
  } catch (error) {
    console.error("Seed Error:", error.message);
    process.exit(1);
  }
};

seedChapters();