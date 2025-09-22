// controllers/cartController.js
const { validationResult } = require('express-validator');
const Cart = require('../models/Cart');
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');

// Get the user's cart
exports.getCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({
            where: { userId: req.user.id },
            include: [{
                model: CartItem,
                include: [Product]
            }]
        });

        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        res.json(cart);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};

// Add a product to the cart
exports.addToCart = async (req, res) => {
    const { productId, quantity = 1 } = req.body;

    try {
        const product = await Product.findByPk(productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }

        if (product.stock < quantity) {
            return res.status(400).json({ message: 'Insufficient product stock' });
        }

        const [cart] = await Cart.findOrCreate({
            where: { userId: req.user.id }
        });

        const cartItem = await CartItem.findOne({
            where: { cartId: cart.id, productId }
        });

        if (cartItem) {
            cartItem.quantity += quantity;
            await cartItem.save();
        } else {
            await CartItem.create({ cartId: cart.id, productId, quantity });
        }

        const updatedCart = await Cart.findByPk(cart.id, {
            include: [{ model: CartItem, include: [Product] }]
        });

        res.status(200).json(updatedCart);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// Update a product's quantity in the cart
exports.updateCartItem = async (req, res) => {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (quantity < 1) {
        return res.status(400).json({ message: 'Quantity must be at least 1' });
    }

    try {
        const cart = await Cart.findOne({ where: { userId: req.user.id } });
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        const cartItem = await CartItem.findOne({ where: { cartId: cart.id, productId } });
        if (!cartItem) {
            return res.status(404).json({ message: 'Product not in cart' });
        }

        const product = await Product.findByPk(productId);
        if (product.stock < quantity) {
            return res.status(400).json({ message: 'Insufficient product stock' });
        }

        cartItem.quantity = quantity;
        await cartItem.save();

        res.status(200).json(cartItem);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// Remove a product from the cart
exports.removeFromCart = async (req, res) => {
    const { productId } = req.params;

    try {
        const cart = await Cart.findOne({ where: { userId: req.user.id } });
        if (!cart) {
            return res.status(404).json({ message: 'Cart not found' });
        }

        const cartItem = await CartItem.findOne({ where: { cartId: cart.id, productId } });
        if (!cartItem) {
            return res.status(404).json({ message: 'Product not in cart' });
        }

        await cartItem.destroy();
        res.status(200).json({ message: 'Product removed from cart' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};