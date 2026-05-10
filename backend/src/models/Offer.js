const mongoose = require('mongoose');

const offerSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  code: { type: String, unique: true, uppercase: true },
  discountType: { type: String, enum: ['percentage', 'flat'], default: 'percentage' },
  discountValue: { type: Number, required: true },
  minOrderAmount: { type: Number, default: 0 },
  maxDiscount: { type: Number, default: 0 },
  validFrom: { type: Date, required: true },
  validTo: { type: Date, required: true },
  isActive: { type: Boolean, default: true },
  usageLimit: { type: Number, default: 100 },
  usedCount: { type: Number, default: 0 },
  image: { type: String, default: '' },
  type: { type: String, enum: ['combo', 'discount', 'festival', 'loyalty'], default: 'discount' },
  applicableDishes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Dish' }],
}, { timestamps: true });

module.exports = mongoose.model('Offer', offerSchema);
