const mongoose = require('mongoose');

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

module.exports = mongoose.model('Order', orderSchema);