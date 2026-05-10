import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingCart, FiPlus, FiMinus, FiTrash2, FiTag, FiCheck, FiUser, FiPhone } from 'react-icons/fi';
import { GiCrown } from 'react-icons/gi';
import { MdTableRestaurant } from 'react-icons/md';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import DishCard from '../components/common/DishCard';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import toast from 'react-hot-toast';

const OrderPage = () => {
  const [searchParams] = useSearchParams();
  const tableFromQR = searchParams.get('table');
  const { cart, updateQuantity, removeFromCart, clearCart, subtotal, gst, total, itemCount, tableNumber, setTableNumber } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [dishes, setDishes] = useState([]);
  const [mostOrdered, setMostOrdered] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tableStatus, setTableStatus] = useState(null); // null=checking, 'available', 'occupied'
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [orderForm, setOrderForm] = useState({ customerName: user?.name || '', customerPhone: user?.phone || '', orderType: 'dine-in', notes: '' });
  const [placing, setPlacing] = useState(false);
  const [showMenu, setShowMenu] = useState(false); // show menu only after info filled
  const [infoSubmitted, setInfoSubmitted] = useState(false);

  useEffect(() => {
    if (tableFromQR) {
      setTableNumber(tableFromQR);
      checkTableStatus(tableFromQR);
    } else {
      setTableStatus('available');
    }
    API.get('/dishes?sort=popular').then(r => setDishes(r.data.dishes || [])).catch(() => {});
    API.get('/dishes/most-ordered-today').then(r => setMostOrdered(r.data.dish)).catch(() => {});
    setLoading(false);
  }, [tableFromQR]);

  const checkTableStatus = async (tNum) => {
    try {
      const { data } = await API.get(`/orders/table-status/${tNum}`);
      setTableStatus(data.occupied ? 'occupied' : 'available');
    } catch {
      setTableStatus('available'); // if table not found, allow ordering
    }
  };

  const handleInfoSubmit = () => {
    if (!orderForm.customerName.trim()) { toast.error('Please enter your name'); return; }
    if (!orderForm.customerPhone.trim()) { toast.error('Please enter your phone number'); return; }
    setInfoSubmitted(true);
    setShowMenu(true);
  };

  const applyCoupon = async () => {
    try {
      const { data } = await API.post('/offers/apply', { code: coupon, orderAmount: subtotal });
      setDiscount(data.discount);
      setCouponApplied(true);
      toast.success(`Coupon applied! You saved ₹${data.discount}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid coupon');
    }
  };

  const placeOrder = async () => {
    if (cart.length === 0) { toast.error('Cart is empty'); return; }
    setPlacing(true);
    try {
      const { data } = await API.post('/orders', {
        ...orderForm,
        tableNumber: tableNumber || tableFromQR || '',
        items: cart.map(i => ({ dish: i.dish._id, quantity: i.quantity })),
        customerId: user?._id,
        isQROrder: !!tableFromQR,
        discount,
      });
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/bill/${data.order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
    } finally {
      setPlacing(false);
    }
  };

  const finalTotal = total - discount;

  // Table occupied screen
  if (tableFromQR && tableStatus === 'occupied') {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-3xl p-10 border border-red-500/30 text-center max-w-md w-full">
            <MdTableRestaurant className="text-6xl text-red-400 mx-auto mb-4" />
            <h2 className="font-serif text-3xl font-bold text-white mb-2">Table Occupied</h2>
            <p className="text-gray-400 mb-2">Table <span className="text-amber-400 font-bold">{tableFromQR}</span> is currently occupied.</p>
            <p className="text-gray-500 text-sm">This table will be available once the current customer's payment is confirmed by the admin.</p>
            <button onClick={() => checkTableStatus(tableFromQR)} className="btn-gold mt-6 w-full">Check Again</button>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  // Checking status
  if (tableFromQR && tableStatus === null) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <div className="text-amber-400 text-lg animate-pulse">Checking table status...</div>
      </div>
    );
  }

  // Customer info form (before showing menu)
  if (!infoSubmitted) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-3xl p-8 border border-amber-500/20 max-w-md w-full">
            {tableFromQR && (
              <div className="flex items-center gap-2 mb-6 text-amber-400">
                <GiCrown className="text-xl" />
                <span className="font-medium">Table <strong>{tableFromQR}</strong> — QR Order</span>
              </div>
            )}
            <h2 className="font-serif text-3xl font-bold text-white mb-2">Welcome!</h2>
            <p className="text-gray-400 mb-6 text-sm">Please enter your details to start ordering</p>
            <div className="space-y-4">
              <div className="relative">
                <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={orderForm.customerName}
                  onChange={e => setOrderForm(f => ({ ...f, customerName: e.target.value }))}
                  placeholder="Your name *"
                  className="input-dark pl-10"
                />
              </div>
              <div className="relative">
                <FiPhone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  value={orderForm.customerPhone}
                  onChange={e => setOrderForm(f => ({ ...f, customerPhone: e.target.value }))}
                  placeholder="Phone number *"
                  className="input-dark pl-10"
                />
              </div>
              {!tableFromQR && (
                <input
                  value={tableNumber}
                  onChange={e => setTableNumber(e.target.value)}
                  placeholder="Table number (optional)"
                  className="input-dark"
                />
              )}
            </div>
            <button onClick={handleInfoSubmit} className="btn-gold w-full mt-6">
              Continue to Menu →
            </button>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Navbar />
      <div className="pt-24 pb-16 px-4 md:px-8">
        <div className="container-max">
          {tableFromQR && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass rounded-2xl p-4 mb-6 border border-amber-500/30 flex items-center gap-3">
              <GiCrown className="text-amber-400 text-xl" />
              <div>
                <p className="text-white font-medium">QR Table Order</p>
                <p className="text-gray-400 text-sm">Table <strong className="text-amber-400">{tableFromQR}</strong> — Hi, <span className="text-white">{orderForm.customerName}</span></p>
              </div>
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Menu Section */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-3xl font-bold text-white">Order Menu</h2>
                <button onClick={() => setShowMenu(!showMenu)} className="btn-outline-gold text-sm py-2">
                  {showMenu ? 'Hide Menu' : 'Show Menu'}
                </button>
              </div>
              {showMenu && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {loading ? [...Array(6)].map((_, i) => <div key={i} className="bg-[#111] rounded-2xl h-64 shimmer" />) :
                    dishes.slice(0, 12).map(dish => (
                      <DishCard key={dish._id} dish={dish} isMostOrdered={mostOrdered?._id === dish._id} />
                    ))
                  }
                </div>
              )}
            </div>

            {/* Cart Section */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <div className="glass rounded-3xl p-5 border border-white/10">
                  <div className="flex items-center gap-2 mb-5">
                    <FiShoppingCart className="text-amber-400 text-xl" />
                    <h3 className="font-serif text-xl text-white">Your Order</h3>
                    {itemCount > 0 && <span className="gold-gradient text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">{itemCount}</span>}
                  </div>

                  {cart.length === 0 ? (
                    <div className="text-center py-8">
                      <FiShoppingCart className="text-4xl text-gray-600 mx-auto mb-2" />
                      <p className="text-gray-400 text-sm">Add dishes to your order</p>
                    </div>
                  ) : (
                    <>
                      <div className="space-y-3 mb-4 max-h-64 overflow-y-auto scrollbar-hide">
                        <AnimatePresence>
                          {cart.map(item => (
                            <motion.div key={item.dish._id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-3 glass rounded-xl p-2">
                              <img src={item.dish.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=60'} alt={item.dish.name} className="w-12 h-12 rounded-lg object-cover" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=60'; }} />
                              <div className="flex-1 min-w-0">
                                <p className="text-white text-xs font-medium truncate">{item.dish.name}</p>
                                <p className="text-amber-400 text-xs">₹{item.dish.price}</p>
                              </div>
                              <div className="flex items-center gap-1">
                                <button onClick={() => updateQuantity(item.dish._id, item.quantity - 1)} className="w-5 h-5 glass rounded-full flex items-center justify-center text-gray-300 hover:text-amber-400">
                                  <FiMinus className="text-[10px]" />
                                </button>
                                <span className="text-white text-xs w-4 text-center">{item.quantity}</span>
                                <button onClick={() => updateQuantity(item.dish._id, item.quantity + 1)} className="w-5 h-5 glass rounded-full flex items-center justify-center text-gray-300 hover:text-amber-400">
                                  <FiPlus className="text-[10px]" />
                                </button>
                                <button onClick={() => removeFromCart(item.dish._id)} className="text-red-400 ml-1">
                                  <FiTrash2 className="text-xs" />
                                </button>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                      </div>

                      {/* Coupon */}
                      <div className="flex gap-2 mb-4">
                        <div className="relative flex-1">
                          <FiTag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                          <input value={coupon} onChange={e => setCoupon(e.target.value.toUpperCase())} placeholder="Coupon code" className="input-dark pl-9 text-sm py-2" disabled={couponApplied} />
                        </div>
                        <button onClick={applyCoupon} disabled={couponApplied || !coupon} className="btn-gold text-xs py-2 px-3 disabled:opacity-50">
                          {couponApplied ? <FiCheck /> : 'Apply'}
                        </button>
                      </div>

                      {/* Bill Summary */}
                      <div className="space-y-2 text-sm mb-4 border-t border-white/10 pt-3">
                        <div className="flex justify-between text-gray-400"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                        <div className="flex justify-between text-gray-400"><span>GST (5%)</span><span>₹{gst.toFixed(2)}</span></div>
                        {discount > 0 && <div className="flex justify-between text-green-400"><span>Discount</span><span>-₹{discount.toFixed(2)}</span></div>}
                        <div className="flex justify-between text-white font-bold text-base border-t border-white/10 pt-2">
                          <span>Total</span><span className="text-amber-400">₹{finalTotal.toFixed(2)}</span>
                        </div>
                      </div>

                      {/* Notes */}
                      <textarea value={orderForm.notes} onChange={e => setOrderForm(f => ({ ...f, notes: e.target.value }))} placeholder="Special instructions..." rows={2} className="input-dark text-sm py-2 resize-none mb-3" />

                      <button onClick={placeOrder} disabled={placing} className="btn-gold w-full disabled:opacity-50">
                        {placing ? 'Placing Order...' : `Place Order • ₹${finalTotal.toFixed(2)}`}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default OrderPage;
