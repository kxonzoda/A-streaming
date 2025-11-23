const User = require('../models/User');

// Premium holatini yangilash
const updatePremiumStatus = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: 'Foydalanuvchi topilmadi' });
    }

    user.isPremium = true;
    user.premiumExpiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 kun
    user.premiumPayment = {
      amount: 50000,
      method: 'click',
      paidAt: new Date(),
    };

    await user.save();

    res.json({
      message: 'Premium faollashtirildi',
      isPremium: user.isPremium,
      premiumExpiresAt: user.premiumExpiresAt,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  updatePremiumStatus,
};
