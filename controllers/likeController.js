const asyncHandler = require('express-async-handler');
const Like = require('../models/Like');
const User = require('../models/User'); // kerakli qism qo‘shiladi

// Like qo‘shish
const addLike = asyncHandler(async (req, res) => {
  const { animeId } = req.body;

  if (!animeId) {
    res.status(400);
    throw new Error("animeId kerak");
  }

  const alreadyLiked = await Like.findOne({
    user: req.user._id,
    anime: animeId,
  });

  if (alreadyLiked) {
    res.status(400);
    throw new Error("Bu animega allaqachon like bosilgansiz");
  }

  const like = await Like.create({
    user: req.user._id,
    anime: animeId,
  });

  // ✅ User.likedAnime ga push qilish
  await User.findByIdAndUpdate(req.user._id, {
    $addToSet: { likedAnime: animeId },
  });

  res.status(201).json(like);
});

// Like o‘chirish
const removeLike = asyncHandler(async (req, res) => {
  const { animeId } = req.params;

  const like = await Like.findOneAndDelete({
    user: req.user._id,
    anime: animeId,
  });

  if (!like) {
    res.status(404);
    throw new Error("Like topilmadi");
  }

  // 🧹 User.likedAnime dan o‘chirish
  await User.findByIdAndUpdate(req.user._id, {
    $pull: { likedAnime: animeId },
  });

  res.status(200).json({ message: "Like muvaffaqiyatli o‘chirildi" });
});

// Foydalanuvchining barcha like’lari
const getUserLikes = asyncHandler(async (req, res) => {
  const { userId } = req.params;

  if (userId !== req.user._id.toString()) {
    res.status(403);
    throw new Error("Siz faqat o'zingizning like'laringizni ko‘rishingiz mumkin");
  }

  const likes = await Like.find({ user: userId }).populate('anime');
  res.json(likes);
});

module.exports = {
  addLike,
  removeLike,
  getUserLikes,
};
