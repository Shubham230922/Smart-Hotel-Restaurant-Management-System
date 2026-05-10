import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import AdminLayout from '../../components/admin/AdminLayout';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const emptyForm = { title: '', description: '', code: '', discountType: 'percentage', discountValue: '', minOrderAmount: 0, maxDiscount: 0, validFrom: '', validTo: '', type: 'discount', usageLimit: 100 };

const Offers = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    API.get('/offers').then(r => setOffers(r.data.offers || [])).catch(() => toast.error('Failed to load')).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!form.title || !form.code || !form.discountValue || !form.validFrom || !form.validTo) { toast.error('Fill required fields'); return; }
    setSaving(true);
    try {
      if (editId) {
        const { data } = await API.put(`/offers/${editId}`, form);
        setOffers(prev => prev.map(o => o._id === editId ? data.offer : o));
        toast.success('Offer updated!');
      } else {
        const { data } = await API.post('/offers', form);
        setOffers(prev => [data.offer, ...prev]);
        toast.success('Offer created!');
      }
      setShowModal(false);
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this offer?')) return;
    try {
      await API.delete(`/offers/${id}`);
      setOffers(prev => prev.filter(o => o._id !== id));
      toast.success('Offer deleted');
    } catch { toast.error('Delete failed'); }
  };

  const typeColors = { discount: 'text-blue-400 bg-blue-500/20', combo: 'text-purple-400 bg-purple-500/20', festival: 'text-orange-400 bg-orange-500/20', loyalty: 'text-amber-400 bg-amber-500/20' };

  return (
    <AdminLayout title="Manage Offers">
      <div className="flex justify-end mb-6">
        <button onClick={() => { setForm(emptyForm); setEditId(null); setShowModal(true); }} className="btn-gold flex items-center gap-2">
          <FiPlus /> Add Offer
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => <div key={i} className="bg-[#111] rounded-2xl h-40 shimmer" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {offers.map(offer => (
            <motion.div key={offer._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-5 border border-white/5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-white font-semibold">{offer.title}</h3>
                  <span className={`text-xs px-2 py-0.5 rounded-full capitalize mt-1 inline-block ${typeColors[offer.type] || ''}`}>{offer.type}</span>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => { setForm({ ...offer }); setEditId(offer._id); setShowModal(true); }} className="p-1.5 text-blue-400 hover:bg-blue-500/10 rounded-lg"><FiEdit2 className="text-sm" /></button>
                  <button onClick={() => handleDelete(offer._id)} className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg"><FiTrash2 className="text-sm" /></button>
                </div>
              </div>
              <p className="text-gray-400 text-xs mb-3">{offer.description}</p>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between"><span className="text-gray-400">Code</span><span className="text-amber-400 font-bold">{offer.code}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Discount</span><span className="text-white">{offer.discountType === 'percentage' ? `${offer.discountValue}%` : `₹${offer.discountValue}`}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Min Order</span><span className="text-white">₹{offer.minOrderAmount}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Valid Until</span><span className="text-white">{new Date(offer.validTo).toLocaleDateString()}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Used</span><span className="text-white">{offer.usedCount}/{offer.usageLimit}</span></div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#111] rounded-3xl p-6 w-full max-w-md border border-white/10 max-h-[90vh] overflow-y-auto scrollbar-hide">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-xl text-white">{editId ? 'Edit Offer' : 'Add Offer'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full"><FiX /></button>
            </div>
            <div className="space-y-3">
              <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Offer Title *" className="input-dark" />
              <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Description *" rows={2} className="input-dark resize-none" />
              <input value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase() }))} placeholder="Coupon Code *" className="input-dark" />
              <div className="grid grid-cols-2 gap-3">
                <select value={form.discountType} onChange={e => setForm(f => ({ ...f, discountType: e.target.value }))} className="input-dark cursor-pointer">
                  <option value="percentage" className="bg-[#111]">Percentage</option>
                  <option value="flat" className="bg-[#111]">Flat Amount</option>
                </select>
                <input type="number" value={form.discountValue} onChange={e => setForm(f => ({ ...f, discountValue: e.target.value }))} placeholder="Discount Value *" className="input-dark" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input type="number" value={form.minOrderAmount} onChange={e => setForm(f => ({ ...f, minOrderAmount: e.target.value }))} placeholder="Min Order (₹)" className="input-dark" />
                <input type="number" value={form.maxDiscount} onChange={e => setForm(f => ({ ...f, maxDiscount: e.target.value }))} placeholder="Max Discount (₹)" className="input-dark" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="text-gray-400 text-xs mb-1 block">Valid From *</label><input type="date" value={form.validFrom} onChange={e => setForm(f => ({ ...f, validFrom: e.target.value }))} className="input-dark" /></div>
                <div><label className="text-gray-400 text-xs mb-1 block">Valid To *</label><input type="date" value={form.validTo} onChange={e => setForm(f => ({ ...f, validTo: e.target.value }))} className="input-dark" /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="input-dark cursor-pointer">
                  {['discount', 'combo', 'festival', 'loyalty'].map(t => <option key={t} value={t} className="bg-[#111] capitalize">{t}</option>)}
                </select>
                <input type="number" value={form.usageLimit} onChange={e => setForm(f => ({ ...f, usageLimit: e.target.value }))} placeholder="Usage Limit" className="input-dark" />
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowModal(false)} className="btn-outline-gold flex-1">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="btn-gold flex-1 disabled:opacity-50">{saving ? 'Saving...' : editId ? 'Update' : 'Create Offer'}</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Offers;
