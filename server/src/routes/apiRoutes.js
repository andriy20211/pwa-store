const express = require('express');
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

module.exports = router;