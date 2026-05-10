import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiPrinter, FiDownload, FiCheck, FiClock } from 'react-icons/fi';
import { GiKnifeFork } from 'react-icons/gi';
import Navbar from '../components/common/Navbar';
import API from '../utils/api';

const BillPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const billRef = useRef();

  useEffect(() => {
    API.get(`/orders/${orderId}`).then(r => setOrder(r.data.order)).catch(() => {}).finally(() => setLoading(false));
  }, [orderId]);

  const handlePrint = () => window.print();

  if (loading) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center"><div className="w-10 h-10 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" /></div>;
  if (!order) return <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center text-gray-400">Order not found</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <div className="pt-24 pb-16 px-4 flex justify-center">
        <div className="w-full max-w-lg">
          {/* Actions */}
          <div className="flex gap-3 mb-6 print:hidden">
            <button onClick={handlePrint} className="btn-outline-gold flex items-center gap-2 flex-1 justify-center">
              <FiPrinter /> Print Bill
            </button>
            <Link to="/feedback" className="btn-gold flex items-center gap-2 flex-1 justify-center">
              Rate Your Experience
            </Link>
          </div>

          {/* Bill */}
          <motion.div ref={billRef} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl overflow-hidden border border-white/10 print:border-0 print:shadow-none">
            {/* Header */}
            <div className="gold-gradient p-6 text-center">
              <div className="w-14 h-14 bg-black/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <GiKnifeFork className="text-black text-2xl" />
              </div>
              <h1 className="font-serif text-2xl font-bold text-black">LuxeDine</h1>
              <p className="text-black/70 text-xs">Premium Hotel & Restaurant</p>
              <p className="text-black/70 text-xs">123 Luxury Avenue, Mumbai | +91 98765 43210</p>
            </div>

            <div className="p-6">
              {/* Order Info */}
              <div className="flex justify-between items-start mb-5 pb-4 border-b border-white/10">
                <div>
                  <p className="text-gray-400 text-xs">Order Number</p>
                  <p className="text-white font-bold text-lg">{order.orderNumber}</p>
                </div>
                <div className="text-right">
                  <p className="text-gray-400 text-xs">Date & Time</p>
                  <p className="text-white text-sm">{new Date(order.createdAt).toLocaleString()}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-5 text-sm">
                {[
                  ['Customer', order.customerName],
                  ['Table', order.tableNumber || 'Takeaway'],
                  ['Order Type', order.orderType],
                  ['Status', order.status],
                ].map(([k, v]) => (
                  <div key={k}>
                    <p className="text-gray-400 text-xs">{k}</p>
                    <p className="text-white font-medium capitalize">{v}</p>
                  </div>
                ))}
              </div>

              {/* Items */}
              <div className="mb-5">
                <h3 className="text-gray-400 text-xs uppercase tracking-wider mb-3">Order Items</h3>
                <div className="space-y-2">
                  {order.items.map((item, i) => (
                    <div key={i} className="flex justify-between items-center text-sm">
                      <div className="flex-1">
                        <span className="text-white">{item.name}</span>
                        <span className="text-gray-500 ml-2">x{item.quantity}</span>
                      </div>
                      <span className="text-amber-400 font-medium">₹{item.total?.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Totals */}
              <div className="border-t border-white/10 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>₹{order.subtotal?.toFixed(2)}</span></div>
                {order.reservationFee > 0 && <div className="flex justify-between text-gray-400"><span>Reservation Fee</span><span>₹{order.reservationFee?.toFixed(2)}</span></div>}
                <div className="flex justify-between text-gray-400"><span>GST (5%)</span><span>₹{order.gst?.toFixed(2)}</span></div>
                {order.discount > 0 && <div className="flex justify-between text-green-400"><span>Discount</span><span>-₹{order.discount?.toFixed(2)}</span></div>}
                <div className="flex justify-between text-white font-bold text-lg border-t border-white/10 pt-3">
                  <span>Total Amount</span>
                  <span className="text-amber-400">₹{order.total?.toFixed(2)}</span>
                </div>
              </div>

              {/* Payment Status */}
              <div className={`mt-5 rounded-2xl p-4 flex items-center gap-3 ${order.paymentStatus === 'paid' ? 'bg-green-500/10 border border-green-500/30' : 'bg-amber-500/10 border border-amber-500/30'}`}>
                {order.paymentStatus === 'paid' ? (
                  <><FiCheck className="text-green-400 text-xl" /><div><p className="text-green-400 font-bold">Payment Received</p><p className="text-gray-400 text-xs">Thank you for dining with us!</p></div></>
                ) : (
                  <><FiClock className="text-amber-400 text-xl" /><div><p className="text-amber-400 font-bold">Payment Pending</p><p className="text-gray-400 text-xs">Please pay at the counter</p></div></>
                )}
              </div>

              <p className="text-center text-gray-500 text-xs mt-5">Thank you for choosing LuxeDine! 🙏</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default BillPage;
