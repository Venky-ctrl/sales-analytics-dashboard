const mongoose = require('mongoose');
const Customer = require('../models/Customer');
const Product = require('../models/Product');
const Sales = require('../models/Sales');
require('dotenv').config();

// Simple connection with better error handling
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.log('Connection failed:', error);
    process.exit(1);
  }
}

// Rest of your seedData.js code remains the same...
const customers = [
  { name: 'John Doe', email: 'john@email.com', region: 'North', type: 'Individual' },
  { name: 'Jane Smith', email: 'jane@email.com', region: 'South', type: 'Business' },
  { name: 'Mike Johnson', email:'mike@email.com', region: 'East', type: 'Individual' },
  { name: 'Sarah Wilson', email: 'sarah@email.com', region: 'West', type: 'Business' },
  { name: 'David Brown', email: 'david@email.com', region: 'Central', type: 'Individual' }
];

const products = [
  { name: 'Laptop', category: 'Electronics', price: 999 },
  { name: 'T-Shirt', category: 'Clothing', price: 25 },
  { name: 'Book', category: 'Books', price: 15 },
  { name: 'Chair', category: 'Home', price: 89 },
  { name: 'Football', category: 'Sports', price: 30 }
];

function getRandomDate() {
  const start = new Date(2022, 0, 1);
  const end = new Date();
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

async function seedDatabase() {
  try {
    await connectDB();
    console.log('Seeding database...');
    
    await Customer.deleteMany({});
    await Product.deleteMany({});
    await Sales.deleteMany({});
    
    const insertedCustomers = await Customer.insertMany(customers);
    const insertedProducts = await Product.insertMany(products);
    
    console.log('Added customers and products');
    
    const salesData = [];
    for (let i = 0; i < 100; i++) {
      const customer = insertedCustomers[Math.floor(Math.random() * insertedCustomers.length)];
      const product = insertedProducts[Math.floor(Math.random() * insertedProducts.length)];
      const quantity = Math.floor(Math.random() * 3) + 1;
      
      salesData.push({
        customerId: customer._id,
        productId: product._id,
        quantity: quantity,
        price: product.price,
        totalAmount: product.price * quantity,
        saleDate: getRandomDate(),
        region: customer.region,
        category: product.category
      });
    }
    
    await Sales.insertMany(salesData);
    console.log('Added 100 sales records');
    console.log('Database seeded successfully!');
    process.exit(0);
    
  } catch (error) {
    console.log('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();