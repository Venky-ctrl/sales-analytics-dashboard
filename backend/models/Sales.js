const mongoose = require('mongoose');

const SalesSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  saleDate: { type: Date, required: true },
  region: String,
  category: String
});

module.exports = mongoose.model('Sales', SalesSchema);