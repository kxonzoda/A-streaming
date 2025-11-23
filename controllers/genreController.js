// controllers/genreController.js

const asyncHandler = require('express-async-handler');
const Genre = require('../models/Genre');
const Anime = require('../models/Anime');

// 🔹 Barcha janrlarni olish (anime nomlari bilan)
const getGenres = asyncHandler(async (req, res) => {
  const genres = await Genre.find({}).populate('animes', 'title');
  res.json(genres);
});

// 🔹 Bitta janrni ID bo‘yicha olish (anime barcha maydonlari bilan)
const getGenreById  = asyncHandler(async (req, res) => {
  const genre = await Genre.findById(req.params.id).populate('animes', 'title imageUrl rating status');
  
  if (!genre) {
    res.status(404);
    throw new Error('Janr topilmadi');
  }

  res.json(genre);
});

// 🔹 Yangi janr qo‘shish
const addGenre = asyncHandler(async (req, res) => {
  const { name, animes } = req.body;
  if (!name) {
    res.status(400);
    throw new Error('Janr nomi kiritilishi kerak');
  }

  const genreExists = await Genre.findOne({ name });
  if (genreExists) {
    res.status(400);
    throw new Error('Bu janr allaqachon mavjud');
  }

  const genre = new Genre({ name, animes });
  const createdGenre = await genre.save();

  if (Array.isArray(animes) && animes.length > 0) {
    await Anime.updateMany(
      { _id: { $in: animes } },
      { $addToSet: { genres: createdGenre._id } }
    );
  }

  const populatedGenre = await Genre.findById(createdGenre._id).populate('animes', 'title');
  res.status(201).json(populatedGenre);
});

// 🔹 Janrni yangilash
const updateGenre = asyncHandler(async (req, res) => {
  const { name, animes } = req.body;
  const genre = await Genre.findById(req.params.id);

  if (!genre) {
    res.status(404);
    throw new Error('Janr topilmadi');
  }

  genre.name = name || genre.name;
  genre.animes = animes || [];
  await genre.save();

  await Anime.updateMany(
    { genres: genre._id },
    { $pull: { genres: genre._id } }
  );

  if (Array.isArray(animes)) {
    await Anime.updateMany(
      { _id: { $in: animes } },
      { $addToSet: { genres: genre._id } }
    );
  }

  const updatedGenre = await Genre.findById(genre._id).populate('animes', 'title', 'image', 'rating');
  res.json(updatedGenre);
});

// 🔹 Janrni o‘chirish
const deleteGenre = asyncHandler(async (req, res) => {
  const genre = await Genre.findByIdAndDelete(req.params.id);

  if (!genre) {
    res.status(404);
    throw new Error('Janr topilmadi');
  }

  await Anime.updateMany(
    { genres: genre._id },
    { $pull: { genres: genre._id } }
  );

  res.json({ message: 'Janr o‘chirildi' });
});

module.exports = {
  getGenres,
  getGenreById,
  addGenre,
  updateGenre,
  deleteGenre,
};
