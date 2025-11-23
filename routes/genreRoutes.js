// routes/genreRoutes.js

const express = require('express');
const router = express.Router();

const {
  getGenres,
  getGenreById,
  addGenre,
  updateGenre,
  deleteGenre,
} = require('../controllers/genreController');

// 🔸 Barcha janrlar
router.get('/', getGenres);

// 🔸 Yangi janr qo‘shish
router.post('/', addGenre);

// 🔸 Bitta janrni olish
router.get('/:id', getGenreById);

// 🔸 Janrni yangilash
router.put('/:id', updateGenre);

// 🔸 Janrni o‘chirish
router.delete('/:id', deleteGenre);

module.exports = router;
