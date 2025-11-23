const express = require("express");
const router = express.Router();
const {
  getAdminStats,
  getDailyUsers,
  getGenreDistribution,
  getTopLikedAnime,
  getRecentAnime,
  getPremiumRatio,
} = require("../controllers/adminController");

router.get("/stats", getAdminStats)

// 📊 Bosh statistikalar (umumiy sonlar)
router.get("/summary", getAdminStats);

// 📈 Oxirgi 7 kunlik yangi foydalanuvchilar
router.get("/daily-users", getDailyUsers);

// 🍰 Janrlar bo‘yicha taqsimot
router.get("/genre-distribution", getGenreDistribution);

// ❤️ Top like olingan anime
router.get("/top-liked", getTopLikedAnime);

// 🆕 So‘nggi qo‘shilgan anime
router.get("/recent", getRecentAnime);

// 💎 Premium foydalanuvchilar ulushi
router.get("/premium-ratio", getPremiumRatio);

module.exports = router;
