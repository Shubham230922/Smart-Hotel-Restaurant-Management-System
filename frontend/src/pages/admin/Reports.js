import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiFileText } from 'react-icons/fi';
import AdminLayout from '../../components/admin/AdminLayout';
import API from '../../utils/api';
import toast from 'react-hot-toast';

const reports = [
  { key: 'orders', label: 'Orders Report', desc: 'Monthly orders with payment status', icon: '📦', endpoint: '/reports/orders' },
  { key: 'reservations', label: 'Reservations Report', desc: 'All table reservations', icon: '📅', endpoint: '/reports/reservations' },
  { key: 'dishes', label: 'Dishes Report', desc: 'Best selling dishes & stats', icon: '🍽️', endpoint: '/reports/dishes' },
];

const Reports = () => {
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [downloading, setDownloading] = useState(null);

  const downloadReport = async (report) => {
    setDownloading(report.key);
    try {
      const params = report.key === 'orders' ? `?month=${month}&year=${year}` : '';
      const response = await API.get(`${report.endpoint}${params}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${report.key}-report.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success(`${report.label} downloaded!`);
    } catch { toast.error('Download failed. Make sure backend is running.'); }
    finally { setDownloading(null); }
  };

  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  return (
    <AdminLayout title="Reports & Analytics">
      <div className="glass rounded-2xl p-5 border border-white/5 mb-6">
        <h3 className="text-white font-medium mb-4">Select Period for Orders Report</h3>
        <div className="flex gap-4">
          <select value={month} onChange={e => setMonth(e.target.value)} className="input-dark max-w-xs cursor-pointer">
            {months.map((m, i) => <option key={i} value={i + 1} className="bg-[#111]">{m}</option>)}
          </select>
          <select value={year} onChange={e => setYear(e.target.value)} className="input-dark max-w-xs cursor-pointer">
            {[2024, 2025, 2026].map(y => <option key={y} value={y} className="bg-[#111]">{y}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {reports.map(report => (
          <motion.div key={report.key} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-6 border border-white/5 card-hover">
            <div className="text-4xl mb-4">{report.icon}</div>
            <h3 className="text-white font-semibold mb-1">{report.label}</h3>
            <p className="text-gray-400 text-sm mb-5">{report.desc}</p>
            <button
              onClick={() => downloadReport(report)}
              disabled={downloading === report.key}
              className="btn-gold w-full flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {downloading === report.key ? (
                <><div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" /> Downloading...</>
              ) : (
                <><FiDownload /> Download Excel</>
              )}
            </button>
          </motion.div>
        ))}
      </div>

      <div className="glass rounded-2xl p-6 border border-white/5 mt-6">
        <h3 className="font-serif text-xl text-white mb-4">ML Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { title: 'Most Popular Dish', value: 'Chicken Biryani', insight: 'Ordered 2,100+ times', color: 'text-amber-400' },
            { title: 'Peak Hours', value: '7PM - 9PM', insight: 'Highest order volume', color: 'text-orange-400' },
            { title: 'Customer Sentiment', value: '87% Positive', insight: 'Based on 450+ reviews', color: 'text-green-400' },
            { title: 'Revenue Trend', value: '+23% This Month', insight: 'Compared to last month', color: 'text-blue-400' },
            { title: 'Recommended Offer', value: 'Weekend Combo', insight: 'High conversion potential', color: 'text-purple-400' },
            { title: 'Churn Risk', value: '12 Customers', insight: 'Not ordered in 30 days', color: 'text-red-400' },
          ].map((item, i) => (
            <div key={i} className="bg-white/3 rounded-xl p-4 border border-white/5">
              <p className="text-gray-400 text-xs mb-1">{item.title}</p>
              <p className={`font-bold text-lg ${item.color}`}>{item.value}</p>
              <p className="text-gray-500 text-xs mt-1">{item.insight}</p>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default Reports;
