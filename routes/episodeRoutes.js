const express = require('express');
const router = express.Router();
const {
  getEpisodesByAnime,
  getEpisodeById,
  createEpisode,
  updateEpisode,
  deleteEpisode,
} = require('../controllers/episodeController');
const { protect, admin } = require('../middlewares/authMiddleware');

// Anime bo'yicha epizodlarni olish
router.get('/anime/:animeId', getEpisodesByAnime);

// Epizodni ID bo'yicha olish
router.get('/:id', getEpisodeById);

// Yangi epizod yaratish (faqat admin)
router.post('/', protect, admin, createEpisode);

// Epizodni yangilash (faqat admin)
router.put('/:id', protect, admin, updateEpisode);

// Epizodni o'chirish (faqat admin)
router.delete('/:id', protect, admin, deleteEpisode);

module.exports = router;
