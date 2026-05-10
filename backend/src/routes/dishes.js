const express = require('express');
const router = express.Router();
const Dish = require('../models/Dish');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', async (req, res) => {
  try {
    const { category, search, sort, trending, special, bestSeller, chefRecommended, available } = req.query;
    let query = {};
    if (category) query.category = category;
    if (available !== 'false') query.isAvailable = true;
    if (trending === 'true') query.isTrending = true;
    if (special === 'true') query.isTodaySpecial = true;
    if (bestSeller === 'true') query.isBestSeller = true;
    if (chefRecommended === 'true') query.isChefRecommended = true;
    if (search) query.name = { $regex: search, $options: 'i' };

    let sortObj = { createdAt: -1 };
    if (sort === 'price-asc') sortObj = { price: 1 };
    else if (sort === 'price-desc') sortObj = { price: -1 };
    else if (sort === 'popular') sortObj = { orderCount: -1 };
    else if (sort === 'rating') sortObj = { rating: -1 };

    const dishes = await Dish.find(query).sort(sortObj);
    res.json({ success: true, dishes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/most-ordered-today', async (req, res) => {
  try {
    const dish = await Dish.findOne({ isAvailable: true }).sort({ todayOrderCount: -1 });
    res.json({ success: true, dish });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const dish = await Dish.findById(req.params.id);
    if (!dish) return res.status(404).json({ success: false, message: 'Dish not found' });
    res.json({ success: true, dish });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', protect, authorize('admin'), upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = `/uploads/${req.file.filename}`;
    const dish = await Dish.create(data);
    res.status(201).json({ success: true, dish });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id', protect, authorize('admin'), upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = `/uploads/${req.file.filename}`;
    const dish = await Dish.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json({ success: true, dish });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await Dish.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Dish deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
