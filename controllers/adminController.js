const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Anime = require('../models/Anime');
const Genre = require('../models/Genre');
const Like = require('../models/Like');
const Comment = require("../models/Comment")

// 1️⃣ Bosh statistikalar
const getAdminStats = asyncHandler(async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalAnime = await Anime.countDocuments();
  const totalEpisodes = await Anime.aggregate([
    { $project: { episodesCount: { $size: '$episodes' } } },
    { $group: { _id: null, total: { $sum: '$episodesCount' } } },
  ]);
  const totalLikes = await Like.countDocuments();
  const totalComments = await Comment.countDocuments

  res.json({
    totalUsers,
    totalAnime,
    totalEpisodes: totalEpisodes[0]?.total || 0,
    totalLikes,
    totalComments
  });
});

// 2️⃣ Har kunlik yangi foydalanuvchilar statistikasi (oxirgi 7 kun)
const getDailyUsers = asyncHandler(async (req, res) => {
  const last7Days = new Date();
  last7Days.setDate(last7Days.getDate() - 6);

  const dailyStats = await User.aggregate([
    {
      $match: {
        createdAt: { $gte: last7Days },
      },
    },
    {
      $group: {
        _id: {  
          $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
        },
        count: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  // To ensure all 7 days are returned (even with 0)
  const result = [];
  for (let i = 0; i < 7; i++) {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    const dateString = date.toISOString().slice(0, 10);
    const found = dailyStats.find((d) => d._id === dateString);
    result.push({ date: dateString, count: found ? found.count : 0 });
  }

  res.json(result);
});

// 3️⃣ Janr bo‘yicha taqsimot
const getGenreDistribution = asyncHandler(async (req, res) => {
  const genreStats = await Genre.aggregate([
    {
      $project: {
        name: 1,
        animeCount: { $size: '$animes' },
      },
    },
    { $sort: { animeCount: -1 } },
  ]);
  res.json(genreStats);
});

// 4️⃣ Eng ko‘p like olingan top 10 anime
const getTopLikedAnime = asyncHandler(async (req, res) => {
  const topAnime = await Anime.aggregate([
    {
      $lookup: {
        from: 'likes',
        localField: '_id',
        foreignField: 'anime',
        as: 'likes',
      },
    },
    {
      $project: {
        title: 1,
        imageUrl: 1,
        likeCount: { $size: '$likes' },
      },
    },
    { $sort: { likeCount: -1 } },
    { $limit: 10 },
  ]);

  res.json(topAnime);
});

// 5️⃣ So‘nggi qo‘shilgan 10 anime
const getRecentAnime = asyncHandler(async (req, res) => {
  const recent = await Anime.find({})
    .sort({ createdAt: -1 })
    .limit(10)
    .select('title imageUrl createdAt');

  res.json(recent);
});

// 6️⃣ Premium foydalanuvchilar ulushi
const getPremiumRatio = asyncHandler(async (req, res) => {
  const total = await User.countDocuments();
  const premium = await User.countDocuments({ isPremium: true });

  const ratio = total > 0 ? (premium / total) * 100 : 0;

  res.json({
    totalUsers: total,
    premiumUsers: premium,
    premiumRatio: ratio.toFixed(2),
  });
});

module.exports = {
  getAdminStats,
  getDailyUsers,
  getGenreDistribution,
  getTopLikedAnime,
  getRecentAnime,
  getPremiumRatio,
};
