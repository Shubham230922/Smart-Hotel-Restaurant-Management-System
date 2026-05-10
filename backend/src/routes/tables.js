const express = require('express');
const router = express.Router();
const Table = require('../models/Table');
const QRCode = require('qrcode');
const { protect, authorize } = require('../middleware/auth');

router.get('/', async (req, res) => {
  try {
    const tables = await Table.find({ isActive: true }).populate('currentOrder');
    res.json({ success: true, tables });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', protect, authorize('admin'), async (req, res) => {
  try {
    const table = await Table.create(req.body);
    const qrUrl = `${process.env.FRONTEND_URL}/order?table=${table.tableNumber}`;
    const qrCode = await QRCode.toDataURL(qrUrl);
    table.qrCode = qrCode;
    await table.save();
    res.status(201).json({ success: true, table });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/status', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const table = await Table.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json({ success: true, table });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:tableNumber/qr', async (req, res) => {
  try {
    const table = await Table.findOne({ tableNumber: req.params.tableNumber });
    if (!table) return res.status(404).json({ success: false, message: 'Table not found' });
    res.json({ success: true, qrCode: table.qrCode, tableNumber: table.tableNumber });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
