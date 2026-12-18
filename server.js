require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const courseRoutes = require("./routes/courses");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/coursesdb";

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Course Management API", endpoints: "/api/courses" });
});

app.use("/api/courses", courseRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

connectDB(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB:", err.message);
    process.exit(1);
  });
