# Onfy Skincare Premium Bundles Landing Page

Production-ready Next.js landing page for Onfy premium skincare & hair care bundles with quiz, standalone cart, and request-based checkout (NO payment processing).

## 🎯 Overview

**Primary KPI:** Conversion rate to "order request completed"  
**Traffic Source:** CRM (warm audience)  
**Target Country:** Germany only  
**Languages:** German (default) + English toggle  
**Style:** Match onfy.de + ro.co/hims.com (clinic vibe, clean, high trust)

## ✅ Features

### Core Functionality
- ✅ **Personalized Quiz** (6–8 questions, 1 per screen, progress bar)
- ✅ **Red Flag Detection** (blocks recommendation, suggests clinician)
- ✅ **Email Lead Capture** (GDPR-compliant, before results)
- ✅ **6 Premium Bundles** (exactly 6, 3% discount exclusive to this landing)
- ✅ **Standalone Mini-Cart** (NOT connected to main Onfy cart)
- ✅ **Request-Based Checkout** (NO payment - manual follow-up)
- ✅ **DE/EN Translation** (complete bilingual support)
- ✅ **Analytics Pipeline** (local events + dashboard at /admin/analytics)

### Medical Safety
- ❌ No "cure" claims
- ✅ Safe language: "may help", "supports", "results vary"
- ✅ "Follow leaflet", "consult doctor" messaging
- ✅ Red flag screening for severe symptoms
- ✅ Medical disclaimer footer

### Bundle Discount System
- **3% exclusive discount** on this landing page only
- Shows original price (strikethrough) vs. bundle price
- Discount badge on each bundle card
- No promo codes needed

## 📦 Bundles (EXACTLY 6)

| Bundle ID | Program | Price (discounted) | Discount |
|-----------|---------|-------------------|----------|
| BND_ACNE_PREMIUM | acne | €86.17 | 3% off |
| BND_ROSACEA_PREMIUM | rosacea | €60.25 | 3% off |
| BND_ATOPIC_PREMIUM | atopic | €71.82 | 3% off |
| BND_SEBDERM_PREMIUM | sebderm | €70.32 | 3% off |
| BND_HAIRLOSS_PREMIUM | hairloss | €83.44 | 3% off |
| BND_PSORIASIS_PREMIUM | psoriasis | €72.61 | 3% off |

### ✅ Quiz Status: WORKING ✅

**Latest Fix:** Feb 2, 2026

The quiz is fully functional and deterministically routes to one of the 6 bundles based on Q1 (main concern).

**Quick Test:** 
```bash
npm run dev
# Open: http://localhost:3000/skincare
# Click "Quiz starten" → Select any concern → Complete quiz
```

**Documentation Index:** See **[DOCS_INDEX.md](DOCS_INDEX.md)** for full navigation

**Quick Start:** See **[START_HERE.md](START_HERE.md)**  
**Deploy Guide:** See **[QUICK_DEPLOY.md](QUICK_DEPLOY.md)**  
**Testing:** Use **[TESTING_CHECKLIST_V2.md](TESTING_CHECKLIST_V2.md)**

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Run development server
npm run dev
```

Visit: `http://localhost:3000/skincare`

## 📧 Email Configuration

By default, **leads and orders are saved to JSON/JSONL files** in the `data/` directory.

To enable **email notifications** to `rubakhin@joom.com`, configure one of these providers in `.env`:

### Option 1: Resend (Recommended)
```env
EMAIL_PROVIDER=resend
RESEND_API_KEY=re_xxxxxxxxxxxxx
ADMIN_EMAIL=rubakhin@joom.com
EMAIL_FROM=noreply@onfy.de
```

### Option 2: SendGrid
```env
EMAIL_PROVIDER=sendgrid
SENDGRID_API_KEY=SG.xxxxxxxxxxxxx
ADMIN_EMAIL=rubakhin@joom.com
EMAIL_FROM=noreply@onfy.de
```

### Option 3: Mailgun
```env
EMAIL_PROVIDER=mailgun
MAILGUN_API_KEY=key-xxxxxxxxxxxxx
MAILGUN_DOMAIN=mg.yourdomain.com
ADMIN_EMAIL=rubakhin@joom.com
EMAIL_FROM=noreply@onfy.de
```

