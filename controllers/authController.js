const asyncHandler = require('express-async-handler');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Token yaratish funksiyasi
const generateToken = (id, isAdmin) => {
  return jwt.sign({ id, isAdmin }, process.env.JWT_SECRET, {
    expiresIn: '30d',
  });
};

// Ro'yxatdan o'tish
const registerUser = asyncHandler(async (req, res) => {
  const { name, username, email, password, phone } = req.body;

  if (!name || !username || !email || !password || !phone) {
    res.status(400);
    throw new Error('Barcha maydonlar to‘ldirilishi shart');
  }

  const emailExists = await User.findOne({ email });
  if (emailExists) {
    res.status(400);
    throw new Error('Bu email bilan foydalanuvchi allaqachon mavjud');
  }

  const usernameExists = await User.findOne({ username });
  if (usernameExists) {
    res.status(400);
    throw new Error('Bu username allaqachon band');
  }

  const user = await User.create({
    name,
    username,
    email,
    password, // Modelda pre-save orqali hash qilinadi
    phone,
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      isPremium: user.isPremium,
      isAdmin: user.isAdmin,
      token: generateToken(user._id, user.isAdmin),
    });
  } else {
    res.status(400);
    throw new Error('Foydalanuvchi yaratishda xatolik yuz berdi');
  }
});

// Login qilish
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400);
    throw new Error('Email va parol kiritilishi shart');
  }

  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      isPremium: user.isPremium,
      isAdmin: user.isAdmin,
      token: generateToken(user._id, user.isAdmin),
    });
  } else {
    res.status(401);
    throw new Error('Email yoki parol noto‘g‘ri');
  }
});

// Foydalanuvchi profilini olish (token orqali)
const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');

  if (user) {
    res.json(user);
  } else {
    res.status(404);
    throw new Error('Foydalanuvchi topilmadi');
  }
});

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
};
