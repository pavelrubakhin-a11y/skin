'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function Header() {
  const { t } = useLanguage();
  const { items, openCart } = useCart();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="bg-white shadow-onfy-sm sticky top-0 z-50">
      <div className="container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/skincare" className="text-2xl font-bold text-onfy-teal">
            Onfy
          </a>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#bundles" className="text-onfy-navy hover:text-onfy-teal transition">
              {t.nav.bundles}
            </a>
            <a href="#how-it-works" className="text-onfy-navy hover:text-onfy-teal transition">
              {t.nav.howItWorks}
            </a>
            <a href="#faq" className="text-onfy-navy hover:text-onfy-teal transition">
              {t.nav.faq}
            </a>
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            <LanguageSwitcher />
            
            {/* Cart button */}
            <button
              onClick={openCart}
              className="relative p-2 text-onfy-navy hover:text-onfy-teal transition"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-onfy-teal text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
