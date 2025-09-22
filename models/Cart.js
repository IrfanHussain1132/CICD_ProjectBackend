const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const User = require('./User');
const CartItem = require('./CartItem');

const Cart = sequelize.define('Cart', {
    totalPrice: {
        type: DataTypes.FLOAT,
        defaultValue: 0
    },
});




module.exports = Cart;