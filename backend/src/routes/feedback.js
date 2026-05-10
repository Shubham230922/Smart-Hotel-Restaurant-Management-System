const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');
const { protect, authorize } = require('../middleware/auth');

const analyzeSentiment = (text) => {
  const positive = ['great', 'excellent', 'amazing', 'wonderful', 'delicious', 'fantastic', 'love', 'best', 'perfect', 'good'];
  const negative = ['bad', 'terrible', 'awful', 'horrible', 'worst', 'disgusting', 'hate', 'poor', 'disappointing'];
  const lower = text.toLowerCase();
  const posCount = positive.filter(w => lower.includes(w)).length;
  const negCount = negative.filter(w => lower.includes(w)).length;
  if (posCount > negCount) return 'positive';
  if (negCount > posCount) return 'negative';
  return 'neutral';
};

router.post('/', async (req, res) => {
  try {
    const sentiment = analyzeSentiment(req.body.review || '');
    const feedback = await Feedback.create({ ...req.body, sentiment });
    res.status(201).json({ success: true, feedback });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const { approved, displayed } = req.query;
    let query = {};
    if (approved === 'true') query.isApproved = true;
    if (displayed === 'true') query.isDisplayed = true;
    const feedbacks = await Feedback.find(query).populate('customer', 'name avatar').sort('-createdAt');
    res.json({ success: true, feedbacks });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/approve', protect, authorize('admin'), async (req, res) => {
  try {
    const feedback = await Feedback.findByIdAndUpdate(req.params.id, { isApproved: true, isDisplayed: req.body.display || false }, { new: true });
    res.json({ success: true, feedback });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
