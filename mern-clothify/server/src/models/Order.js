
const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  name: String,
  image: String,
  qty: { type: Number, required: true },
  price: { type: Number, required: true },
  size: String,
  color: String,
}, { _id: false });

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  orderItems: [orderItemSchema],
  shippingAddress: {
    fullName: String,
    line1: String, line2: String,
    city: String, state: String, country: String, zip: String,
    phone: String
  },
  paymentMethod: { type: String, enum: ['COD', 'Stripe'], default: 'COD' },
  paymentResult: {
    id: String, status: String, update_time: String, email_address: String
  },
  itemsPrice: { type: Number, required: true },
  shippingPrice: { type: Number, default: 0 },
  taxPrice: { type: Number, default: 0 },
  totalPrice: { type: Number, required: true },
  status: { type: String, enum: ['PLACED', 'PAID', 'SHIPPED', 'DELIVERED', 'CANCELLED'], default: 'PLACED' },
  paidAt: Date,
  deliveredAt: Date,
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
