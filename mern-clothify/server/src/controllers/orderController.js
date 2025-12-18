
const Order = require('../models/Order');
const Product = require('../models/Product');
const stripe = require('stripe')(process.env.STRIPE_SECRET || '');

exports.place = async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod } = req.body;
  if (!orderItems || orderItems.length === 0) return res.status(400).json({ message: 'No order items' });

  // Calculate totals
  let itemsPrice = 0;
  for (const item of orderItems) {
    const prod = await Product.findById(item.product);
    if (!prod) return res.status(400).json({ message: 'Product not found' });
    itemsPrice += prod.price * item.qty;
    if (prod.stock < item.qty) return res.status(400).json({ message: `Insufficient stock for ${prod.name}` });
    prod.stock -= item.qty;
    await prod.save();
  }
  const shippingPrice = itemsPrice > 500 ? 0 : 50;
  const taxPrice = +(itemsPrice * 0.05).toFixed(2);
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const order = await Order.create({
    user: req.user.id,
    orderItems,
    shippingAddress,
    paymentMethod,
    itemsPrice, shippingPrice, taxPrice, totalPrice,
  });

  res.status(201).json(order);
};

exports.mine = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
};

exports.all = async (req, res) => {
  const orders = await Order.find().populate('user').sort({ createdAt: -1 });
  res.json(orders);
};

exports.updateStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: 'Order not found' });
  const { status } = req.body;
  order.status = status;
  if (status === 'PAID') order.paidAt = new Date();
  if (status === 'DELIVERED') order.deliveredAt = new Date();
  await order.save();
  res.json(order);
};
