import { Bundle as BundleType, Product, BundlePricing, Program } from '@/types';

// Extended Bundle interface with additional fields used in data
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
  bundle_image?: string;
  products: Array<{
    sku: string;
    name_de: string;
    name_en: string;
    qty: number;
    unit_price_eur: number;
    role_in_routine: string;
    product_url: string;
    image_url: string;
  }>;
  pricing: {
    original_total_eur: number;
    discounted_total_eur: number;
    discount_percent: number;
  };
  routine: {
    am_de: string[];
    pm_de: string[];
    am_en: string[];
    pm_en: string[];
  };
  routine_am_de?: string[];
  routine_am_en?: string[];
  routine_pm_de?: string[];
  routine_pm_en?: string[];
  actives_de?: string[];
  actives_en?: string[];
  actives_explained_de: string[];
  actives_explained_en: string[];
  safety_notes_de: string[];
  safety_notes_en: string[];
}

export const bundles: Bundle[] = [
  {
    bundle_id: "BND_ACNE_PREMIUM",
    program: "acne" as Program,
    tier: "intensive" as const,
    title_de: "Akne (leicht–mittel): Premium-Routine",
    title_en: "Acne (mild–moderate): Premium routine",
    description_de: "Für Komedonen, Entzündungen, fettige Haut",
    description_en: "For comedones, inflammation, oily skin",
    bullets_de: ["Für Komedonen, Entzündungen, fettige Haut", "Serum + BPO-Wash als Kern, plus täglicher SPF", "Konsequent 8–12 Wochen anwenden"],
    bullets_en: ["For comedones, inflammation, oily skin", "Serum + BPO wash as core, plus daily SPF", "Use consistently for 8–12 weeks"],
    duration_weeks: 8,
    full_program_weeks: 12,
    bundle_image: "https://www.genspark.ai/api/files/s/vlwufGCi",
    products: [
      {sku:"PLACEHOLDER",name_de:"La Roche-Posay Effaclar Schäumendes Reinigungsgel 200 ml",name_en:"La Roche-Posay Effaclar Foaming Cleansing Gel 200 ml",qty:1,unit_price_eur:13.49,role_in_routine:"AM/PM cleanser",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"Benzaknen Wash 5% 2×100 g",name_en:"Benzaknen Wash 5% 2×100 g",qty:1,unit_price_eur:20.88,role_in_routine:"PM core active wash",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"La Roche-Posay Effaclar Hochkonzentriertes Serum 30 ml",name_en:"La Roche-Posay Effaclar Ultra Concentrated Serum 30 ml",qty:1,unit_price_eur:34.09,role_in_routine:"PM active serum (gradual)",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"La Roche-Posay Anthelios UVMUNE 400 SPF50+ (Creme) 50 ml",name_en:"La Roche-Posay Anthelios UVMUNE 400 SPF50+ (cream) 50 ml",qty:1,unit_price_eur:20.37,role_in_routine:"AM daily SPF",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"}
    ],
    pricing: {original_total_eur:88.83,discounted_total_eur:86.17,discount_percent:3},
    routine: {
      am_de:["Effaclar Reinigungsgel","SPF50+"],
      pm_de:["Reinigung / BPO-Wash (2–3x/Woche starten → steigern)","Effaclar Serum (langsam steigern; bei Reizung pausieren)"],
      am_en:["Effaclar cleanser","SPF50+"],
      pm_en:["Cleanse / BPO wash (start 2–3x/week → increase)","Effaclar serum (increase slowly; pause if irritation)"]
    },
    actives_explained_de:["BPO kann Entzündungen und Bakterienlast reduzieren.","Säuren/Serum unterstützen bei verstopften Poren – langsam steigern.","SPF hilft, Reizungen & Post-Inflammationsflecken zu reduzieren."],
    actives_explained_en:["BPO may reduce inflammation and bacterial load.","Acids/serum can help with clogged pores—introduce slowly.","SPF helps reduce irritation and post-inflammatory marks."],
    safety_notes_de:["Bei starken, schmerzhaften Knoten oder rascher Verschlechterung: ärztlich abklären.","Packungsbeilage beachten; bei starker Reizung reduzieren/pausieren."],
    safety_notes_en:["If severe painful nodules or rapid worsening: consult a clinician.","Follow leaflet; reduce/pause if strong irritation."]
  },
  {
    bundle_id: "BND_ROSACEA_PREMIUM",
    program: "rosacea" as Program,
    tier: "intensive" as const,
    title_de: "Rosacea / empfindliche Haut: Premium-Beruhigung",
    title_en: "Rosacea / sensitive skin: Premium calming routine",
    description_de: "Reizarme Reinigung + Barrierestärkung",
    description_en: "Low-irritation cleanse + barrier support",
    bullets_de: ["Reizarme Reinigung + Barrierestärkung", "Für Rötungen/Hitzegefühl/Empfindlichkeit", "SPF ist zentral bei Rosacea"],
    bullets_en: ["Low-irritation cleanse + barrier support", "For redness/heat/sensitivity", "SPF is key for rosacea-prone skin"],
    duration_weeks: 8,
    full_program_weeks: 12,
    bundle_image: "https://www.genspark.ai/api/files/s/k7V9qAqs",
    products: [
      {sku:"PLACEHOLDER",name_de:"La Roche-Posay Rosaliac Reinigungsgel 195 ml",name_en:"La Roche-Posay Rosaliac Cleansing Gel 195 ml",qty:1,unit_price_eur:16.55,role_in_routine:"AM/PM gentle cleanse",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"La Roche-Posay Rosaliac AR Intensivpflege 40 ml",name_en:"La Roche-Posay Rosaliac AR intensive care 40 ml",qty:1,unit_price_eur:23.20,role_in_routine:"AM calming care",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"La Roche-Posay Toleriane Dermallergo Nacht 40 ml",name_en:"La Roche-Posay Toleriane Dermallergo Night 40 ml",qty:1,unit_price_eur:22.36,role_in_routine:"PM barrier support",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"}
    ],
    pricing: {original_total_eur:62.11,discounted_total_eur:60.25,discount_percent:3},
    routine: {
      am_de:["Rosaliac Reinigungsgel","Rosaliac AR Pflege","(SPF hinzufügen, falls Produkt ohne SPF genutzt wird)"],
      pm_de:["Rosaliac Reinigungsgel","Dermallergo Nacht"],
      am_en:["Rosaliac cleanser","Rosaliac AR care","(Add SPF if your product is not SPF)"],
      pm_en:["Rosaliac cleanser","Dermallergo Night"]
    },
    actives_explained_de:["Bei empfindlicher Haut zählt Stabilität: wenig Produkte, dafür konsequent.","Barrierepflege kann Brennen/Spannung reduzieren.","UV-Schutz ist häufig ein zentraler Trigger-Blocker."],
    actives_explained_en:["With sensitive skin, stability matters: fewer products, used consistently.","Barrier support may reduce stinging/tightness.","UV protection is often a key trigger blocker."],
    safety_notes_de:["Bei starken Schüben oder Augenbeteiligung: ärztlich abklären.","Neue Produkte immer langsam einführen (Patch-Test)."],
    safety_notes_en:["If severe flares or eye involvement: consult a clinician.","Introduce new products slowly (patch test)."]
  },
  {
    bundle_id: "BND_ATOPIC_PREMIUM",
    program: "atopic" as Program,
    tier: "intensive" as const,
    title_de: "Neurodermitis / Ekzem: Premium-Barriere & Juckreiz",
    title_en: "Atopic dermatitis / eczema: Premium barrier & itch support",
    description_de: "Premium-Barriere & Juckreiz Support",
    description_en: "Premium barrier & itch support",
    bullets_de: ["Emollients als Fundament (täglich)", "Für trockene, juckende Haut & Schübe", "Sanfte Reinigung + reichhaltige Pflege"],
    bullets_en: ["Emollients as foundation (daily)", "For dry, itchy skin & flares", "Gentle cleansing + rich moisturising"],
    duration_weeks: 6,
    full_program_weeks: 12,
    bundle_image: "https://www.genspark.ai/api/files/s/JGHcUnNh",
    products: [
      {sku:"PLACEHOLDER",name_de:"Eucerin AtopiControl Lotion 400 ml",name_en:"Eucerin AtopiControl Lotion 400 ml",qty:1,unit_price_eur:21.63,role_in_routine:"Daily base moisturiser",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"Eucerin AtopiControl Dusch- und Badeöl 400 ml",name_en:"Eucerin AtopiControl Shower & Bath Oil 400 ml",qty:1,unit_price_eur:17.51,role_in_routine:"Gentle cleansing",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"La Roche-Posay Lipikar Baume AP+M 400 ml",name_en:"La Roche-Posay Lipikar Baume AP+M 400 ml",qty:1,unit_price_eur:19.90,role_in_routine:"Rich barrier moisturiser",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"Eucerin AtopiControl Anti-Juckreiz Spray 50 ml",name_en:"Eucerin AtopiControl Anti-Itch Spray 50 ml",qty:1,unit_price_eur:15.00,role_in_routine:"Itch relief support",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"}
    ],
    pricing: {original_total_eur:74.04,discounted_total_eur:71.82,discount_percent:3},
    routine: {
      am_de:["Bade-/Duschöl nach Bedarf","AtopiControl Lotion großflächig"],
      pm_de:["Lipikar AP+M (reichhaltig)","Anti-Juckreiz Spray bei Bedarf"],
      am_en:["Bath/shower oil as needed","AtopiControl lotion on large areas"],
      pm_en:["Lipikar AP+M (rich)","Anti-itch spray as needed"]
    },
    actives_explained_de:["Bei Ekzem ist die Barriere der Hebel #1: tägliche Emollients.","Sanfte Reinigung reduziert zusätzliche Irritation.","Schübe können ärztliche Abklärung brauchen."],
    actives_explained_en:["For eczema, barrier support is lever #1: daily emollients.","Gentle cleansing reduces additional irritation.","Flares may require clinical evaluation."],
    safety_notes_de:["Bei nässenden, stark entzündeten Stellen: ärztlich abklären.","Packungsbeilagen beachten; nicht auf offene Wunden."],
    safety_notes_en:["If weeping/severely inflamed areas: consult a clinician.","Follow leaflets; avoid open wounds."]
  },
  {
    bundle_id: "BND_SEBDERM_PREMIUM",
    program: "sebderm" as Program,
    tier: "intensive" as const,
    title_de: "Seborrhoisches Ekzem / Schuppen: Premium-Kopfhaut-Set",
    title_en: "Seborrheic dermatitis / dandruff: Premium scalp set",
    description_de: "Anti-Pilz-Shampoo + Intensivpflege",
    description_en: "Anti-fungal shampoo + intensive care",
    bullets_de: ["Anti-Pilz-Shampoo + Intensivpflege", "Für fettige Schuppen, Juckreiz, Rötung", "Sanftes Lösen von Schuppen ohne Kratzen"],
    bullets_en: ["Anti-fungal shampoo + intensive care", "For greasy flakes, itch, redness", "Gentle scale removal without scratching"],
    duration_weeks: 6,
    full_program_weeks: 12,
    bundle_image: "https://www.genspark.ai/api/files/s/k7V9qAqs",
    products: [
      {sku:"PLACEHOLDER",name_de:"Ketozolin 2% Shampoo 120 ml",name_en:"Ketozolin 2% shampoo 120 ml",qty:1,unit_price_eur:13.59,role_in_routine:"Anti-fungal shampoo (2–3x/week)",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"Ducray Kelual Squanorm Intensiv Behandlungsshampoo 400 ml",name_en:"Ducray Kelual Squanorm Intensive Treatment Shampoo 400 ml",qty:1,unit_price_eur:24.11,role_in_routine:"Support shampoo (non-keto days)",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"Ducray Kelual DS Beruhigende Creme 40 ml",name_en:"Ducray Kelual DS Soothing Cream 40 ml",qty:1,unit_price_eur:14.25,role_in_routine:"Soothing care for affected edges",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"Loyon 50 ml",name_en:"Loyon 50 ml",qty:1,unit_price_eur:20.54,role_in_routine:"Scale softening/removal",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"}
    ],
    pricing: {original_total_eur:72.49,discounted_total_eur:70.32,discount_percent:3},
    routine: {
      am_de:["Kelual DS Creme punktuell am Rand (wenn nötig)"],
      pm_de:["Ketozolin 2–3x/Woche (einwirken lassen)","An anderen Tagen: Ducray Shampoo","Loyon zum Lösen von Schuppen"],
      am_en:["Kelual DS cream on edges (if needed)"],
      pm_en:["Ketozolin 2–3x/week (leave on)","Other days: Ducray shampoo","Loyon to soften/remove scales"]
    },
    actives_explained_de:["Ketoconazol adressiert häufige Malassezia-Komponente.","Schuppen sanft lösen verhindert Kratzen/Entzündung.","Konsequent 4–6 Wochen testen."],
    actives_explained_en:["Ketoconazole targets the common Malassezia component.","Gentle scale removal helps avoid scratching/inflammation.","Try consistently for 4–6 weeks."],
    safety_notes_de:["Bei starken Schmerzen, Blutungen oder rascher Verschlechterung: ärztlich abklären."],
    safety_notes_en:["If severe pain, bleeding, or rapid worsening: consult a clinician."]
  },
  {
    bundle_id: "BND_HAIRLOSS_PREMIUM",
    program: "hairloss" as Program,
    tier: "intensive" as const,
    title_de: "Androgenetischer Haarausfall: Premium-OTC-Start",
    title_en: "Androgenetic hair loss: Premium OTC start",
    description_de: "Minoxidil als Kern (Geduld: Monate)",
    description_en: "Minoxidil as core (patience: months)",
    bullets_de: ["Minoxidil als Kern (Geduld: Monate)", "Nährstoff-/Pflege-Support ergänzt die Routine", "Für erblich bedingtes Dünnerwerden"],
    bullets_en: ["Minoxidil as core (patience: months)", "Nutritional/supportive care complements routine", "For hereditary thinning"],
    duration_weeks: 8,
    full_program_weeks: 24,
    bundle_image: "https://www.genspark.ai/api/files/s/E0Q08yyc",
    products: [
      {sku:"PLACEHOLDER",name_de:"Regaine Männer Schaum 5% 3×60 ml",name_en:"Regaine Men Foam 5% 3×60 ml",qty:1,unit_price_eur:52.74,role_in_routine:"Core active (daily)",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"Priorin Liquid 50 ml",name_en:"Priorin Liquid 50 ml",qty:1,unit_price_eur:26.53,role_in_routine:"Support (scalp/hair quality)",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"Alpecin Coffein Shampoo C1 250 ml",name_en:"Alpecin Caffeine Shampoo C1 250 ml",qty:1,unit_price_eur:6.75,role_in_routine:"Support shampoo",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"}
    ],
    pricing: {original_total_eur:86.02,discounted_total_eur:83.44,discount_percent:3},
    routine: {
      am_de:["Shampoo nach Bedarf","Minoxidil gemäß Packungsbeilage (konsequent)"],
      pm_de:["Minoxidil gemäß Packungsbeilage","Priorin Liquid gemäß Anleitung"],
      am_en:["Shampoo as needed","Minoxidil as per leaflet (consistent)"],
      pm_en:["Minoxidil as per leaflet","Priorin Liquid as directed"]
    },
    actives_explained_de:["Minoxidil ist der OTC-Standard — Ergebnisse brauchen Zeit (3–6+ Monate).","Support-Produkte verbessern oft Gefühl/Qualität, ersetzen aber nicht den Kern."],
    actives_explained_en:["Minoxidil is the OTC standard—results take time (3–6+ months).","Support products may improve feel/quality but don't replace the core."],
    safety_notes_de:["Bei plötzlich kreisrundem Haarausfall oder starkem Entzünden: ärztlich abklären."],
    safety_notes_en:["If sudden patchy hair loss or severe inflammation: consult a clinician."]
  },
  {
    bundle_id: "BND_PSORIASIS_PREMIUM",
    program: "psoriasis" as Program,
    tier: "intensive" as const,
    title_de: "Psoriasis Kopfhaut: Premium-Schuppen- & Pflege-Basis",
    title_en: "Scalp psoriasis: Premium scale + care baseline",
    description_de: "Schuppen lösen (Kerato-Ansatz) + Pflege-Basis",
    description_en: "Scale removal (keratolytic approach) + care baseline",
    bullets_de: ["Schuppen lösen (Kerato-Ansatz) + Pflege-Basis", "Für dicke Schuppen/Krusten auf der Kopfhaut", "Hinweis: oft zusätzlich Rx nötig"],
    bullets_en: ["Scale removal (keratolytic approach) + care baseline", "For thick scalp scales/plaques", "Note: Rx therapy is often needed additionally"],
    duration_weeks: 6,
    full_program_weeks: 12,
    bundle_image: "https://www.genspark.ai/api/files/s/kRflPweG",
    products: [
      {sku:"PLACEHOLDER",name_de:"Loyon 50 ml",name_en:"Loyon 50 ml",qty:1,unit_price_eur:20.54,role_in_routine:"Soften/remove scales",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"Psorimed 100 ml (Salicyl)",name_en:"Psorimed 100 ml (salicylic)",qty:1,unit_price_eur:10.47,role_in_routine:"Keratolytic support",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"Biocea Psoriasis Juckreiz Neurodermitis 50 ml",name_en:"Biocea Psoriasis Itch Support 50 ml",qty:1,unit_price_eur:27.87,role_in_routine:"Soothing support",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"},
      {sku:"PLACEHOLDER",name_de:"Vichy Dercos Anti-Schuppen Psoriasis Shampoo 200 ml",name_en:"Vichy Dercos Anti-Dandruff Psoriasis Shampoo 200 ml",qty:1,unit_price_eur:15.98,role_in_routine:"Support shampoo",product_url:"PLACEHOLDER",image_url:"PLACEHOLDER"}
    ],
    pricing: {original_total_eur:74.86,discounted_total_eur:72.61,discount_percent:3},
    routine: {
      am_de:["Pflege/Soothing (Biocea) nach Bedarf"],
      pm_de:["Loyon zum Lösen","Psorimed je nach Bedarf (nicht Gesicht/Schleimhäute)","Shampoo gemäß Anleitung"],
      am_en:["Soothing care (Biocea) as needed"],
      pm_en:["Loyon to soften/remove","Psorimed as needed (not face/mucosa)","Shampoo as directed"]
    },
    actives_explained_de:["Bei Psoriasis hilft oft zuerst das Entschichten (Kerato-Ansatz).","Viele Fälle brauchen zusätzlich ärztliche Rx-Therapie — dieses Set ist eine OTC-Basis."],
    actives_explained_en:["For psoriasis, reducing scale thickness first often helps (keratolytic approach).","Many cases need additional Rx therapy—this is an OTC baseline."],
    safety_notes_de:["Bei starkem Nässen, Blutungen oder starker Schmerz: ärztlich abklären."],
    safety_notes_en:["If severe oozing, bleeding, or pain: consult a clinician."]
  }
];

// Post-process bundles to add compatibility fields
bundles.forEach(bundle => {
  // Add routine_am/pm fields for compatibility with types/index.ts
  bundle.routine_am_de = bundle.routine.am_de;
  bundle.routine_am_en = bundle.routine.am_en;
  bundle.routine_pm_de = bundle.routine.pm_de;
  bundle.routine_pm_en = bundle.routine.pm_en;
  
  // Add actives fields for compatibility
  bundle.actives_de = bundle.actives_explained_de;
  bundle.actives_en = bundle.actives_explained_en;
});

export function getBundleById(id: string): Bundle | undefined {
  return bundles.find(b => b.bundle_id === id);
}
