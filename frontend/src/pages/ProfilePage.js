import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiShoppingBag, FiCalendar, FiStar, FiEdit2, FiSave } from 'react-icons/fi';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import toast from 'react-hot-toast';

const ProfilePage = () => {
  const { user, login } = useAuth();
  const [orders, setOrders] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [activeTab, setActiveTab] = useState('profile');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', address: user?.address || '' });

  useEffect(() => {
    if (user) {
      API.get('/orders').then(r => setOrders(r.data.orders || [])).catch(() => {});
      API.get('/reservations').then(r => setReservations(r.data.reservations || [])).catch(() => {});
    }
  }, [user]);

  const handleSave = async () => {
    try {
      await API.put('/auth/profile', form);
      toast.success('Profile updated!');
      setEditing(false);
    } catch { toast.error('Update failed'); }
  };

  const tabs = [
    { key: 'profile', label: 'Profile', icon: FiUser },
    { key: 'orders', label: `Orders (${orders.length})`, icon: FiShoppingBag },
    { key: 'reservations', label: `Reservations (${reservations.length})`, icon: FiCalendar },
  ];

  const statusColor = { pending: 'text-yellow-400', confirmed: 'text-blue-400', preparing: 'text-orange-400', ready: 'text-green-400', delivered: 'text-green-400', cancelled: 'text-red-400' };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <div className="pt-24 pb-16 px-4 md:px-8">
        <div className="container-max max-w-4xl">
          {/* Profile Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-6 mb-6 border border-white/10 flex items-center gap-5">
            <div className="w-20 h-20 gold-gradient rounded-full flex items-center justify-center text-black text-3xl font-bold font-serif shrink-0">
              {user?.name?.charAt(0)}
            </div>
            <div className="flex-1">
              <h1 className="font-serif text-2xl font-bold text-white">{user?.name}</h1>
              <p className="text-gray-400 text-sm">{user?.email}</p>
              <div className="flex items-center gap-3 mt-2">
                <span className="glass px-3 py-1 rounded-full text-amber-400 text-xs border border-amber-500/30 capitalize">{user?.role}</span>
                <span className="flex items-center gap-1 text-amber-400 text-xs">
                  <FiStar className="text-xs" style={{ fill: '#f59e0b' }} /> {user?.loyaltyPoints || 0} Loyalty Points
                </span>
              </div>
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6">
            {tabs.map(({ key, label, icon: Icon }) => (
              <button key={key} onClick={() => setActiveTab(key)} className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${activeTab === key ? 'gold-gradient text-black' : 'glass text-gray-300 hover:text-amber-400 border border-white/10'}`}>
                <Icon className="text-sm" /> {label}
              </button>
            ))}
          </div>

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-3xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-serif text-xl text-white">Personal Information</h2>
                <button onClick={() => editing ? handleSave() : setEditing(true)} className="flex items-center gap-2 btn-outline-gold text-sm py-2">
                  {editing ? <><FiSave /> Save</> : <><FiEdit2 /> Edit</>}
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[['Full Name', 'name', 'text'], ['Phone', 'phone', 'tel'], ['Address', 'address', 'text']].map(([label, key, type]) => (
                  <div key={key} className={key === 'address' ? 'md:col-span-2' : ''}>
                    <label className="text-gray-400 text-sm mb-2 block">{label}</label>
                    {editing ? (
                      <input type={type} value={form[key]} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className="input-dark" />
                    ) : (
                      <p className="text-white bg-white/5 rounded-xl px-4 py-3 text-sm">{form[key] || '—'}</p>
                    )}
                  </div>
                ))}
                <div>
                  <label className="text-gray-400 text-sm mb-2 block">Email</label>
                  <p className="text-white bg-white/5 rounded-xl px-4 py-3 text-sm">{user?.email}</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              {orders.length === 0 ? (
                <div className="glass rounded-3xl p-10 text-center border border-white/10">
                  <FiShoppingBag className="text-4xl text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-400">No orders yet</p>
                </div>
              ) : orders.map(order => (
                <div key={order._id} className="glass rounded-2xl p-5 border border-white/10">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="text-white font-bold">{order.orderNumber}</p>
                      <p className="text-gray-400 text-xs">{new Date(order.createdAt).toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-amber-400 font-bold">₹{order.total?.toFixed(2)}</p>
                      <span className={`text-xs font-medium capitalize ${statusColor[order.status] || 'text-gray-400'}`}>{order.status}</span>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm">{order.items?.map(i => `${i.name} x${i.quantity}`).join(', ')}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${order.paymentStatus === 'paid' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {order.paymentStatus}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {/* Reservations Tab */}
          {activeTab === 'reservations' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              {reservations.length === 0 ? (
                <div className="glass rounded-3xl p-10 text-center border border-white/10">
                  <FiCalendar className="text-4xl text-gray-600 mx-auto mb-3" />
                  <p className="text-gray-400">No reservations yet</p>
                </div>
              ) : reservations.map(res => (
                <div key={res._id} className="glass rounded-2xl p-5 border border-white/10">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-white font-bold">{res.reservationNumber}</p>
                      <p className="text-gray-400 text-sm">Table {res.tableNumber} • {res.guests} guests</p>
                      <p className="text-gray-400 text-sm">{new Date(res.date).toLocaleDateString()} at {res.timeSlot}</p>
                    </div>
                    <span className={`text-xs px-3 py-1 rounded-full capitalize ${res.status === 'confirmed' ? 'bg-green-500/20 text-green-400' : res.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'}`}>
                      {res.status}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ProfilePage;
