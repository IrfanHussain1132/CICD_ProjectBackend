// routes/user.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { protect, admin } = require('../middleware/auth');

// @route   GET /api/users
// @desc    Get all users
// @access  Private (Admin)
router.get('/', protect, admin, userController.getAllUsers);

// @route   GET /api/users/:id
// @desc    Get a user by ID
// @access  Private (Admin)
router.get('/:id', protect, admin, userController.getUserById);

// @route   DELETE /api/users/:id
// @desc    Delete a user
// @access  Private (Admin)
router.delete('/:id', protect, admin, userController.deleteUser);

module.exports = router;