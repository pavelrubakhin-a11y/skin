export type Language = 'de' | 'en';

export type Program = 'acne' | 'rosacea' | 'atopic' | 'sebderm' | 'hairloss' | 'psoriasis';

export interface Product {
  sku: string;
  name_de: string;
  name_en: string;
  qty: number;
  unit_price: number;
  role_in_routine: string;
  image_url: string;
  product_url: string;
}

export interface BundlePricing {
  original_total: number;
  discounted_total: number;
  discount_percent: number;
}

export interface Bundle {
  bundle_id: string;
  program: Program;
  tier: 'starter' | 'standard' | 'intensive';
  title_de: string;
  title_en: string;
  description_de: string;
  description_en: string;
  bullets_de: string[];
  bullets_en: string[];
  duration_weeks: number;
  full_program_weeks: number;
  products: Product[];
  pricing: BundlePricing;
  routine_am_de?: string[];
  routine_am_en?: string[];
  routine_pm_de?: string[];
  routine_pm_en?: string[];
  actives_de?: string[];
  actives_en?: string[];
}

export interface QuizQuestion {
  id: string;
  question_de: string;
  question_en: string;
  options: QuizOption[];
  dependsOn?: {
    questionId: string;
    answerValue: string;
  };
}

export interface QuizOption {
  value: string;
  label_de: string;
  label_en: string;
  isRedFlag?: boolean;
}

export interface QuizAnswer {
  questionId: string;
  value: string;
}

export interface QuizResult {
  program: Program;
  recommendedBundleId: string;
  routine_am: string[];
  routine_pm: string[];
  actives: string[];
  hasRedFlags: boolean;
  redFlagMessage?: string;
  routineGuidance?: string[];
}

export interface CartItem {
  bundleId: string;
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
}

export interface Address {
  firstName: string;
  lastName: string;
  street: string;
  houseNumber: string;
  postalCode: string;
  city: string;
  country: string;
}

export interface Order {
  orderId: string;
  email: string;
  address: Address;
  items: Array<{
    bundleId: string;
    bundleName: string;
    quantity: number;
    unitPrice: number;
    totalPrice: number;
  }>;
  subtotal: number;
  discount: number;
  total: number;
  language: Language;
  timestamp: number;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface Lead {
  email: string;
  language: Language;
  timestamp: number;
  quizAnswers: QuizAnswer[];
  recommendedProgram: Program;
  recommendedBundleId: string;
  consent: boolean;
}

export interface AnalyticsEvent {
  type: 'page_view' | 'quiz_start' | 'quiz_complete' | 'lead_submit' | 'add_to_cart' | 'checkout_start' | 'order_complete';
  timestamp: number;
  data?: Record<string, any>;
}
