const express = require("express");
const router = express.Router();
const { protect } = require("../middlewares/authMiddleware");
const { updatePremiumStatus } = require("../controllers/premiumController");

router.post("/update", protect, updatePremiumStatus);

module.exports = router;
