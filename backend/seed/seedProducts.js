const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('../config/db');
const Product = require('../models/Product');

dotenv.config();

const products = [
  {
    name: 'Essential Wireless Headphones',
    description: 'Comfortable over-ear headphones with long battery life and clear sound.',
    price: 79.99,
    image: 'https://via.placeholder.com/320x240?text=Headphones',
    stock: 15,
  },
  {
    name: 'Minimalist Smart Watch',
    description: 'Track fitness, notifications, and sleep with a lightweight smartwatch.',
    price: 129.99,
    image: 'https://via.placeholder.com/320x240?text=Smart+Watch',
    stock: 10,
  },
  {
    name: 'Classic Leather Backpack',
    description: 'Durable travel backpack with padded laptop sleeve and organizer pockets.',
    price: 99.95,
    image: 'https://via.placeholder.com/320x240?text=Backpack',
    stock: 8,
  },
  {
    name: 'Premium Wireless Speaker',
    description: 'Portable speaker with deep bass and up to 12 hours of playback.',
    price: 59.99,
    image: 'https://via.placeholder.com/320x240?text=Speaker',
    stock: 20,
  },
];

const seedProducts = async () => {
  try {
    await connectDB();
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log('Seeded products successfully');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedProducts();
