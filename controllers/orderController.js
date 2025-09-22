// controllers/orderController.js
const Order = require('../models/Order');
const OrderItem = require('../models/OrderItem');
const Cart = require('../models/cart');
const CartItem = require('../models/CartItem');
const Product = require('../models/Product');
const sequelize = require('sequelize');

// Place a new order from the user's cart
exports.placeOrder = async (req, res) => {
    const t = await sequelize.transaction();

    try {
        const cart = await Cart.findOne({
            where: { userId: req.user.id },
            include: [{
                model: CartItem,
                include: [Product]
            }],
            transaction: t
        });

        if (!cart || cart.CartItems.length === 0) {
            await t.rollback();
            return res.status(400).json({ message: 'Cannot place an empty order' });
        }

        let totalPrice = 0;
        const orderItems = [];

        // Check stock and build order items
        for (const cartItem of cart.CartItems) {
            const product = cartItem.Product;
            if (product.stock < cartItem.quantity) {
                await t.rollback();
                return res.status(400).json({ message: `Insufficient stock for ${product.name}` });
            }

            orderItems.push({
                productId: product.id,
                quantity: cartItem.quantity,
                price: product.price,
            });

            totalPrice += product.price * cartItem.quantity;

            // Deduct stock from the product
            await product.update({ stock: product.stock - cartItem.quantity }, { transaction: t });
        }

        // Create the new order
        const order = await Order.create({
            userId: req.user.id,
            totalPrice
        }, { transaction: t });

        // Add the order items
        for (const item of orderItems) {
            await OrderItem.create({
                orderId: order.id,
                productId: item.productId,
                quantity: item.quantity,
                price: item.price
            }, { transaction: t });
        }

        // Clear the user's cart
        await CartItem.destroy({
            where: { cartId: cart.id },
            transaction: t
        });

        await t.commit();

        res.status(201).json({ message: 'Order placed successfully', order });

    } catch (err) {
        await t.rollback();
        res.status(500).json({ message: 'Server error', error: err.message });
    }
};

// Get all orders for the logged-in user
exports.getOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({
            where: { userId: req.user.id },
            include: [{
                model: OrderItem,
                include: [Product]
            }],
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
};