const express = require('express');
const router = express.Router();
const Reservation = require('../models/Reservation');
const { protect, authorize } = require('../middleware/auth');

router.post('/', async (req, res) => {
  try {
    const reservation = await Reservation.create({ ...req.body, customer: req.body.customerId || null });
    res.status(201).json({ success: true, reservation });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'customer') query.customer = req.user._id;
    const { status, date } = req.query;
    if (status) query.status = status;
    if (date) {
      const start = new Date(date); start.setHours(0, 0, 0, 0);
      const end = new Date(date); end.setHours(23, 59, 59, 999);
      query.date = { $gte: start, $lte: end };
    }
    const reservations = await Reservation.find(query).populate('customer', 'name email').sort('-createdAt');
    res.json({ success: true, reservations });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/status', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const reservation = await Reservation.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json({ success: true, reservation });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/slots', async (req, res) => {
  const slots = ['12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM'];
  res.json({ success: true, slots });
});

module.exports = router;
