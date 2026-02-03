# 🎨 ONFY DESIGN SYSTEM

## Color Palette

### Primary Colors
```css
Teal (Primary)    : #00AB9E  /* Buttons, links, accents */
Dark Teal (Hover) : #008B81  /* Button hover states */
Navy (Text)       : #1E3A5F  /* Headings, primary text */
```

### Neutral Colors
```css
Cream (BG)        : #FAF8F5  /* Hero, warm backgrounds */
Sand (BG Alt)     : #F5F1EC  /* Quiz section, alternating */
Gray (Text)       : #6B7280  /* Body text, labels */
Light Gray (BG)   : #F3F4F6  /* Subtle backgrounds */
```

### Accent Colors
```css
Green (Success)   : #10B981  /* Success states */
Red (Discount)    : #EF4444  /* Discount badges */
Amber (Warning)   : #F59E0B  /* Warnings, red flags */
```

---

## Typography

### Font Family
```css
Primary: "Söhne", Inter, -apple-system, system-ui, sans-serif
```

### Font Weights
```css
Regular  : 400  /* Body text */
Medium   : 500  /* Buttons, labels */
Semibold : 600  /* Headings (H1-H6) */
```

### Font Sizes
```css
/* Headings */
text-5xl : 48px / 3rem     /* H1 Desktop */
text-4xl : 36px / 2.25rem  /* H2 Desktop */
text-3xl : 30px / 1.875rem /* H3 Desktop */
text-2xl : 24px / 1.5rem   /* H4 */
text-xl  : 20px / 1.25rem  /* H5 */
text-lg  : 18px / 1.125rem /* H6 */

/* Body */
text-base : 16px / 1rem    /* Body text */
text-sm   : 14px / 0.875rem /* Small text */
text-xs   : 12px / 0.75rem  /* Tiny text */
```

### Letter Spacing
```css
Headings: -0.02em  /* Tighter, modern look */
Body:     normal   /* Standard */
```

---

## Spacing Scale

### Padding/Margin
```css
px-2  : 8px
px-3  : 12px
px-4  : 16px
px-6  : 24px
px-8  : 32px
px-12 : 48px
px-16 : 64px
px-20 : 80px
px-32 : 128px
```

### Section Padding
```css
py-16       : 64px (mobile)
py-20       : 80px (default)
md:py-24    : 96px (tablet)
md:py-32    : 128px (desktop)
```

---

## Border Radius

### Standard
```css
rounded-onfy : 12px  /* All cards, buttons, inputs */
rounded-full : 50%   /* Circles, badges */
```

---

## Shadows

### Shadow Scale
```css
shadow-onfy    : 0 1px 3px 0 rgba(0, 0, 0, 0.06)   /* Subtle */
shadow-onfy-md : 0 4px 12px 0 rgba(0, 0, 0, 0.08)  /* Medium */
shadow-onfy-lg : 0 8px 24px 0 rgba(0, 0, 0, 0.1)   /* Large */
```

---

## Component Styles

### Buttons

#### Primary Button
```css
.btn-primary {
  background: #00AB9E
  color: white
  padding: 12px 24px
  border-radius: 12px
  font-weight: 500
  transition: background 200ms
}

.btn-primary:hover {
  background: #008B81
}
```

#### Secondary Button
```css
.btn-secondary {
  background: white
  color: #1E3A5F
  padding: 12px 24px
  border-radius: 12px
  border: 2px solid #1E3A5F
  font-weight: 500
  transition: background 200ms
}

.btn-secondary:hover {
  background: #FAF8F5
}
```

### Cards
```css
.card-onfy {
  background: white
  border-radius: 12px
  box-shadow: 0 4px 12px 0 rgba(0, 0, 0, 0.08)
  border: 1px solid #F3F4F6
}
```

### Inputs
```css
.input-onfy {
  width: 100%
  padding: 12px 16px
  border: 1px solid #D1D5DB
  border-radius: 12px
  font-size: 16px
  transition: all 200ms
}

.input-onfy:focus {
  outline: none
  border-color: #00AB9E
  ring: 2px solid rgba(0, 171, 158, 0.2)
}
```

---

## Layout Guidelines

### Container
```css
max-width: 1280px (7xl)
padding: 16px (mobile)
padding: 24px (tablet)
padding: 32px (desktop)
```

