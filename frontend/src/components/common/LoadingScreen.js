import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = () => (
  <div className="fixed inset-0 bg-[#0a0a0a] flex items-center justify-center z-50">
    <div className="text-center">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-16 h-16 border-4 border-amber-500/20 border-t-amber-500 rounded-full mx-auto mb-4"
      />
      <motion.h2
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="font-serif text-2xl text-amber-400"
      >
        LuxeDine
      </motion.h2>
      <p className="text-gray-500 text-sm mt-1">Loading premium experience...</p>
    </div>
  </div>
);

export default LoadingScreen;
