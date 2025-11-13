const express = require("express");
const { registerUser, loginUser } = require("../controllers/userController");
const router = express.Router();

// Register users (donor, donee)
router.post("/register", registerUser);

// Login users (role-based)
router.post("/login", loginUser);

module.exports = router;
