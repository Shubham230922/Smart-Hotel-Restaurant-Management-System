import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiSearch, FiX, FiCheck } from 'react-icons/fi';
import AdminLayout from '../../components/admin/AdminLayout';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const categories = ['veg', 'non-veg', 'fast-food', 'south-indian', 'chinese', 'drinks', 'juice', 'ice-cream', 'desserts', 'combo'];

const emptyForm = { name: '', description: '', price: '', category: 'veg', preparationTime: 20, spiceLevel: 'medium', discount: 0, isAvailable: true, isBestSeller: false, isTrending: false, isTodaySpecial: false, isChefRecommended: false };

const Dishes = () => {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchDishes(); }, []);

  const fetchDishes = async () => {
    try {
      const { data } = await API.get('/dishes?available=false');
      setDishes(data.dishes || []);
    } catch { toast.error('Failed to load dishes'); }
    finally { setLoading(false); }
  };

  const openAdd = () => { setForm(emptyForm); setEditId(null); setImageFile(null); setShowModal(true); };
  const openEdit = (dish) => { setForm({ ...dish }); setEditId(dish._id); setImageFile(null); setShowModal(true); };

  const handleSave = async () => {
    if (!form.name || !form.price || !form.category) { toast.error('Fill required fields'); return; }
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (imageFile) fd.append('image', imageFile);
      if (editId) {
        const { data } = await API.put(`/dishes/${editId}`, fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        setDishes(prev => prev.map(d => d._id === editId ? data.dish : d));
        toast.success('Dish updated!');
      } else {
        const { data } = await API.post('/dishes', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
        setDishes(prev => [data.dish, ...prev]);
        toast.success('Dish added!');
      }
      setShowModal(false);
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this dish?')) return;
    try {
      await API.delete(`/dishes/${id}`);
      setDishes(prev => prev.filter(d => d._id !== id));
      toast.success('Dish deleted');
    } catch { toast.error('Delete failed'); }
  };

  const filtered = dishes.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <AdminLayout title="Manage Dishes">
      <div className="flex items-center justify-between mb-6">
        <div className="relative flex-1 max-w-sm">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search dishes..." className="input-dark pl-10 py-2 text-sm" />
        </div>
        <button onClick={openAdd} className="btn-gold flex items-center gap-2 ml-4">
          <FiPlus /> Add Dish
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(8)].map((_, i) => <div key={i} className="bg-[#111] rounded-2xl h-48 shimmer" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map(dish => (
            <motion.div key={dish._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl overflow-hidden border border-white/5 group">
              <div className="relative h-36 overflow-hidden">
                <img src={dish.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300'} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300'; }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-2 right-2 flex gap-1">
                  {!dish.isAvailable && <span className="bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded">Unavailable</span>}
                  {dish.isBestSeller && <span className="bg-amber-500 text-black text-[10px] px-1.5 py-0.5 rounded">Best Seller</span>}
                </div>
              </div>
              <div className="p-3">
                <p className="text-white text-sm font-medium truncate">{dish.name}</p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-amber-400 font-bold text-sm">₹{dish.price}</span>
                  <span className="text-gray-500 text-xs capitalize">{dish.category}</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <button onClick={() => openEdit(dish)} className="flex-1 flex items-center justify-center gap-1 py-1.5 text-xs text-blue-400 hover:bg-blue-500/10 rounded-lg border border-blue-500/20 transition-all">
                    <FiEdit2 /> Edit
                  </button>
                  <button onClick={() => handleDelete(dish._id)} className="flex-1 flex items-center justify-center gap-1 py-1.5 text-xs text-red-400 hover:bg-red-500/10 rounded-lg border border-red-500/20 transition-all">
                    <FiTrash2 /> Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#111] rounded-3xl p-6 w-full max-w-lg border border-white/10 max-h-[90vh] overflow-y-auto scrollbar-hide">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-xl text-white">{editId ? 'Edit Dish' : 'Add New Dish'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full">
                <FiX />
              </button>
            </div>
            <div className="space-y-4">
              <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Dish name *" className="input-dark" />
              <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Description *" rows={2} className="input-dark resize-none" />
              <div className="grid grid-cols-2 gap-3">
                <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} placeholder="Price (₹) *" className="input-dark" />
                <input type="number" value={form.discount} onChange={e => setForm(f => ({ ...f, discount: e.target.value }))} placeholder="Discount %" className="input-dark" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <select value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))} className="input-dark cursor-pointer">
                  {categories.map(c => <option key={c} value={c} className="bg-[#111] capitalize">{c}</option>)}
                </select>
                <select value={form.spiceLevel} onChange={e => setForm(f => ({ ...f, spiceLevel: e.target.value }))} className="input-dark cursor-pointer">
                  {['mild', 'medium', 'hot', 'extra-hot'].map(s => <option key={s} value={s} className="bg-[#111] capitalize">{s}</option>)}
                </select>
              </div>
              <input type="number" value={form.preparationTime} onChange={e => setForm(f => ({ ...f, preparationTime: e.target.value }))} placeholder="Prep time (minutes)" className="input-dark" />
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Dish Image</label>
                <input type="file" accept="image/*" onChange={e => setImageFile(e.target.files[0])} className="input-dark text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[['isAvailable', 'Available'], ['isBestSeller', 'Best Seller'], ['isTrending', 'Trending'], ['isTodaySpecial', "Today's Special"], ['isChefRecommended', 'Chef Recommended']].map(([key, label]) => (
                  <label key={key} className="flex items-center gap-2 cursor-pointer">
                    <div onClick={() => setForm(f => ({ ...f, [key]: !f[key] }))} className={`w-10 h-5 rounded-full transition-colors relative ${form[key] ? 'bg-amber-500' : 'bg-gray-600'}`}>
                      <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full transition-transform ${form[key] ? 'translate-x-5' : 'translate-x-0.5'}`} />
                    </div>
                    <span className="text-gray-300 text-sm">{label}</span>
                  </label>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowModal(false)} className="btn-outline-gold flex-1">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="btn-gold flex-1 disabled:opacity-50">
                  {saving ? 'Saving...' : editId ? 'Update Dish' : 'Add Dish'}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Dishes;
