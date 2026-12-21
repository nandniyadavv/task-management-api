
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { getMe } = require("../controllers/authController");

// Get logged-in user's profile
router.get("/me", protect, getMe);

module.exports = router;
