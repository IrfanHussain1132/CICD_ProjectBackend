const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('Order', {
    status: {
        type: DataTypes.ENUM('pending', 'shipped', 'delivered'),
        defaultValue: 'pending'
    },
    totalPrice: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
});

module.exports = Order;