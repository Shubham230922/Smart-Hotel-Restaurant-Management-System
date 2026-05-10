const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const Dish = require('../models/Dish');
const User = require('../models/User');
const Reservation = require('../models/Reservation');
const { protect, authorize } = require('../middleware/auth');

router.get('/stats', protect, authorize('admin'), async (req, res) => {
  try {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today); tomorrow.setDate(tomorrow.getDate() + 1);
    const thisMonth = new Date(today.getFullYear(), today.getMonth(), 1);

    const [totalOrders, todayOrders, totalRevenue, todayRevenue, totalCustomers, pendingOrders, pendingPayments, totalReservations] = await Promise.all([
      Order.countDocuments(),
      Order.countDocuments({ createdAt: { $gte: today, $lt: tomorrow } }),
      Order.aggregate([{ $match: { paymentStatus: 'paid' } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
      Order.aggregate([{ $match: { createdAt: { $gte: today, $lt: tomorrow }, paymentStatus: 'paid' } }, { $group: { _id: null, total: { $sum: '$total' } } }]),
      User.countDocuments({ role: 'customer' }),
      Order.countDocuments({ status: 'pending' }),
      Order.countDocuments({ paymentStatus: 'pending' }),
      Reservation.countDocuments(),
    ]);

    const weeklyRevenue = await Order.aggregate([
      { $match: { createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) }, paymentStatus: 'paid' } },
      { $group: { _id: { $dayOfWeek: '$createdAt' }, revenue: { $sum: '$total' }, orders: { $sum: 1 } } },
      { $sort: { '_id': 1 } }
    ]);

    const topDishes = await Dish.find().sort({ orderCount: -1 }).limit(5).select('name orderCount todayOrderCount image category');
    const monthlyRevenue = await Order.aggregate([
      { $match: { createdAt: { $gte: thisMonth }, paymentStatus: 'paid' } },
      { $group: { _id: { $dayOfMonth: '$createdAt' }, revenue: { $sum: '$total' } } },
      { $sort: { '_id': 1 } }
    ]);

    res.json({
      success: true,
      stats: {
        totalOrders, todayOrders,
        totalRevenue: totalRevenue[0]?.total || 0,
        todayRevenue: todayRevenue[0]?.total || 0,
        totalCustomers, pendingOrders, pendingPayments, totalReservations,
        weeklyRevenue, topDishes, monthlyRevenue
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
