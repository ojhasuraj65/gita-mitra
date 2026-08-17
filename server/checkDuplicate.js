require("dotenv").config();

const mongoose = require("mongoose");
const Shloka = require("./models/Shloka");

async function checkChapterCounts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB connected\n");

    const counts = await Shloka.aggregate([
      {
        $group: {
          _id: "$chapterNumber",
          count: { $sum: 1 }
        }
      },
      {
        $sort: {
          _id: 1
        }
      }
    ]);

    console.log("Chapter-wise Shloka Count:\n");

    counts.forEach((item) => {
      console.log(
        `Chapter ${item._id}: ${item.count} shlokas`
      );
    });

    console.log(`\nTotal Shlokas: ${counts.reduce(
      (total, item) => total + item.count,
      0
    )}`);

    await mongoose.disconnect();
  } catch (error) {
    console.error("Error:", error.message);
    await mongoose.disconnect();
  }
}

checkChapterCounts();