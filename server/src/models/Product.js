const mongoose = require('mongoose');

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

module.exports = mongoose.model('Product', productSchema);