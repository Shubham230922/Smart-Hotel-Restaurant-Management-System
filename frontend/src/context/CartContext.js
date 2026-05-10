import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [tableNumber, setTableNumber] = useState('');

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (dish, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.dish._id === dish._id);
      if (existing) {
        toast.success('Quantity updated!');
        return prev.map(i => i.dish._id === dish._id ? { ...i, quantity: i.quantity + quantity } : i);
      }
      toast.success(`${dish.name} added to cart!`);
      return [...prev, { dish, quantity }];
    });
  };

  const removeFromCart = (dishId) => {
    setCart(prev => prev.filter(i => i.dish._id !== dishId));
    toast.success('Item removed');
  };

  const updateQuantity = (dishId, quantity) => {
    if (quantity <= 0) { removeFromCart(dishId); return; }
    setCart(prev => prev.map(i => i.dish._id === dishId ? { ...i, quantity } : i));
  };

  const clearCart = () => { setCart([]); localStorage.removeItem('cart'); };

  const subtotal = cart.reduce((sum, i) => sum + i.dish.price * i.quantity, 0);
  const gst = parseFloat(((subtotal * 5) / 100).toFixed(2));
  const total = subtotal + gst;
  const itemCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, subtotal, gst, total, itemCount, tableNumber, setTableNumber }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
