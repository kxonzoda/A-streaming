// commentRoutes.js
const express = require('express');
const router = express.Router();
const {
  getCommentsByAnime,
  addComment,
  deleteComment,
  getAllComments
} = require('../controllers/commentController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/anime/:animeId', getCommentsByAnime);
router.post('/', protect, addComment); // ✅ TUZATILDI
router.delete('/:id', protect, deleteComment);

router.get("/", protect, getAllComments);

module.exports = router;
