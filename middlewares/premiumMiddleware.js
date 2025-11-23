const checkPremium = (req, res, next) => {
  if (req.user && req.user.isPremium) {
    next();
  } else {
    res.status(403).json({ message: 'Faqat premium foydalanuvchilar uchun' });
  }
};

module.exports = { checkPremium };
