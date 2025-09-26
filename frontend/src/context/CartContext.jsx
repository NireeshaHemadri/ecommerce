import React, { createContext, useEffect, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try { 
      return JSON.parse(localStorage.getItem('cart')) || []; 
    } catch { 
      console.warn('%cCart load failed, starting fresh!', 'color: magenta; font-weight:bold;'); 
      return []; 
    }
  });

  // Toast state
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);

  // Helper to show toast
  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(''), 3000); // Hide after 3s
  };

  const addToCart = (product, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.product === product._id);
      if (existing) {
        showToast(`➕ Added ${qty} more of "${product.name}"`);
        return prev.map(i => (i.product === product._id ? { ...i, qty: i.qty + qty } : i));
      }
      showToast(`🛒 Added "${product.name}" to cart`);
      return [
        ...prev, 
        { 
          product: product._id, 
          qty, 
          name: product.name, 
          price: product.price, 
          image: product.images?.[0] || '/placeholder.png' 
        }
      ];
    });
  };

  const updateQty = (productId, qty) => {
    setCart(prev => prev.map(i => (i.product === productId ? { ...i, qty } : i)));
  };

  const removeItem = (productId) => {
    setCart(prev => prev.filter(i => i.product !== productId));
  };

  const clearCart = () => {
    setCart([]);
    showToast('🚀 Cart cleared!');
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, updateQty, removeItem, clearCart, toast }}>
      {children}
    </CartContext.Provider>
  );
};
