import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiSearch, FiFilter, FiZap } from 'react-icons/fi';
import { GiCrown } from 'react-icons/gi';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import DishCard from '../components/common/DishCard';
import API from '../utils/api';

const categories = [
  { key: 'all', label: 'All Dishes' },
  { key: 'veg', label: '🥦 Veg' },
  { key: 'non-veg', label: '🍗 Non-Veg' },
  { key: 'fast-food', label: '🍔 Fast Food' },
  { key: 'south-indian', label: '🥘 South Indian' },
  { key: 'chinese', label: '🍜 Chinese' },
  { key: 'combo', label: '🍱 Combos' },
  { key: 'drinks', label: '🥤 Drinks' },
  { key: 'juice', label: '🧃 Juice' },
  { key: 'ice-cream', label: '🍦 Ice Cream' },
  { key: 'desserts', label: '🍮 Desserts' },
];

const sortOptions = [
  { key: 'popular', label: 'Most Popular' },
  { key: 'rating', label: 'Top Rated' },
  { key: 'price-asc', label: 'Price: Low to High' },
  { key: 'price-desc', label: 'Price: High to Low' },
];

const Menu = () => {
  const [dishes, setDishes] = useState([]);
  const [mostOrdered, setMostOrdered] = useState(null);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('popular');
  const [activeTab, setActiveTab] = useState('regular');

  const tabs = [
    { key: 'regular', label: 'Regular Orders', cats: ['veg', 'non-veg', 'fast-food', 'south-indian', 'chinese'] },
    { key: 'offers', label: 'Offers & Combo', cats: ['combo'] },
    { key: 'all', label: 'All Dishes', cats: [] },
    { key: 'others', label: 'Others', cats: ['drinks', 'juice', 'ice-cream', 'desserts'] },
  ];

  useEffect(() => {
    fetchDishes();
    API.get('/dishes/most-ordered-today').then(r => setMostOrdered(r.data.dish)).catch(() => {});
  }, [category, search, sort]);

  const fetchDishes = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ sort });
      if (category !== 'all') params.append('category', category);
      if (search) params.append('search', search);
      const { data } = await API.get(`/dishes?${params}`);
      setDishes(data.dishes || []);
    } catch { setDishes([]); }
    finally { setLoading(false); }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab.key);
    setCategory('all');
  };

  const getTabDishes = () => {
    const tab = tabs.find(t => t.key === activeTab);
    if (!tab || tab.cats.length === 0) return dishes;
    return dishes.filter(d => tab.cats.includes(d.category));
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <div className="pt-24 pb-16 px-4 md:px-8">
        <div className="container-max">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Our Menu</span>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-white mt-2">Explore Our Dishes</h1>
            <p className="text-gray-400 mt-3">Discover flavors crafted with passion and served with love</p>
          </motion.div>

          {/* Most Ordered Today Banner */}
          {mostOrdered && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass rounded-2xl p-4 mb-8 border border-amber-500/30 flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                <img src={mostOrdered.image} alt={mostOrdered.name} className="w-full h-full object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100'; }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <FiZap className="text-amber-400 animate-pulse" />
                  <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">🔥 Today's Most Ordered</span>
                </div>
                <p className="text-white font-semibold">{mostOrdered.name}</p>
                <p className="text-gray-400 text-xs">Ordered <strong className="text-amber-400">{mostOrdered.todayOrderCount}</strong> times today</p>
              </div>
              <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center shrink-0">
                <GiCrown className="text-black" />
              </div>
            </motion.div>
          )}

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-6 pb-2">
            {tabs.map(tab => (
              <button
                key={tab.key}
                onClick={() => handleTabChange(tab)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  activeTab === tab.key ? 'gold-gradient text-black' : 'glass text-gray-300 hover:text-amber-400 border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="input-dark pl-11"
              />
            </div>
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="input-dark md:w-48 cursor-pointer"
            >
              {sortOptions.map(o => <option key={o.key} value={o.key} className="bg-[#111]">{o.label}</option>)}
            </select>
          </div>

          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-8 pb-2">
            {categories.map(cat => (
              <button
                key={cat.key}
                onClick={() => setCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all duration-200 ${
                  category === cat.key ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' : 'glass text-gray-400 hover:text-amber-400 border border-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Dishes Grid */}
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {[...Array(8)].map((_, i) => <div key={i} className="bg-[#111] rounded-2xl h-72 shimmer" />)}
            </div>
          ) : getTabDishes().length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No dishes found</p>
              <p className="text-gray-500 text-sm mt-2">Try a different search or category</p>
            </div>
          ) : (
            <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {getTabDishes().map(dish => (
                <DishCard key={dish._id} dish={dish} isMostOrdered={mostOrdered?._id === dish._id} />
              ))}
            </motion.div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Menu;
