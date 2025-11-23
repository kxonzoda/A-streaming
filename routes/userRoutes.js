const express = require('express');
const router = express.Router();
const {
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require('../controllers/userController');
const { protect, admin } = require('../middlewares/authMiddleware'); // misol uchun autentifikatsiya

router.route('/').get(protect, admin, getUsers); // faqat admin
router.route('/:id').get(protect, admin, getUserById);
router.route('/:id').put(protect, admin, updateUser);
router.route('/:id').delete(protect, admin, deleteUser);

module.exports = router;
