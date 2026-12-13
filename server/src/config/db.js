const mongoose = require('mongoose');
const { INITIAL_PRODUCTS } = require('../data/seedData');

let useInMemoryFallback = false;
let inMemoryProducts = JSON.parse(JSON.stringify(INITIAL_PRODUCTS));
let inMemoryOrders = [];

async function connectDatabase() {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/styleflow';
  mongoose.set('strictQuery', true);

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2500 });
    console.log('[MongoDB] Підключено до бази даних:', uri);
    const Product = require('../models/Product');
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(INITIAL_PRODUCTS);
      console.log('[MongoDB] Виконано початкове заповнення каталогу (Seed)');
    }
  } catch (err) {
    useInMemoryFallback = true;
    console.warn('[Database] Локальна MongoDB не виявлена — активовано вбудоване In-Memory сховище.');
  }
}

module.exports = {
  connectDatabase,
  isInMemoryMode: () => useInMemoryFallback,
  getMemoryStore: () => ({ products: inMemoryProducts, orders: inMemoryOrders })
};