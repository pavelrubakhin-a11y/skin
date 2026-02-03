'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { getBundleById } from '@/data/bundles';
import { generateRecommendation } from '@/utils/quiz-logic';
import BundleCard from './BundleCard';

interface QuizResultsProps {
  bundleId: string | null;
  answers: Record<string, any>;
  onRetake: () => void;
}

export default function QuizResults({ bundleId, answers, onRetake }: QuizResultsProps) {
  const { language, t } = useLanguage();
  const { addToCart } = useCart();

  // Generate recommendation result
  const result = generateRecommendation(answers, language);

  // If red flags, this should have been caught before - but handle anyway
  if (result.hasRedFlags || !bundleId) {
    return (
      <div className="max-w-3xl mx-auto text-center card-onfy p-12">
        <p className="text-onfy-gray mb-4">{t.common.error}</p>
        <button
          onClick={onRetake}
          className="text-onfy-teal hover:text-onfy-darkTeal font-medium"
        >
          {t.common.tryAgain}
        </button>
      </div>
    );
  }

  const bundle = getBundleById(bundleId);

  if (!bundle) {
    return (
      <div className="max-w-3xl mx-auto text-center card-onfy p-12">
        <p className="text-onfy-gray mb-4">{t.common.error}</p>
        <button
          onClick={onRetake}
          className="text-onfy-teal hover:text-onfy-darkTeal font-medium"
        >
          {t.common.tryAgain}
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-onfy-navy tracking-tight">
          {language === 'de' ? 'Ihre persönliche Empfehlung' : 'Your Personal Recommendation'}
        </h2>
        <p className="text-lg text-onfy-gray">
          {language === 'de'
            ? 'Basierend auf Ihren Antworten empfehlen wir:'
            : 'Based on your answers, we recommend:'
          }
        </p>
      </div>

      {/* Recommended Bundle */}
      <div className="mb-12">
        <div className="bg-onfy-cream border border-onfy-teal rounded-onfy p-4 mb-6 text-center">
          <span className="font-semibold text-onfy-navy text-sm">
            ⭐ {language === 'de' ? 'Empfohlenes Bundle' : 'Recommended Bundle'}
          </span>
        </div>
        
        <BundleCard bundle={bundle} featured={true} />
      </div>

      {/* Routine */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <div className="card-onfy p-8">
          <h3 className="text-xl font-semibold mb-6 flex items-center text-onfy-navy">
            <span className="text-2xl mr-3">☀️</span>
            {language === 'de' ? 'Morgenroutine' : 'Morning Routine'}
          </h3>
          <ol className="space-y-3">
            {result.routine_am.map((step, index) => (
              <li key={index} className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 bg-onfy-cream text-onfy-teal rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                  {index + 1}
                </span>
                <span className="text-sm text-onfy-gray">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="card-onfy p-8">
          <h3 className="text-xl font-semibold mb-6 flex items-center text-onfy-navy">
            <span className="text-2xl mr-3">🌙</span>
            {language === 'de' ? 'Abendroutine' : 'Evening Routine'}
          </h3>
          <ol className="space-y-3">
            {result.routine_pm.map((step, index) => (
              <li key={index} className="flex items-start">
                <span className="flex-shrink-0 w-6 h-6 bg-onfy-cream text-onfy-teal rounded-full flex items-center justify-center text-sm font-semibold mr-3">
                  {index + 1}
                </span>
                <span className="text-sm text-onfy-gray">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Routine Guidance (if available) */}
      {result.routineGuidance && result.routineGuidance.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-onfy p-6 mb-12">
          <h3 className="text-base font-semibold mb-4 text-onfy-navy">
            {language === 'de' ? 'Wichtige Hinweise' : 'Important Notes'}
          </h3>
          <ul className="space-y-2">
            {result.routineGuidance.map((guidance, index) => (
              <li key={index} className="text-sm text-onfy-navy leading-relaxed">
                {guidance}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Active Ingredients */}
      <div className="card-onfy p-8 mb-12">
        <h3 className="text-xl font-semibold mb-6 text-onfy-navy">
          {language === 'de' ? 'Wirkstoffe erklärt' : 'Active Ingredients Explained'}
        </h3>
        <ul className="space-y-3">
          {result.actives.map((active, index) => (
            <li key={index} className="flex items-start text-sm text-onfy-gray">
              <svg className="w-4 h-4 text-onfy-teal mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="leading-relaxed">{active}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <a
          href="#bundles"
          className="flex-1 text-center btn-secondary"
        >
          {language === 'de' ? 'Alle Bundles ansehen' : 'View All Bundles'}
        </a>
        <button
          onClick={onRetake}
          className="text-onfy-teal hover:text-onfy-darkTeal font-medium py-3"
        >
          {language === 'de' ? 'Quiz wiederholen' : 'Retake Quiz'}
        </button>
      </div>
    </div>
  );
}
