# 🔄 Схема работы квиза

```
┌─────────────────────────────────────────────────────────────┐
│                    USER OPENS /skincare                      │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
            ┌────────────────────────┐
            │   Quiz Start Screen    │
            │  "Quiz starten" button │
            └────────────┬───────────┘
                         │
                         ▼
            ┌────────────────────────┐
            │  Q1: Main Concern      │
            │  ┌──────────────────┐  │
            │  │ Akne             │──┼─► BND_ACNE_PREMIUM
            │  │ Rosacea          │──┼─► BND_ROSACEA_PREMIUM
            │  │ Neurodermitis    │──┼─► BND_ATOPIC_PREMIUM
            │  │ Schuppen         │──┼─► BND_SEBDERM_PREMIUM
            │  │ Haarausfall      │──┼─► BND_HAIRLOSS_PREMIUM
            │  │ Psoriasis        │──┼─► BND_PSORIASIS_PREMIUM
            │  └──────────────────┘  │
            └────────────┬───────────┘
                         │
                         │ bundle_id FIXED
                         ▼
            ┌────────────────────────┐
            │  Q2: Location          │
            │  (face/body/scalp)     │
            │  context only          │
            └────────────┬───────────┘
                         │
                         ▼
            ┌────────────────────────┐
            │  Q3: Severity          │
            │  (mild/moderate/strong)│
            │  affects guidance      │
            └────────────┬───────────┘
                         │
                         ▼
            ┌────────────────────────────────────────┐
            │  Q4: Red Flags (multiple choice)       │
            │  ┌──────────────────────────────────┐  │
            │  │ Keine davon           ├──────────┼──┼─► CONTINUE
            │  │ Fieber                ├──────────┼──┼─┐
            │  │ Blutung               ├──────────┼──┼─┤
            │  │ Starke Schmerzen      ├──────────┼──┼─┤
            │  │ Augenbeteiligung      ├──────────┼──┼─┼─► RedFlagScreen
            │  │ Rapide Verschlechterung├─────────┼──┼─┤   ┌──────────────┐
            │  │ Kreisrunder Haarausfall├─────────┼──┼─┘   │ ⚠️ Warning   │
            │  └──────────────────────────────────┘  │     │ See doctor   │
            └────────────┬───────────────────────────┘     │ OR           │
                         │                                 │ Browse       │
                         │ NO red flags                    └──────────────┘
                         ▼
            ┌────────────────────────┐
            │  Q5: Routine Effort    │
            │  (minimal/balanced/    │
            │   motivated)           │
            │  affects guidance      │
            └────────────┬───────────┘
                         │
                         ▼
            ┌─────────────────────────────────────┐
            │       Email Gate                    │
            │  ┌───────────────────────────────┐  │
            │  │ Email:  ___________________   │  │
            │  │ [✓] GDPR consent checkbox     │  │
            │  │                               │  │
            │  │ [Show Results] button         │  │
            │  └───────────────────────────────┘  │
            │                                     │
            │  POST /api/lead                     │
            │    ├─► save to data/leads.jsonl    │
            │    └─► email to rubakhin@joom.com  │
            └─────────────┬───────────────────────┘
                          │
                          ▼
            ┌──────────────────────────────────────┐
            │         Quiz Results                 │
            │  ┌────────────────────────────────┐  │
            │  │ ⭐ Recommended Bundle          │  │
            │  │ [Featured BundleCard]          │  │
            │  │                                │  │
            │  │ ☀️ Morning Routine             │  │
            │  │   1. Step 1                    │  │
            │  │   2. Step 2                    │  │
            │  │                                │  │
            │  │ 🌙 Evening Routine             │  │
            │  │   1. Step 1                    │  │
            │  │   2. Step 2                    │  │
            │  │                                │  │
            │  │ 📋 Important Notes (guidance)  │  │
            │  │   ✓ Severity-based tip         │  │
            │  │   ✓ Bundle-specific warning    │  │
            │  │                                │  │
            │  │ 🧪 Active Ingredients          │  │
            │  │   ✓ Explanation 1              │  │
            │  │   ✓ Explanation 2              │  │
            │  │                                │  │
            │  │ [View All Bundles] [Retake]   │  │
            │  └────────────────────────────────┘  │
            └──────────────────────────────────────┘
```

## 📊 Data Flow

```
User Answers (Q1-Q5)
        │
        ▼
┌───────────────────────────────────┐
│  checkRedFlags(answers)           │
│  ├─ true  → RedFlagScreen         │
│  └─ false → continue               │
└───────────┬───────────────────────┘
            │
            ▼
┌───────────────────────────────────┐
│  getRecommendedBundleId(answers)  │
│  reads Q1 (main_concern)          │
│  returns: bundle_id               │
└───────────┬───────────────────────┘
            │
            ▼
┌───────────────────────────────────┐
│  getBundleById(bundle_id)         │
│  returns: Bundle object           │
└───────────┬───────────────────────┘
            │
            ▼
┌───────────────────────────────────┐
│  generateRecommendation(          │
│    answers, language              │
│  )                                │
│  returns: QuizResult {            │
│    program,                       │
│    recommendedBundleId,           │
│    routine_am,                    │
│    routine_pm,                    │
│    actives,                       │
│    hasRedFlags,                   │
│    routineGuidance                │
│  }                                │
└───────────┬───────────────────────┘
            │
            ▼
┌───────────────────────────────────┐
│  QuizResults Component            │
│  displays recommendation          │
└───────────────────────────────────┘
```

## 🎯 Bundle Routing Matrix

| Q1 Answer  | Value      | Bundle ID             | Program     |
|------------|------------|-----------------------|-------------|
| Akne       | `acne`     | BND_ACNE_PREMIUM      | acne        |
| Rosacea    | `rosacea`  | BND_ROSACEA_PREMIUM   | rosacea     |
| Trocken    | `atopic`   | BND_ATOPIC_PREMIUM    | atopic      |
| Schuppen   | `sebderm`  | BND_SEBDERM_PREMIUM   | sebderm     |
| Haarausfall| `hairloss` | BND_HAIRLOSS_PREMIUM  | aga         |
| Psoriasis  | `psoriasis`| BND_PSORIASIS_PREMIUM | psoriasis   |

## 🚩 Red Flag Detection

```javascript
// Q4 answers with isRedFlag: true
const redFlagValues = [
  'fever',              // Fieber
  'bleeding',           // Blutung
  'severe_pain',        // Starke Schmerzen
  'eye_involvement',    // Augenbeteiligung
  'rapid_worsening',    // Rapide Verschlechterung
  'patchy_hairloss'     // Kreisrunder Haarausfall
];

// If ANY selected → show RedFlagScreen
```

## 📝 Guidance Generation

Q2-Q5 влияют на `routineGuidance`:

```typescript
// Q3 severity
'mild'     → "Start with lowest frequency"
'moderate' → "Follow recommended routine consistently"
'strong'   → "Consistency is key. Consider medical consultation"

// Q5 routine_effort
'minimal'  → "Focus on most important products"

// Bundle-specific warnings
BND_ATOPIC_PREMIUM   → "Hydrocortisone short-term only"
BND_SEBDERM_PREMIUM  → "Hydrocortisone short-term only"
BND_PSORIASIS_PREMIUM → "Rx therapy often required"
BND_HAIRLOSS_PREMIUM → "Results take 3-6+ months"
```

---

**Статус:** ✅ Fully Implemented and Working
