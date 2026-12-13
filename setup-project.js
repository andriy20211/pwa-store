const fs = require('fs');
const path = require('path');

/**
 * Повний генератор проєкту StyleFlow PWA (MERN Stack + OWASP Security + LiqPay HMAC)
 * Запуск: node setup-project.js
 */
const files = {
  'package.json': `{
  "name": "styleflow-pwa-monorepo",
  "version": "1.0.0",
  "description": "Повноцінний проєкт StyleFlow PWA (MERN + OWASP Security + LiqPay HMAC)",
  "scripts": {
    "install-all": "cd server && npm install",
    "start": "cd server && node src/server.js",
    "dev": "cd server && npm run dev"
  }
}`,

  '.env.example': `PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/styleflow
LIQPAY_PUBLIC_KEY=sandbox_i00000000000
LIQPAY_PRIVATE_KEY=sandbox_secret_key_2026
NOVA_POSHTA_API_KEY=`,

  'server/package.json': `{
  "name": "styleflow-server",
  "version": "1.0.0",
  "main": "src/server.js",
  "scripts": {
    "start": "node src/server.js",
    "dev": "node --watch src/server.js"
  },
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^16.4.5",
    "express": "^4.19.2",
    "express-mongo-sanitize": "^2.2.0",
    "express-rate-limit": "^7.2.0",
    "helmet": "^7.1.0",
    "mongoose": "^8.3.2",
    "zod": "^3.23.4"
  }
}`,

  'server/src/data/seedData.js': `const INITIAL_PRODUCTS = [
  {
    _id: '65f1a0010000000000000001',
    sku: 'SF-JK-01',
    title: 'Куртка-бомбер утеплена TechShell',
    category: 'Верхній одяг',
    brand: 'URBAN CORE',
    price: 3490,
    fitType: 'regular',
    colorName: 'Чорний',
    colorHex: '#1F2937',
    fabric: '100% водовідштовхувальний поліестер, утеплювач Hollowsoft 150 г/м²',
    description: 'Вітрозахисний демісезонний бомбер із анатомічним кроєм рукава та прихованими кишенями на блискавці.',
    tags: ['осінь', 'весна', 'куртка', 'streetwear', 'чорний', 'вологозахист'],
    images: [
      { label: 'Загальний вигляд', url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80' },
      { label: 'Посадка на моделі', url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80' }
    ],
    sizeChart: [
      { size: 'S', chestMin: 90, chestMax: 95, heightMin: 166, heightMax: 173 },
      { size: 'M', chestMin: 96, chestMax: 101, heightMin: 172, heightMax: 179 },
      { size: 'L', chestMin: 102, chestMax: 107, heightMin: 178, heightMax: 185 },
      { size: 'XL', chestMin: 108, chestMax: 114, heightMin: 183, heightMax: 192 }
    ],
    variants: [
      { size: 'S', stock: 3, reserved: 0 },
      { size: 'M', stock: 5, reserved: 0 },
      { size: 'L', stock: 2, reserved: 0 },
      { size: 'XL', stock: 0, reserved: 0 }
    ],
    fitStats: { runsSmallCount: 2, trueToSizeCount: 18, runsLargeCount: 1 },
    reviews: [
      { author: 'Олександр К.', height: 178, weight: 75, size: 'M', fit: 'true_to_size', text: 'Сіла ідеально по плечах, під низ ще спокійно влазить худі.' }
    ]
  },
  {
    _id: '65f1a0010000000000000002',
    sku: 'SF-HD-02',
    title: 'Худі важке Heavyweight 460g',
    category: 'Худі',
    brand: 'MONOLITH',
    price: 2190,
    fitType: 'oversize',
    colorName: 'Графіт',
    colorHex: '#374151',
    fabric: '100% органічна бавовна (трьохнитка петля без начосу, 460 г/м²)',
    description: 'Об’ємне худі зі спущеною лінією плеча та подвійним капюшоном, що тримає форму після прання.',
    tags: ['осінь', 'зима', 'худі', 'oversize', 'бавовна', 'база'],
    images: [
      { label: 'Загальний вигляд', url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80' },
      { label: 'Посадка Oversize', url: 'https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?auto=format&fit=crop&w=800&q=80' }
    ],
    sizeChart: [
      { size: 'XS', chestMin: 86, chestMax: 92, heightMin: 160, heightMax: 168 },
      { size: 'S', chestMin: 92, chestMax: 98, heightMin: 167, heightMax: 175 },
      { size: 'M', chestMin: 98, chestMax: 105, heightMin: 174, heightMax: 182 },
      { size: 'L', chestMin: 105, chestMax: 112, heightMin: 180, heightMax: 190 }
    ],
    variants: [
      { size: 'XS', stock: 4, reserved: 0 },
      { size: 'S', stock: 6, reserved: 0 },
      { size: 'M', stock: 4, reserved: 0 },
      { size: 'L', stock: 1, reserved: 0 }
    ],
    fitStats: { runsSmallCount: 1, trueToSizeCount: 14, runsLargeCount: 9 },
    reviews: [
      { author: 'Максим Р.', height: 176, weight: 72, size: 'M', fit: 'runs_large', text: 'Доволі вільне, якщо любите ближче до тіла — беріть на розмір менше.' }
    ]
  },
  {
    _id: '65f1a0010000000000000003',
    sku: 'SF-JN-03',
    title: 'Джинси прямі Selvedge Raw Denim',
    category: 'Джинси',
    brand: 'KINETIC',
    price: 2450,
    fitType: 'regular',
    colorName: 'Синій',
    colorHex: '#1E3A8A',
    fabric: '99% бавовна денім 13.5 oz, 1% еластан',
    description: 'Класичні прямі джинси середньої посадки зі щільного темно-синього деніму.',
    tags: ['денім', 'джинси', 'база', 'осінь', 'весна', 'streetwear'],
    images: [
      { label: 'Загальний вигляд', url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=800&q=80' },
      { label: 'Крій та посадка', url: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=800&q=80' }
    ],
    sizeChart: [
      { size: 'S', chestMin: 88, chestMax: 94, heightMin: 168, heightMax: 175 },
      { size: 'M', chestMin: 95, chestMax: 101, heightMin: 174, heightMax: 181 },
      { size: 'L', chestMin: 102, chestMax: 108, heightMin: 180, heightMax: 188 },
      { size: 'XL', chestMin: 109, chestMax: 115, heightMin: 185, heightMax: 194 }
    ],
    variants: [
      { size: 'S', stock: 2, reserved: 0 },
      { size: 'M', stock: 7, reserved: 0 },
      { size: 'L', stock: 5, reserved: 0 },
      { size: 'XL', stock: 3, reserved: 0 }
    ],
    fitStats: { runsSmallCount: 11, trueToSizeCount: 5, runsLargeCount: 0 },
    reviews: [
      { author: 'Андрій Л.', height: 179, weight: 76, size: 'L', fit: 'runs_small', text: 'Трохи маломірять у поясі! На свої звичні M взяв L — сіли супер.' }
    ]
  },
  {
    _id: '65f1a0010000000000000004',
    sku: 'SF-TS-04',
    title: 'Футболка базова Supima Cotton',
    category: 'Футболки',
    brand: 'MONOLITH',
    price: 890,
    fitType: 'regular',
    colorName: 'Сірий',
    colorHex: '#4B5563',
    fabric: '100% довговолокниста бавовна Supima, щільність 220 г/м²',
    description: 'Базова футболка з посиленим коміром-рибаною, не втрачає колір та форму після 50+ циклів прання.',
    tags: ['літо', 'весна', 'футболка', 'база', 'бавовна'],
    images: [
      { label: 'Загальний вигляд', url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80' },
      { label: 'Посадка Regular', url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80' }
    ],
    sizeChart: [
      { size: 'XS', chestMin: 84, chestMax: 90, heightMin: 160, heightMax: 168 },
      { size: 'S', chestMin: 90, chestMax: 96, heightMin: 167, heightMax: 174 },
      { size: 'M', chestMin: 96, chestMax: 102, heightMin: 173, heightMax: 180 },
      { size: 'L', chestMin: 102, chestMax: 108, heightMin: 179, heightMax: 187 },
      { size: 'XL', chestMin: 108, chestMax: 114, heightMin: 185, heightMax: 193 }
    ],
    variants: [
      { size: 'XS', stock: 5, reserved: 0 },
      { size: 'S', stock: 8, reserved: 0 },
      { size: 'M', stock: 10, reserved: 0 },
      { size: 'L', stock: 6, reserved: 0 },
      { size: 'XL', stock: 4, reserved: 0 }
    ],
    fitStats: { runsSmallCount: 1, trueToSizeCount: 24, runsLargeCount: 2 },
    reviews: [
      { author: 'Олег Т.', height: 177, weight: 73, size: 'M', fit: 'true_to_size', text: 'Ідеальна база, M сів чітко по фігурі.' }
    ]
  }
];

module.exports = { INITIAL_PRODUCTS };`,

  'server/src/config/db.js': `const mongoose = require('mongoose');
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
};`,

  'server/src/models/Product.js': `const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true, unique: true, trim: true },
    title: { type: String, required: true, trim: true },
    category: { type: String, required: true, index: true },
    brand: { type: String, required: true },
    price: { type: Number, required: true, min: 1 },
    fitType: { type: String, enum: ['slim', 'regular', 'oversize'], default: 'regular' },
    colorName: { type: String, required: true },
    colorHex: { type: String, default: '#111827' },
    fabric: { type: String, required: true },
    description: { type: String, required: true },
    tags: [String],
    images: [{ label: String, url: String }],
    sizeChart: [{ size: String, chestMin: Number, chestMax: Number, heightMin: Number, heightMax: Number }],
    variants: [{ size: String, stock: Number, reserved: { type: Number, default: 0 } }],
    fitStats: {
      runsSmallCount: { type: Number, default: 0 },
      trueToSizeCount: { type: Number, default: 0 },
      runsLargeCount: { type: Number, default: 0 }
    },
    reviews: [{ author: String, height: Number, weight: Number, size: String, fit: String, text: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);`,

  'server/src/models/Order.js': `const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    customer: { fullName: String, phone: String },
    delivery: { provider: String, cityName: String, warehouseName: String, ttnNumber: { type: String, default: null } },
    items: [{ productId: String, title: String, size: String, quantity: Number, unitPrice: Number }],
    totalAmount: Number,
    status: { type: String, enum: ['pending_payment', 'paid', 'cancelled', 'expired'], default: 'pending_payment' },
    reservedUntil: Date,
    paymentDetails: { transactionId: String, verifiedAt: Date }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Order', orderSchema);`,

  'server/src/validators/schemas.js': `const { z } = require('zod');

const objectIdRegex = /^[0-9a-fA-F]{24}$/;

const productFilterQuerySchema = z.object({
  category: z.string().max(60).optional(),
  size: z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL']).optional(),
  fitType: z.enum(['slim', 'regular', 'oversize']).optional(),
  color: z.string().max(40).optional(),
  maxPrice: z.coerce.number().positive().max(500000).optional()
}).strict();

const sizeRecommendSchema = z.object({
  productId: z.string().regex(objectIdRegex, 'Некоректний ID товару'),
  height: z.number().min(120).max(230),
  weight: z.number().min(35).max(180),
  chest: z.number().min(65).max(150).nullable().optional(),
  preferredFit: z.enum(['slim', 'regular', 'oversize']).default('regular')
}).strict();

const createOrderSchema = z.object({
  customer: z.object({
    fullName: z.string().trim().min(3).max(100),
    phone: z.string().regex(/^\\+380\\d{9}$/, 'Телефон має відповідати +380XXXXXXXXX')
  }).strict(),
  delivery: z.object({
    cityName: z.string().trim().min(2).max(80),
    warehouseName: z.string().trim().min(3).max(200)
  }).strict(),
  items: z.array(
    z.object({
      productId: z.string().regex(objectIdRegex),
      size: z.enum(['XS', 'S', 'M', 'L', 'XL', 'XXL']),
      quantity: z.number().int().min(1).max(10)
    }).strict()
  ).min(1).max(20)
}).strict();

module.exports = { productFilterQuerySchema, sizeRecommendSchema, createOrderSchema };`,

  'server/src/middlewares/validateRequest.js': `function validateRequest(schema, source = 'body') {
  return (req, res, next) => {
    const parsed = schema.safeParse(req[source]);
    if (!parsed.success) {
      return res.status(400).json({
        message: 'Помилка валідації вхідних даних (Zod Strict)',
        errors: parsed.error.issues.map((i) => ({ field: i.path.join('.'), message: i.message }))
      });
    }
    req[source] = parsed.data;
    next();
  };
}

module.exports = { validateRequest };`,

  'server/src/services/sizeAdvisorService.js': `function computeSizeRecommendation(product, metrics) {
  if (!product || !metrics || !metrics.height || !metrics.weight) return null;

  const { height, weight, chest, preferredFit = 'regular' } = metrics;
  const effectiveChest = chest
    ? Number(chest)
    : Math.round(0.52 * Number(weight) + 0.28 * Number(height) + 6.5);

  const fitShiftMap = { slim: -1, regular: 0, oversize: 1 };
  const desiredOffset = (fitShiftMap[preferredFit] || 0) - (fitShiftMap[product.fitType] || 0);

  const { runsSmallCount = 0, trueToSizeCount = 0, runsLargeCount = 0 } = product.fitStats || {};
  const totalReviews = runsSmallCount + trueToSizeCount + runsLargeCount;
  const isRunningSmall = totalReviews >= 5 && runsSmallCount / totalReviews > 0.55;
  const isRunningLarge = totalReviews >= 5 && runsLargeCount / totalReviews > 0.5;

  const scored = (product.sizeChart || []).map((entry) => {
    const chestMid = (entry.chestMin + entry.chestMax) / 2;
    const chestHalf = Math.max((entry.chestMax - entry.chestMin) / 2, 2.5);
    const heightMid = (entry.heightMin + entry.heightMax) / 2;
    const heightHalf = Math.max((entry.heightMax - entry.heightMin) / 2, 3.5);

    const chestDiff = Math.abs(effectiveChest - chestMid) / chestHalf;
    const heightDiff = Math.abs(Number(height) - heightMid) / heightHalf;

    let fitPenalty = 0;
    if (desiredOffset > 0 && effectiveChest >= chestMid) fitPenalty += 0.35;
    if (desiredOffset < 0 && effectiveChest <= chestMid) fitPenalty += 0.35;

    let reviewPenalty = 0;
    if (isRunningSmall && effectiveChest >= chestMid - 1) reviewPenalty += 0.4;
    if (isRunningLarge && effectiveChest <= chestMid + 1) reviewPenalty += 0.35;

    const penalty = 0.7 * chestDiff + 0.3 * heightDiff + fitPenalty + reviewPenalty;
    const variant = (product.variants || []).find((v) => v.size === entry.size);
    const availableStock = variant ? Math.max(0, variant.stock - variant.reserved) : 0;

    return { size: entry.size, penalty: Number(penalty.toFixed(3)), inStock: availableStock > 0, availableStock };
  });

  scored.sort((a, b) => a.penalty - b.penalty);
  const primary = scored[0];
  const secondary = scored[1] || null;
  const isBorderline = Boolean(secondary && secondary.penalty - primary.penalty < 0.25);
  const confidence = Math.min(98, Math.max(68, Math.round(100 - primary.penalty * 18)));

  return { primary, secondary: isBorderline ? secondary : null, isBorderline, confidence, effectiveChest, isEstimatedChest: !chest, isRunningSmall, isRunningLarge };
}

module.exports = { computeSizeRecommendation };`,

  'server/src/services/recommendationService.js': `function getContentBasedRecommendations(currentProduct, candidates, preferredSize = null, limit = 3) {
  const setA = new Set(currentProduct.tags || []);

  return candidates
    .filter((c) => String(c._id) !== String(currentProduct._id))
    .map((candidate) => {
      const setB = new Set(candidate.tags || []);
      const intersection = [...setA].filter((t) => setB.has(t)).length;
      const union = new Set([...setA, ...setB]).size;
      const jaccard = union > 0 ? intersection / union : 0;
      const fitBonus = candidate.fitType === currentProduct.fitType ? 0.2 : 0;
      let stockBonus = 0;

      if (preferredSize) {
        const v = (candidate.variants || []).find((item) => item.size === preferredSize);
        if (v && v.stock - v.reserved > 0) stockBonus = 0.35;
      }

      return { product: candidate, score: 0.65 * jaccard + fitBonus + stockBonus };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.product);
}

module.exports = { getContentBasedRecommendations };`,

  'server/src/services/liqpayService.js': `const crypto = require('crypto');

function buildLiqPayCheckoutPayload({ orderNumber, amount, description }) {
  const publicKey = process.env.LIQPAY_PUBLIC_KEY || 'sandbox_i00000000000';
  const privateKey = process.env.LIQPAY_PRIVATE_KEY || 'sandbox_secret_key_2026';

  const paymentParams = {
    public_key: publicKey,
    version: 3,
    action: 'pay',
    amount,
    currency: 'UAH',
    description,
    order_id: orderNumber,
    status: 'success',
    payment_id: Math.floor(100000000 + Math.random() * 900000000)
  };
  const data = Buffer.from(JSON.stringify(paymentParams)).toString('base64');
  const signature = crypto.createHash('sha1').update(privateKey + data + privateKey).digest('base64');
  return { data, signature };
}

function verifyLiqPaySignature(data, receivedSignature) {
  if (!data || !receivedSignature) return false;
  const privateKey = process.env.LIQPAY_PRIVATE_KEY || 'sandbox_secret_key_2026';
  const expected = crypto.createHash('sha1').update(privateKey + data + privateKey).digest('base64');
  const a = Buffer.from(expected);
  const b = Buffer.from(String(receivedSignature));
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

module.exports = { buildLiqPayCheckoutPayload, verifyLiqPaySignature };`,

  'server/src/controllers/apiController.js': `const Product = require('../models/Product');
const Order = require('../models/Order');
const { isInMemoryMode, getMemoryStore } = require('../config/db');
const { computeSizeRecommendation } = require('../services/sizeAdvisorService');
const { getContentBasedRecommendations } = require('../services/recommendationService');
const { buildLiqPayCheckoutPayload, verifyLiqPaySignature } = require('../services/liqpayService');

async function fetchAllProducts() {
  if (isInMemoryMode()) return getMemoryStore().products;
  return Product.find({}).lean();
}

exports.getProducts = async (req, res, next) => {
  try {
    const { category, size, fitType, color, maxPrice } = req.query;
    let items = await fetchAllProducts();

    items = items.filter((p) => {
      if (category && p.category !== category) return false;
      if (fitType && p.fitType !== fitType) return false;
      if (color && p.colorName !== color) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      if (size) {
        const v = (p.variants || []).find((item) => item.size === size);
        if (!v || v.stock - v.reserved <= 0) return false;
      }
      return true;
    });

    res.json({ items, total: items.length });
  } catch (err) {
    next(err);
  }
};

exports.getProductById = async (req, res, next) => {
  try {
    const items = await fetchAllProducts();
    const product = items.find((p) => String(p._id) === String(req.params.id));
    if (!product) return res.status(404).json({ message: 'Товар не знайдено' });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

exports.getSimilarProducts = async (req, res, next) => {
  try {
    const items = await fetchAllProducts();
    const current = items.find((p) => String(p._id) === String(req.params.id));
    if (!current) return res.status(404).json({ message: 'Товар не знайдено' });
    const recommended = getContentBasedRecommendations(current, items, req.query.size || null, 3);
    res.json({ items: recommended });
  } catch (err) {
    next(err);
  }
};

exports.recommendSize = async (req, res, next) => {
  try {
    const items = await fetchAllProducts();
    const product = items.find((p) => String(p._id) === String(req.body.productId));
    if (!product) return res.status(404).json({ message: 'Товар не знайдено' });
    res.json(computeSizeRecommendation(product, req.body));
  } catch (err) {
    next(err);
  }
};

exports.getWarehouses = async (req, res) => {
  const city = String(req.query.city || '').trim();
  if (city.length < 2) return res.status(400).json({ message: 'Вкажіть назву міста' });
  res.json({
    city,
    warehouses: [
      \`Відділення №1 (\${city}): Центральне вантажне\`,
      \`Відділення №5 (\${city}): Поштове відділення до 30 кг\`,
      \`Поштомат №2104 (\${city}): ТРЦ Центральний\`
    ]
  });
};

// ЕТАП 1: Створення замовлення в статусі pending_payment + 15-хв резервування товару (БЕЗ генерації ТТН до оплати)
exports.createOrder = async (req, res, next) => {
  try {
    const { customer, delivery, items } = req.body;
    const allProducts = await fetchAllProducts();
    let totalAmount = 0;
    const orderItems = [];

    for (const reqItem of items) {
      const prod = allProducts.find((p) => String(p._id) === String(reqItem.productId));
      if (!prod) return res.status(404).json({ message: 'Товар не знайдено' });

      const variant = prod.variants.find((v) => v.size === reqItem.size);
      if (!variant || variant.stock - variant.reserved < reqItem.quantity) {
        return res.status(409).json({ message: \`Товар "\${prod.title}" у розмірі \${reqItem.size} закінчився на складі\` });
      }

      if (isInMemoryMode()) {
        variant.reserved += reqItem.quantity;
      } else {
        await Product.updateOne(
          { _id: prod._id, 'variants.size': reqItem.size },
          { $inc: { 'variants.$.reserved': reqItem.quantity } }
        );
      }

      totalAmount += prod.price * reqItem.quantity;
      orderItems.push({ productId: prod._id, title: prod.title, size: reqItem.size, quantity: reqItem.quantity, unitPrice: prod.price });
    }

    const orderNumber = \`SF-\${new Date().getFullYear()}-\${Math.floor(10000 + Math.random() * 90000)}\`;
    const reservedUntil = new Date(Date.now() + 15 * 60 * 1000);

    if (isInMemoryMode()) {
      getMemoryStore().orders.push({
        orderNumber,
        customer,
        delivery: { ...delivery, provider: 'nova_poshta', ttnNumber: null },
        items: orderItems,
        totalAmount,
        status: 'pending_payment',
        reservedUntil
      });
    } else {
      await Order.create({
        orderNumber,
        customer,
        delivery: { ...delivery, provider: 'nova_poshta', ttnNumber: null },
        items: orderItems,
        totalAmount,
        status: 'pending_payment',
        reservedUntil
      });
    }

    const liqpay = buildLiqPayCheckoutPayload({ orderNumber, amount: totalAmount, description: \`Оплата \${orderNumber}\` });

    res.status(201).json({
      orderNumber,
      status: 'pending_payment',
      totalAmount,
      reservedUntil,
      liqpay
    });
  } catch (err) {
    next(err);
  }
};

// ЕТАП 2: Підтвердження оплати від LiqPay (Webhook із перевіркою криптографічного підпису HMAC)
exports.handleLiqPayWebhook = async (req, res, next) => {
  try {
    const { data, signature } = req.body;

    if (!verifyLiqPaySignature(data, signature)) {
      return res.status(403).json({
        message: '403 Forbidden: Недійсний криптографічний підпис LiqPay (HMAC mismatch). Оплату відхилено!'
      });
    }

    const decoded = JSON.parse(Buffer.from(data, 'base64').toString('utf8'));
    let order = null;

    if (isInMemoryMode()) {
      order = getMemoryStore().orders.find((o) => o.orderNumber === decoded.order_id);
    } else {
      order = await Order.findOne({ orderNumber: decoded.order_id });
    }

    if (!order) {
      return res.status(404).json({ message: 'Замовлення не знайдено' });
    }

    if (order.status === 'paid') {
      return res.status(200).json({
        status: 'already_processed',
        orderNumber: order.orderNumber,
        ttnNumber: order.delivery.ttnNumber
      });
    }

    const allProducts = await fetchAllProducts();
    for (const item of order.items) {
      if (isInMemoryMode()) {
        const prod = allProducts.find((p) => String(p._id) === String(item.productId));
        const variant = prod?.variants.find((v) => v.size === item.size);
        if (variant) {
          variant.stock -= item.quantity;
          variant.reserved = Math.max(0, variant.reserved - item.quantity);
        }
      } else {
        await Product.updateOne(
          { _id: item.productId, 'variants.size': item.size },
          {
            $inc: {
              'variants.$.stock': -item.quantity,
              'variants.$.reserved': -item.quantity
            }
          }
        );
      }
    }

    const ttnNumber = \`20450\${Math.floor(100000000 + Math.random() * 900000000)}\`;
    order.status = 'paid';
    order.delivery.ttnNumber = ttnNumber;

    if (!isInMemoryMode()) {
      await order.save();
    }

    res.status(200).json({
      status: 'paid',
      orderNumber: order.orderNumber,
      ttnNumber,
      totalAmount: order.totalAmount
    });
  } catch (err) {
    next(err);
  }
};`,

  'server/src/routes/apiRoutes.js': `const express = require('express');
const rateLimit = require('express-rate-limit');
const { validateRequest } = require('../middlewares/validateRequest');
const { productFilterQuerySchema, sizeRecommendSchema, createOrderSchema } = require('../validators/schemas');
const ctrl = require('../controllers/apiController');

const router = express.Router();
const orderLimiter = rateLimit({ windowMs: 60 * 1000, max: 5, message: { message: 'Забагато запитів. Спробуйте через хвилину.' } });

router.get('/products', validateRequest(productFilterQuerySchema, 'query'), ctrl.getProducts);
router.get('/products/:id', ctrl.getProductById);
router.get('/products/:id/similar', ctrl.getSimilarProducts);
router.post('/size-recommend', validateRequest(sizeRecommendSchema, 'body'), ctrl.recommendSize);
router.get('/delivery/warehouses', ctrl.getWarehouses);
router.post('/orders', orderLimiter, validateRequest(createOrderSchema, 'body'), ctrl.createOrder);
router.post('/payments/liqpay-webhook', ctrl.handleLiqPayWebhook);

module.exports = router;`,

  'server/src/server.js': `require('dotenv').config();
const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const { connectDatabase } = require('./config/db');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.use(mongoSanitize());

app.use('/api/v1', apiRoutes);

const clientPublicPath = path.join(__dirname, '../../client/public');
app.use(express.static(clientPublicPath));

app.use((err, _req, res, _next) => {
  console.error('[API Error]', err);
  res.status(err.status || 500).json({ message: err.message || 'Внутрішня помилка сервера' });
});

connectDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(\`\\n🚀 StyleFlow PWA успішно запущено!\`);
    console.log(\`👉 Відкрийте у браузері: http://localhost:\${PORT}\`);
    console.log(\`👉 Перевірка REST API:   http://localhost:\${PORT}/api/v1/products\\n\`);
  });
});`,

  'client/public/manifest.json': `{
  "short_name": "StyleFlow",
  "name": "StyleFlow — Персоналізований онлайн-ритейл одягу",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#F9FAFB",
  "theme_color": "#111827",
  "icons": [
    {
      "src": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 192 192'%3E%3Crect width='192' height='192' rx='40' fill='%23111827'/%3E%3Ctext x='96' y='118' font-family='sans-serif' font-size='84' font-weight='bold' fill='white' text-anchor='middle'%3ESF%3C/text%3E%3C/svg%3E",
      "sizes": "192x192",
      "type": "image/svg+xml"
    }
  ]
}`,

  'client/public/service-worker.js': `const CACHE_NAME = 'styleflow-pwa-v1';
const APP_SHELL = ['/', '/index.html', '/manifest.json'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (event.request.url.includes('/api/v1/products')) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return res;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }
  event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
});`,

  'client/public/index.html': `<!DOCTYPE html>
<html lang="uk">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#111827" />
  <title>StyleFlow PWA — Full-Stack Проєкт</title>
  <link rel="manifest" href="/manifest.json" />
  <script src="https://cdn.tailwindcss.com"></script>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>body { font-family: 'Inter', sans-serif; background: #F9FAFB; color: #111827; }</style>
</head>
<body class="min-h-screen flex flex-col">
  <header class="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5">
        <div class="w-9 h-9 rounded-xl bg-gray-900 text-white flex items-center justify-center font-extrabold">SF</div>
        <div>
          <div class="flex items-center gap-2">
            <span class="font-extrabold text-lg">StyleFlow</span>
            <span id="apiBadge" class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">● REST API Connected</span>
          </div>
          <p class="text-[11px] text-gray-500">Full-Stack MERN + PWA + LiqPay HMAC</p>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button onclick="openMetricsModal()" class="px-3 py-2 rounded-xl text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
          📏 <span id="metricsLabel">Мої параметри</span>
        </button>
        <button onclick="openCartModal()" class="px-3.5 py-2 rounded-xl text-xs font-bold bg-gray-900 text-white">
          Кошик (<span id="cartCount">0</span>)
        </button>
      </div>
    </div>
  </header>

  <main class="flex-1 max-w-7xl w-full mx-auto px-4 py-6 space-y-5">
    <div class="flex flex-wrap items-center gap-2 bg-white p-3 rounded-2xl border border-gray-200">
      <select id="catFilter" onchange="loadCatalog()" class="text-xs font-semibold bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
        <option value="">Усі категорії</option>
        <option value="Верхній одяг">Верхній одяг</option>
        <option value="Худі">Худі</option>
        <option value="Джинси">Джинси</option>
        <option value="Футболки">Футболки</option>
      </select>
      <select id="sizeFilter" onchange="loadCatalog()" class="text-xs font-semibold bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
        <option value="">Усі розміри в наявності</option>
        <option value="XS">XS</option>
        <option value="S">S</option>
        <option value="M">M</option>
        <option value="L">L</option>
        <option value="XL">XL</option>
      </select>
      <span class="text-xs text-gray-500 ml-auto">Знайдено: <strong id="foundCount">0</strong></span>
    </div>

    <div id="catalogGrid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"></div>
  </main>

  <!-- Modal: Size Advisor -->
  <div id="metricsModal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/60">
    <div class="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl">
      <div class="flex justify-between items-center">
        <h2 class="text-lg font-extrabold">Параметри фігури (API)</h2>
        <button onclick="closeEl('metricsModal')" class="w-8 h-8 rounded-full bg-gray-100">✕</button>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="text-xs font-bold">Зріст (см)</label>
          <input id="mHeight" type="number" value="178" class="w-full mt-1 px-3 py-2 rounded-xl border text-sm" />
        </div>
        <div>
          <label class="text-xs font-bold">Вага (кг)</label>
          <input id="mWeight" type="number" value="74" class="w-full mt-1 px-3 py-2 rounded-xl border text-sm" />
        </div>
      </div>
      <button onclick="saveMetrics()" class="w-full py-3 rounded-xl bg-indigo-600 text-white text-sm font-bold">Зберегти та підібрати розміри</button>
    </div>
  </div>

  <!-- Modal: Cart, Checkout & LiqPay Payment Step -->
  <div id="cartModal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/60">
    <div class="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl max-h-[92vh] overflow-y-auto">
      <div class="flex justify-between items-center">
        <h2 id="modalCheckoutTitle" class="text-lg font-extrabold">Оформлення замовлення</h2>
        <button onclick="closeEl('cartModal')" class="w-8 h-8 rounded-full bg-gray-100">✕</button>
      </div>

      <!-- КРОК 1: Форма замовлення -->
      <div id="checkoutFormBox" class="space-y-3">
        <div id="cartItemsList" class="space-y-2 max-h-40 overflow-y-auto text-xs"></div>
        <input id="cName" type="text" placeholder="Прізвище та ім'я (Шевченко Тарас)" class="w-full px-3 py-2 rounded-xl border text-sm" />
        <input id="cPhone" type="tel" placeholder="+380671234567" class="w-full px-3 py-2 rounded-xl border text-sm" />
        <select id="cCity" onchange="loadWarehouses(this.value)" class="w-full px-3 py-2 rounded-xl border text-sm bg-white">
          <option value="">Оберіть місто Нової Пошти...</option>
          <option value="Київ">м. Київ</option>
          <option value="Львів">м. Львів</option>
          <option value="Івано-Франківськ">м. Івано-Франківськ</option>
        </select>
        <select id="cWarehouse" class="w-full px-3 py-2 rounded-xl border text-sm bg-white">
          <option value="">Спочатку оберіть місто</option>
        </select>
        <div id="orderErrBox" class="hidden p-3 rounded-xl bg-red-50 text-red-700 text-xs font-semibold"></div>
        <button onclick="submitOrder()" class="w-full py-3 rounded-xl bg-gray-900 hover:bg-gray-800 text-white text-sm font-bold">
          Перейти до оплати (<span id="cartTotal">0</span> грн) →
        </button>
      </div>

      <!-- КРОК 2: Вікно оплати LiqPay -->
      <div id="liqpayGatewayBox" class="hidden space-y-3">
        <div class="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs space-y-1">
          <div class="flex justify-between font-bold text-amber-900">
            <span>Замовлення створено:</span>
            <span id="lpOrderNum"></span>
          </div>
          <div class="flex justify-between text-amber-800">
            <span>Статус:</span>
            <strong class="uppercase">Очікує оплати (pending_payment)</strong>
          </div>
          <div class="flex justify-between text-amber-800">
            <span>ТТН Нової Пошти:</span>
            <span>Буде створена після оплати</span>
          </div>
        </div>

        <div class="p-3 rounded-2xl bg-gray-900 text-gray-200 font-mono text-[10px] space-y-1 break-all">
          <div class="text-emerald-400 font-bold">LiqPay API v3 Payload (HMAC-SHA1 Signed):</div>
          <div><strong>signature:</strong> <span id="lpSignaturePreview"></span></div>
        </div>

        <div id="lpFeedbackBox" class="hidden p-3 rounded-xl text-xs font-semibold"></div>

        <button onclick="confirmLiqPayPayment(true)" class="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold shadow-md">
          💳 Оплатити <span id="lpPayAmount">0</span> грн (LiqPay Sandbox)
        </button>

        <button onclick="confirmLiqPayPayment(false)" class="w-full py-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-semibold">
          🛡️ Тест безпеки: спробувати підробити підпис оплати
        </button>
      </div>

      <!-- КРОК 3: Підтвердження оплати та згенерована ТТН -->
      <div id="orderPaidSuccessBox" class="hidden text-center space-y-3 py-2">
        <div class="w-12 h-12 mx-auto rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xl font-bold">✓</div>
        <h3 class="text-base font-extrabold text-gray-900">Оплату підтверджено (HMAC Verified)!</h3>
        <div class="p-3.5 rounded-2xl bg-gray-50 border border-gray-200 text-left text-xs space-y-1.5">
          <div class="flex justify-between"><span>Замовлення:</span><strong id="paidOrderNum"></strong></div>
          <div class="flex justify-between"><span>Статус:</span><strong class="text-emerald-700">PAID (Сплачено)</strong></div>
          <div class="flex justify-between"><span>ТТН Нової Пошти:</span><strong id="paidTtnNum" class="font-mono text-indigo-700"></strong></div>
        </div>
        <button onclick="closeEl('cartModal')" class="w-full py-2.5 rounded-xl bg-gray-900 text-white text-xs font-bold">Готово</button>
      </div>
    </div>
  </div>

  <script>
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/service-worker.js').catch(() => {});
    }

    let userMetrics = JSON.parse(localStorage.getItem('sf_metrics') || 'null');
    let cart = JSON.parse(localStorage.getItem('sf_cart') || '[]');
    let productsCache = [];
    let pendingOrderSession = null;

    function openEl(id) { document.getElementById(id).classList.remove('hidden'); document.getElementById(id).classList.add('flex'); }
    function closeEl(id) { document.getElementById(id).classList.add('hidden'); document.getElementById(id).classList.remove('flex'); }
    function openMetricsModal() { openEl('metricsModal'); }

    function openCartModal() {
      document.getElementById('modalCheckoutTitle').textContent = 'Оформлення замовлення';
      document.getElementById('checkoutFormBox').classList.remove('hidden');
      document.getElementById('liqpayGatewayBox').classList.add('hidden');
      document.getElementById('orderPaidSuccessBox').classList.add('hidden');
      document.getElementById('orderErrBox').classList.add('hidden');
      renderCart();
      openEl('cartModal');
    }

    function saveMetrics() {
      userMetrics = { height: Number(document.getElementById('mHeight').value), weight: Number(document.getElementById('mWeight').value), preferredFit: 'regular' };
      localStorage.setItem('sf_metrics', JSON.stringify(userMetrics));
      document.getElementById('metricsLabel').textContent = \`\${userMetrics.height} см / \${userMetrics.weight} кг\`;
      closeEl('metricsModal');
      loadCatalog();
    }

    async function loadCatalog() {
      const params = new URLSearchParams();
      const cat = document.getElementById('catFilter').value;
      const size = document.getElementById('sizeFilter').value;
      if (cat) params.append('category', cat);
      if (size) params.append('size', size);

      const res = await fetch(\`/api/v1/products?\${params.toString()}\`);
      const data = await res.json();
      productsCache = data.items || [];
      document.getElementById('foundCount').textContent = productsCache.length;

      const grid = document.getElementById('catalogGrid');
      grid.innerHTML = '';

      for (const p of productsCache) {
        let recBadge = '';
        let defaultSize = (p.variants.find(v => v.stock - v.reserved > 0) || {}).size || '';

        if (userMetrics) {
          const recRes = await fetch('/api/v1/size-recommend', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ productId: p._id, ...userMetrics })
          });
          const rec = await recRes.json();
          if (rec && rec.primary) {
            recBadge = \`<div class="mt-2 px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-bold">Ваш розмір: \${rec.primary.size} (\${rec.confidence}%)</div>\`;
            if (rec.primary.inStock) defaultSize = rec.primary.size;
          }
        }

        const card = document.createElement('div');
        card.className = 'bg-white rounded-2xl border border-gray-200 overflow-hidden flex flex-col justify-between';
        card.innerHTML = \`
          <div>
            <img src="\${p.images[0]?.url || ''}" class="w-full aspect-[3/4] object-cover object-top bg-gray-100" />
            <div class="p-4">
              <span class="text-[10px] font-bold uppercase text-gray-400">\${p.brand}</span>
              <h3 class="text-sm font-bold mt-0.5">\${p.title}</h3>
              \${recBadge}
            </div>
          </div>
          <div class="p-4 pt-0 flex items-center justify-between">
            <span class="font-extrabold">\${p.price} грн</span>
            <button \${!defaultSize ? 'disabled' : ''} onclick="addToCart('\${p._id}', '\${defaultSize}')"
              class="px-3 py-2 rounded-xl text-xs font-bold bg-gray-900 disabled:bg-gray-300 text-white">
              \${defaultSize ? \`Купити (\${defaultSize})\` : 'Немає'}
            </button>
          </div>
        \`;
        grid.appendChild(card);
      }
    }

    function addToCart(productId, size) {
      const existing = cart.find(i => i.productId === productId && i.size === size);
      if (existing) existing.quantity += 1;
      else cart.push({ productId, size, quantity: 1 });
      localStorage.setItem('sf_cart', JSON.stringify(cart));
      updateCartCounter();
    }

    function updateCartCounter() {
      document.getElementById('cartCount').textContent = cart.reduce((s, i) => s + i.quantity, 0);
    }

    function renderCart() {
      const list = document.getElementById('cartItemsList');
      let total = 0;
      list.innerHTML = cart.map(item => {
        const p = productsCache.find(x => x._id === item.productId) || { title: 'Товар', price: 0 };
        total += p.price * item.quantity;
        return \`<div class="p-2 rounded-xl bg-gray-50 border flex justify-between"><span>\${p.title} (\${item.size}) × \${item.quantity}</span><strong>\${p.price * item.quantity} грн</strong></div>\`;
      }).join('') || '<p class="text-gray-400">Кошик порожній</p>';
      document.getElementById('cartTotal').textContent = total;
    }

    async function loadWarehouses(city) {
      if (!city) return;
      const res = await fetch(\`/api/v1/delivery/warehouses?city=\${encodeURIComponent(city)}\`);
      const data = await res.json();
      document.getElementById('cWarehouse').innerHTML = (data.warehouses || []).map(w => \`<option value="\${w}">\${w}</option>\`).join('');
    }

    async function submitOrder() {
      const errBox = document.getElementById('orderErrBox');
      errBox.classList.add('hidden');

      const res = await fetch('/api/v1/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customer: { fullName: document.getElementById('cName').value, phone: document.getElementById('cPhone').value },
          delivery: { cityName: document.getElementById('cCity').value, warehouseName: document.getElementById('cWarehouse').value },
          items: cart
        })
      });
      const data = await res.json();

      if (!res.ok) {
        errBox.classList.remove('hidden');
        errBox.textContent = data.errors ? data.errors.map(e => e.message).join('; ') : data.message;
        return;
      }

      cart = [];
      localStorage.setItem('sf_cart', '[]');
      updateCartCounter();
      loadCatalog();

      pendingOrderSession = data;
      document.getElementById('modalCheckoutTitle').textContent = 'Платіжний шлюз LiqPay';
      document.getElementById('checkoutFormBox').classList.add('hidden');
      document.getElementById('liqpayGatewayBox').classList.remove('hidden');
      document.getElementById('lpFeedbackBox').classList.add('hidden');
      document.getElementById('lpOrderNum').textContent = data.orderNumber;
      document.getElementById('lpPayAmount').textContent = data.totalAmount;
      document.getElementById('lpSignaturePreview').textContent = data.liqpay.signature;
    }

    async function confirmLiqPayPayment(isLegitimate) {
      if (!pendingOrderSession) return;
      const fbBox = document.getElementById('lpFeedbackBox');
      fbBox.classList.add('hidden');

      const signatureToSend = isLegitimate
        ? pendingOrderSession.liqpay.signature
        : 'FAKE_FORGED_SIGNATURE_12345=';

      const res = await fetch('/api/v1/payments/liqpay-webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          data: pendingOrderSession.liqpay.data,
          signature: signatureToSend
        })
      });
      const result = await res.json();

      if (!res.ok) {
        fbBox.className = 'p-3 rounded-xl text-xs font-semibold bg-red-50 text-red-700 border border-red-200';
        fbBox.textContent = \`🛡️ \${result.message}\`;
        fbBox.classList.remove('hidden');
        return;
      }

      document.getElementById('modalCheckoutTitle').textContent = 'Оплату підтверджено';
      document.getElementById('liqpayGatewayBox').classList.add('hidden');
      document.getElementById('orderPaidSuccessBox').classList.remove('hidden');
      document.getElementById('paidOrderNum').textContent = result.orderNumber;
      document.getElementById('paidTtnNum').textContent = result.ttnNumber;
      loadCatalog();
    }

    if (userMetrics) document.getElementById('metricsLabel').textContent = \`\${userMetrics.height} см / \${userMetrics.weight} кг\`;
    updateCartCounter();
    loadCatalog();
  </script>
</body>
</html>`
};

for (const [relPath, content] of Object.entries(files)) {
  const fullPath = path.join(__dirname, relPath);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  fs.writeFileSync(fullPath, content, 'utf8');
  console.log('Створено/оновлено файл:', relPath);
}

console.log('\n✅ Готово! Для запуску виконайте:');
console.log('  npm run install-all');
console.log('  npm start');