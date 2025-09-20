const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const analyticsRoutes = require('./routes/analytics');

const app = express();

// Connect to database
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/analytics', analyticsRoutes);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Sales Dashboard API is running!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});