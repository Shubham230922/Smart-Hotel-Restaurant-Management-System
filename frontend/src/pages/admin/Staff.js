import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiX } from 'react-icons/fi';
import AdminLayout from '../../components/admin/AdminLayout';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const emptyForm = { name: '', phone: '', email: '', role: '', department: 'service', salary: '', advanceAmount: 0, performance: 5 };

const Staff = () => {
  const [staff, setStaff] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [attendanceModal, setAttendanceModal] = useState(null);
  const [attForm, setAttForm] = useState({ date: new Date().toISOString().split('T')[0], status: 'present', checkIn: '09:00', checkOut: '18:00' });

  useEffect(() => {
    API.get('/staff').then(r => setStaff(r.data.staff || [])).catch(() => toast.error('Failed to load')).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    if (!form.name || !form.phone || !form.role || !form.salary) { toast.error('Fill required fields'); return; }
    setSaving(true);
    try {
      if (editId) {
        const { data } = await API.put(`/staff/${editId}`, form);
        setStaff(prev => prev.map(s => s._id === editId ? data.staff : s));
        toast.success('Staff updated!');
      } else {
        const { data } = await API.post('/staff', form);
        setStaff(prev => [data.staff, ...prev]);
        toast.success('Staff added!');
      }
      setShowModal(false);
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this staff member?')) return;
    try {
      await API.delete(`/staff/${id}`);
      setStaff(prev => prev.filter(s => s._id !== id));
      toast.success('Staff deleted');
    } catch { toast.error('Delete failed'); }
  };

  const markAttendance = async () => {
    try {
      await API.post(`/staff/${attendanceModal}/attendance`, attForm);
      toast.success('Attendance marked!');
      setAttendanceModal(null);
    } catch { toast.error('Failed to mark attendance'); }
  };

  const deptColors = { kitchen: 'text-orange-400 bg-orange-500/20', service: 'text-blue-400 bg-blue-500/20', management: 'text-purple-400 bg-purple-500/20', housekeeping: 'text-green-400 bg-green-500/20', security: 'text-red-400 bg-red-500/20' };

  return (
    <AdminLayout title="Staff Management">
      <div className="flex justify-end mb-6">
        <button onClick={() => { setForm(emptyForm); setEditId(null); setShowModal(true); }} className="btn-gold flex items-center gap-2">
          <FiPlus /> Add Staff
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="bg-[#111] rounded-2xl h-40 shimmer" />)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {staff.map(s => (
            <motion.div key={s._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-5 border border-white/5">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 gold-gradient rounded-full flex items-center justify-center text-black font-bold text-lg">
                    {s.name?.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{s.name}</p>
                    <p className="text-gray-400 text-xs">{s.role}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  <button onClick={() => { setForm({ ...s }); setEditId(s._id); setShowModal(true); }} className="p-1.5 text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all"><FiEdit2 className="text-sm" /></button>
                  <button onClick={() => handleDelete(s._id)} className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-all"><FiTrash2 className="text-sm" /></button>
                </div>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between"><span className="text-gray-400">Phone</span><span className="text-white">{s.phone}</span></div>
                <div className="flex justify-between"><span className="text-gray-400">Salary</span><span className="text-amber-400 font-medium">₹{s.salary?.toLocaleString()}</span></div>
                {s.advanceAmount > 0 && <div className="flex justify-between"><span className="text-gray-400">Advance</span><span className="text-red-400">₹{s.advanceAmount?.toLocaleString()}</span></div>}
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Department</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] capitalize ${deptColors[s.department] || 'text-gray-400 bg-gray-500/20'}`}>{s.department}</span>
                </div>
                <div className="flex justify-between"><span className="text-gray-400">Performance</span><span className="text-green-400">{s.performance}/10</span></div>
              </div>
              <button onClick={() => setAttendanceModal(s._id)} className="w-full mt-3 py-1.5 text-xs text-amber-400 border border-amber-500/20 rounded-xl hover:bg-amber-500/10 transition-all">
                Mark Attendance
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#111] rounded-3xl p-6 w-full max-w-md border border-white/10 max-h-[90vh] overflow-y-auto scrollbar-hide">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-xl text-white">{editId ? 'Edit Staff' : 'Add Staff'}</h2>
              <button onClick={() => setShowModal(false)} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full"><FiX /></button>
            </div>
            <div className="space-y-3">
              {[['name', 'Full Name *', 'text'], ['phone', 'Phone *', 'tel'], ['email', 'Email', 'email'], ['role', 'Role/Position *', 'text']].map(([key, placeholder, type]) => (
                <input key={key} type={type} value={form[key] || ''} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} placeholder={placeholder} className="input-dark" />
              ))}
              <div className="grid grid-cols-2 gap-3">
                <select value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))} className="input-dark cursor-pointer">
                  {['kitchen', 'service', 'management', 'housekeeping', 'security'].map(d => <option key={d} value={d} className="bg-[#111] capitalize">{d}</option>)}
                </select>
                <input type="number" value={form.salary || ''} onChange={e => setForm(f => ({ ...f, salary: e.target.value }))} placeholder="Salary (₹) *" className="input-dark" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input type="number" value={form.advanceAmount || 0} onChange={e => setForm(f => ({ ...f, advanceAmount: e.target.value }))} placeholder="Advance Amount" className="input-dark" />
                <input type="number" value={form.performance || 5} min={1} max={10} onChange={e => setForm(f => ({ ...f, performance: e.target.value }))} placeholder="Performance (1-10)" className="input-dark" />
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setShowModal(false)} className="btn-outline-gold flex-1">Cancel</button>
                <button onClick={handleSave} disabled={saving} className="btn-gold flex-1 disabled:opacity-50">{saving ? 'Saving...' : editId ? 'Update' : 'Add Staff'}</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}

      {/* Attendance Modal */}
      {attendanceModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-[#111] rounded-3xl p-6 w-full max-w-sm border border-white/10">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-serif text-xl text-white">Mark Attendance</h2>
              <button onClick={() => setAttendanceModal(null)} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full"><FiX /></button>
            </div>
            <div className="space-y-3">
              <input type="date" value={attForm.date} onChange={e => setAttForm(f => ({ ...f, date: e.target.value }))} className="input-dark" />
              <select value={attForm.status} onChange={e => setAttForm(f => ({ ...f, status: e.target.value }))} className="input-dark cursor-pointer">
                {['present', 'absent', 'half-day', 'leave'].map(s => <option key={s} value={s} className="bg-[#111] capitalize">{s}</option>)}
              </select>
              {attForm.status !== 'absent' && (
                <div className="grid grid-cols-2 gap-3">
                  <input type="time" value={attForm.checkIn} onChange={e => setAttForm(f => ({ ...f, checkIn: e.target.value }))} className="input-dark" />
                  <input type="time" value={attForm.checkOut} onChange={e => setAttForm(f => ({ ...f, checkOut: e.target.value }))} className="input-dark" />
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <button onClick={() => setAttendanceModal(null)} className="btn-outline-gold flex-1">Cancel</button>
                <button onClick={markAttendance} className="btn-gold flex-1">Save</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Staff;
