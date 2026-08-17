const express = require("express");

const Shloka = require("../models/Shloka");

const router = express.Router();

/*
  GET:
  /api/shlokas/chapter/1
*/

router.get("/chapter/:chapterNumber", async (req, res) => {
  try {
    const chapterNumber = Number(req.params.chapterNumber);

    const shlokas = await Shloka.find({
      chapterNumber,
    }).sort({
      verseNumber: 1,
    });

    res.json(shlokas);
  } catch (error) {
    console.error("Shloka Fetch Error:", error);

    res.status(500).json({
      message: "Failed to fetch shlokas",
      error: error.message,
    });
  }
});


/*
  GET:
  /api/shlokas/chapter/1/verse/1
*/

router.get(
  "/chapter/:chapterNumber/verse/:verseNumber",
  async (req, res) => {
    try {
      const chapterNumber = Number(
        req.params.chapterNumber
      );

      const verseNumber = Number(
        req.params.verseNumber
      );

      const shloka = await Shloka.findOne({
        chapterNumber,
        verseNumber,
      });

      if (!shloka) {
        return res.status(404).json({
          message: "Shloka not found",
        });
      }

      res.json(shloka);
    } catch (error) {
      console.error("Single Shloka Error:", error);

      res.status(500).json({
        message: "Failed to fetch shloka",
        error: error.message,
      });
    }
  }
);


module.exports = router;