const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const chapterRoutes = require("./routes/chapterRoutes");
const shlokaRoutes = require("./routes/shlokaRoutes");

const app = express();

app.use(cors());

app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);

app.use("/api/chapters", chapterRoutes);

app.use("/api/shlokas", shlokaRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "GitaMitra API is running 🚀",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});