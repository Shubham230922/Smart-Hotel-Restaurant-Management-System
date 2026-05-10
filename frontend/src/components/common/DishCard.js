import React from 'react';
import { motion } from 'framer-motion';
import { FiStar, FiShoppingCart, FiClock, FiZap } from 'react-icons/fi';
import { GiCrown } from 'react-icons/gi';
import { useCart } from '../../context/CartContext';

const categoryColors = {
  veg: 'border-green-500 text-green-400',
  'non-veg': 'border-red-500 text-red-400',
  'fast-food': 'border-orange-500 text-orange-400',
  'south-indian': 'border-yellow-500 text-yellow-400',
  chinese: 'border-blue-500 text-blue-400',
  drinks: 'border-cyan-500 text-cyan-400',
  juice: 'border-lime-500 text-lime-400',
  'ice-cream': 'border-pink-500 text-pink-400',
  desserts: 'border-purple-500 text-purple-400',
  combo: 'border-amber-500 text-amber-400',
};

const DishCard = ({ dish, isMostOrdered = false }) => {
  const { addToCart } = useCart();
  const discountedPrice = dish.discount > 0 ? dish.price - (dish.price * dish.discount) / 100 : dish.price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      className={`relative bg-[#111] rounded-2xl overflow-hidden border transition-all duration-300 group ${
        isMostOrdered ? 'border-amber-500/50 shadow-lg shadow-amber-500/10' : 'border-white/5 hover:border-amber-500/20'
      }`}
    >
      {/* Most Ordered Badge */}
      {isMostOrdered && (
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1 bg-amber-500 text-black text-xs font-bold px-2 py-1 rounded-full">
          <GiCrown className="text-sm" /> Most Ordered
        </div>
      )}

      {/* Badges */}
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1">
        {dish.isBestSeller && (
          <span className="bg-orange-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">BEST SELLER</span>
        )}
        {dish.isTrending && (
          <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
            <FiZap className="text-xs" /> TRENDING
          </span>
        )}
        {dish.isTodaySpecial && (
          <span className="bg-purple-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">TODAY'S SPECIAL</span>
        )}
        {dish.discount > 0 && (
          <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{dish.discount}% OFF</span>
        )}
      </div>

      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={dish.image || `https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400`}
          alt={dish.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'; }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h3 className="font-semibold text-white text-sm leading-tight">{dish.name}</h3>
            <span className={`text-[10px] border rounded px-1.5 py-0.5 mt-1 inline-block ${categoryColors[dish.category] || 'border-gray-500 text-gray-400'}`}>
              {dish.category}
            </span>
          </div>
          <div className="text-right">
            <p className="text-amber-400 font-bold text-base">₹{discountedPrice}</p>
            {dish.discount > 0 && <p className="text-gray-500 text-xs line-through">₹{dish.price}</p>}
          </div>
        </div>

        <p className="text-gray-400 text-xs leading-relaxed mb-3 line-clamp-2">{dish.description}</p>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} className={`text-xs ${i < Math.floor(dish.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-600'}`} style={{ fill: i < Math.floor(dish.rating) ? '#f59e0b' : 'none' }} />
            ))}
            <span className="text-gray-400 text-xs ml-1">({dish.ratingCount})</span>
          </div>
          <div className="flex items-center gap-1 text-gray-400 text-xs">
            <FiClock className="text-xs" /> {dish.preparationTime}m
          </div>
        </div>

        {isMostOrdered && (
          <div className="flex items-center gap-1 text-amber-400 text-xs mb-3 bg-amber-500/10 rounded-lg px-2 py-1">
            <FiZap className="animate-pulse" />
            <span>Ordered <strong>{dish.todayOrderCount}</strong> times today</span>
          </div>
        )}

        <button
          onClick={() => addToCart(dish)}
          className="w-full flex items-center justify-center gap-2 bg-amber-500/10 hover:bg-amber-500 border border-amber-500/30 hover:border-amber-500 text-amber-400 hover:text-black font-semibold text-sm py-2.5 rounded-xl transition-all duration-300 group/btn"
        >
          <FiShoppingCart className="group-hover/btn:scale-110 transition-transform" />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default DishCard;
