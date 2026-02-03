'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';

interface RedFlagScreenProps {
  onBrowseBundles: () => void;
  onRetake: () => void;
}

export default function RedFlagScreen({ onBrowseBundles, onRetake }: RedFlagScreenProps) {
  const { language, t } = useLanguage();

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-amber-50 border border-amber-200 rounded-onfy p-8 md:p-12">
        <div className="flex items-start mb-6">
          <div className="flex-shrink-0">
            <svg className="w-10 h-10 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="ml-4">
            <h2 className="text-2xl font-semibold text-amber-900 mb-3 tracking-tight">
              {language === 'de' 
                ? 'Wichtiger medizinischer Hinweis' 
                : 'Important Medical Notice'
              }
            </h2>
            <p className="text-base text-amber-800 leading-relaxed mb-6">
              {language === 'de'
                ? 'Basierend auf Ihren Antworten empfehlen wir dringend, vor der Selbstmedikation einen Arzt oder Apotheker zu konsultieren.'
                : 'Based on your answers, we strongly recommend consulting a doctor or pharmacist before self-medicating.'
              }
            </p>
          </div>
        </div>

        <div className="bg-white rounded-onfy p-6 mb-6">
          <h3 className="font-semibold text-base mb-3 text-onfy-navy">
            {language === 'de'
              ? 'Wann Sie einen Arzt aufsuchen sollten:'
              : 'When to See a Doctor:'
            }
          </h3>
          <ul className="space-y-2">
            {(language === 'de' ? [
              'Fieber oder Krankheitsgefühl zusammen mit Haut-/Kopfhautsymptomen',
              'Blutende, nässende oder eitrige Stellen',
              'Starke Schmerzen',
              'Augenbeteiligung oder Sehprobleme',
              'Rapide Verschlechterung innerhalb 48–72 Stunden',
              'Plötzlicher kreisrunder Haarausfall'
            ] : [
              'Fever or feeling unwell with skin/scalp symptoms',
              'Bleeding, oozing, or pustular areas',
              'Severe pain',
              'Eye involvement or vision issues',
              'Rapid worsening within 48–72 hours',
              'Sudden patchy hair loss'
            ]).map((flag, index) => (
              <li key={index} className="flex items-start text-sm text-onfy-gray">
                <span className="text-amber-600 mr-2">•</span>
                {flag}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-onfy p-6 mb-6">
          <p className="text-sm text-onfy-gray leading-relaxed">
            {language === 'de'
              ? 'Sie können unsere Bundles dennoch durchstöbern, aber wir empfehlen eine ärztliche Beratung, bevor Sie mit der Behandlung beginnen.'
              : 'You can still browse our bundles, but we recommend medical consultation before starting treatment.'
            }
          </p>
        </div>

        <div className="flex gap-4 flex-col sm:flex-row">
          <button
            onClick={onBrowseBundles}
            className="flex-1 btn-primary text-center"
          >
            {language === 'de' ? 'Bundles durchstöbern' : 'Browse Bundles'}
          </button>
          <button
            onClick={onRetake}
            className="btn-secondary"
          >
            {language === 'de' ? 'Quiz wiederholen' : 'Retake Quiz'}
          </button>
        </div>
      </div>
    </div>
  );
}
