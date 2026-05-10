const mongoose = require('mongoose');

const dishSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, default: '' },
  category: {
    type: String,
    enum: ['veg', 'non-veg', 'fast-food', 'south-indian', 'chinese', 'drinks', 'juice', 'ice-cream', 'desserts', 'combo'],
    required: true
  },
  subCategory: { type: String, default: '' },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  ratingCount: { type: Number, default: 0 },
  orderCount: { type: Number, default: 0 },
  todayOrderCount: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true },
  isBestSeller: { type: Boolean, default: false },
  isTrending: { type: Boolean, default: false },
  isTodaySpecial: { type: Boolean, default: false },
  isChefRecommended: { type: Boolean, default: false },
  tags: [{ type: String }],
  preparationTime: { type: Number, default: 20 },
  calories: { type: Number, default: 0 },
  ingredients: [{ type: String }],
  discount: { type: Number, default: 0 },
  spiceLevel: { type: String, enum: ['mild', 'medium', 'hot', 'extra-hot'], default: 'medium' },
}, { timestamps: true });

module.exports = mongoose.model('Dish', dishSchema);
