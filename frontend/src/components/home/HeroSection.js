import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiStar } from 'react-icons/fi';
import { GiKnifeFork } from 'react-icons/gi';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80',
    title: 'Experience Fine Dining',
    subtitle: 'Where Every Meal Becomes a Memory',
    tag: 'Premium Restaurant',
  },
  {
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80',
    title: 'Crafted with Passion',
    subtitle: 'Authentic Flavors, Modern Presentation',
    tag: 'Chef\'s Special',
  },
  {
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80',
    title: 'Luxury Ambiance',
    subtitle: 'The Perfect Setting for Every Occasion',
    tag: 'Premium Dining',
  },
];

const HeroSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen min-h-[600px] overflow-hidden">
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
        >
          <img src={slides[current].image} alt="hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="container-max px-4 md:px-8 w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-0.5 bg-amber-400" />
                <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">{slides[current].tag}</span>
              </div>
              <h1 className="font-serif text-5xl md:text-7xl font-bold text-white leading-tight mb-4 text-shadow">
                {slides[current].title}
              </h1>
              <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
                {slides[current].subtitle}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/menu" className="btn-gold flex items-center gap-2 text-base">
                  Explore Menu <FiArrowRight />
                </Link>
                <Link to="/reservation" className="btn-outline-gold flex items-center gap-2 text-base">
                  Reserve Table
                </Link>
              </div>

              {/* Rating Badge */}
              <div className="flex items-center gap-3 mt-8">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <FiStar key={i} className="text-amber-400 text-sm" style={{ fill: '#f59e0b' }} />
                  ))}
                </div>
                <span className="text-gray-300 text-sm">4.9/5 from 2,400+ reviews</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`transition-all duration-300 rounded-full ${i === current ? 'w-8 h-2 bg-amber-400' : 'w-2 h-2 bg-white/30 hover:bg-white/60'}`}
          />
        ))}
      </div>

      {/* Floating Logo Badge */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-16 right-8 md:right-16 z-10 glass rounded-2xl p-4 text-center hidden md:block"
      >
        <GiKnifeFork className="text-amber-400 text-2xl mx-auto mb-1" />
        <p className="text-white text-xs font-medium">Est. 2020</p>
        <p className="text-amber-400 text-xs">Premium Dining</p>
      </motion.div>
    </section>
  );
};

export default HeroSection;
