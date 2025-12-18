
const Product = require('../models/Product');
const Category = require('../models/Category');

exports.list = async (req, res) => {
  const { q, category, minPrice, maxPrice, sort = 'createdAt', order = 'desc', page = 1, limit = 12, size, color } = req.query;
  const filter = {};
  if (q) filter.$text = { $search: q };
  if (category) filter.category = category;
  if (minPrice || maxPrice) filter.price = { ...(minPrice? { $gte: Number(minPrice) } : {}), ...(maxPrice? { $lte: Number(maxPrice) } : {}) };
  if (size) filter.sizes = size;
  if (color) filter.colors = color;

  const skip = (Number(page) - 1) * Number(limit);
  const total = await Product.countDocuments(filter);
  const items = await Product.find(filter)
    .populate('category')
    .sort({ [sort]: order === 'asc' ? 1 : -1 })
    .skip(skip)
    .limit(Number(limit));
  res.json({ total, page: Number(page), pages: Math.ceil(total/Number(limit)), items });
};

exports.get = async (req, res) => {
  const product = await Product.findById(req.params.id).populate('category');
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

exports.create = async (req, res) => {
  const body = req.body;
  const category = await Category.findById(body.category);
  if (!category) return res.status(400).json({ message: 'Invalid category' });
  const product = await Product.create(body);
  res.status(201).json(product);
};

exports.update = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

exports.remove = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ success: true });
};

exports.review = async (req, res) => {
  const { rating, comment } = req.body;
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  const existing = product.reviews.find(r => r.user?.toString() === req.user.id);
  if (existing) { existing.rating = rating; existing.comment = comment; }
  else { product.reviews.push({ user: req.user.id, rating, comment }); }
  product.rating = product.reviews.length ? (product.reviews.reduce((a,c)=>a+c.rating,0)/product.reviews.length) : 0;
  await product.save();
  res.json(product);
};
