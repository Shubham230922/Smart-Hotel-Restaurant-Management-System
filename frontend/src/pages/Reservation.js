import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiUsers, FiCheck, FiLock } from 'react-icons/fi';
import { GiTable } from 'react-icons/gi';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const timeSlots = ['12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '7:00 PM', '8:00 PM', '9:00 PM', '10:00 PM'];

const Reservation = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tables, setTables] = useState([]);
  const [form, setForm] = useState({
    customerName: user?.name || '',
    customerPhone: user?.phone || '',
    customerEmail: user?.email || '',
    tableNumber: '',
    date: '',
    timeSlot: '',
    guests: 2,
    specialRequests: '',
    occasion: '',
  });
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    API.get('/tables').then(r => setTables(r.data.tables || [])).catch(() => {});
  }, []);

  const handleSubmit = async () => {
    if (!form.tableNumber || !form.date || !form.timeSlot) {
      toast.error('Please fill all required fields');
      return;
    }
    setLoading(true);
    try {
      const { data } = await API.post('/reservations', { ...form, customerId: user?._id });
      setConfirmed(data.reservation);
      toast.success('Table reserved successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Reservation failed');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-3xl p-10 border border-amber-500/20 text-center max-w-md w-full">
            <FiLock className="text-5xl text-amber-400 mx-auto mb-4" />
            <h2 className="font-serif text-3xl font-bold text-white mb-2">Login Required</h2>
            <p className="text-gray-400 mb-6">Please login or create an account to make a table reservation.</p>
            <div className="flex gap-3">
              <button onClick={() => navigate('/login', { state: { from: '/reservation' } })} className="btn-gold flex-1">Login</button>
              <button onClick={() => navigate('/register')} className="btn-outline-gold flex-1">Register</button>
            </div>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  if (confirmed) {
    return (
      <div className="min-h-screen bg-[#0a0a0a]">
        <Navbar />
        <div className="pt-32 pb-16 px-4 flex items-center justify-center">
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass rounded-3xl p-8 max-w-md w-full text-center border border-green-500/30">
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-5">
              <FiCheck className="text-green-400 text-3xl" />
            </div>
            <h2 className="font-serif text-3xl font-bold text-white mb-2">Reservation Confirmed!</h2>
            <p className="text-gray-400 mb-6">Your table has been reserved successfully.</p>
            <div className="glass rounded-2xl p-4 text-left space-y-3 mb-6">
              {[
                ['Reservation No', confirmed.reservationNumber],
                ['Table', `Table ${confirmed.tableNumber}`],
                ['Date', new Date(confirmed.date).toLocaleDateString()],
                ['Time', confirmed.timeSlot],
                ['Guests', confirmed.guests],
                ['Reservation Fee', `₹${confirmed.reservationFee}`],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-gray-400">{label}</span>
                  <span className="text-white font-medium">{value}</span>
                </div>
              ))}
            </div>
            <p className="text-amber-400 text-sm">Reservation fee will be added to your final bill</p>
            <button onClick={() => { setConfirmed(null); setStep(1); setForm({ ...form, tableNumber: '', date: '', timeSlot: '' }); }} className="btn-gold mt-4 w-full">
              Make Another Reservation
            </button>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <div className="pt-24 pb-16 px-4 md:px-8">
        <div className="container-max max-w-4xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Book a Table</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2">Reserve Your Table</h1>
            <p className="text-gray-400 mt-3">Secure your perfect dining experience</p>
          </motion.div>

          {/* Steps */}
          <div className="flex items-center justify-center gap-4 mb-10">
            {['Select Table', 'Date & Time', 'Your Details'].map((s, i) => (
              <React.Fragment key={i}>
                <div className={`flex items-center gap-2 ${step > i + 1 ? 'text-green-400' : step === i + 1 ? 'text-amber-400' : 'text-gray-500'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${step > i + 1 ? 'bg-green-500/20 border-green-500' : step === i + 1 ? 'bg-amber-500/20 border-amber-500' : 'border-gray-600'}`}>
                    {step > i + 1 ? <FiCheck /> : i + 1}
                  </div>
                  <span className="text-sm hidden md:block">{s}</span>
                </div>
                {i < 2 && <div className={`flex-1 h-0.5 max-w-16 ${step > i + 1 ? 'bg-green-500' : 'bg-gray-700'}`} />}
              </React.Fragment>
            ))}
          </div>

          <div className="glass rounded-3xl p-6 md:p-8 border border-white/10">
            {/* Step 1: Select Table */}
            {step === 1 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3 className="font-serif text-2xl text-white mb-6 flex items-center gap-2">
                  <GiTable className="text-amber-400" /> Select Your Table
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {(tables.length > 0 ? tables : Array.from({ length: 12 }, (_, i) => ({ _id: i, tableNumber: `T${String(i + 1).padStart(2, '0')}`, capacity: i < 4 ? 2 : i < 8 ? 4 : 6, location: i < 6 ? 'indoor' : 'outdoor', status: 'available' }))).map(table => (
                    <button
                      key={table._id}
                      onClick={() => table.status === 'available' && setForm(f => ({ ...f, tableNumber: table.tableNumber }))}
                      disabled={table.status !== 'available'}
                      className={`p-4 rounded-2xl border-2 transition-all duration-200 text-center ${
                        form.tableNumber === table.tableNumber
                          ? 'border-amber-500 bg-amber-500/10 text-amber-400'
                          : table.status !== 'available'
                          ? 'border-red-500/30 bg-red-500/5 text-red-400/50 cursor-not-allowed'
                          : 'border-white/10 hover:border-amber-500/40 text-gray-300 hover:text-amber-400'
                      }`}
                    >
                      <GiTable className="text-2xl mx-auto mb-2" />
                      <p className="font-bold text-sm">{table.tableNumber}</p>
                      <p className="text-xs opacity-70">{table.capacity} seats</p>
                      <p className="text-xs opacity-70 capitalize">{table.location}</p>
                      <span className={`text-[10px] font-bold mt-1 block ${table.status === 'available' ? 'text-green-400' : 'text-red-400'}`}>
                        {table.status}
                      </span>
                    </button>
                  ))}
                </div>
                <button onClick={() => form.tableNumber && setStep(2)} disabled={!form.tableNumber} className="btn-gold mt-6 w-full disabled:opacity-50 disabled:cursor-not-allowed">
                  Continue
                </button>
              </motion.div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3 className="font-serif text-2xl text-white mb-6 flex items-center gap-2">
                  <FiCalendar className="text-amber-400" /> Select Date & Time
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Date *</label>
                    <input type="date" value={form.date} min={new Date().toISOString().split('T')[0]} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} className="input-dark" />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Number of Guests *</label>
                    <input type="number" value={form.guests} min={1} max={10} onChange={e => setForm(f => ({ ...f, guests: e.target.value }))} className="input-dark" />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="text-gray-400 text-sm mb-3 block flex items-center gap-2"><FiClock /> Select Time Slot *</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {timeSlots.map(slot => (
                      <button key={slot} onClick={() => setForm(f => ({ ...f, timeSlot: slot }))} className={`py-3 rounded-xl text-sm font-medium border transition-all ${form.timeSlot === slot ? 'border-amber-500 bg-amber-500/10 text-amber-400' : 'border-white/10 text-gray-300 hover:border-amber-500/40 hover:text-amber-400'}`}>
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-outline-gold flex-1">Back</button>
                  <button onClick={() => form.date && form.timeSlot && setStep(3)} disabled={!form.date || !form.timeSlot} className="btn-gold flex-1 disabled:opacity-50">Continue</button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Details */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h3 className="font-serif text-2xl text-white mb-6 flex items-center gap-2">
                  <FiUsers className="text-amber-400" /> Your Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Full Name *</label>
                    <input value={form.customerName} onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))} placeholder="Your name" className="input-dark" />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Phone *</label>
                    <input value={form.customerPhone} onChange={e => setForm(f => ({ ...f, customerPhone: e.target.value }))} placeholder="Phone number" className="input-dark" />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Email</label>
                    <input value={form.customerEmail} onChange={e => setForm(f => ({ ...f, customerEmail: e.target.value }))} placeholder="Email address" className="input-dark" />
                  </div>
                  <div>
                    <label className="text-gray-400 text-sm mb-2 block">Occasion</label>
                    <select value={form.occasion} onChange={e => setForm(f => ({ ...f, occasion: e.target.value }))} className="input-dark cursor-pointer">
                      <option value="" className="bg-[#111]">Select occasion</option>
                      {['Birthday', 'Anniversary', 'Business Dinner', 'Date Night', 'Family Gathering', 'Other'].map(o => <option key={o} value={o} className="bg-[#111]">{o}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mb-6">
                  <label className="text-gray-400 text-sm mb-2 block">Special Requests</label>
                  <textarea value={form.specialRequests} onChange={e => setForm(f => ({ ...f, specialRequests: e.target.value }))} placeholder="Any special requests..." rows={3} className="input-dark resize-none" />
                </div>

                {/* Summary */}
                <div className="glass rounded-2xl p-4 mb-6 border border-amber-500/20">
                  <h4 className="text-amber-400 font-medium mb-3">Reservation Summary</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    {[['Table', form.tableNumber], ['Date', form.date], ['Time', form.timeSlot], ['Guests', form.guests], ['Reservation Fee', '₹200 (added to bill)']].map(([k, v]) => (
                      <div key={k} className="flex justify-between col-span-2 md:col-span-1">
                        <span className="text-gray-400">{k}:</span>
                        <span className="text-white">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(2)} className="btn-outline-gold flex-1">Back</button>
                  <button onClick={handleSubmit} disabled={loading || !form.customerName || !form.customerPhone} className="btn-gold flex-1 disabled:opacity-50">
                    {loading ? 'Confirming...' : 'Confirm Reservation'}
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Reservation;
