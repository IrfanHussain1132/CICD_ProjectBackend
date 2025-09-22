// routes/order.js
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const { protect } = require('../middleware/auth');

// Place a new order from the user's cart
router.post('/', protect, orderController.placeOrder);

// Get all orders for the logged-in user
router.get('/', protect, orderController.getOrders);

module.exports = router;