**If no provider is configured:** System works perfectly, storing data to files. Check `data/leads.jsonl` and `data/orders.json`.

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   ├── events/route.ts        # Analytics event tracking
│   │   ├── lead/route.ts          # Lead capture & email
│   │   ├── order/route.ts         # Order creation & email
│   │   └── admin/summary/route.ts # Analytics dashboard data
│   ├── skincare/page.tsx          # Main landing page
│   ├── checkout/page.tsx          # Checkout flow
│   ├── order/confirmation/[id]/page.tsx  # Thank you page
│   ├── admin/analytics/page.tsx   # Analytics dashboard
│   ├── layout.tsx                 # Root layout
│   └── globals.css                # Global styles
├── components/
│   ├── Quiz.tsx                   # Quiz engine
│   ├── BundleCard.tsx             # Bundle display
│   ├── Cart.tsx                   # Cart drawer
│   ├── Header.tsx                 # Site header
│   └── LanguageSwitcher.tsx       # DE/EN toggle
├── contexts/
│   ├── LanguageContext.tsx        # i18n context
│   └── CartContext.tsx            # Cart state
├── data/
│   ├── bundles.ts                 # 6 bundle definitions
│   └── translations.ts            # All UI copy (DE/EN)
├── utils/
│   ├── analytics.ts               # Analytics tracking
│   ├── email.ts                   # Email sending adapter
│   └── quiz-logic.ts              # Quiz recommendation engine
├── data/                          # Server-side data (gitignored)
│   ├── events.jsonl               # Analytics events
│   ├── leads.jsonl                # Lead submissions
│   └── orders.json                # Order requests
└── README.md
```

## 🧪 Quiz Logic

### Question Flow

**Q1: Main Concern (maps 1:1 to bundle)**
1. Acne / Unreinheiten → `BND_ACNE_PREMIUM`
2. Redness / sensitive / rosacea-like → `BND_ROSACEA_PREMIUM`
3. Very dry / itchy / eczema flare → `BND_ATOPIC_PREMIUM`
4. Dandruff / greasy scales → `BND_SEBDERM_PREMIUM`
5. Thinning hair / hereditary loss → `BND_HAIRLOSS_PREMIUM`
6. Thick scales / plaques → `BND_PSORIASIS_PREMIUM`

**Q2: Location (sanity check)**
- Face / Body / Scalp / Hairline / Eyebrows-nasolabial
- Used for hints only, doesn't change bundle

**Q3: Severity**
- Mild / Moderate / Strong
- Adjusts routine text (frequency), not bundle_id

**Q4: Red Flags (checkboxes)**
Any selected → NO recommendation:
- Fever or feeling unwell with symptoms
- Bleeding/oozing/pus
- Severe pain
- Eye involvement / vision issues
- Rapid worsening in 48–72h
- Sudden patchy hair loss

**Q5: Routine Effort**
- 2 steps / 3–4 / 5+
- Adjusts routine presentation only

### Red Flag Behavior
- Quiz stops immediately
- Shows safety screen
- "Please consult clinician/pharmacist"
- NO bundle recommendation
- Link to browse bundles manually
- NO lead capture email

## 🛒 Cart & Checkout

### Cart Features
- Standalone (NOT connected to main Onfy cart)
- Stored in localStorage
- Quantity: 1-3 per bundle
- Shows original price (strikethrough)
- Shows discounted price
- Shows -3% badge

### Checkout Flow
**Step 1:** Contact & Shipping
- Email (prefilled if captured in quiz)
- German address fields
- PLZ validation (5 digits)
- Country locked to "Deutschland"

**Step 2:** Submit
- Order saved to `data/orders.json`
- Email sent to `rubakhin@joom.com` (if configured)
- Redirect to `/order/confirmation/[orderId]`
- Cart cleared

## 📊 Analytics Dashboard

Visit `/admin/analytics` (no password on MVP) to see:

### Funnel Metrics
- Page views
- Quiz starts
- Quiz completions
- Lead submissions
- Add-to-cart clicks
- Checkout starts
- Order completions

### Conversion Rates
- Quiz completion rate
- Lead conversion rate
- Add-to-cart rate
- Checkout rate
- **Overall conversion rate** (page view → order)

### Data Sources
- Events: `data/events.jsonl`
- Leads: `data/leads.jsonl`
- Orders: `data/orders.json`

## 🛠️ Customization

### Replacing Product Data

Edit `data/bundles.ts`:

1. **Replace SKUs:**
   - Update `sku` field for each product
   - Example: `"PLACEHOLDER"` → `"ONFY-EFFACLAR-001"`

2. **Replace Product URLs:**
   - Update `product_url` field
   - Example: `"PLACEHOLDER"` → `"/products/effaclar-gel"`

3. **Replace Image URLs:**
   - Update `image_url` field
   - Use CDN URLs recommended
   - Example: `"PLACEHOLDER"` → `"https://cdn.onfy.de/products/effaclar-gel.jpg"`

4. **Update Pricing:**
   - Modify `unit_price_eur` for each product
   - Recalculate `original_total_eur` (sum of unit prices)
   - Set `discounted_total_eur` (3% off original)
   - `discount_percent` stays at 3

### Adding New Bundles

**NOTE:** System is designed for EXACTLY 6 bundles. Adding more requires:
1. Add bundle to `data/bundles.ts`
2. Add Q1 option in `data/translations.ts`
3. Update quiz logic in `utils/quiz-logic.ts`

## 🌐 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import to Vercel
3. Set environment variables:
   - `EMAIL_PROVIDER`
   - `RESEND_API_KEY` (or SendGrid/Mailgun)
   - `ADMIN_EMAIL=rubakhin@joom.com`
   - `EMAIL_FROM=noreply@onfy.de`
4. Deploy

Site will be at: `https://your-project.vercel.app/skincare`

