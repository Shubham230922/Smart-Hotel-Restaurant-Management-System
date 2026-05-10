import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import API from '../../utils/api';

const fallbackReviews = [
  { _id: '1', customerName: 'Priya Sharma', rating: 5, review: 'Absolutely amazing food! The Paneer Butter Masala was divine. The ambiance is perfect for a romantic dinner.', createdAt: new Date() },
  { _id: '2', customerName: 'Rahul Verma', rating: 5, review: 'Best biryani in the city! The service was impeccable and the staff was very attentive. Will definitely come back!', createdAt: new Date() },
  { _id: '3', customerName: 'Anita Patel', rating: 4, review: 'Wonderful dining experience. The desserts were out of this world. Highly recommend the chocolate brownie!', createdAt: new Date() },
];

const ReviewsSection = () => {
  const [reviews, setReviews] = useState(fallbackReviews);

  useEffect(() => {
    API.get('/feedback?displayed=true').then(res => {
      if (res.data.feedbacks?.length > 0) setReviews(res.data.feedbacks);
    }).catch(() => {});
  }, []);

  return (
    <section className="section-padding bg-[#0d0d0d]">
      <div className="container-max">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Testimonials</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2">What Our Guests Say</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((review, i) => (
            <motion.div
              key={review._id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-6 card-hover border border-white/5 hover:border-amber-500/20"
            >
              <div className="flex mb-3">
                {[...Array(5)].map((_, j) => (
                  <FiStar key={j} className={`text-sm ${j < review.rating ? 'text-amber-400' : 'text-gray-600'}`} style={{ fill: j < review.rating ? '#f59e0b' : 'none' }} />
                ))}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4 italic">"{review.review}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center text-black font-bold text-sm">
                  {review.customerName?.charAt(0)}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{review.customerName}</p>
                  <p className="text-gray-500 text-xs">Verified Customer</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
