import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiX } from 'react-icons/fi';
import { GiTable } from 'react-icons/gi';
import AdminLayout from '../../components/admin/AdminLayout';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const statusColors = { available: 'text-green-400 bg-green-500/20 border-green-500/30', occupied: 'text-red-400 bg-red-500/20 border-red-500/30', reserved: 'text-yellow-400 bg-yellow-500/20 border-yellow-500/30', maintenance: 'text-gray-400 bg-gray-500/20 border-gray-500/30' };

const Tables = () => {
  const [tables, setTables] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ tableNumber: '', capacity: 4, location: 'indoor' });
  const [qrModal, setQrModal] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    API.get('/tables').then(r => setTables(r.data.tables || [])).catch(() => toast.error('Failed to load')).finally(() => setLoading(false));
  }, []);

  const handleAdd = async () => {
    if (!form.tableNumber) { toast.error('Enter table number'); return; }
    setSaving(true);
    try {
      const { data } = await API.post('/tables', form);
      setTables(prev => [...prev, data.table]);
      setShowModal(false);
      toast.success('Table added with QR code!');
    } catch (err) { toast.error(err.response?.data?.message || 'Failed to add table'); }
    finally { setSaving(false); }
  };

  const updateStatus = async (id, status) => {
    try {
      const { data } = await API.put(`/tables/${id}/status`, { status });
      setTables(prev => prev.map(t => t._id === id ? { ...t, status: data.table.status } : t));
      toast.success('Status updated');
    } catch { toast.error('Update failed'); }
  };

  return (
    <AdminLayout title="Tables & QR Codes">
      <div className="flex justify-end mb-6">
        <button onClick={() => setShowModal(true)} className="btn-gold flex items-center gap-2">
          <FiPlus /> Add Table
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => <div key={i} className="bg-[#111] rounded-2xl h-40 shimmer" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {tables.map(table => (
            <motion.div key={table._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-4 border border-white/5 text-center">
              <GiTable className="text-4xl text-amber-400 mx-auto mb-2" />
              <p className="text-white font-bold text-lg">{table.tableNumber}</p>
              <p className="text-gray-400 text-xs mb-1">{table.capacity} seats • {table.location}</p>
              <span className={`text-xs px-2 py-0.5 rounded-full border capitalize ${statusColors[table.status] || ''}`}>{table.status}</span>

              <div className="flex gap-1 mt-3">
                {['available', 'occupied', 'reserved'].map(s => (
                  <button key={s} onClick={() => updateStatus(table._id, s)} disabled={table.status === s} className={`flex-1 text-[10px] py-1 rounded-lg transition-all capitalize ${table.status === s ? 'bg-amber-500/20 text-amber-400' : 'bg-white/5 text-gray-400 hover:text-amber-400'}`}>
                    {s.charAt(0).toUpperCase()}
                  </button>
                ))}
              </div>

              {table.qrCode && (
                <button onClick={() => setQrModal(table)} className="w-full mt-2 py-1.5 text-xs text-amber-400 border border-amber-500/20 rounded-xl hover:bg-amber-500/10 transition-all">
                  View QR Code
                </button>
              )}
            </motion.div>
          ))}
        </div>
      )}

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#111] rounded-3xl p-6 w-full max-w-sm border border-white/10">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-xl text-white">Add Table</h2>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full"><FiX /></button>
            </div>
            <div className="space-y-3">
              <input value={form.tableNumber} onChange={e => setForm(f => ({ ...f, tableNumber: e.target.value }))} placeholder="Table Number (e.g. T13)" className="input-dark" />
              <input type="number" value={form.capacity} onChange={e => setForm(f => ({ ...f, capacity: e.target.value }))} placeholder="Capacity" min={1} className="input-dark" />
              <select value={form.location} onChange={e => setForm(f => ({ ...f, location: e.target.value }))} className="input-dark cursor-pointer">
                {['indoor', 'outdoor', 'rooftop', 'private'].map(l => <option key={l} value={l} className="bg-[#111] capitalize">{l}</option>)}
              </select>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowModal(false)} className="btn-outline-gold flex-1">Cancel</button>
                <button onClick={handleAdd} disabled={saving} className="btn-gold flex-1 disabled:opacity-50">{saving ? 'Adding...' : 'Add Table'}</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* QR Modal */}
      {qrModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#111] rounded-3xl p-6 w-full max-w-xs border border-white/10 text-center">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-xl text-white">Table {qrModal.tableNumber}</h2>
              <button onClick={() => setQrModal(null)} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full"><FiX /></button>
            </div>
            <div className="bg-white p-4 rounded-2xl mb-4 inline-block">
              <img src={qrModal.qrCode} alt="QR Code" className="w-48 h-48" />
            </div>
            <p className="text-gray-400 text-sm mb-4">Scan to order from Table {qrModal.tableNumber}</p>
            <a href={qrModal.qrCode} download={`table-${qrModal.tableNumber}-qr.png`} className="btn-gold w-full block">
              Download QR
            </a>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Tables;
