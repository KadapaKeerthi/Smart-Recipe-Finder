const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// 🔗 MongoDB Connection
mongoose
  .connect(
    "mongodb+srv://2310030127_db_user:keerthi11@cluster0.angvjvv.mongodb.net/?appName=Cluster0"
  )
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.send("Backend & Database connected!");
});

// Recipe Routes
app.use("/api/recipes", require("./routes/recipeRoutes"));

// Auth Routes
app.use("/api/auth", require("./routes/authRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
