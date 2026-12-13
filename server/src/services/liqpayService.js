const crypto = require('crypto');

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

module.exports = { buildLiqPayCheckoutPayload, verifyLiqPaySignature };