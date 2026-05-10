import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiSend } from 'react-icons/fi';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import API from '../utils/api';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

const FeedbackPage = () => {
  const { user } = useAuth();
  const [form, setForm] = useState({ customerName: user?.name || '', rating: 0, review: '', dishName: '' });
  const [hoveredStar, setHoveredStar] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.rating) { toast.error('Please select a rating'); return; }
    if (!form.review.trim()) { toast.error('Please write a review'); return; }
    setLoading(true);
    try {
      await API.post('/feedback', { ...form, customer: user?._id });
      setSubmitted(true);
      toast.success('Thank you for your feedback!');
    } catch (err) {
      toast.error('Failed to submit feedback');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <div className="pt-24 pb-16 px-4 flex justify-center">
        <div className="w-full max-w-lg">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Share Your Experience</span>
            <h1 className="font-serif text-4xl font-bold text-white mt-2">Your Feedback</h1>
            <p className="text-gray-400 mt-2">Help us serve you better</p>
          </motion.div>

          {submitted ? (
            <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass rounded-3xl p-8 text-center border border-green-500/30">
              <div className="text-6xl mb-4">🙏</div>
              <h2 className="font-serif text-2xl font-bold text-white mb-2">Thank You!</h2>
              <p className="text-gray-400">Your feedback has been submitted and will be reviewed by our team.</p>
              <button onClick={() => { setSubmitted(false); setForm({ customerName: user?.name || '', rating: 0, review: '', dishName: '' }); }} className="btn-gold mt-6">
                Submit Another Review
              </button>
            </motion.div>
          ) : (
            <motion.form initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit} className="glass rounded-3xl p-6 md:p-8 border border-white/10 space-y-5">
              <div>
                <label className="text-gray-400 text-sm mb-2 block">Your Name *</label>
                <input value={form.customerName} onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))} placeholder="Enter your name" className="input-dark" required />
              </div>

              <div>
                <label className="text-gray-400 text-sm mb-2 block">Dish Name (optional)</label>
                <input value={form.dishName} onChange={e => setForm(f => ({ ...f, dishName: e.target.value }))} placeholder="Which dish are you reviewing?" className="input-dark" />
              </div>

              <div>
                <label className="text-gray-400 text-sm mb-3 block">Overall Rating *</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoveredStar(star)}
                      onMouseLeave={() => setHoveredStar(0)}
                      onClick={() => setForm(f => ({ ...f, rating: star }))}
                      className="transition-transform hover:scale-125"
                    >
                      <FiStar
                        className={`text-3xl transition-colors ${star <= (hoveredStar || form.rating) ? 'text-amber-400' : 'text-gray-600'}`}
                        style={{ fill: star <= (hoveredStar || form.rating) ? '#f59e0b' : 'none' }}
                      />
                    </button>
                  ))}
                  {form.rating > 0 && (
                    <span className="text-amber-400 text-sm self-center ml-2">
                      {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][form.rating]}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label className="text-gray-400 text-sm mb-2 block">Your Review *</label>
                <textarea
                  value={form.review}
                  onChange={e => setForm(f => ({ ...f, review: e.target.value }))}
                  placeholder="Share your dining experience..."
                  rows={5}
                  className="input-dark resize-none"
                  required
                />
              </div>

              <button type="submit" disabled={loading} className="btn-gold w-full flex items-center justify-center gap-2 disabled:opacity-50">
                <FiSend /> {loading ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </motion.form>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default FeedbackPage;
