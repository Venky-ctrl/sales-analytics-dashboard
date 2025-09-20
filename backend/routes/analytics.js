const express = require('express');
const router = express.Router();
const analyticsController = require('../controllers/analyticsController');

// Dashboard route
router.get('/dashboard', analyticsController.getDashboardData);

// Trends route
router.get('/trends', analyticsController.getSalesTrends);

module.exports = router;