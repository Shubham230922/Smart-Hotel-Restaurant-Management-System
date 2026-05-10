import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiPlus, FiMinus, FiTrash2, FiShoppingBag } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const CartDrawer = ({ isOpen, onClose }) => {
  const { cart, updateQuantity, removeFromCart, subtotal, gst, total, itemCount } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-sm bg-[#111] border-l border-white/10 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <FiShoppingBag className="text-amber-400 text-xl" />
                <h2 className="font-serif text-xl text-white">Your Cart</h2>
                {itemCount > 0 && (
                  <span className="gold-gradient text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">{itemCount}</span>
                )}
              </div>
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-all">
                <FiX />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <FiShoppingBag className="text-5xl text-gray-600 mb-3" />
                  <p className="text-gray-400">Your cart is empty</p>
                  <p className="text-gray-500 text-sm mt-1">Add some delicious dishes!</p>
                </div>
              ) : (
                cart.map(item => (
                  <motion.div
                    key={item.dish._id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex gap-3 glass rounded-xl p-3"
                  >
                    <img
                      src={item.dish.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100'}
                      alt={item.dish.name}
                      className="w-16 h-16 rounded-lg object-cover"
                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100'; }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{item.dish.name}</p>
                      <p className="text-amber-400 text-sm font-bold">₹{item.dish.price}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button onClick={() => updateQuantity(item.dish._id, item.quantity - 1)} className="w-6 h-6 glass rounded-full flex items-center justify-center text-gray-300 hover:text-amber-400 transition-colors">
                          <FiMinus className="text-xs" />
                        </button>
                        <span className="text-white text-sm font-medium w-5 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.dish._id, item.quantity + 1)} className="w-6 h-6 glass rounded-full flex items-center justify-center text-gray-300 hover:text-amber-400 transition-colors">
                          <FiPlus className="text-xs" />
                        </button>
                        <button onClick={() => removeFromCart(item.dish._id)} className="ml-auto text-red-400 hover:text-red-300 transition-colors">
                          <FiTrash2 className="text-sm" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-4 border-t border-white/10 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>GST (5%)</span><span>₹{gst.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-white font-bold text-base border-t border-white/10 pt-2">
                    <span>Total</span><span className="text-amber-400">₹{total.toFixed(2)}</span>
                  </div>
                </div>
                <Link
                  to="/order"
                  onClick={onClose}
                  className="btn-gold w-full text-center block text-sm"
                >
                  Proceed to Order
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
