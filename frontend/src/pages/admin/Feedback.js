import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiStar } from 'react-icons/fi';
import AdminLayout from '../../components/admin/AdminLayout';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const sentimentColors = { positive: 'text-green-400 bg-green-500/20', neutral: 'text-yellow-400 bg-yellow-500/20', negative: 'text-red-400 bg-red-500/20' };

const Feedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/feedback').then(r => setFeedbacks(r.data.feedbacks || [])).catch(() => toast.error('Failed to load')).finally(() => setLoading(false));
  }, []);

  const approve = async (id, display = false) => {
    try {
      const { data } = await API.put(`/feedback/${id}/approve`, { display });
      setFeedbacks(prev => prev.map(f => f._id === id ? { ...f, isApproved: true, isDisplayed: display } : f));
      toast.success(display ? 'Approved & displayed on homepage' : 'Approved');
    } catch { toast.error('Failed to approve'); }
  };

  return (
    <AdminLayout title="Customer Feedback">
      <div className="space-y-4">
        {loading ? (
          [...Array(5)].map((_, i) => <div key={i} className="bg-[#111] rounded-2xl h-28 shimmer" />)
        ) : feedbacks.length === 0 ? (
          <div className="glass rounded-2xl p-10 text-center border border-white/5 text-gray-400">No feedback yet</div>
        ) : feedbacks.map(fb => (
          <motion.div key={fb._id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-5 border border-white/5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-9 h-9 gold-gradient rounded-full flex items-center justify-center text-black font-bold text-sm shrink-0">
                    {fb.customerName?.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{fb.customerName}</p>
                    {fb.dishName && <p className="text-amber-400 text-xs">Re: {fb.dishName}</p>}
                  </div>
                  <div className="flex ml-2">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className={`text-xs ${i < fb.rating ? 'text-amber-400' : 'text-gray-600'}`} style={{ fill: i < fb.rating ? '#f59e0b' : 'none' }} />
                    ))}
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${sentimentColors[fb.sentiment] || ''}`}>{fb.sentiment}</span>
                </div>
                <p className="text-gray-300 text-sm italic">"{fb.review}"</p>
                <p className="text-gray-500 text-xs mt-2">{new Date(fb.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex flex-col gap-2 shrink-0">
                {fb.isApproved ? (
                  <span className="flex items-center gap-1 text-xs text-green-400 bg-green-500/20 px-2 py-1 rounded-full">
                    <FiCheck /> {fb.isDisplayed ? 'Displayed' : 'Approved'}
                  </span>
                ) : (
                  <>
                    <button onClick={() => approve(fb._id, false)} className="text-xs px-3 py-1.5 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 hover:bg-blue-500/30 transition-all">
                      Approve
                    </button>
                    <button onClick={() => approve(fb._id, true)} className="text-xs px-3 py-1.5 rounded-full bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 transition-all">
                      Show on Home
                    </button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </AdminLayout>
  );
};

export default Feedback;
