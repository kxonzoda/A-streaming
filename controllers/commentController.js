const asyncHandler = require('express-async-handler');
const Comment = require('../models/Comment');

// Anime bo'yicha kommentlarni olish
const getCommentsByAnime = asyncHandler(async (req, res) => {
  const animeId = req.params.animeId;
  let filter = {};
  if (animeId) filter.anime = animeId;

  const comments = await Comment.find(filter)
    .populate('user', 'name')
    .populate('anime', 'title');
  res.json(comments);
});

const getAllComments = asyncHandler(async (req, res) => {
  const comments = await Comment.find({})
    .populate("user", "name")
    .populate("anime", "title");
  res.json(comments);
});

// Komment qo'shish
const addComment = asyncHandler(async (req, res) => {
  const { anime, text } = req.body;

  if (!text || !anime) {
    res.status(400);
    throw new Error('Komment uchun matn va anime id talab qilinadi');
  }

  const comment = new Comment({
    user: req.user._id,
    anime,
    text,
  });

  const createdComment = await comment.save();
  res.status(201).json(createdComment);
});

// Komment o'chirish (faqat o'z kommentini o'chirishi mumkin)
const deleteComment = asyncHandler(async (req, res) => {
  const comment = await Comment.findById(req.params.id);

  if (!comment) {
    res.status(404);
    throw new Error('Komment topilmadi');
  }

  if (comment.user.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Bu kommentni o\'chirish uchun ruxsat yo\'q');
  }

  await comment.remove();
  res.json({ message: 'Komment o\'chirildi' });
});

module.exports = {
  getCommentsByAnime,
  addComment,
  deleteComment,
  getAllComments
};
