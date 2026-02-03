'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import { useCart } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { getBundleById } from '@/data/bundles';

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCart();
  const { t, language } = useLanguage();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    street: '',
    houseNumber: '',
    postalCode: '',
    city: '',
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!formData.email) newErrors.email = t.checkout.required;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = t.checkout.invalidEmail;
    
    if (!formData.firstName) newErrors.firstName = t.checkout.required;
    if (!formData.lastName) newErrors.lastName = t.checkout.required;
    if (!formData.street) newErrors.street = t.checkout.required;
    if (!formData.houseNumber) newErrors.houseNumber = t.checkout.required;
    if (!formData.city) newErrors.city = t.checkout.required;
    
    if (!formData.postalCode) {
      newErrors.postalCode = t.checkout.required;
    } else if (!/^\d{5}$/.test(formData.postalCode)) {
      newErrors.postalCode = t.checkout.invalidPostalCode;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);

    try {
      const orderData = {
        ...formData,
        items: items.map(item => {
          const bundle = getBundleById(item.bundleId);
          return {
            bundleId: item.bundleId,
            bundleName: language === 'de' ? bundle?.title_de : bundle?.title_en,
            quantity: item.quantity,
            unitPrice: bundle?.pricing.discounted_total_eur || 0,
            totalPrice: (bundle?.pricing.discounted_total_eur || 0) * item.quantity,
          };
        }),
        total: getTotalPrice(),
        language,
        timestamp: Date.now(),
      };

      const response = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        const { orderId } = await response.json();
        clearCart();
        router.push(`/order/confirmation/${orderId}`);
      } else {
        alert('Error submitting order');
      }
    } catch (error) {
      console.error('Order error:', error);
      alert('Error submitting order');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <>
        <Header />
        <div className="container py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">{t.cart.empty}</h1>
          <a href="/skincare#bundles" className="btn-primary">
            {t.bundles.title}
          </a>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="container py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-8">{t.checkout.title}</h1>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="card-onfy">
                <h2 className="text-xl font-semibold mb-4">{t.checkout.contactInfo}</h2>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-1">{t.checkout.email} *</label>
                    <input
                      type="email"
                      className="input-onfy"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                    {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">{t.checkout.firstName} *</label>
                      <input
                        type="text"
                        className="input-onfy"
                        value={formData.firstName}
                        onChange={e => setFormData({...formData, firstName: e.target.value})}
                      />
                      {errors.firstName && <p className="text-red-600 text-sm mt-1">{errors.firstName}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">{t.checkout.lastName} *</label>
                      <input
                        type="text"
                        className="input-onfy"
                        value={formData.lastName}
                        onChange={e => setFormData({...formData, lastName: e.target.value})}
                      />
                      {errors.lastName && <p className="text-red-600 text-sm mt-1">{errors.lastName}</p>}
                    </div>
                  </div>
                </div>
              </div>

              <div className="card-onfy">
                <h2 className="text-xl font-semibold mb-4">{t.checkout.shippingAddress}</h2>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-2">
                      <label className="block text-sm font-medium mb-1">{t.checkout.street} *</label>
                      <input
                        type="text"
                        className="input-onfy"
                        value={formData.street}
                        onChange={e => setFormData({...formData, street: e.target.value})}
                      />
                      {errors.street && <p className="text-red-600 text-sm mt-1">{errors.street}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">{t.checkout.houseNumber} *</label>
                      <input
                        type="text"
                        className="input-onfy"
                        value={formData.houseNumber}
                        onChange={e => setFormData({...formData, houseNumber: e.target.value})}
                      />
                      {errors.houseNumber && <p className="text-red-600 text-sm mt-1">{errors.houseNumber}</p>}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">{t.checkout.postalCode} *</label>
                      <input
                        type="text"
                        className="input-onfy"
                        value={formData.postalCode}
                        onChange={e => setFormData({...formData, postalCode: e.target.value})}
                      />
                      {errors.postalCode && <p className="text-red-600 text-sm mt-1">{errors.postalCode}</p>}
                    </div>
                    <div className="col-span-2">
                      <label className="block text-sm font-medium mb-1">{t.checkout.city} *</label>
                      <input
                        type="text"
                        className="input-onfy"
                        value={formData.city}
                        onChange={e => setFormData({...formData, city: e.target.value})}
                      />
                      {errors.city && <p className="text-red-600 text-sm mt-1">{errors.city}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-1">{t.checkout.country}</label>
                    <input
                      type="text"
                      className="input-onfy bg-gray-50"
                      value={t.checkout.germany}
                      disabled
                    />
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-onfy p-4 text-sm text-blue-800">
                {t.checkout.noPaymentNote}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full text-lg disabled:opacity-50"
              >
                {isSubmitting ? t.common.loading : t.checkout.submitOrder}
              </button>
            </form>

            {/* Order Summary */}
            <div className="card-onfy h-fit sticky top-24">
              <h2 className="text-xl font-semibold mb-4">{t.checkout.orderSummary}</h2>
              
              <div className="space-y-3 mb-6">
                {items.map(item => {
                  const bundle = getBundleById(item.bundleId);
                  if (!bundle) return null;
                  
                  const title = language === 'de' ? bundle.title_de : bundle.title_en;
                  
                  return (
                    <div key={item.bundleId} className="flex justify-between text-sm">
                      <span className="flex-1">
                        {title} <span className="text-onfy-gray">× {item.quantity}</span>
                      </span>
                      <span className="font-medium">
                        €{(bundle.pricing.discounted_total_eur * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-xl font-bold">
                  <span>{t.cart.total}</span>
                  <span className="text-onfy-teal">€{getTotalPrice().toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
