// models/Anime.js

const mongoose = require('mongoose');

// 🔸 Ichki Episode schema
const episodeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  episodeNumber: { type: Number, required: true },
  videoUrl: { type: String, required: true },
}, { _id: true }); // _id avtomatik qo‘shiladi

// 🔹 Asosiy Anime schema
const animeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  year: { type: String, required: true },
  description: { type: String },
  genres: [{ type: mongoose.Schema.Types.ObjectId, ref: "Genre" }],
  isPremium: { type: Boolean, default: false },
  rating:{type:Number, required:true},
  imageUrl: { type: String },
  releaseDate: { type: Date },
  status: {
    type: String,
    enum: ['ongoing', 'tugallangan', 'treyler', 'mashhur', 'film', 'premyera'],
    default: 'ongoing', 
  },
  episodes: [episodeSchema], // ✅ Epizodlar shu yerda embedded bo'ladi
}, { timestamps: true });

const Anime = mongoose.model('Anime', animeSchema);
module.exports = Anime;
