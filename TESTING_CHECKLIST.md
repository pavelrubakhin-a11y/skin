# Testing Checklist: 6-Bundle Quiz System

## ✅ Pre-Deployment Testing

### 1. Bundle Verification
- [ ] Confirm EXACTLY 6 bundles exist in `data/bundles.ts`
- [ ] Verify bundle IDs:
  - [ ] BND_ACNE_MILD_MOD
  - [ ] BND_ROSACEA_SENSITIVE
  - [ ] BND_ATOPIC_ECZEMA
  - [ ] BND_SEB_DERM_SCALP
  - [ ] BND_AGA_HAIRLOSS
  - [ ] BND_PSORIASIS_SCALP
- [ ] Check all bundles have DE/EN titles
- [ ] Check all bundles have products with SKUs
- [ ] Verify pricing (original, discounted, discount_percent)
- [ ] Confirm routine_am/pm arrays exist (DE/EN)
- [ ] Confirm actives arrays exist (DE/EN)

### 2. Quiz Flow Testing (All 6 Paths)

#### Path 1: BND_ACNE_MILD_MOD
- [ ] Start quiz
- [ ] Q1: Select "Akne / Unreinheiten (leicht bis mittel)"
- [ ] Complete Q2-Q6 (any answers, no red flags)
- [ ] Lead capture appears
- [ ] Enter email + consent
- [ ] Results show BND_ACNE_MILD_MOD bundle
- [ ] Routine guidance appears
- [ ] Active ingredients listed

#### Path 2: BND_ROSACEA_SENSITIVE
- [ ] Q1: Select "Rosacea / empfindliche Haut mit Rötungen"
- [ ] Complete remaining questions
- [ ] Results show BND_ROSACEA_SENSITIVE bundle

#### Path 3: BND_ATOPIC_ECZEMA
- [ ] Q1: Select "Neurodermitis / atopisches Ekzem"
- [ ] Complete remaining questions
- [ ] Results show BND_ATOPIC_ECZEMA bundle
- [ ] Verify hydrocortisone warning appears

#### Path 4: BND_SEB_DERM_SCALP
- [ ] Q1: Select "Seborrhoisches Ekzem / Schuppen (Kopfhaut)"
- [ ] Complete remaining questions
- [ ] Results show BND_SEB_DERM_SCALP bundle
- [ ] Verify hydrocortisone warning appears

#### Path 5: BND_AGA_HAIRLOSS
- [ ] Q1: Select "Haarausfall (androgenetisch)"
- [ ] Complete remaining questions
- [ ] Results show BND_AGA_HAIRLOSS bundle
- [ ] Verify patience/timeline guidance appears

#### Path 6: BND_PSORIASIS_SCALP
- [ ] Q1: Select "Psoriasis (Kopfhaut)"
- [ ] Complete remaining questions
- [ ] Results show BND_PSORIASIS_SCALP bundle
- [ ] Verify "Rx therapy often needed" note appears

### 3. Red Flag Testing
- [ ] Start quiz
- [ ] Q1: Any option
- [ ] Q3: Select "Stark (schmerzhafte, tiefe oder ausgedehnte Läsionen)"
- [ ] Verify quiz stops immediately
- [ ] Verify red flag screen appears
- [ ] Verify NO bundle recommendation
- [ ] Verify "Consult doctor" message
- [ ] Verify "View bundles" link works
- [ ] Verify NO lead capture email sent

#### Additional Red Flag Tests
- [ ] Q4: Select "Blutende oder nässende Stellen" → Red flag
- [ ] Q4: Select "Fieber oder Krankheitsgefühl" → Red flag
- [ ] Q4: Select "Plötzliche, rapide Verschlechterung" → Red flag
- [ ] Q4: Select "Beteiligung der Augen oder Augenlider" → Red flag

### 4. Lead Capture Testing
- [ ] Complete quiz (no red flags)
- [ ] Lead capture gate appears
- [ ] Test validation:
  - [ ] Empty email → Error message
  - [ ] Invalid email → Error message
  - [ ] No consent → Error message
