'use client';

import React from 'react';
import { Bundle } from '@/data/bundles';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';

interface Props {
  bundle: Bundle;
  featured?: boolean;
}

export default function BundleCard({ bundle, featured = false }: Props) {
  const { language, t } = useLanguage();
  const { addItem, items } = useCart();

  const isInCart = items.some(item => item.bundleId === bundle.bundle_id);
  const title = language === 'de' ? bundle.title_de : bundle.title_en;
  const bullets = language === 'de' ? bundle.bullets_de : bundle.bullets_en;

  return (
    <div className={`card-onfy hover:shadow-onfy-lg transition-shadow duration-300 ${
      featured ? 'ring-2 ring-onfy-teal' : ''
    }`}>
      {/* Premium Badge */}
      <div className="flex items-center justify-between mb-4">
        <span className="inline-flex items-center bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-xs font-medium">
          <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          PREMIUM
        </span>
        
        <span className="bg-onfy-teal text-white px-3 py-1 rounded-full text-xs font-bold">
          {t.bundles.savePercent.replace('{{percent}}', bundle.pricing.discount_percent.toString())}
        </span>
      </div>

      {/* Bundle Image */}
      {bundle.bundle_image && (
        <div className="mb-4 rounded-onfy overflow-hidden bg-gradient-to-br from-teal-500 to-teal-600">
          <img 
            src={bundle.bundle_image} 
            alt={title}
            className="w-full h-48 object-cover"
          />
        </div>
      )}

      {/* Title */}
      <h3 className="text-xl font-bold mb-3 leading-tight">{title}</h3>

      {/* Bullets */}
      <ul className="space-y-2 mb-4">
        {bullets.map((bullet, i) => (
          <li key={i} className="flex items-start text-sm text-onfy-gray">
            <svg className="w-5 h-5 text-onfy-teal mr-2 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {/* Duration */}
      <div className="text-sm text-onfy-gray mb-4">
        📦 {t.bundles.duration.replace('{{weeks}}', bundle.duration_weeks.toString())}
      </div>

      {/* Pricing */}
      <div className="mb-6">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-sm text-onfy-gray line-through">
            €{bundle.pricing.original_total_eur.toFixed(2)}
          </span>
          <span className="text-2xl font-bold text-onfy-teal">
            €{bundle.pricing.discounted_total_eur.toFixed(2)}
          </span>
        </div>
        <div className="text-xs text-onfy-gray">
          {t.bundles.productCount.replace('{{count}}', bundle.products.length.toString())}
        </div>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={() => addItem(bundle.bundle_id)}
        className={`w-full py-3 rounded-onfy font-medium transition ${
          isInCart
            ? 'bg-green-100 text-green-700 border-2 border-green-300'
            : 'btn-primary'
        }`}
      >
        {isInCart ? t.bundles.inCart : t.bundles.addToCart}
      </button>
    </div>
  );
}
