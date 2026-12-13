const Product = require('../models/Product');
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
      `Відділення №1 (${city}): Центральне вантажне`,
      `Відділення №5 (${city}): Поштове відділення до 30 кг`,
      `Поштомат №2104 (${city}): ТРЦ Центральний`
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
        return res.status(409).json({ message: `Товар "${prod.title}" у розмірі ${reqItem.size} закінчився на складі` });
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

    const orderNumber = `SF-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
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

    const liqpay = buildLiqPayCheckoutPayload({ orderNumber, amount: totalAmount, description: `Оплата ${orderNumber}` });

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

    const ttnNumber = `20450${Math.floor(100000000 + Math.random() * 900000000)}`;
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
};