const mongoose = require("mongoose");

const chapterSchema = new mongoose.Schema(
  {
    chapterNumber: {
      type: Number,
      required: true,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    sanskritName: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    totalVerses: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Chapter",
  chapterSchema
);