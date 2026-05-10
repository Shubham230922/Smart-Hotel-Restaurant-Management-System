import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiUsers, FiShoppingBag, FiAward, FiClock } from 'react-icons/fi';

const stats = [
  { icon: FiShoppingBag, value: 50000, label: 'Orders Completed', suffix: '+', color: 'text-amber-400' },
  { icon: FiUsers, value: 12000, label: 'Happy Customers', suffix: '+', color: 'text-orange-400' },
  { icon: FiAward, value: 15, label: 'Awards Won', suffix: '+', color: 'text-yellow-400' },
  { icon: FiClock, value: 4, label: 'Years of Excellence', suffix: '+', color: 'text-red-400' },
];

const Counter = ({ value, suffix }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) { setCount(value); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
};

const StatsSection = () => (
  <section className="py-16 px-4 md:px-8">
    <div className="container-max">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(({ icon: Icon, value, label, suffix, color }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass rounded-2xl p-6 text-center card-hover border border-white/5"
          >
            <div className={`w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3 ${color}`}>
              <Icon className="text-xl" />
            </div>
            <h3 className={`font-serif text-3xl font-bold mb-1 ${color}`}>
              <Counter value={value} suffix={suffix} />
            </h3>
            <p className="text-gray-400 text-sm">{label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default StatsSection;
