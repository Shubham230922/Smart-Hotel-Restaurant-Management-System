const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Dish = require('../models/Dish');
const User = require('../models/User');
const Table = require('../models/Table');
const { protect, authorize } = require('../middleware/auth');
const { calculateGST } = require('../utils/helpers');

router.get('/table-status/:tableNumber', async (req, res) => {
  try {
    const table = await Table.findOne({ tableNumber: req.params.tableNumber });
    if (!table) return res.status(404).json({ success: false, message: 'Table not found' });
    res.json({ success: true, status: table.status, occupied: table.status === 'occupied' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const { customerName, customerPhone, tableNumber, items, orderType, isQROrder, notes } = req.body;
    let subtotal = 0;
    const orderItems = [];
    for (const item of items) {
      const dish = await Dish.findById(item.dish);
      if (!dish) continue;
      const itemTotal = dish.price * item.quantity;
      subtotal += itemTotal;
      orderItems.push({ dish: dish._id, name: dish.name, price: dish.price, quantity: item.quantity, total: itemTotal });
      await Dish.findByIdAndUpdate(dish._id, { $inc: { orderCount: 1, todayOrderCount: 1 } });
    }
    const gst = calculateGST(subtotal);
    const total = subtotal + gst;
    // Check if table is occupied
    if (isQROrder && tableNumber) {
      const table = await Table.findOne({ tableNumber });
      if (table && table.status === 'occupied') {
        return res.status(400).json({ success: false, message: 'Table is currently occupied. Please wait for payment confirmation.' });
      }
    }
    const order = await Order.create({
      customerName, customerPhone, tableNumber, items: orderItems,
      subtotal, gst, total, orderType, isQROrder, notes,
      customer: req.body.customerId || null
    });
    // Mark table as occupied
    if (isQROrder && tableNumber) {
      await Table.findOneAndUpdate({ tableNumber }, { status: 'occupied', currentOrder: order._id });
    }
    if (req.body.customerId) {
      await User.findByIdAndUpdate(req.body.customerId, { $inc: { loyaltyPoints: Math.floor(total / 100) } });
    }
    res.status(201).json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/', protect, async (req, res) => {
  try {
    const { status, paymentStatus, date, tableNumber } = req.query;
    let query = {};
    if (req.user.role === 'customer') query.customer = req.user._id;
    if (status) query.status = status;
    if (paymentStatus) query.paymentStatus = paymentStatus;
    if (tableNumber) query.tableNumber = tableNumber;
    if (date) {
      const start = new Date(date); start.setHours(0, 0, 0, 0);
      const end = new Date(date); end.setHours(23, 59, 59, 999);
      query.createdAt = { $gte: start, $lte: end };
    }
    const orders = await Order.find(query).populate('items.dish', 'name image').sort('-createdAt');
    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/:id', protect, async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('items.dish').populate('customer', 'name email phone');
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.put('/:id/payment', protect, authorize('admin', 'staff'), async (req, res) => {
  try {
    const { paymentStatus, paymentMethod } = req.body;
    const order = await Order.findByIdAndUpdate(req.params.id, { paymentStatus, paymentMethod }, { new: true });
    // Free the table when payment is confirmed
    if (paymentStatus === 'paid' && order.tableNumber && order.isQROrder) {
      await Table.findOneAndUpdate({ tableNumber: order.tableNumber }, { status: 'available', currentOrder: null });
    }
    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
