// app.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const associations = require('./models/associations');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products'); // Import the products route file
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/order'); // Import the orders route file
const userRoutes = require('./routes/user');

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes); // Use the products routes
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes); // Use the orders route
app.use('/api/users', userRoutes);

// Database synchronization
sequelize.sync({ force: false }).then(() => {
    console.log('Database synced');
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})