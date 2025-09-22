// routes/cart.js
const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { protect } = require('../middleware/auth');

// Get the logged-in user's cart
router.get('/', protect, cartController.getCart);

// Add a product to the cart
router.post('/', protect, cartController.addToCart);

// Update a product's quantity in the cart
router.put('/:productId', protect, cartController.updateCartItem);

// Remove a product from the cart
router.delete('/:productId', protect, cartController.removeFromCart);

module.exports = router;