const express = require('express');
const router = express.Router();
const {
  getUserLikes,
  addLike,
  removeLike,
} = require('../controllers/likeController');
const { protect } = require('../middlewares/authMiddleware');

router.get('/user/:userId', protect, getUserLikes);    // /api/likes/user/:userId
router.post('/', protect, addLike);                    // /api/likes
router.delete('/:animeId', protect, removeLike);       // /api/likes/:animeId

module.exports = router;
