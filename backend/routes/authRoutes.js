const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();
const SECRET_KEY = "mysecret123"; // later we can hide this in .env

// SIGN UP (Create account)
router.post("/signup", async (req, res) => {
  try {
    const { email, password } = req.body;

    const salt = await bcrypt.genSalt(10);
    const secretPassword = await bcrypt.hash(password, salt);

    const user = new User({ email, password: secretPassword });
    await user.save();

    res.json({ message: "Signup successful!" });
  } catch (err) {
    res.status(500).json({ error: "User already exists or invalid data" });
  }
});

// LOGIN (Check account + give ticket)
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) return res.status(400).json({ error: "User not found!" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Wrong password!" });

    const token = jwt.sign({ email: user.email }, SECRET_KEY, { expiresIn: "2h" });

    res.json({ message: "Login successful!", token });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

module.exports = router;
