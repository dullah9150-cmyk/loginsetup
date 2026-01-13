import express from "express";
import RegisterUser from "../models/RegisterUser.js";
import LoginUser from "../models/LoginUser.js";
import bcrypt from "bcryptjs";

const router = express.Router();

// REGISTER → saves to RegisterUser
router.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await RegisterUser.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new RegisterUser({ name, email, password: hashedPassword });
    await newUser.save();

    // Also add to login collection
    const newLogin = new LoginUser({ email, password: hashedPassword });
    await newLogin.save();

    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// LOGIN → checks LoginUser collection
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await LoginUser.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid password" });

    res.status(200).json({ message: "Login successful", user: { email: user.email } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
