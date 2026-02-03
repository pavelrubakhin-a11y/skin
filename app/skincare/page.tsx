'use client';

import React from 'react';
import Header from '@/components/Header';
import Cart from '@/components/Cart';
import Quiz from '@/components/Quiz';
import { useLanguage } from '@/contexts/LanguageContext';
import { bundles } from '@/data/bundles';
import BundleCard from '@/components/BundleCard';

export default function SkincarePage() {
  const { t, language } = useLanguage();

  return (
    <>
      <Header />
      <Cart />
      
      <main>
        {/* Hero Section */}
        <section className="bg-onfy-cream py-20 md:py-32">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                PREMIUM
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-balance">
                {t.hero.title}
              </h1>
              
              <p className="text-lg md:text-xl text-onfy-gray mb-10 max-w-3xl mx-auto">
                {t.hero.subtitle}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                <a href="#quiz" className="btn-primary text-lg">
                  {t.hero.ctaPrimary}
                </a>
                <a href="#bundles" className="btn-secondary text-lg">
                  {t.hero.ctaSecondary}
                </a>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  t.hero.trustBadge1,
                  t.hero.trustBadge2,
                  t.hero.trustBadge3,
                  t.hero.trustBadge4,
                ].map((badge, i) => (
                  <div key={i} className="bg-white rounded-onfy p-4 text-sm font-medium text-onfy-navy">
                    {badge}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-20 md:py-32">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">{t.howItWorks.title}</h2>
            
            <div className="grid md:grid-cols-3 gap-12 max-w-5xl mx-auto">
              {[
                { title: t.howItWorks.step1Title, desc: t.howItWorks.step1Desc },
                { title: t.howItWorks.step2Title, desc: t.howItWorks.step2Desc },
                { title: t.howItWorks.step3Title, desc: t.howItWorks.step3Desc },
              ].map((step, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 bg-onfy-teal text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {i + 1}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-onfy-gray">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quiz Section */}
        <section id="quiz" className="py-20 md:py-32 bg-onfy-cream">
          <div className="container">
            <Quiz />
          </div>
        </section>

        {/* Bundles Section */}
        <section id="bundles" className="py-20 md:py-32">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">{t.bundles.title}</h2>
              <p className="text-lg text-onfy-gray">{t.bundles.subtitle}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {bundles.map(bundle => (
                <BundleCard key={bundle.bundle_id} bundle={bundle} />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 md:py-32 bg-onfy-cream">
          <div className="container">
            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">{t.faq.title}</h2>
            
            <div className="max-w-3xl mx-auto space-y-6">
              {[
                { q: t.faq.q1, a: t.faq.a1 },
                { q: t.faq.q2, a: t.faq.a2 },
                { q: t.faq.q3, a: t.faq.a3 },
                { q: t.faq.q4, a: t.faq.a4 },
              ].map((faq, i) => (
                <details key={i} className="card-onfy">
                  <summary className="font-semibold cursor-pointer text-lg">{faq.q}</summary>
                  <p className="mt-4 text-onfy-gray">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Legal Disclaimer */}
        <section className="py-12 bg-gray-50">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <h3 className="font-semibold text-lg mb-3">{t.legal.disclaimer}</h3>
              <p className="text-sm text-onfy-gray">{t.legal.disclaimerText}</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-onfy-navy text-white py-16">
          <div className="container">
            <div className="grid md:grid-cols-3 gap-12 mb-12">
              <div>
                <div className="text-2xl font-bold mb-4">Onfy</div>
                <p className="text-gray-400 text-sm">{t.footer.description}</p>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">{t.footer.about}</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white transition">{t.nav.howItWorks}</a></li>
                  <li><a href="#bundles" className="hover:text-white transition">{t.nav.bundles}</a></li>
                  <li><a href="#faq" className="hover:text-white transition">{t.nav.faq}</a></li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">{t.footer.legal}</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li><a href="#" className="hover:text-white transition">{t.legal.privacy}</a></li>
                  <li><a href="#" className="hover:text-white transition">{t.legal.imprint}</a></li>
                  <li><a href="#" className="hover:text-white transition">{t.legal.terms}</a></li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
              {t.footer.copyright}
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
