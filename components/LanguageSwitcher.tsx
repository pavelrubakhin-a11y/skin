'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center space-x-1 bg-onfy-cream rounded-onfy p-1">
      <button
        onClick={() => setLanguage('de')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition ${
          language === 'de'
            ? 'bg-onfy-teal text-white'
            : 'text-onfy-gray hover:text-onfy-navy'
        }`}
      >
        DE
      </button>
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 rounded-md text-sm font-medium transition ${
          language === 'en'
            ? 'bg-onfy-teal text-white'
            : 'text-onfy-gray hover:text-onfy-navy'
        }`}
      >
        EN
      </button>
    </div>
  );
}