- [ ] Valid submission:
  - [ ] Email sent to rubakhin@joom.com (if configured)
  - [ ] Lead saved to `data/leads.jsonl`
  - [ ] Lead contains: email, language, timestamp, quizAnswers, recommendedBundleId

### 5. Cart & Checkout Testing
- [ ] Add bundle to cart from results
- [ ] Cart drawer opens
- [ ] Bundle appears with correct discounted price
- [ ] Proceed to checkout
- [ ] Email prefilled (from lead capture)
- [ ] Fill address form (German address)
- [ ] PLZ validation works
- [ ] Review step shows correct bundle + price
- [ ] Submit order
- [ ] Order email sent to rubakhin@joom.com
- [ ] Redirect to confirmation page
- [ ] Order ID displayed
- [ ] Cart cleared

### 6. Translation Testing (DE/EN)
- [ ] Switch to English language
- [ ] Quiz questions in English
- [ ] Bundle titles in English
- [ ] Bundle descriptions in English
- [ ] Routine steps in English
- [ ] Active ingredients in English
- [ ] Medical disclaimers in English
- [ ] Switch back to German
- [ ] All content returns to German

### 7. Medical Disclaimer Testing
- [ ] Landing page shows medical disclaimer section
- [ ] "Not medical advice" text present
- [ ] "Follow package leaflets" warning present
- [ ] Hydrocortisone warning box visible
- [ ] Psoriasis note box visible
- [ ] "When to see a doctor" list present

### 8. Copy Guardrails Audit
- [ ] Search entire site for "cure" or "heilt" → Should find NONE
- [ ] Verify only "may help", "supports", "manages symptoms" language
- [ ] Check all bundle descriptions for compliance
- [ ] Check all actives descriptions for compliance

### 9. Email Testing
- [ ] Configure email provider in .env
- [ ] Submit lead → Email arrives at rubakhin@joom.com
- [ ] Submit order → Email arrives at rubakhin@joom.com
- [ ] Lead email contains:
  - [ ] Email address
  - [ ] Language
  - [ ] Quiz answers
  - [ ] Recommended bundle_id
  - [ ] Timestamp
- [ ] Order email contains:
  - [ ] Customer name + address
  - [ ] Bundle details
  - [ ] Products list
  - [ ] Total price
  - [ ] Order ID

### 10. Mobile Responsiveness
- [ ] Test on mobile (375px width)
- [ ] Quiz cards readable
- [ ] Bundle cards stack vertically
- [ ] Cart drawer accessible
- [ ] Checkout form usable
- [ ] All buttons tappable

### 11. Browser Compatibility
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### 12. Analytics Testing
- [ ] Visit /admin/analytics
- [ ] Metrics appear:
  - [ ] Page views
  - [ ] Quiz starts
  - [ ] Quiz completions
  - [ ] Lead submissions
  - [ ] Add to cart clicks
  - [ ] Checkout starts
  - [ ] Order completions
- [ ] Conversion rates calculated correctly

---

## 🐛 Known Issues / Limitations

- **No payment processing** - Manual follow-up required (MVP scope)
- **No authentication on /admin/analytics** - Add in production
- **Placeholder SKUs/images** - Replace with real data
- **No legal pages** - Privacy, Imprint, Terms need content

---

## ✅ Sign-Off

Once all items are checked:

- [ ] All 6 bundle paths tested
- [ ] Red flag logic works
- [ ] Lead capture functional
- [ ] Cart + checkout flow complete
- [ ] Emails delivered to rubakhin@joom.com
- [ ] Medical disclaimers present
- [ ] No "cure" language found
- [ ] Mobile responsive
- [ ] DE/EN translations correct

**Tested by:** _________________  
**Date:** _________________  
**Environment:** Development / Staging / Production  
**Status:** ✅ APPROVED / ❌ ISSUES FOUND

---

## 📧 Contact for Issues

Email: rubakhin@joom.com
