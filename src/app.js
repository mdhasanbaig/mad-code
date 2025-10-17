const express = require('express');
const bodyParser = require('body-parser');
const { initDB } = require('./models/db');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
app.use(bodyParser.json());

app.get('/', (req, res) => res.send("🛍️ Welcome to Mad-Code E-commerce API!"));
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

initDB();

module.exports = app;
