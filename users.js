const router = require("express").Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER USER
router.post("/register", async (req, res) => {

  try {

    const { username, password, name, email } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      password: hashedPassword,
      name,
      email
    });

    await newUser.save();

    res.json({ msg: "User created successfully" });

  } catch (err) {

    res.status(500).json({ error: err.message });

  }

});


// LOGIN USER
router.post("/login", async (req, res) => {

  try {

    const { username, password } = req.body;

    const user = await User.findOne({ username });

    if (!user) {
      return res.status(400).json({ msg: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ msg: "Invalid password" });
    }

    const token = jwt.sign(
      { id: user._id },
      "your_jwt_secret",
      { expiresIn: "1h" }
    );

    res.json({ token });

  } catch (err) {

    res.status(500).json({ msg: "Server error" });

  }

});


// GET ALL USERS
router.get("/users", async (req, res) => {

  try {

    const users = await User.find().select("-password");

    res.json(users);

  } catch (err) {

    res.status(500).json({ error: err.message });

  }

});

module.exports = router;