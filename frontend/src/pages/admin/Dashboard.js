import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiShoppingBag, FiUsers, FiDollarSign, FiClock, FiTrendingUp, FiDownload } from 'react-icons/fi';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import AdminLayout from '../../components/admin/AdminLayout';
import API from '../../utils/api';

const StatCard = ({ icon: Icon, label, value, sub, color, delay }) => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay }} className="glass rounded-2xl p-5 border border-white/5 card-hover">
    <div className="flex items-start justify-between mb-3">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
        <Icon className="text-xl" />
      </div>
      <FiTrendingUp className="text-green-400 text-sm" />
    </div>
    <p className="text-gray-400 text-sm mb-1">{label}</p>
    <p className="text-white font-bold text-2xl font-serif">{value}</p>
    {sub && <p className="text-gray-500 text-xs mt-1">{sub}</p>}
  </motion.div>
);

const COLORS = ['#f59e0b', '#f97316', '#ef4444', '#8b5cf6', '#06b6d4'];

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/dashboard/stats').then(r => setStats(r.data.stats)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const weeklyData = stats?.weeklyRevenue?.map(d => ({ day: weekDays[d._id - 1] || d._id, revenue: d.revenue, orders: d.orders })) || [];
  const topDishesData = stats?.topDishes?.map(d => ({ name: d.name.split(' ').slice(0, 2).join(' '), orders: d.orderCount })) || [];

  return (
    <AdminLayout title="Dashboard">
      {loading ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {[...Array(4)].map((_, i) => <div key={i} className="bg-[#111] rounded-2xl h-32 shimmer" />)}
        </div>
      ) : (
        <>
          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
            <StatCard icon={FiDollarSign} label="Total Revenue" value={`₹${(stats?.totalRevenue || 0).toLocaleString()}`} sub={`Today: ₹${(stats?.todayRevenue || 0).toLocaleString()}`} color="bg-amber-500/20 text-amber-400" delay={0} />
            <StatCard icon={FiShoppingBag} label="Total Orders" value={stats?.totalOrders || 0} sub={`Today: ${stats?.todayOrders || 0}`} color="bg-orange-500/20 text-orange-400" delay={0.1} />
            <StatCard icon={FiUsers} label="Customers" value={stats?.totalCustomers || 0} sub="Registered users" color="bg-blue-500/20 text-blue-400" delay={0.2} />
            <StatCard icon={FiClock} label="Pending Orders" value={stats?.pendingOrders || 0} sub={`${stats?.pendingPayments || 0} pending payments`} color="bg-red-500/20 text-red-400" delay={0.3} />
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {/* Weekly Revenue */}
            <div className="lg:col-span-2 glass rounded-2xl p-5 border border-white/5">
              <h3 className="font-serif text-lg text-white mb-4">Weekly Revenue</h3>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={weeklyData.length > 0 ? weeklyData : [{ day: 'Mon', revenue: 5000 }, { day: 'Tue', revenue: 8000 }, { day: 'Wed', revenue: 6000 }, { day: 'Thu', revenue: 12000 }, { day: 'Fri', revenue: 15000 }, { day: 'Sat', revenue: 18000 }, { day: 'Sun', revenue: 14000 }]}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="day" stroke="#6b7280" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#6b7280" tick={{ fontSize: 12 }} />
                  <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '12px', color: '#fff' }} />
                  <Area type="monotone" dataKey="revenue" stroke="#f59e0b" strokeWidth={2} fill="url(#revenueGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Top Dishes Pie */}
            <div className="glass rounded-2xl p-5 border border-white/5">
              <h3 className="font-serif text-lg text-white mb-4">Top Dishes</h3>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie data={topDishesData.length > 0 ? topDishesData : [{ name: 'Biryani', orders: 2100 }, { name: 'Butter Chicken', orders: 1560 }, { name: 'Paneer', orders: 1240 }, { name: 'Brownie', orders: 1456 }, { name: 'Dosa', orders: 890 }]} cx="50%" cy="50%" innerRadius={40} outerRadius={70} dataKey="orders">
                    {(topDishesData.length > 0 ? topDishesData : [1, 2, 3, 4, 5]).map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '12px', color: '#fff' }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1 mt-2">
                {(topDishesData.length > 0 ? topDishesData : [{ name: 'Biryani', orders: 2100 }, { name: 'Butter Chicken', orders: 1560 }, { name: 'Paneer', orders: 1240 }]).slice(0, 3).map((d, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }} />
                      <span className="text-gray-400 truncate max-w-24">{d.name}</span>
                    </div>
                    <span className="text-white font-medium">{d.orders}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Orders Bar Chart */}
          <div className="glass rounded-2xl p-5 border border-white/5">
            <h3 className="font-serif text-lg text-white mb-4">Orders by Day</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={weeklyData.length > 0 ? weeklyData : [{ day: 'Mon', orders: 45 }, { day: 'Tue', orders: 62 }, { day: 'Wed', orders: 38 }, { day: 'Thu', orders: 78 }, { day: 'Fri', orders: 95 }, { day: 'Sat', orders: 112 }, { day: 'Sun', orders: 88 }]}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="day" stroke="#6b7280" tick={{ fontSize: 12 }} />
                <YAxis stroke="#6b7280" tick={{ fontSize: 12 }} />
                <Tooltip contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '12px', color: '#fff' }} />
                <Bar dataKey="orders" fill="#f97316" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </>
      )}
    </AdminLayout>
  );
};

export default Dashboard;
