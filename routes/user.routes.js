const express = require('express');
const router = express.Router();
const {
  register,
  login,
  countUsers,
  getUser,
  getAllUsers,
  updateUser,
  updateUserPassword,
  deleteUser,
} = require('../controllers/user.controller');
const { authenticate } = require('../middlewares/auth.middleware');


// Register user
router.post('/register', register);

// Login user (username/email/phone + password)
router.post('/login', login);

// Count users with role = 'user' (protected)
router.get('/count', authenticate, countUsers);

// Get all users (protected)
router.get('/',authenticate, getAllUsers);

// Get single user by ID (protected)
router.get('/:id', authenticate, getUser);

// Update user info except password (protected)
router.put('/:id', authenticate, updateUser);

// Update user password only (protected)
router.put('/:id/password', authenticate, updateUserPassword);

// Delete user (protected)
router.delete('/:id', authenticate, deleteUser);

module.exports = router;
