# Project Status & Next Steps

## ✅ Completed Foundation Files

1. **`package.json`** - Dependencies configured
2. **`tailwind.config.js`** - Onfy design system (teal, cream, navy colors)
3. **`.env.example`** - Environment variable template
4. **`data/bundles.ts`** - All 6 bundles with exact data structure
5. **`data/translations.ts`** - Complete DE/EN translations
6. **`README.md`** - Comprehensive documentation

## 🚧 Files Still Required (30+ files)

### Core Application Files

#### Contexts (State Management)
- [ ] `contexts/LanguageContext.tsx` - i18n provider (DE/EN toggle)
- [ ] `contexts/CartContext.tsx` - Cart state management

#### Components
- [ ] `components/Header.tsx` - Site header with language toggle
- [ ] `components/LanguageSwitcher.tsx` - DE/EN toggle button
- [ ] `components/Quiz.tsx` - Quiz engine (progress bar, Q1-Q5, red flags)
- [ ] `components/EmailGate.tsx` - Email capture before results
- [ ] `components/QuizResults.tsx` - Results display + recommended bundle
- [ ] `components/RedFlagScreen.tsx` - Safety screen when red flags detected
- [ ] `components/BundleCard.tsx` - Bundle display card
- [ ] `components/BundleGrid.tsx` - 6-bundle grid display
- [ ] `components/Cart.tsx` - Cart drawer/modal
- [ ] `components/HowItWorks.tsx` - 3-step process section
- [ ] `components/FAQ.tsx` - FAQ accordion
- [ ] `components/Footer.tsx` - Footer with legal links

#### Pages
- [ ] `app/layout.tsx` - Root layout with providers
- [ ] `app/globals.css` - Global Tailwind styles
- [ ] `app/page.tsx` - Root redirect to /skincare
- [ ] `app/skincare/page.tsx` - Main landing page (hero, quiz, bundles, FAQ)
- [ ] `app/checkout/page.tsx` - Checkout form (contact + address)
- [ ] `app/order/confirmation/[id]/page.tsx` - Thank you page
- [ ] `app/admin/analytics/page.tsx` - Analytics dashboard

#### API Routes
- [ ] `app/api/lead/route.ts` - POST lead capture → email/file
- [ ] `app/api/order/route.ts` - POST order → email/file
- [ ] `app/api/events/route.ts` - POST analytics events
- [ ] `app/api/admin/summary/route.ts` - GET analytics summary

#### Utilities
- [ ] `utils/analytics.ts` - Analytics tracking functions
- [ ] `utils/email.ts` - Email adapter (Resend/SendGrid/Mailgun)
- [ ] `utils/quiz-logic.ts` - Quiz recommendation engine
- [ ] `utils/validation.ts` - Form validation (email, PLZ)
- [ ] `utils/storage.ts` - File storage helpers (JSONL)

#### TypeScript Types
- [ ] `types/index.ts` - All TypeScript interfaces

### Data Storage (auto-created at runtime)
- [ ] `data/events.jsonl` - Analytics events log
- [ ] `data/leads.jsonl` - Lead captures log
- [ ] `data/orders.json` - Orders array

### Configuration Files
- [ ] `tsconfig.json` - TypeScript configuration
- [ ] `next.config.js` - Next.js configuration
- [ ] `postcss.config.js` - PostCSS for Tailwind
- [ ] `.gitignore` - Git ignore patterns

## 🎯 Key Implementation Details

### Quiz Logic (`utils/quiz-logic.ts`)

```typescript
// Q1 answer → bundle_id mapping (1:1)
const Q1_TO_BUNDLE = {
  'acne': 'BND_ACNE_PREMIUM',
  'rosacea': 'BND_ROSACEA_PREMIUM',
  'atopic': 'BND_ATOPIC_PREMIUM',
  'sebderm': 'BND_SEBDERM_PREMIUM',
  'hairloss': 'BND_HAIRLOSS_PREMIUM',
  'psoriasis': 'BND_PSORIASIS_PREMIUM',
};

// Red flag detection
function hasRedFlags(answers: QuizAnswers): boolean {
  const q4 = answers.q4 || [];
  const redFlags = ['fever', 'bleeding', 'severe_pain', 'eye_involvement', 'rapid_worsening', 'patchy_hairloss'];
  return q4.some(answer => redFlags.includes(answer));
}
```

### Email Adapter (`utils/email.ts`)

```typescript
// If EMAIL_PROVIDER is set → send via provider
// If not set → save to /data/*.jsonl and log instructions
export async function sendLeadEmail(lead: Lead) {
  const provider = process.env.EMAIL_PROVIDER;
  if (!provider) {
    await saveLeadToFile(lead);
    console.log('Email provider not configured. Lead saved to data/leads.jsonl');
    return;
  }
  
  // Send via Resend/SendGrid/Mailgun
  await sendViaProvider(lead);
}
```

### Analytics Events

Events tracked:
- `page_view`
- `quiz_start`
- `quiz_step_view(step)`
- `quiz_complete`
- `lead_submit`
- `recommendation_view(bundle_id)`
- `add_to_cart_click(bundle_id)`
- `checkout_start`
- `order_submit`
- `order_success(order_id)`

Stored as JSONL in `data/events.jsonl`:
```
{"type":"page_view","path":"/skincare","timestamp":1234567890}
{"type":"quiz_start","timestamp":1234567891}
{"type":"lead_submit","email":"user@example.com","timestamp":1234567892}
```

### Cart State

```typescript
interface CartItem {
  bundleId: string;
  quantity: number; // 1-3
}

interface CartState {
  items: CartItem[];
  addItem(bundleId: string): void;
  removeItem(bundleId: string): void;
  updateQuantity(bundleId: string, qty: number): void;
  clear(): void;
  getTotal(): number;
}
```

## 🚀 Implementation Priority

### Phase 1: Core Landing (MVP)
1. Layout + contexts
2. Header + language switcher
3. Hero section
4. Quiz component (Q1-Q5)
5. Email gate
6. Results display
7. Bundle grid
8. Basic cart
9. API routes (lead, events)

### Phase 2: Checkout
1. Checkout page
2. Order API
3. Confirmation page
4. Email sending

### Phase 3: Analytics
1. Analytics utils
2. Admin dashboard
3. Funnel metrics

## 📦 Quick Start After Full Implementation

```bash
npm install
cp .env.example .env
# Edit .env with email provider (optional)
npm run dev
# Visit http://localhost:3000/skincare
```

## 🎨 Design System

```css
/* Colors */
--onfy-teal: #00AB9E;
--onfy-darkTeal: #008C82;
--onfy-cream: #FBF9F5;
--onfy-navy: #1A2B3D;
--onfy-gray: #4A5568;

/* Typography */
font-family: Inter, system-ui, sans-serif;

/* Spacing */
Border radius: 12px (rounded-onfy)
Shadow: 0 1px 3px rgba(0,0,0,0.05) (shadow-onfy-sm)
Shadow: 0 4px 16px rgba(0,0,0,0.08) (shadow-onfy-lg)
```

## 📧 Contact

**Leads & Orders:** rubakhin@joom.com

---

**Status:** Foundation complete, core implementation required (30+ files)  
**Estimated Completion:** Full implementation requires ~2000+ lines of code across all files
