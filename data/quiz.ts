export interface QuizQuestion {
  id: string;
  question_de: string;
  question_en: string;
  type: 'single' | 'multiple';
  options: QuizOption[];
}

export interface QuizOption {
  value: string;
  label_de: string;
  label_en: string;
  isRedFlag?: boolean;
  mapsToBundleId?: string;
}

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1_main_concern',
    question_de: 'Was ist dein Hauptproblem?',
    question_en: 'What is your main concern?',
    type: 'single',
    options: [
      {
        value: 'acne',
        label_de: 'Akne / Unreinheiten',
        label_en: 'Acne / breakouts',
        mapsToBundleId: 'BND_ACNE_PREMIUM'
      },
      {
        value: 'rosacea',
        label_de: 'Rötungen / empfindliche Haut / rosacea-ähnlich',
        label_en: 'Redness / sensitive skin / rosacea-like',
        mapsToBundleId: 'BND_ROSACEA_PREMIUM'
      },
      {
        value: 'atopic',
        label_de: 'Sehr trocken / juckend / Ekzem-Schübe',
        label_en: 'Very dry / itchy / eczema flare',
        mapsToBundleId: 'BND_ATOPIC_PREMIUM'
      },
      {
        value: 'sebderm',
        label_de: 'Schuppen / fettige Schuppen / Juckreiz am Haaransatz',
        label_en: 'Dandruff / greasy scales / itch near hairline',
        mapsToBundleId: 'BND_SEBDERM_PREMIUM'
      },
      {
        value: 'hairloss',
        label_de: 'Dünner werdendes Haar / erblicher Haarausfall',
        label_en: 'Thinning hair / hereditary hair loss',
        mapsToBundleId: 'BND_HAIRLOSS_PREMIUM'
      },
      {
        value: 'psoriasis',
        label_de: 'Dicke Schuppen / Plaques auf der Kopfhaut (psoriasis-ähnlich)',
        label_en: 'Thick scales / plaques on scalp (psoriasis-like)',
        mapsToBundleId: 'BND_PSORIASIS_PREMIUM'
      }
    ]
  },
  {
    id: 'q2_location',
    question_de: 'Wo tritt das Problem hauptsächlich auf?',
    question_en: 'Where does the problem mainly occur?',
    type: 'single',
    options: [
      { value: 'face', label_de: 'Gesicht', label_en: 'Face' },
      { value: 'body', label_de: 'Körper', label_en: 'Body' },
      { value: 'scalp', label_de: 'Kopfhaut', label_en: 'Scalp' },
      { value: 'hairline', label_de: 'Haaransatz', label_en: 'Hairline' },
      { value: 'eyebrows', label_de: 'Augenbrauen / Nasolabialbereich', label_en: 'Eyebrows / nasolabial area' }
    ]
  },
  {
    id: 'q3_severity',
    question_de: 'Wie würden Sie die Schwere einschätzen?',
    question_en: 'How would you rate the severity?',
    type: 'single',
    options: [
      { value: 'mild', label_de: 'Leicht (gelegentlich)', label_en: 'Mild (occasional)' },
      { value: 'moderate', label_de: 'Moderat (regelmäßig)', label_en: 'Moderate (regular)' },
      { value: 'strong', label_de: 'Stark (häufig, störend)', label_en: 'Strong (frequent, bothersome)' }
    ]
  },
  {
    id: 'q4_red_flags',
    question_de: 'Haben Sie eines dieser Symptome? (Mehrfachauswahl möglich)',
    question_en: 'Do you have any of these symptoms? (Multiple selection possible)',
    type: 'multiple',
    options: [
      { value: 'none', label_de: 'Keine davon', label_en: 'None of these' },
      { 
        value: 'fever', 
        label_de: 'Fieber oder Krankheitsgefühl zusammen mit Haut-/Kopfhautsymptomen', 
        label_en: 'Fever or feeling unwell with skin/scalp symptoms',
        isRedFlag: true
      },
      { 
        value: 'bleeding', 
        label_de: 'Blutende/nässende/eitrige Stellen', 
        label_en: 'Bleeding/oozing/pus',
        isRedFlag: true
      },
      { 
        value: 'severe_pain', 
        label_de: 'Starke Schmerzen', 
        label_en: 'Severe pain',
        isRedFlag: true
      },
      { 
        value: 'eye_involvement', 
        label_de: 'Augenbeteiligung / Sehprobleme', 
        label_en: 'Eye involvement / vision issues',
        isRedFlag: true
      },
      { 
        value: 'rapid_worsening', 
        label_de: 'Rapide Verschlechterung innerhalb 48–72h', 
        label_en: 'Rapid worsening within 48–72h',
        isRedFlag: true
      },
      { 
        value: 'patchy_hairloss', 
        label_de: 'Plötzlicher kreisrunder Haarausfall', 
        label_en: 'Sudden patchy hair loss',
        isRedFlag: true
      }
    ]
  },
  {
    id: 'q5_routine_effort',
    question_de: 'Wie umfangreich darf Ihre Pflege-Routine sein?',
    question_en: 'How extensive can your care routine be?',
    type: 'single',
    options: [
      { value: 'minimal', label_de: '2 Schritte (minimalistisch)', label_en: '2 steps (minimalist)' },
      { value: 'balanced', label_de: '3–4 Schritte (ausgewogen)', label_en: '3–4 steps (balanced)' },
      { value: 'motivated', label_de: '5+ Schritte (ich bin motiviert)', label_en: '5+ steps (I\'m motivated)' }
    ]
  }
];

export function checkRedFlags(answers: Record<string, any>): boolean {
  const q4Answers = answers.q4_red_flags || [];
  if (Array.isArray(q4Answers)) {
    const redFlagValues = ['fever', 'bleeding', 'severe_pain', 'eye_involvement', 'rapid_worsening', 'patchy_hairloss'];
    return q4Answers.some((answer: string) => redFlagValues.includes(answer));
  }
  return false;
}

export function getRecommendedBundleId(answers: Record<string, any>): string | null {
  // Q1 determines the bundle
  const mainConcern = answers.q1_main_concern;
  const q1 = quizQuestions[0];
  const selectedOption = q1.options.find(opt => opt.value === mainConcern);
  
  return selectedOption?.mapsToBundleId || null;
}
