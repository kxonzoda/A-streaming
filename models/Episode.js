const mongoose = require('mongoose');

const episodeSchema = new mongoose.Schema({
  anime: { type: mongoose.Schema.Types.ObjectId, ref: 'Anime', required: true },
  title: { type: String, required: true },
  episodeNumber: { type: Number, required: true },
  videoUrl: { type: String, required: true },
}, { timestamps: true });

const Episode = mongoose.model('Episode', episodeSchema);

module.exports = Episode;
