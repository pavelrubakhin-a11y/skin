'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Bundle, getBundleById } from '@/data/bundles';

interface CartItem {
  bundleId: string;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (bundleId: string) => void;
  removeItem: (bundleId: string) => void;
  updateQuantity: (bundleId: string, qty: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalDiscount: () => number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('onfy_cart');
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse cart:', e);
      }
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('onfy_cart', JSON.stringify(items));
    }
  }, [items, mounted]);

  const addItem = (bundleId: string) => {
    setItems(prev => {
      const existing = prev.find(item => item.bundleId === bundleId);
      if (existing) {
        if (existing.quantity >= 3) return prev;
        return prev.map(item =>
          item.bundleId === bundleId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { bundleId, quantity: 1 }];
    });
    setIsOpen(true);
  };

  const removeItem = (bundleId: string) => {
    setItems(prev => prev.filter(item => item.bundleId !== bundleId));
  };

  const updateQuantity = (bundleId: string, qty: number) => {
    if (qty < 1 || qty > 3) return;
    setItems(prev =>
      prev.map(item =>
        item.bundleId === bundleId ? { ...item, quantity: qty } : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
  };

  const getTotalPrice = () => {
    return items.reduce((total, item) => {
      const bundle = getBundleById(item.bundleId);
      if (!bundle) return total;
      return total + bundle.pricing.discounted_total_eur * item.quantity;
    }, 0);
  };

  const getTotalDiscount = () => {
    return items.reduce((total, item) => {
      const bundle = getBundleById(item.bundleId);
      if (!bundle) return total;
      const discount =
        bundle.pricing.original_total_eur - bundle.pricing.discounted_total_eur;
      return total + discount * item.quantity;
    }, 0);
  };

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  if (!mounted) {
    return null;
  }

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        getTotalPrice,
        getTotalDiscount,
        isOpen,
        openCart,
        closeCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within CartProvider');
  }
  return context;
}
