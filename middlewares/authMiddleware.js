const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      return next(); // ✅ bu yerda qaytamiz
    } catch (error) {
      return res.status(401).json({ message: 'Token noto‘g‘ri yoki muddati tugagan' });
    }
  }

  // ⚠️ bu qism faqat token mavjud bo‘lmasa ishlashi kerak
  return res.status(401).json({ message: 'Token topilmadi, avtorizatsiya kerak' });
};

const checkPremium = (req, res, next) => {
  if (req.user && req.user.isPremium) {
    next();
  } else {
    res.status(403).json({ message: 'Faqat premium foydalanuvchilar uchun' });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.isAdmin) {
    next();
  } else {
    res.status(403).json({ message: 'Faqat adminlar uchun ruxsat berilgan' });
  }
};

module.exports = { protect, checkPremium, admin };
