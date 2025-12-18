
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Category = require('../models/Category');
const Product = require('../models/Product');

async function run() {
  await connectDB(process.env.MONGO_URI);
  console.log('Seeding...');
  await Promise.all([
    User.deleteMany({}), Category.deleteMany({}), Product.deleteMany({})
  ]);
  const admin = await User.create({ name: 'Admin', email: 'admin@clothify.com', password: 'Admin@123', role: 'admin' });
  const catMen = await Category.create({ name: 'Men', slug: 'men' });
  const catWomen = await Category.create({ name: 'Women', slug: 'women' });
  const catKids = await Category.create({ name: 'Kids', slug: 'kids' });

  const products = [
    { name: 'Classic Tee', sku: 'TEE-M-001', description: '100% cotton tee', images: ['tee.jpg'], category: catMen._id, price: 499, sizes: ['S','M','L','XL'], colors: ['Black','White'], stock: 100 },
    { name: 'Midi Dress', sku: 'DRS-W-001', description: 'Summer midi dress', images: ['dress.jpg'], category: catWomen._id, price: 1999, sizes: ['XS','S','M','L'], colors: ['Red','Blue'], stock: 40 },
    { name: 'Kids Hoodie', sku: 'HD-K-001', description: 'Warm hoodie', images: ['hoodie.jpg'], category: catKids._id, price: 1299, sizes: ['2','4','6','8'], colors: ['Yellow','Green'], stock: 60 },
  ];
  await Product.insertMany(products);
  console.log('Done. Admin login: admin@clothify.com / Admin@123');
  mongoose.connection.close();
}

run().catch(err => { console.error(err); process.exit(1); });
