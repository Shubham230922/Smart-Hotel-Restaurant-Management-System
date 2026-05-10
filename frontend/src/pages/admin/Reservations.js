import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiX } from 'react-icons/fi';
import AdminLayout from '../../components/admin/AdminLayout';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const Reservations = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    API.get('/reservations').then(r => setReservations(r.data.reservations || [])).catch(() => toast.error('Failed to load')).finally(() => setLoading(false));
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const { data } = await API.put(`/reservations/${id}/status`, { status });
      setReservations(prev => prev.map(r => r._id === id ? { ...r, status: data.reservation.status } : r));
      toast.success('Status updated');
    } catch { toast.error('Update failed'); }
  };

  const filtered = filter === 'all' ? reservations : reservations.filter(r => r.status === filter);
  const statusColor = { pending: 'text-yellow-400 bg-yellow-500/20', confirmed: 'text-green-400 bg-green-500/20', cancelled: 'text-red-400 bg-red-500/20', completed: 'text-blue-400 bg-blue-500/20' };

  return (
    <AdminLayout title="Manage Reservations">
      <div className="flex gap-2 mb-6 overflow-x-auto scrollbar-hide">
        {['all', 'pending', 'confirmed', 'cancelled', 'completed'].map(s => (
          <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all capitalize ${filter === s ? 'gold-gradient text-black' : 'glass text-gray-400 hover:text-amber-400 border border-white/10'}`}>{s}</button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">{[...Array(5)].map((_, i) => <div key={i} className="bg-[#111] rounded-2xl h-20 shimmer" />)}</div>
      ) : (
        <div className="space-y-3">
          {filtered.map(res => (
            <motion.div key={res._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-4 border border-white/5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-white font-bold text-sm">{res.reservationNumber}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${statusColor[res.status] || ''}`}>{res.status}</span>
                  </div>
                  <p className="text-gray-300 text-sm">{res.customerName} • {res.customerPhone}</p>
                  <p className="text-gray-400 text-xs">Table {res.tableNumber} • {res.guests} guests • {new Date(res.date).toLocaleDateString()} at {res.timeSlot}</p>
                  {res.occasion && <p className="text-amber-400 text-xs mt-1">Occasion: {res.occasion}</p>}
                  {res.specialRequests && <p className="text-gray-500 text-xs">Note: {res.specialRequests}</p>}
                </div>
                <div className="text-right">
                  <p className="text-amber-400 font-bold text-sm">₹{res.reservationFee}</p>
                  <p className="text-gray-500 text-xs">Reservation Fee</p>
                </div>
              </div>
              {res.status === 'pending' && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-white/5">
                  <button onClick={() => updateStatus(res._id, 'confirmed')} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 hover:bg-green-500/30 transition-all">
                    <FiCheck /> Confirm
                  </button>
                  <button onClick={() => updateStatus(res._id, 'cancelled')} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30 transition-all">
                    <FiX /> Cancel
                  </button>
                  <button onClick={() => updateStatus(res._id, 'completed')} className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30 transition-all ml-auto">
                    Mark Completed
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      )}
    </AdminLayout>
  );
};

export default Reservations;
