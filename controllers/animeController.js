  const asyncHandler = require('express-async-handler');
  const Anime = require('../models/Anime');
  const Genre = require('../models/Genre');

  // 🔹 Barcha animelarni olish
  const getAllAnime = asyncHandler(async (req, res) => {
    const { genre } = req.query;

    const filter = {};
    if (genre) {
      filter.genres = genre; // genre _id bo‘ladi
    }

    const animeList = await Anime.find(filter).populate("genres");
    res.json(animeList);
  });

  // 🔹 Bitta anime olish
  const getAnimeById = asyncHandler(async (req, res) => {
    const anime = await Anime.findById(req.params.id).populate('genres');
    if (!anime) {
      res.status(404);
      throw new Error('Anime topilmadi');
    }
    res.json(anime);
  });

  // 🔹 Yangi anime yaratish
  const createAnime = asyncHandler(async (req, res) => {
    const {
      title,
      year,
      description,
      genres,
      isPremium,
      imageUrl,
      releaseDate,
      status,
      episodes,
      rating,
    } = req.body;

    if (!title || !year || !imageUrl || rating === undefined) {
      res.status(400);
      throw new Error("Title, year, imageUrl va rating majburiy");
    }

    // Genrelarni tekshirish va yaratish
    const genreIds = [];
    if (Array.isArray(genres)) {
      for (const name of genres) {
        let genre = await Genre.findOne({ name });
        if (!genre) {
          genre = await Genre.create({ name });
        }
        genreIds.push(genre._id);
      }
    }

    const newAnime = new Anime({
      title,
      year: Number(year),
      description,
      genres: genreIds,
      isPremium: Boolean(isPremium),
      imageUrl,
      releaseDate: releaseDate ? new Date(releaseDate) : undefined,
      status: status || "ongoing",
      episodes: Array.isArray(episodes) ? episodes : [],
      rating: Number(rating),
    });

    const savedAnime = await newAnime.save();

    // ✅ Yangi anime ID sini genre.animes arrayiga qo‘shish
    if (genreIds.length > 0) {
      await Genre.updateMany(
        { _id: { $in: genreIds } },
        { $addToSet: { animes: savedAnime._id } }
      );
    }

    res.status(201).json(savedAnime);
  });


  // 🔹 Anime yangilash
  const updateAnime = asyncHandler(async (req, res) => {
    const {
      title,
      year,
      description,
      genres,
      isPremium,
      imageUrl,
      releaseDate,
      status,
      episodes,
      rating,
    } = req.body;

    const anime = await Anime.findById(req.params.id);
    if (!anime) {
      res.status(404);
      throw new Error("Anime topilmadi");
    }

    // 🔁 Yangi genreId larni to‘plash
    const genreIds = [];
    if (Array.isArray(genres)) {
      for (const genreName of genres) {
        let genre = await Genre.findOne({ name: genreName });
        if (!genre) {
          genre = await Genre.create({ name: genreName });
        }
        genreIds.push(genre._id);
      }

      // 🔁 Eski genre hujjatlaridan anime ID ni olib tashlash
      await Genre.updateMany(
        { _id: { $in: anime.genres } },
        { $pull: { animes: anime._id } }
      );

      // 🔁 Yangi genre hujjatlariga anime ID ni qo‘shish
      await Genre.updateMany(
        { _id: { $in: genreIds } },
        { $addToSet: { animes: anime._id } }
      );

      // Yangi genreId larni animega tayinlash
      anime.genres = genreIds;
    } else if (genres !== undefined) {
      console.log("❗️Genres noto‘g‘ri formatda:", genres);
    }

    // Qolgan maydonlarni yangilash
    anime.title = title !== undefined ? title : anime.title;
    anime.year = year !== undefined ? Number(year) : anime.year;
    anime.rating = rating !== undefined ? Number(rating) : anime.rating;
    anime.description = description !== undefined ? description : anime.description;
    anime.isPremium = isPremium !== undefined ? Boolean(isPremium) : anime.isPremium;
    anime.imageUrl = imageUrl !== undefined ? imageUrl : anime.imageUrl;
    anime.releaseDate = releaseDate !== undefined ? new Date(releaseDate) : anime.releaseDate;
    anime.status = status !== undefined ? status : anime.status;

    if (episodes !== undefined) {
      anime.episodes = Array.isArray(episodes) ? episodes : anime.episodes;
    }

    const updatedAnime = await anime.save();
    res.json(updatedAnime);
  });


  // 🔹 Anime o'chirish
  const deleteAnime = asyncHandler(async (req, res) => {
    const anime = await Anime.findById(req.params.id);
    if (!anime) {
      res.status(404);
      throw new Error('Anime topilmadi');
    }

    await Anime.deleteOne({ _id: anime._id });
    res.json({ message: 'Anime o‘chirildi' });
  });

  // 🔹 Qidiruv
  const searchAnime = asyncHandler(async (req, res) => {
    const keyword = req.query.q
      ? { title: { $regex: req.query.q, $options: 'i' } }
      : {};

    const animeList = await Anime.find(keyword).populate('genres');
    res.json(animeList);
  });

  // 🔹 Bitta animedan epizodni olish
  const getEpisodeFromAnime = asyncHandler(async (req, res) => {
    const { animeId, episodeId } = req.params;
    const anime = await Anime.findById(animeId);
    if (!anime) {
      res.status(404);
      throw new Error("Anime topilmadi");
    }

    const episode = anime.episodes.find(
      (ep) => ep._id.toString() === episodeId
    );

    if (!episode) {
      res.status(404);
      throw new Error("Epizod topilmadi");
    }

    res.json(episode);
  });

  module.exports = {
    getAllAnime,
    getAnimeById,
    createAnime,
    updateAnime,
    deleteAnime,
    searchAnime,
    getEpisodeFromAnime,
  };
