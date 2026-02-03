'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import Header from '@/components/Header';
import { use } from 'react';

export default function ConfirmationPage({ params }: { params: Promise<{ id: string }> }) {
  const { t } = useLanguage();
  const { id } = use(params);

  return (
    <>
      <Header />
      <div className="container py-20">
        <div className="max-w-2xl mx-auto text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Title */}
          <h1 className="text-4xl font-bold mb-4">{t.confirmation.title}</h1>

          {/* Order Number */}
          <div className="bg-onfy-cream rounded-onfy p-4 mb-6 inline-block">
            <p className="text-sm text-onfy-gray mb-1">{t.confirmation.orderNumber}</p>
            <p className="text-xl font-mono font-bold">{id}</p>
          </div>

          {/* Message */}
          <p className="text-lg text-onfy-gray mb-8">{t.confirmation.message}</p>

          {/* Back to Home */}
          <a href="/skincare" className="btn-primary inline-block">
            {t.confirmation.backToHome}
          </a>

          {/* Additional Info */}
          <div className="mt-12 p-6 bg-blue-50 rounded-onfy text-left">
            <h3 className="font-semibold mb-3">
              {t.confirmation.message.split('.')[0]}
            </h3>
            <ul className="space-y-2 text-sm text-onfy-gray">
              <li className="flex items-start">
                <span className="text-onfy-teal mr-2">1.</span>
                <span>Wir prüfen Ihre Bestellung</span>
              </li>
              <li className="flex items-start">
                <span className="text-onfy-teal mr-2">2.</span>
                <span>Sie erhalten eine E-Mail mit Zahlungsinformationen</span>
              </li>
              <li className="flex items-start">
                <span className="text-onfy-teal mr-2">3.</span>
                <span>Nach Zahlungseingang versenden wir Ihr Bundle</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
