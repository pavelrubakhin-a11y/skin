'use client';

import React from 'react';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { getBundleById } from '@/data/bundles';
import { useRouter } from 'next/navigation';

export default function Cart() {
  const { items, removeItem, updateQuantity, closeCart, isOpen, getTotalPrice, getTotalDiscount } = useCart();
  const { t, language } = useLanguage();
  const router = useRouter();

  if (!isOpen) return null;

  const handleCheckout = () => {
    closeCart();
    router.push('/checkout');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-50"
        onClick={closeCart}
      />

      {/* Cart Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold">{t.cart.title}</h2>
          <button
            onClick={closeCart}
            className="text-onfy-gray hover:text-onfy-navy transition"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <svg className="w-16 h-16 mx-auto text-onfy-lightGray mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="text-onfy-gray">{t.cart.empty}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(item => {
                const bundle = getBundleById(item.bundleId);
                if (!bundle) return null;

                const title = language === 'de' ? bundle.title_de : bundle.title_en;

                return (
                  <div key={item.bundleId} className="card-onfy p-4">
                    <div className="flex gap-4">
                      {bundle.bundle_image && (
                        <img 
                          src={bundle.bundle_image} 
                          alt={title}
                          className="w-20 h-20 object-cover rounded-onfy"
                        />
                      )}
                      
                      <div className="flex-1">
                        <h3 className="font-semibold mb-2 text-sm">{title}</h3>
                        
                        <div className="flex items-center justify-between">
                          {/* Quantity */}
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => updateQuantity(item.bundleId, item.quantity - 1)}
                              disabled={item.quantity <= 1}
                              className="w-7 h-7 rounded border border-onfy-lightGray flex items-center justify-center hover:bg-onfy-cream disabled:opacity-30"
                            >
                              −
                            </button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.bundleId, item.quantity + 1)}
                              disabled={item.quantity >= 3}
                              className="w-7 h-7 rounded border border-onfy-lightGray flex items-center justify-center hover:bg-onfy-cream disabled:opacity-30"
                            >
                              +
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <div className="font-bold text-onfy-teal">
                              €{(bundle.pricing.discounted_total_eur * item.quantity).toFixed(2)}
                            </div>
                          </div>
                        </div>

                        {/* Remove */}
                        <button
                          onClick={() => removeItem(item.bundleId)}
                          className="text-xs text-red-600 hover:text-red-700 mt-2"
                        >
                          {t.cart.remove}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t p-6 space-y-4">
            {/* Discount */}
            {getTotalDiscount() > 0 && (
              <div className="flex justify-between text-sm text-green-600">
                <span>{t.cart.bundleDiscount}</span>
                <span>-€{getTotalDiscount().toFixed(2)}</span>
              </div>
            )}

            {/* Total */}
            <div className="flex justify-between text-xl font-bold">
              <span>{t.cart.total}</span>
              <span className="text-onfy-teal">€{getTotalPrice().toFixed(2)}</span>
            </div>

            {/* Checkout Button */}
            <button
              onClick={handleCheckout}
              className="btn-primary w-full text-lg"
            >
              {t.cart.checkout}
            </button>
          </div>
        )}
      </div>
    </>
  );
}
