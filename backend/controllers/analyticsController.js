const Sales = require('../models/Sales');

// Get dashboard data
exports.getDashboardData = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    if (!startDate || !endDate) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide start date and end date' 
      });
    }
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    // Total revenue
    const totalRevenue = await Sales.aggregate([
      { $match: { saleDate: { $gte: start, $lte: end } } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);
    
    // Total orders
    const totalOrders = await Sales.countDocuments({
      saleDate: { $gte: start, $lte: end }
    });
    
    // Average order value
    const avgOrderValue = totalRevenue.length > 0 ? 
      totalRevenue[0].total / totalOrders : 0;
    
    // Top products
    const topProducts = await Sales.aggregate([
      { $match: { saleDate: { $gte: start, $lte: end } } },
      { $group: { _id: '$productId', totalSales: { $sum: '$quantity' } } },
      { $lookup: { from: 'products', localField: '_id', foreignField: '_id', as: 'product' } },
      { $unwind: '$product' },
      { $project: { name: '$product.name', totalSales: 1 } },
      { $sort: { totalSales: -1 } },
      { $limit: 5 }
    ]);
    
    // Region data
    const regionData = await Sales.aggregate([
      { $match: { saleDate: { $gte: start, $lte: end } } },
      { $group: { _id: '$region', revenue: { $sum: '$totalAmount' } } }
    ]);
    
    // Category data
    const categoryData = await Sales.aggregate([
      { $match: { saleDate: { $gte: start, $lte: end } } },
      { $group: { _id: '$category', revenue: { $sum: '$totalAmount' } } }
    ]);
    
    res.json({
      success: true,
      data: {
        totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].total : 0,
        totalOrders: totalOrders,
        avgOrderValue: Math.round(avgOrderValue * 100) / 100,
        topProducts: topProducts,
        regionData: regionData,
        categoryData: categoryData
      }
    });
    
  } catch (error) {
    console.log('Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get sales trends
exports.getSalesTrends = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    
    if (!startDate || !endDate) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide start date and end date' 
      });
    }
    
    const start = new Date(startDate);
    const end = new Date(endDate);
    
    const trendsData = await Sales.aggregate([
      { $match: { saleDate: { $gte: start, $lte: end } } },
      {
        $group: {
          _id: {
            year: { $year: '$saleDate' },
            month: { $month: '$saleDate' },
            day: { $dayOfMonth: '$saleDate' }
          },
          revenue: { $sum: '$totalAmount' }
        }
      },
      { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
    ]);
    
    // Format data for frontend
    const formattedData = trendsData.map(item => ({
      date: `${item._id.year}-${item._id.month.toString().padStart(2, '0')}-${item._id.day.toString().padStart(2, '0')}`,
      revenue: item.revenue
    }));
    
    res.json({
      success: true,
      data: formattedData
    });
    
  } catch (error) {
    console.log('Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};