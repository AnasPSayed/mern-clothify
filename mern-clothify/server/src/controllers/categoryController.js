
const Category = require('../models/Category');

exports.list = async (req, res) => {
  const items = await Category.find().sort({ name: 1 });
  res.json(items);
};

exports.create = async (req, res) => {
  const { name, slug } = req.body;
  const exists = await Category.findOne({ $or: [{ name }, { slug }] });
  if (exists) return res.status(400).json({ message: 'Category already exists' });
  const cat = await Category.create({ name, slug });
  res.status(201).json(cat);
};

exports.update = async (req, res) => {
  const cat = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!cat) return res.status(404).json({ message: 'Category not found' });
  res.json(cat);
};

exports.remove = async (req, res) => {
  const cat = await Category.findByIdAndDelete(req.params.id);
  if (!cat) return res.status(404).json({ message: 'Category not found' });
  res.json({ success: true });
};
