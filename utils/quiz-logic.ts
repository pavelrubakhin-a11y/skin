import { QuizResult, Program } from '@/types';
import { getBundleById } from '@/data/bundles';
import { checkRedFlags, getRecommendedBundleId } from '@/data/quiz';

export function generateRecommendation(
  answers: Record<string, any>,
  language: 'de' | 'en'
): QuizResult {
  // Check for red flags first
  if (checkRedFlags(answers)) {
    return {
      program: 'acne' as Program, // Default, doesn't matter for red flags
      recommendedBundleId: '',
      routine_am: [],
      routine_pm: [],
      actives: [],
      hasRedFlags: true,
      redFlagMessage: language === 'de' 
        ? 'Bitte konsultieren Sie einen Dermatologen oder Arzt, bevor Sie mit einer Selbstbehandlung beginnen.'
        : 'Please consult a dermatologist or doctor before starting self-treatment.'
    };
  }

  // Get bundle_id from Q1 using the quiz logic
  const bundleId = getRecommendedBundleId(answers);
  
  if (!bundleId) {
    throw new Error('No bundle recommended');
  }

  const bundle = getBundleById(bundleId);
  
  if (!bundle) {
    throw new Error(`Bundle not found: ${bundleId}`);
  }

  // Get routine with adjustments based on other answers
  const routineAdjustments = getRoutineAdjustments(answers, bundleId, language);

  return {
    program: bundle.program,
    recommendedBundleId: bundleId,
    routine_am: language === 'de' ? (bundle.routine.am_de || []) : (bundle.routine.am_en || []),
    routine_pm: language === 'de' ? (bundle.routine.pm_de || []) : (bundle.routine.pm_en || []),
    actives: language === 'de' ? (bundle.actives_explained_de || []) : (bundle.actives_explained_en || []),
    hasRedFlags: false,
    routineGuidance: routineAdjustments
  };
}

// Helper function to provide additional guidance based on severity, location, etc.
function getRoutineAdjustments(
  answers: Record<string, any>,
  bundleId: string,
  language: 'de' | 'en'
): string[] {
  const guidance: string[] = [];
  
  const severity = answers.q3_severity;
  const routineEffort = answers.q5_routine_effort;

  // Severity-based guidance
  if (severity === 'mild') {
    guidance.push(
      language === 'de'
        ? '✓ Bei leichter Ausprägung: Starten Sie mit der niedrigsten Anwendungsfrequenz'
        : '✓ For mild cases: Start with the lowest application frequency'
    );
  } else if (severity === 'moderate') {
    guidance.push(
      language === 'de'
        ? '✓ Bei moderater Ausprägung: Folgen Sie der empfohlenen Routine konsequent'
        : '✓ For moderate cases: Follow the recommended routine consistently'
    );
  } else if (severity === 'strong') {
    guidance.push(
      language === 'de'
        ? '✓ Bei starker Ausprägung: Konsistenz ist wichtig. Erwägen Sie ärztliche Rücksprache'
        : '✓ For strong cases: Consistency is key. Consider medical consultation'
    );
  }

  // Routine effort guidance
  if (routineEffort === 'minimal') {
    guidance.push(
      language === 'de'
        ? '✓ Für minimale Routine: Konzentrieren Sie sich auf die wichtigsten Produkte'
        : '✓ For minimal routine: Focus on the most important products'
    );
  }

  // Bundle-specific warnings
  if (bundleId === 'BND_ATOPIC_PREMIUM' || bundleId === 'BND_SEBDERM_PREMIUM') {
    guidance.push(
      language === 'de'
        ? '⚠️ WICHTIG: Falls Hydrocortison enthalten ist - nur kurzfristig (max. 2 Wochen) anwenden. Packungsbeilage beachten.'
        : '⚠️ IMPORTANT: If hydrocortisone is included - use short-term only (max. 2 weeks). Follow package leaflet.'
    );
  }

  if (bundleId === 'BND_PSORIASIS_PREMIUM') {
    guidance.push(
      language === 'de'
        ? '⚠️ HINWEIS: Bei Psoriasis ist oft eine verschreibungspflichtige Therapie erforderlich. Dieses Bundle ist Basispflege.'
        : '⚠️ NOTE: Psoriasis often requires prescription therapy. This bundle provides base care.'
    );
  }

  if (bundleId === 'BND_HAIRLOSS_PREMIUM') {
    guidance.push(
      language === 'de'
        ? '⚠️ GEDULD: Ergebnisse bei Haarausfall benötigen 3-6+ Monate. Konsequente tägliche Anwendung ist entscheidend.'
        : '⚠️ PATIENCE: Hair loss results take 3-6+ months. Consistent daily application is crucial.'
    );
  }

  return guidance;
}
