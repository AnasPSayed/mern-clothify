
const Coupon = require('../models/Coupon');

exports.apply = async (req, res) => {
  const { code, total } = req.body;
  const coupon = await Coupon.findOne({ code, active: true });
  if (!coupon) return res.status(404).json({ message: 'Coupon not found' });
  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) return res.status(400).json({ message: 'Coupon expired' });
  const discounted = +(total * (1 - coupon.discountPercent / 100)).toFixed(2);
  res.json({ discounted, discountPercent: coupon.discountPercent });
};

exports.create = async (req, res) => {
  const coupon = await Coupon.create(req.body);
  res.status(201).json(coupon);
};

exports.list = async (req, res) => {
  const coupons = await Coupon.find().sort({ createdAt: -1 });
  res.json(coupons);
};
