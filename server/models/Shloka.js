const mongoose = require("mongoose");

const shlokaSchema = new mongoose.Schema(
  {
    chapterNumber: {
      type: Number,
      required: true,
    },

    verseNumber: {
      type: Number,
      required: true,
    },

    sanskrit: {
      type: String,
      required: true,
    },

    transliteration: {
      type: String,
      default: "",
    },

    hindiMeaning: {
      type: String,
      default: "",
    },

    englishMeaning: {
      type: String,
      default: "",
    },

    explanation: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

shlokaSchema.index(
  {
    chapterNumber: 1,
    verseNumber: 1,
  },
  {
    unique: true,
  }
);

module.exports = mongoose.model("Shloka", shlokaSchema);