import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiTag } from 'react-icons/fi';
import API from '../../utils/api';

const OffersSection = () => {
  const [offers, setOffers] = useState([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    API.get('/offers').then(res => setOffers(res.data.offers || [])).catch(() => {});
    const timer = setInterval(() => setCurrent(p => (p + 1) % Math.max(1, offers.length)), 4000);
    return () => clearInterval(timer);
  }, [offers.length]);

  const fallback = [
    { _id: '1', title: 'Weekend Special', description: '20% off on all orders above ₹500', code: 'WEEKEND20', discountValue: 20, discountType: 'percentage', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600' },
    { _id: '2', title: 'Festival Feast', description: 'Flat ₹100 off on combo meals', code: 'FEAST100', discountValue: 100, discountType: 'flat', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600' },
    { _id: '3', title: 'Happy Hours', description: '15% off between 3PM - 6PM', code: 'HAPPY15', discountValue: 15, discountType: 'percentage', image: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600' },
  ];

  const displayOffers = offers.length > 0 ? offers : fallback;

  return (
    <section className="section-padding bg-[#0d0d0d]">
      <div className="container-max">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Special Deals</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2">Latest Offers</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayOffers.slice(0, 3).map((offer, i) => (
            <motion.div
              key={offer._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative overflow-hidden rounded-2xl group card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img src={offer.image || 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600'} alt={offer.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600'; }} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-2 mb-2">
                  <FiTag className="text-amber-400 text-sm" />
                  <span className="text-amber-400 text-xs font-bold tracking-wider uppercase">
                    {offer.discountType === 'percentage' ? `${offer.discountValue}% OFF` : `₹${offer.discountValue} OFF`}
                  </span>
                </div>
                <h3 className="font-serif text-xl font-bold text-white mb-1">{offer.title}</h3>
                <p className="text-gray-300 text-sm mb-3">{offer.description}</p>
                <div className="flex items-center justify-between">
                  <span className="glass px-3 py-1 rounded-full text-amber-400 text-xs font-bold border border-amber-500/30">
                    Code: {offer.code}
                  </span>
                  <Link to="/order" className="flex items-center gap-1 text-amber-400 text-sm hover:text-amber-300 transition-colors">
                    Order Now <FiArrowRight />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OffersSection;
