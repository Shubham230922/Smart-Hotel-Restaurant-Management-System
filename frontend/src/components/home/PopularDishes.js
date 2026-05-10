import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiZap } from 'react-icons/fi';
import { GiCrown } from 'react-icons/gi';
import API from '../../utils/api';
import DishCard from '../common/DishCard';

const MostOrderedBanner = ({ dish }) => {
  if (!dish) return null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative overflow-hidden rounded-3xl border border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-transparent p-6 md:p-8 mb-10"
    >
      <div className="absolute inset-0 shimmer" />
      <div className="relative flex flex-col md:flex-row items-center gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <FiZap className="text-amber-400 text-xl animate-pulse" />
            <span className="text-amber-400 font-bold text-sm tracking-wider uppercase">🔥 Today's Most Ordered Dish</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-2">{dish.name}</h2>
          <p className="text-gray-400 mb-4">{dish.description}</p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-amber-500/20 border border-amber-500/30 rounded-full px-4 py-2">
              <GiCrown className="text-amber-400" />
              <span className="text-amber-400 font-bold">Ordered {dish.todayOrderCount} times today</span>
            </div>
            <span className="text-2xl font-bold text-amber-400">₹{dish.price}</span>
          </div>
        </div>
        <div className="relative">
          <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-4 border-amber-500/50 shadow-2xl shadow-amber-500/20">
            <img src={dish.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300'} alt={dish.name} className="w-full h-full object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=300'; }} />
          </div>
          <div className="absolute -top-2 -right-2 w-10 h-10 gold-gradient rounded-full flex items-center justify-center animate-pulse-gold">
            <GiCrown className="text-black text-lg" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const PopularDishes = () => {
  const [dishes, setDishes] = useState([]);
  const [mostOrdered, setMostOrdered] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dishRes, mostRes] = await Promise.all([
          API.get('/dishes?sort=popular&available=true'),
          API.get('/dishes/most-ordered-today'),
        ]);
        setDishes(dishRes.data.dishes.slice(0, 8));
        setMostOrdered(mostRes.data.dish);
      } catch {
        // Use placeholder data if API not available
        setDishes([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  return (
    <section className="section-padding">
      <div className="container-max">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-10">
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Our Specialties</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2">Popular Dishes</h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">Handpicked favorites loved by thousands of our guests</p>
        </motion.div>

        <MostOrderedBanner dish={mostOrdered} />

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-[#111] rounded-2xl h-72 shimmer" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {dishes.map((dish, i) => (
              <DishCard key={dish._id} dish={dish} isMostOrdered={mostOrdered?._id === dish._id} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default PopularDishes;
