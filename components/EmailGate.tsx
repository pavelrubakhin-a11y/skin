'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface Props {
  answers: Record<string, any>;
  onSubmit: (email: string) => void;
}

export default function EmailGate({ answers, onSubmit }: Props) {
  const { t, language } = useLanguage();
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors: Record<string, string> = {};

    if (!email) {
      newErrors.email = t.quiz.emailRequired;
    } else if (!validateEmail(email)) {
      newErrors.email = t.quiz.emailInvalid;
    }

    if (!consent) {
      newErrors.consent = t.quiz.consentRequired;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);

    try {
      // Save lead to API
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          language,
          answers,
          timestamp: Date.now(),
          consent
        })
      });

      onSubmit(email);
    } catch (error) {
      console.error('Failed to save lead:', error);
      // Continue anyway
      onSubmit(email);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card-onfy p-8 md:p-12">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h2 className="text-3xl font-bold mb-3">{t.quiz.leadGateTitle}</h2>
          <p className="text-base text-onfy-gray">{t.quiz.leadGateDesc}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              {t.checkout.email} *
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setErrors({ ...errors, email: '' });
              }}
              placeholder={t.quiz.emailPlaceholder}
              className={`input-onfy ${
                errors.email ? 'border-red-500 ring-red-500' : ''
              }`}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="flex items-start cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  setErrors({ ...errors, consent: '' });
                }}
                className="mt-1 mr-3 h-4 w-4 text-onfy-teal border-gray-300 rounded focus:ring-onfy-teal"
              />
              <span className="text-sm text-onfy-gray leading-relaxed">
                {t.quiz.consent}
              </span>
            </label>
            {errors.consent && (
              <p className="mt-1 text-sm text-red-600">{errors.consent}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? t.common.loading : t.quiz.showResults}
          </button>
        </form>

        <div className="mt-6 pt-6 border-t border-gray-100">
          <div className="flex items-start text-xs text-onfy-gray">
            <svg className="w-4 h-4 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
            <p>
              {language === 'de'
                ? 'Ihre Daten werden vertraulich behandelt und gemäß DSGVO geschützt.'
                : 'Your data is treated confidentially and protected according to GDPR.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
