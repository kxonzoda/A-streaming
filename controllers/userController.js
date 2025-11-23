const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// Barcha foydalanuvchilar ro'yxatini olish (admin uchun)
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find({}).select('-password'); // passwordni chiqarma
  res.json(users);
});

// ID bo‘yicha foydalanuvchini olish
const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (user) {
    res.json(user);
  } else {
    res.status(404);
    throw new Error('Foydalanuvchi topilmadi');
  }
});

// Foydalanuvchini yangilash (admin uchun)
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    user.name = req.body.name || user.name;
    user.username = req.body.username || user.username;
    user.email = req.body.email || user.email;
    user.phone = req.body.phone || user.phone;
    user.isPremium = req.body.isPremium !== undefined ? req.body.isPremium : user.isPremium;
    user.isAdmin = req.body.isAdmin !== undefined ? req.body.isAdmin : user.isAdmin;

    const updatedUser = await user.save();
    res.json(updatedUser);
  } else {
    res.status(404);
    throw new Error('Foydalanuvchi topilmadi');
  }
});

// Foydalanuvchini o‘chirish (admin uchun)
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id); // findByIdAndDelete ishlatildi
  if (user) {
    res.json({ message: 'Foydalanuvchi o‘chirildi' });
  } else {
    res.status(404);
    throw new Error('Foydalanuvchi topilmadi');
  }
});

module.exports = {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
};
