import React from 'react';
import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import { GiChefToque } from 'react-icons/gi';

const chefs = [
  { name: 'Chef Arjun Mehta', role: 'Head Chef', specialty: 'Indian Cuisine', rating: 4.9, image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300', dish: 'Butter Chicken' },
  { name: 'Chef Priya Nair', role: 'Pastry Chef', specialty: 'Desserts & Baking', rating: 4.8, image: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=300', dish: 'Chocolate Brownie' },
  { name: 'Chef Ravi Kumar', role: 'Sous Chef', specialty: 'South Indian', rating: 4.7, image: 'https://images.unsplash.com/photo-1581299894007-aaa50297cf16?w=300', dish: 'Masala Dosa' },
];

const ChefsSection = () => (
  <section className="section-padding">
    <div className="container-max">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
        <span className="text-amber-400 text-sm font-medium tracking-widest uppercase">Meet The Team</span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-2">Our Master Chefs</h2>
        <p className="text-gray-400 mt-3">Culinary artists who craft every dish with passion</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {chefs.map((chef, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="text-center group"
          >
            <div className="relative w-48 h-48 mx-auto mb-5">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-amber-500/30 group-hover:border-amber-500 transition-all duration-300">
                <img src={chef.image} alt={chef.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=300'; }} />
              </div>
              <div className="absolute -bottom-2 -right-2 w-12 h-12 gold-gradient rounded-full flex items-center justify-center shadow-lg">
                <GiChefToque className="text-black text-xl" />
              </div>
            </div>
            <h3 className="font-serif text-xl font-bold text-white mb-1">{chef.name}</h3>
            <p className="text-amber-400 text-sm font-medium mb-1">{chef.role}</p>
            <p className="text-gray-400 text-sm mb-2">Specialty: {chef.specialty}</p>
            <p className="text-gray-500 text-xs mb-3">Signature: <span className="text-amber-400">{chef.dish}</span></p>
            <div className="flex items-center justify-center gap-1">
              {[...Array(5)].map((_, j) => (
                <FiStar key={j} className="text-amber-400 text-xs" style={{ fill: '#f59e0b' }} />
              ))}
              <span className="text-gray-400 text-xs ml-1">{chef.rating}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ChefsSection;
