const express = require("express");

const Chapter = require("../models/Chapter");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const chapters = await Chapter.find()
      .sort({ chapterNumber: 1 });

    res.json(chapters);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Failed to fetch chapters",
      error: error.message,
    });
  }
});

router.get("/:chapterNumber", async (req, res) => {
  try {
    const chapter = await Chapter.findOne({
      chapterNumber: Number(req.params.chapterNumber),
    });

    if (!chapter) {
      return res.status(404).json({
        message: "Chapter not found",
      });
    }

    res.json(chapter);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch chapter",
      error: error.message,
    });
  }
});

module.exports = router;