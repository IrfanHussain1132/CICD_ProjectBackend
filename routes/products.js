// routes/products.js
const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const productController = require('../controllers/productController');
const { protect, admin } = require('../middleware/auth');

// @route   GET /api/products
// @desc    Fetch all products with optional filters and pagination
// @access  Public
router.get('/', productController.getAllProducts);

// @route   GET /api/products/:id
// @desc    Fetch a single product by ID
// @access  Public
router.get('/:id', productController.getProductById);

// @route   POST /api/products
// @desc    Add a new product (Admin only)
// @access  Private (Admin)
router.post('/', protect, admin, [
    body('name').notEmpty().withMessage('Name is required'),
    body('category').notEmpty().withMessage('Category is required'),
    body('description').notEmpty().withMessage('Description is required'),
    body('price').isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
    body('stock').isInt({ gt: -1 }).withMessage('Stock must be a non-negative integer'),
], productController.createProduct);

// @route   PUT /api/products/:id
// @desc    Update a product (Admin only)
// @access  Private (Admin)
router.put('/:id', protect, admin, [
    body('name').optional().notEmpty().withMessage('Name cannot be empty'),
    body('category').optional().notEmpty().withMessage('Category cannot be empty'),
    body('description').optional().notEmpty().withMessage('Description cannot be empty'),
    body('price').optional().isFloat({ gt: 0 }).withMessage('Price must be a positive number'),
    body('stock').optional().isInt({ gt: -1 }).withMessage('Stock must be a non-negative integer'),
], productController.updateProduct);

// @route   DELETE /api/products/:id
// @desc    Delete a product (Admin only)
// @access  Private (Admin)
router.delete('/:id', protect, admin, productController.deleteProduct);

module.exports = router;