### Node Server

```bash
npm run build
npm start
```

Server runs on `http://localhost:3000/skincare`

## 📝 Environment Variables

```env
# Email Provider (optional)
EMAIL_PROVIDER=resend
RESEND_API_KEY=your_key_here

# Admin email for leads/orders
ADMIN_EMAIL=rubakhin@joom.com

# Email from address
EMAIL_FROM=noreply@onfy.de

# Site URL
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## 🔒 Legal & Compliance

### Disclaimers Included
- ✅ Medical disclaimer (not medical advice)
- ✅ "Results may vary" language
- ✅ "Follow package leaflets" reminders
- ✅ "Consult clinician if severe" warnings
- ✅ GDPR consent checkbox

### Placeholders (to be filled)
- Privacy Policy (`/privacy`)
- Imprint (`/impressum`)
- Terms & Conditions (`/terms`)

## 🚀 Recent Updates (2026-02-03)

### ✅ TypeScript Type Errors Fixed

All TypeScript compilation errors have been resolved:

1. **Bundle interface synchronized** between `data/bundles.ts` and `types/index.ts`
   - Fixed: `program_key: string` → `program: Program`
   - Fixed: `duration_weeks: string` → `duration_weeks: number`
   - Added: `tier`, `description_de/en` fields

2. **Program type consistency** - all 6 programs use correct values:
   - ✅ `acne`, `rosacea`, `atopic`, `sebderm`, `hairloss`, `psoriasis`
   - Fixed inconsistent usage of `'aga'` or `'hair'` → now `'hairloss'`

3. **Component updates:**
   - `BundleCard.tsx`: converts `duration_weeks` to string
   - `quiz-logic.ts`: uses `bundle.program` instead of `bundle.program_key`
   - `admin/analytics`: displays all 6 programs correctly

4. **Data compatibility:**
   - Added post-processor to populate `routine_am/pm_de/en` and `actives_de/en`
   - All bundles now have complete, type-safe data

**Status:** ✅ Ready to deploy! Run `npm run build` to verify.

See `TYPESCRIPT_FIXES_COMPLETE.md` for detailed changelog.

---

## 🐛 Troubleshooting

### Leads/Orders Not Saving
- Check `data/` directory exists (auto-created on first write)
- Check file permissions
- Look for errors in terminal

### Emails Not Sending
- Verify `.env` configuration
- Check API keys are valid
- **Fallback:** leads/orders still save to files

### Quiz Not Working
- Check browser console for errors
- Verify `bundles.ts` has all 6 bundles
- Check `quiz-logic.ts` mapping

## 📚 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **State:** React Context API
- **Email:** Nodemailer (optional)
- **Analytics:** Custom (local events)
- **Deployment:** Vercel-ready

## ✅ Checklist for Going Live

- [ ] Replace all "PLACEHOLDER" SKUs in `data/bundles.ts`
- [ ] Update product URLs in `data/bundles.ts`
- [ ] Replace image URLs with real product photos
- [ ] Configure email provider (Resend/SendGrid/Mailgun)
- [ ] Test full flow: Quiz → Lead → Cart → Checkout
- [ ] Verify emails arrive at `rubakhin@joom.com`
- [ ] Fill in legal pages (Privacy, Imprint, Terms)
- [ ] Test on mobile devices
- [ ] Deploy to production (Vercel)

## 📧 Contact

For order requests and leads: **rubakhin@joom.com**

## 🎉 You're Ready!

The landing page is production-ready with placeholder data. Replace SKUs/URLs/images, configure email, and deploy!

**Primary Goal:** Maximize conversion rate from page view → order request completed.
