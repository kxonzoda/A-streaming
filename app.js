const express = require('express');
const cors = require('cors');
const morgan = require('morgan'); // HTTP so'rovlarni loglash uchun (ixtiyoriy)
const dotenv = require('dotenv');
const { errorHandler, notFound } = require('./middlewares/errorMiddleware');

dotenv.config();

const app = express();

// Middleware
app.use(cors());            // CORS ruxsat berish
app.use(express.json());    // JSON formatdagi so'rov tanasini o'qish
app.use(morgan('dev'));     // So'rovlarni konsolga loglash

// Routers
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const userRoutes = require('./routes/userRoutes');
const animeRoutes = require('./routes/animeRoutes');
const episodeRoutes = require('./routes/episodeRoutes');
const commentRoutes = require('./routes/commentRoutes');
const genreRoutes = require('./routes/genreRoutes');
const likeRoutes = require('./routes/likeRoutes');
const PremimRoutes = require('./routes/PremimRoutes')

// Yo'naltirishlar (Endpoints)
app.use('/api/auth', authRoutes);       // Foydalanuvchi avtorizatsiyasi va ro'yxatdan o'tish
app.use('/api/admin', adminRoutes);     // Admin uchun maxsus yo'nalishlar (faqat adminlarga)
app.use('/api/users', userRoutes);      // Foydalanuvchilarni boshqarish (profil, ro'yxat va boshqalar)
app.use('/api/anime', animeRoutes);     // Anime CRUD va ro'yxat
app.use('/api/episodes', episodeRoutes); // Episode CRUD
app.use('/api/comments', commentRoutes); // Izohlar
app.use('/api/genres', genreRoutes);    // Janrlar
app.use('/api/likes', likeRoutes);      // Like/Sevimlilar
app.use('api/premium', PremimRoutes);

// 404 - sahifa topilmadi middleware
app.use(notFound);

// Xatoliklarni umumiy tutish middleware
app.use(errorHandler);

module.exports = app;
