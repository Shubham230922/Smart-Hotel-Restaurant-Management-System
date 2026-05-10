import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiFilter, FiCheck, FiClock, FiX } from 'react-icons/fi';
import AdminLayout from '../../components/admin/AdminLayout';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const statusColors = { pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30', confirmed: 'bg-blue-500/20 text-blue-400 border-blue-500/30', preparing: 'bg-orange-500/20 text-orange-400 border-orange-500/30', ready: 'bg-green-500/20 text-green-400 border-green-500/30', delivered: 'bg-green-500/20 text-green-400 border-green-500/30', cancelled: 'bg-red-500/20 text-red-400 border-red-500/30' };
const payColors = { pending: 'bg-yellow-500/20 text-yellow-400', paid: 'bg-green-500/20 text-green-400' };

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    try {
      const { data } = await API.get('/orders');
      setOrders(data.orders || []);
    } catch { toast.error('Failed to load orders'); }
    finally { setLoading(false); }
  };

  const updateStatus = async (id, status) => {
    try {
      const { data } = await API.put(`/orders/${id}/status`, { status });
      setOrders(prev => prev.map(o => o._id === id ? { ...o, status: data.order.status } : o));
      toast.success('Status updated');
    } catch { toast.error('Update failed'); }
  };

  const updatePayment = async (id, paymentStatus) => {
    try {
      const { data } = await API.put(`/orders/${id}/payment`, { paymentStatus });
      setOrders(prev => prev.map(o => o._id === id ? { ...o, paymentStatus: data.order.paymentStatus } : o));
      toast.success('Payment updated');
    } catch { toast.error('Update failed'); }
  };

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter || o.paymentStatus === filter);

  return (
    <AdminLayout title="Manage Orders">
      <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide pb-2">
        {['all', 'pending', 'confirmed', 'preparing', 'ready', 'delivered', 'cancelled'].map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all capitalize ${filter === s ? 'gold-gradient text-black' : 'glass text-gray-400 hover:text-amber-400 border border-white/10'}`}>
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="bg-[#111] rounded-2xl h-24 shimmer" />)}</div>
      ) : filtered.length === 0 ? (
        <div className="glass rounded-2xl p-10 text-center border border-white/5">
          <p className="text-gray-400">No orders found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(order => (
            <motion.div key={order._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-4 border border-white/5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-white font-bold text-sm">{order.orderNumber}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${statusColors[order.status] || ''}`}>{order.status}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${payColors[order.paymentStatus] || ''}`}>{order.paymentStatus}</span>
                    {order.isQROrder && <span className="text-xs px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400">QR Order</span>}
                  </div>
                  <p className="text-gray-300 text-sm">{order.customerName} {order.tableNumber && `• Table ${order.tableNumber}`}</p>
                  <p className="text-gray-500 text-xs mt-1">{order.items?.map(i => `${i.name} x${i.quantity}`).join(', ')}</p>
                  <p className="text-gray-500 text-xs">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-amber-400 font-bold">₹{order.total?.toFixed(2)}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-white/5">
                <span className="text-gray-400 text-xs self-center">Status:</span>
                {['confirmed', 'preparing', 'ready', 'delivered', 'cancelled'].map(s => (
                  <button key={s} onClick={() => updateStatus(order._id, s)} disabled={order.status === s} className={`text-xs px-3 py-1 rounded-full border transition-all capitalize ${order.status === s ? 'border-amber-500 text-amber-400 bg-amber-500/10' : 'border-white/10 text-gray-400 hover:border-amber-500/40 hover:text-amber-400'}`}>
                    {s}
                  </button>
                ))}
                <div className="ml-auto">
                  {order.paymentStatus === 'pending' ? (
                    <button onClick={() => updatePayment(order._id, 'paid')} className="flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 transition-all">
                      <FiCheck /> Mark Paid
                    </button>
                  ) : (
                    <span className="flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-green-500/20 text-green-400">
                      <FiCheck /> Paid
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
};

export default Orders;
