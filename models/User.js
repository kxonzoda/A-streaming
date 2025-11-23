const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true, unique: true },
    password: { type: String, required: true },

    isPremium: { type: Boolean, default: false },
    premiumExpiresAt: { type: Date },
    premiumPayment: {
      amount: Number,
      method: String,
      paidAt: Date,
    },

    isAdmin: { type: Boolean, default: false },

    likedAnime: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Anime',
      },
    ],
  },
  { timestamps: true }
);

// Parolni hash qilish
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Parolni tekshirish
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
