const express = require('express');
const router = express.Router();
const {
  getAllAnime,
  getAnimeById,
  createAnime,
  updateAnime,
  deleteAnime,
  searchAnime,
  getEpisodeFromAnime
} = require('../controllers/animeController');
const { protect, admin } = require('../middlewares/authMiddleware');

// Barcha anime olish
router.get('/', getAllAnime);

// Anime qidirish (query orqali)
router.get('/search', searchAnime);

// ID bo'yicha anime olish
router.get('/:id', getAnimeById);

// Yangi anime yaratish (faqat admin)
router.post('/', protect, admin, createAnime);

// Anime ma'lumotlarini yangilash (faqat admin)
router.put('/:id', protect, admin, updateAnime);

// Anime o'chirish (faqat admin)
router.delete('/:id', protect, admin, deleteAnime);

router.get('/:animeId/episodes/:episodeId', getEpisodeFromAnime);


module.exports = router;
