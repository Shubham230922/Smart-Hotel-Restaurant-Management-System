import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import HeroSection from '../components/home/HeroSection';
import StatsSection from '../components/home/StatsSection';
import PopularDishes from '../components/home/PopularDishes';
import OffersSection from '../components/home/OffersSection';
import ChefsSection from '../components/home/ChefsSection';
import ReviewsSection from '../components/home/ReviewsSection';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

const SpecialtySection = () => (
  <section className="section-padding">
    <div className="container-max">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Why Choose Us</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2 mb-6">Hotel Speciality</h2>
          <div className="space-y-5">
            {[
              { title: 'Farm-to-Table Freshness', desc: 'We source the finest ingredients directly from local farms every morning.' },
              { title: 'Master Chef Crafted', desc: 'Every dish is prepared by our award-winning culinary team with decades of experience.' },
              { title: 'Premium Ambiance', desc: 'Dine in our luxuriously designed spaces with perfect lighting and atmosphere.' },
              { title: 'Personalized Service', desc: 'Our dedicated staff ensures every visit is a memorable, personalized experience.' },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-4">
                <div className="w-10 h-10 gold-gradient rounded-full flex items-center justify-center text-black font-bold text-sm shrink-0 mt-0.5">{i + 1}</div>
                <div>
                  <h4 className="text-white font-semibold mb-1">{item.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <Link to="/reservation" className="btn-gold inline-flex items-center gap-2 mt-8">
            Reserve Your Table <FiArrowRight />
          </Link>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
          <div className="grid grid-cols-2 gap-4">
            {[
              'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400',
              'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400',
              'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400',
              'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400',
            ].map((src, i) => (
              <div key={i} className={`rounded-2xl overflow-hidden ${i === 0 ? 'row-span-2' : ''}`} style={{ height: i === 0 ? '280px' : '130px' }}>
                <img src={src} alt="" className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
          <div className="absolute -bottom-4 -left-4 glass rounded-2xl p-4 border border-amber-500/20">
            <p className="text-amber-400 font-bold text-2xl font-serif">4.9★</p>
            <p className="text-gray-400 text-xs">Average Rating</p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Home = () => (
  <div className="min-h-screen bg-[#0a0a0a]">
    <Navbar />
    <HeroSection />
    <StatsSection />
    <PopularDishes />
    <SpecialtySection />
    <OffersSection />
    <ChefsSection />
    <ReviewsSection />
    <Footer />
  </div>
);

export default Home;
