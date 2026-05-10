const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Reservation = require('../models/Reservation');
const Dish = require('../models/Dish');
const XLSX = require('xlsx');
const { protect, authorize } = require('../middleware/auth');

router.get('/orders', protect, authorize('admin'), async (req, res) => {
  try {
    const { month, year } = req.query;
    const start = new Date(year || new Date().getFullYear(), (month || new Date().getMonth() + 1) - 1, 1);
    const end = new Date(start.getFullYear(), start.getMonth() + 1, 0, 23, 59, 59);
    const orders = await Order.find({ createdAt: { $gte: start, $lte: end } }).populate('items.dish', 'name');

    const data = orders.map(o => ({
      'Order Number': o.orderNumber,
      'Customer': o.customerName,
      'Phone': o.customerPhone || '',
      'Table': o.tableNumber || '',
      'Items': o.items.map(i => `${i.name} x${i.quantity}`).join(', '),
      'Subtotal': o.subtotal,
      'GST': o.gst,
      'Total': o.total,
      'Status': o.status,
      'Payment': o.paymentStatus,
      'Date': new Date(o.createdAt).toLocaleDateString(),
    }));

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(data);
    XLSX.utils.book_append_sheet(wb, ws, 'Orders');
    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

    res.setHeader('Content-Disposition', `attachment; filename=orders-${month || 'all'}-${year || new Date().getFullYear()}.xlsx`);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/reservations', protect, authorize('admin'), async (req, res) => {
  try {
    const reservations = await Reservation.find().sort('-createdAt');
    const data = reservations.map(r => ({
      'Reservation No': r.reservationNumber,
      'Customer': r.customerName,
      'Phone': r.customerPhone,
      'Table': r.tableNumber,
      'Date': new Date(r.date).toLocaleDateString(),
      'Time': r.timeSlot,
      'Guests': r.guests,
      'Status': r.status,
      'Fee': r.reservationFee,
    }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(data), 'Reservations');
    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
    res.setHeader('Content-Disposition', 'attachment; filename=reservations.xlsx');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/dishes', protect, authorize('admin'), async (req, res) => {
  try {
    const dishes = await Dish.find().sort({ orderCount: -1 });
    const data = dishes.map(d => ({
      'Name': d.name, 'Category': d.category, 'Price': d.price,
      'Total Orders': d.orderCount, 'Today Orders': d.todayOrderCount,
      'Rating': d.rating, 'Available': d.isAvailable ? 'Yes' : 'No',
    }));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(data), 'Dishes');
    const buffer = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });
    res.setHeader('Content-Disposition', 'attachment; filename=dishes-report.xlsx');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.send(buffer);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
