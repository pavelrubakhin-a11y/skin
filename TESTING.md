# ✅ Testing Checklist

## Before You Start

- [ ] Run `npm install`
- [ ] Run `npm run dev`
- [ ] Open http://localhost:3000/skincare
- [ ] Check console for errors

## Landing Page Tests

### Hero Section
- [ ] Premium badge displays
- [ ] Title shows in correct language (DE by default)
- [ ] Two CTAs visible ("Quiz starten" + "Alle Bundles ansehen")
- [ ] 4 trust badges display
- [ ] Responsive on mobile

### How It Works
- [ ] 3 numbered steps visible
- [ ] Text in correct language
- [ ] Section scrollable via anchor link

### Bundles Section
- [ ] All 6 bundles display
- [ ] Bundle images load correctly
- [ ] Pricing shows (strikethrough + discounted)
- [ ] "-3%" badge visible
- [ ] "In den Warenkorb" button on each card

### FAQ Section
- [ ] 4 FAQ items visible
- [ ] Details expand/collapse on click
- [ ] Content in correct language

### Footer
- [ ] Onfy logo displays
- [ ] Navigation links work
- [ ] Legal links present
- [ ] Copyright text shows

## Language Toggle Tests

- [ ] Toggle between DE/EN in header
- [ ] All text changes immediately
- [ ] Bundle titles translate
- [ ] Buttons translate
- [ ] FAQ translates
- [ ] Setting persists on reload

## Cart Tests

### Adding Items
- [ ] Click "In den Warenkorb" on bundle
- [ ] Cart drawer opens from right
- [ ] Bundle appears in cart
- [ ] Quantity shows as 1
- [ ] Bundle image displays in cart

### Quantity Management
- [ ] Click + to increase (max 3)
- [ ] Click - to decrease (min 1)
- [ ] + button disables at 3
- [ ] - button disables at 1
- [ ] Price updates correctly

### Multiple Bundles
- [ ] Add second bundle
- [ ] Both show in cart
- [ ] Total calculates correctly
- [ ] Can adjust each separately

### Cart Persistence
- [ ] Add items to cart
- [ ] Refresh page
- [ ] Cart still has items
- [ ] Quantities preserved

### Remove Items
- [ ] Click "Entfernen"
- [ ] Item disappears
- [ ] Total recalculates
- [ ] Cart shows empty if all removed

### Cart Icon
- [ ] Badge shows total quantity
- [ ] Updates when items added
- [ ] Click opens cart drawer

## Checkout Tests

### Navigation
- [ ] Click "Zur Kasse" in cart
- [ ] Cart closes
- [ ] Redirects to /checkout
- [ ] Order summary shows on right

### Empty Cart Redirect
- [ ] Clear all items
- [ ] Try to visit /checkout
- [ ] Shows "Warenkorb ist leer"
- [ ] CTA to go back to bundles

### Form Validation
- [ ] Submit empty form → all fields show errors
- [ ] Enter invalid email → email error
- [ ] Enter 4-digit PLZ → PLZ error
- [ ] All validations in correct language

### Order Summary
- [ ] All cart items display
- [ ] Quantities correct
- [ ] Prices correct
- [ ] Total matches cart
- [ ] Updates if you go back to cart

### Form Submission
- [ ] Fill all required fields
- [ ] German address (5-digit PLZ)
- [ ] Click "Bestellung anfragen"
- [ ] Loading state shows
- [ ] Redirects to confirmation

## Order Confirmation Tests

- [ ] Confirmation page loads
- [ ] Green checkmark displays
- [ ] Order ID shows (UUID format)
- [ ] Success message displays
- [ ] "Zurück zur Startseite" button works
- [ ] Cart is empty after order

## Console/Terminal Tests

### Order Logging
- [ ] Check terminal after order
- [ ] See "NEW ORDER RECEIVED" banner
- [ ] Order ID displayed
- [ ] Customer details shown
- [ ] Items listed
- [ ] Email instructions shown

### File Creation
- [ ] Check `data/orders.json` exists
- [ ] Open file
- [ ] See order in JSON array
- [ ] Order has correct structure

## Responsive Tests

### Mobile (375px)
- [ ] Header collapses nicely
- [ ] Hero text readable
- [ ] Bundles stack vertically
- [ ] Cart drawer full-width
- [ ] Checkout form usable
- [ ] All buttons tappable

### Tablet (768px)
- [ ] 2-column bundle grid
- [ ] Side-by-side checkout layout
- [ ] Navigation visible
- [ ] Everything readable

### Desktop (1440px)
- [ ] 3-column bundle grid
- [ ] Wide container
- [ ] Proper spacing
- [ ] Images crisp

## Design System Tests

### Colors
- [ ] Teal buttons (#00AB9E)
- [ ] Cream backgrounds (#FBF9F5)
- [ ] Navy text (#1A2B3D)
- [ ] Correct hover states

### Typography
- [ ] Inter font loads
- [ ] Headings bold
- [ ] Body text readable
- [ ] Proper hierarchy

### Components
- [ ] Rounded corners (12px)
- [ ] Soft shadows
- [ ] Smooth transitions
- [ ] Consistent spacing

## Browser Tests

- [ ] Chrome/Edge (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Mobile Safari (iOS)
- [ ] Mobile Chrome (Android)

## Known Issues / Limitations

- ⚠️ Quiz is placeholder (not interactive)
- ⚠️ Email sends to console only (no SMTP)
- ⚠️ No analytics dashboard yet
- ⚠️ No lead capture (email gate)
- ⚠️ Some bundle images are placeholder (dark)

## Success Criteria

✅ **MVP Complete** if:
- [ ] All 6 bundles display
- [ ] Cart add/remove/quantity works
- [ ] Checkout form validates
- [ ] Orders save to JSON
- [ ] DE/EN toggle works
- [ ] Mobile responsive
- [ ] No console errors

## If Something Fails

1. Check console for errors
2. Check terminal for errors
3. See TROUBLESHOOTING.md
4. Email rubakhin@joom.com

---

**Pass Rate:** __ / 100 tests
**Status:** __ (MVP Ready / Needs Fixes)
**Tested By:** __________
**Date:** __________