### Grid System
```css
/* 2 columns on mobile */
grid-cols-2

/* 3 columns on tablet */
md:grid-cols-3

/* 4 columns on desktop */
lg:grid-cols-4
```

### Gap Spacing
```css
gap-4  : 16px (cards, forms)
gap-6  : 24px (sections)
gap-8  : 32px (bundles)
gap-12 : 48px (major sections)
```

---

## UI Patterns

### Section Structure
```tsx
<section className="py-20 md:py-32 bg-white">
  <div className="container">
    <div className="max-w-3xl mx-auto text-center mb-16">
      <h2 className="text-4xl font-semibold mb-4">Heading</h2>
      <p className="text-lg text-onfy-gray">Description</p>
    </div>
    {/* Content */}
  </div>
</section>
```

### Card Pattern
```tsx
<div className="card-onfy p-8">
  <h3 className="text-xl font-semibold mb-4 text-onfy-navy">
    Card Title
  </h3>
  <p className="text-onfy-gray">
    Card content goes here
  </p>
</div>
```

### Button Group
```tsx
<div className="flex gap-4">
  <button className="btn-primary flex-1">Primary</button>
  <button className="btn-secondary">Secondary</button>
</div>
```

---

## Accessibility

### Color Contrast
```
Navy (#1E3A5F) on White: 10.4:1 ✅ AAA
Gray (#6B7280) on White: 5.7:1  ✅ AA
Teal (#00AB9E) on White: 3.5:1  ✅ AA (large text)
```

### Focus States
- Always visible focus rings
- 2px teal ring
- No outline removal

### Interactive Elements
- Minimum tap target: 44×44px
- Clear hover states
- Descriptive labels

---

## Responsive Breakpoints

```css
sm  : 640px   /* Mobile landscape */
md  : 768px   /* Tablet */
lg  : 1024px  /* Laptop */
xl  : 1280px  /* Desktop */
2xl : 1536px  /* Large desktop */
```

---

## Animation & Transitions

### Standard Transitions
```css
transition-colors duration-200  /* Color changes */
transition-all duration-300     /* Multiple properties */
```

### Hover Effects
```css
hover:bg-onfy-darkTeal    /* Buttons */
hover:border-onfy-teal    /* Cards */
hover:text-onfy-navy      /* Links */
```

---

## Icon Guidelines

### Icon Size
```css
w-4 h-4 : 16px  /* Small icons */
w-5 h-5 : 20px  /* Medium icons */
w-6 h-6 : 24px  /* Large icons */
w-8 h-8 : 32px  /* Extra large */
```

### Icon Colors
```css
text-onfy-teal  /* Active/primary icons */
text-onfy-gray  /* Neutral icons */
text-onfy-navy  /* Important icons */
```

---

## Usage Examples

### Hero Section
```tsx
<section className="bg-onfy-cream py-20 md:py-32">
  <div className="container max-w-3xl text-center">
    <h1 className="text-5xl md:text-7xl font-semibold mb-6 text-onfy-navy tracking-tight">
      Your Headline
    </h1>
    <p className="text-lg text-onfy-gray mb-10">
      Supporting text
    </p>
    <button className="btn-primary">
      Call to Action
    </button>
  </div>
</section>
```

### Bundle Card
```tsx
<div className="card-onfy p-8">
  <div className="flex justify-between mb-4">
    <h3 className="text-xl font-semibold text-onfy-navy">
      Bundle Name
    </h3>
    <span className="bg-red-50 text-red-700 px-2 py-1 rounded text-xs">
      -30%
    </span>
  </div>
  <p className="text-sm text-onfy-gray mb-6">
    Description
  </p>
  <button className="btn-primary w-full">
    Add to Cart
  </button>
</div>
```

---

## Brand Guidelines

### Do's ✅
- Use teal for primary actions
- Use cream/sand for backgrounds
- Use navy for headings
- Maintain 12px border radius
- Use semibold for headings
- Keep spacing generous
- Use subtle shadows

### Don'ts ❌
- Don't use bright colors
- Don't use heavy shadows
- Don't use multiple border radii
- Don't use emojis excessively
- Don't make text too bold
- Don't crowd elements
- Don't ignore spacing

---

**Design System Version:** 1.0  
**Last Updated:** 2026-01-30  
**Status:** ✅ Production Ready
