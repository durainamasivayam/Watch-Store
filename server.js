const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// ✅ Serve images folder
app.use('/images', express.static(path.join(__dirname, 'images')));

// Routes
const productRoutes = require('./routes/products');
app.use('/api/products', productRoutes);

// Test route
app.get('/', (req, res) => {
    res.send('API Running...');
});

// Start server
app.listen(5000, () => {
    console.log('Server running on http://localhost:5000');
});