const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB ulanish hosil qilindi');
  } catch (err) {
    console.error('❌ MongoDB ulanish xatosi:', err.message);
    process.exit(1);
  }
};

const createAdmin = async () => {
  await connectDB();

  const adminData = {
    name: 'Kiyota',
    username: 'Mastermind',
    email: 'bekzodkarimovdevs000@gmail.com',
    phone: '+998773772137',
    password: 'anime123', // hash save hook orqali ishlaydi
    isAdmin: true,
    isPremium: true,
    premiumExpiresAt: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 1 oy
  };

  const adminExists = await User.findOne({ email: adminData.email });

  if (adminExists) {
    console.log('⚠️ Admin allaqachon mavjud');
    process.exit();
  }

  const admin = new User(adminData);
  await admin.save();

  console.log('✅ Admin foydalanuvchi yaratildi');
  process.exit();
};

createAdmin();
