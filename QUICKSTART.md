# Quick Start Guide

## Installation & Running

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Visit: **http://localhost:3000/skincare**

## What's Working

✅ Complete landing page at /skincare
✅ 6 Premium bundles with real images
✅ Cart system (add/remove/quantity)
✅ Checkout form with validation
✅ Order confirmation page
✅ German/English language toggle
✅ Responsive design (Onfy style)

## What's Currently Simplified

⚠️ Quiz is placeholder (just a button for now)
⚠️ Email sending logs to console (no actual SMTP configured)
⚠️ Analytics dashboard not yet implemented

## Files Created

- ✅ `package.json` - Dependencies
- ✅ `tailwind.config.js` - Onfy design system
- ✅ `tsconfig.json` - TypeScript config
- ✅ `next.config.js` - Next.js config
- ✅ `.env.example` - Environment template
- ✅ `data/bundles.ts` - All 6 bundles with images
- ✅ `data/translations.ts` - Complete DE/EN translations
- ✅ `contexts/LanguageContext.tsx` - Language state
- ✅ `contexts/CartContext.tsx` - Cart state
- ✅ `app/layout.tsx` - Root layout with providers
- ✅ `app/globals.css` - Tailwind + custom styles
- ✅ `app/page.tsx` - Redirect to /skincare
- ✅ `app/skincare/page.tsx` - Main landing page
- ✅ `app/checkout/page.tsx` - Checkout form
- ✅ `app/order/confirmation/[id]/page.tsx` - Thank you page
- ✅ `app/api/order/route.ts` - Order API
- ✅ `components/Header.tsx` - Site header
- ✅ `components/LanguageSwitcher.tsx` - DE/EN toggle
- ✅ `components/BundleCard.tsx` - Bundle display
- ✅ `components/Cart.tsx` - Cart drawer

## Testing the Flow

1. Visit http://localhost:3000/skincare
2. Scroll to bundles section
3. Click "In den Warenkorb" on any bundle
4. Cart opens on the right
5. Adjust quantity (1-3)
6. Click "Zur Kasse"
7. Fill checkout form (German address required)
8. Submit order
9. See confirmation page with order ID
10. Check console for order details

## Bundle Images

All 6 bundles now have real images from Genspark:
- BND_ACNE_PREMIUM: Acne products
- BND_ROSACEA_PREMIUM: Placeholder (dark image)
- BND_ATOPIC_PREMIUM: Neurodermitis products  
- BND_SEBDERM_PREMIUM: Placeholder (dark image)
- BND_HAIRLOSS_PREMIUM: Alopezie products
- BND_PSORIASIS_PREMIUM: Psoriasis Kopfhaut products

## Orders

Orders save to `data/orders.json` and log to console.

Example console output:
```
========================================
NEW ORDER RECEIVED
========================================
Order ID: 550e8400-e29b-41d4-a716-446655440000
Email: kunde@example.de
Name: Max Mustermann
Address: Hauptstraße 123, 10115 Berlin
Total: €86.17
Items: [...]
→ Email would be sent to: rubakhin@joom.com
========================================
```

## What's Next (To Complete Full Implementation)

1. **Quiz Engine** - Implement 5-question quiz with red flag detection
2. **Email Sending** - Add Nodemailer integration with Resend/SendGrid
3. **Lead Capture** - Create email gate before quiz results
4. **Quiz Results** - Show recommended bundle with routine
5. **Analytics** - Implement /admin/analytics dashboard
6. **API Routes** - Add /api/lead and /api/events

## Design System

Colors:
- Teal: #00AB9E (primary)
- Dark Teal: #008C82 (hover)
- Cream: #FBF9F5 (background)
- Navy: #1A2B3D (text)
- Gray: #4A5568 (secondary text)

Typography:
- Font: Inter
- Headings: Bold, large (3xl-7xl)
- Body: Regular, readable (base-xl)

## Contact

Orders & Issues: **rubakhin@joom.com**

## Status

✅ MVP is functional - you can test the full checkout flow!
🔨 Quiz, lead capture, and analytics require additional implementation.
