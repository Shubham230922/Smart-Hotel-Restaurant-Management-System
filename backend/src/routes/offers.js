const express = require('express');
const router = express.Router();
const Offer = require('../models/Offer');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', async (req, res) => {
  try {
    const offers = await Offer.find({ isActive: true, validTo: { $gte: new Date() } }).sort('-createdAt');
    res.json({ success: true, offers });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', protect, authorize('admin'), upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) data.image = `/uploads/${req.file.filename}`;
    const offer = await Offer.create(data);
    res.status(201).json({ success: true, offer });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/apply', async (req, res) => {
  try {
    const { code, orderAmount } = req.body;
    const offer = await Offer.findOne({ code: code.toUpperCase(), isActive: true, validTo: { $gte: new Date() } });
    if (!offer) return res.status(404).json({ success: false, message: 'Invalid or expired coupon' });
    if (orderAmount < offer.minOrderAmount) {
      return res.status(400).json({ success: false, message: `Minimum order amount is ₹${offer.minOrderAmount}` });
    }
    let discount = offer.discountType === 'percentage' ? (orderAmount * offer.discountValue) / 100 : offer.discountValue;
    if (offer.maxDiscount > 0) discount = Math.min(discount, offer.maxDiscount);
    res.json({ success: true, discount: parseFloat(discount.toFixed(2)), offer });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    const offer = await Offer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, offer });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.delete('/:id', protect, authorize('admin'), async (req, res) => {
  try {
    await Offer.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Offer deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
