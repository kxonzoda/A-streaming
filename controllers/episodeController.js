const asyncHandler = require("express-async-handler");
const Episode = require("../models/Episode");
const Anime = require("../models/Anime");

// POST /api/episode
const createEpisode = asyncHandler(async (req, res) => {
  const { title, episodeNumber, videoUrl, anime } = req.body;

  if (!title || !episodeNumber || !videoUrl || !anime) {
    res.status(400);
    throw new Error("Barcha maydonlar to‘ldirilishi shart");
  }

  const newEpisode = await Episode.create({ title, episodeNumber, videoUrl, anime });

  // 🔥 Anime modeliga epizodni qo‘shish
  await Anime.findByIdAndUpdate(anime, {
    $push: { episodes: newEpisode._id },
  });

  res.status(201).json(newEpisode);
});






// Anime bo'yicha epizodlarni olish (route /anime/:animeId uchun)
const getEpisodesByAnime = asyncHandler(async (req, res) => {
  const animeId = req.params.animeId;
  const episodes = await Episode.find({ anime: animeId }).populate('anime');
  res.json(episodes);
});

// Bitta epizodni olish
const getEpisodeById = asyncHandler(async (req, res) => {
  const episode = await Episode.findById(req.params.id).populate('anime');
  if (episode) {
    res.json(episode);
  } else {
    res.status(404);
    throw new Error('Epizod topilmadi');
  }
});

// Yangi epizod yaratish
// Epizodni yangilash
const updateEpisode = asyncHandler(async (req, res) => {
  const episode = await Episode.findById(req.params.id);

  if (episode) {
    episode.title = req.body.title || episode.title;
    episode.episodeNumber = req.body.episodeNumber || episode.episodeNumber;
    episode.videoUrl = req.body.videoUrl || episode.videoUrl;

    const updatedEpisode = await episode.save();
    res.json(updatedEpisode);
  } else {
    res.status(404);
    throw new Error('Epizod topilmadi');
  }
});

// Epizodni o'chirish
const deleteEpisode = asyncHandler(async (req, res) => {
  const episode = await Episode.findById(req.params.id);

  if (episode) {
    await episode.remove();
    res.json({ message: 'Epizod o\'chirildi' });
  } else {
    res.status(404);
    throw new Error('Epizod topilmadi');
  }
});

module.exports = {
  getEpisodesByAnime,
  getEpisodeById,
  createEpisode,
  updateEpisode,
  deleteEpisode,
};
