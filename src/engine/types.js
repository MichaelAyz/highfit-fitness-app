/**
 * @file types.js
 * JSDoc type schemas and enums for the deterministic Logic Engine.
 */

/**
 * Valid Enums for User Raw Input
 */
export const GENDER = Object.freeze({
  MALE: 'Male',
  FEMALE: 'Female',
  UNSPECIFIED: 'Unspecified',
});

export const GOAL = Object.freeze({
  FAT_LOSS: 'FatLoss',
  MUSCLE_GAIN: 'MuscleGain',
});

export const LEVEL_3 = Object.freeze({
  LOW: 'Low',
  MED: 'Med',
  HIGH: 'High',
});

/**
 * Single source of truth for contiguous sleep hour ranges and recovery penalties.
 * Used by both the engine (lifestyle.js) and onboarding UI pills so ranges never drift or have gaps.
 */
export const SLEEP_TIERS = Object.freeze({
  Low: Object.freeze({
    value: 'Low',
    label: 'Under 5 hrs',
    shortLabel: 'Under 5 hrs',
    penalty: 20,
    summary: 'Short sleep (<5 hrs) — caps frequency at 3 days and lowers fatigue to protect recovery.'
  }),
  Med: Object.freeze({
    value: 'Med',
    label: '5–7 hrs',
    shortLabel: '5–7 hrs',
    penalty: 10,
    summary: 'Moderate sleep (5–7 hrs) — balanced training volume and steady progression.'
  }),
  High: Object.freeze({
    value: 'High',
    label: '7+ hrs',
    shortLabel: '7+ hrs',
    penalty: 0,
    summary: 'Full sleep (7+ hrs) — supports higher weekly frequency and training volume.'
  })
});

export const TRAINING_LOCATION = Object.freeze({
  GYM: 'gym',
  HOME: 'home',
  MIXED: 'mixed',
});

export const GYM_EQUIPMENT_DEFAULTS = Object.freeze([
  'Barbell',
  'Dumbbell',
  'Machine',
  'Cable',
  'Bodyweight',
  'Band',
]);

export const HOME_EQUIPMENT_DEFAULTS = Object.freeze([
  'Bodyweight',
  'Dumbbell',
  'Band',
]);

/**
 * Inclusive list of 8 common joint / musculoskeletal areas to protect.
 */
export const INJURY_OPTIONS = Object.freeze([
  Object.freeze({ id: 'lower_back_load', label: 'Lower Back Sensitivity' }),
  Object.freeze({ id: 'shoulder_impingement', label: 'Shoulder Pain / Impingement' }),
  Object.freeze({ id: 'knee_acute_pain', label: 'Knee Pain' }),
  Object.freeze({ id: 'wrist_pain', label: 'Wrist / Forearm Strain' }),
  Object.freeze({ id: 'neck_strain', label: 'Neck / Upper Trap Tension' }),
  Object.freeze({ id: 'elbow_pain', label: 'Elbow Tendonitis' }),
  Object.freeze({ id: 'hip_impingement', label: 'Hip / Groin Tightness' }),
  Object.freeze({ id: 'ankle_instability', label: 'Ankle Instability' }),
]);

export const TIME_CONSTRAINT = Object.freeze({
  SEVERE: 'Severe',
  MODERATE: 'Moderate',
  OPEN: 'Open',
});

export const MOVEMENT_PATTERN = Object.freeze({
  SQUAT: 'Squat',
  LUNGE: 'Lunge',
  HINGE: 'Hinge',
  PUSH_HORIZONTAL: 'Push_Horizontal',
  PUSH_VERTICAL: 'Push_Vertical',
  PULL_HORIZONTAL: 'Pull_Horizontal',
  PULL_VERTICAL: 'Pull_Vertical',
  CORE: 'Core',
  CARRY: 'Carry',
});

export const EQUIPMENT = Object.freeze({
  BODYWEIGHT: 'Bodyweight',
  DUMBBELL: 'Dumbbell',
  BARBELL: 'Barbell',
  MACHINE: 'Machine',
  CABLE: 'Cable',
  BAND: 'Band',
});

export const DIFFICULTY = Object.freeze({
  BEGINNER: 'Beginner',
  INTERMEDIATE: 'Intermediate',
  ADVANCED: 'Advanced',
});

export const FATIGUE_COST = Object.freeze({
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
});

/**
 * Validates raw user input to ensure all fields are within safe scientific bounds.
 * @param {Object} input 
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateUserRawInput(input) {
  const errors = [];

  if (!input || typeof input !== 'object') {
    return { valid: false, errors: ['Input must be a valid non-empty object'] };
  }

  const isFiniteInRange = (val, min, max) =>
    typeof val === 'number' && Number.isFinite(val) && val >= min && val <= max;

  // Age: 18 - 65
  if (!isFiniteInRange(input.age, 18, 65)) {
    errors.push('age must be a number between 18 and 65');
  }

  // Gender: "Male" | "Female" | "Unspecified"
  if (!Object.values(GENDER).includes(input.gender)) {
    errors.push(`gender must be one of: ${Object.values(GENDER).join(', ')}`);
  }

  // Weight: 30 - 300 kg
  if (!isFiniteInRange(input.weightKg, 30, 300)) {
    errors.push('weightKg must be a positive number between 30 and 300');
  }

  // Height: 100 - 250 cm
  if (!isFiniteInRange(input.heightCm, 100, 250)) {
    errors.push('heightCm must be a positive number between 100 and 250');
  }

  // Goal: "FatLoss" | "MuscleGain"
  if (!Object.values(GOAL).includes(input.goal)) {
    errors.push(`goal must be one of: ${Object.values(GOAL).join(', ')}`);
  }

  // Sleep Quality: "Low" | "Med" | "High"
  if (!Object.values(LEVEL_3).includes(input.sleepQuality)) {
    errors.push(`sleepQuality must be one of: ${Object.values(LEVEL_3).join(', ')}`);
  }

  // Stress Level: "Low" | "Med" | "High"
  if (!Object.values(LEVEL_3).includes(input.stressLevel)) {
    errors.push(`stressLevel must be one of: ${Object.values(LEVEL_3).join(', ')}`);
  }

  // Time Available: minutes per day (15 - 240)
  if (!isFiniteInRange(input.timeAvailable, 15, 240)) {
    errors.push('timeAvailable must be a number between 15 and 240 minutes');
  }

  // Days Available: 2 - 6
  if (!isFiniteInRange(input.daysAvailable, 2, 6)) {
    errors.push('daysAvailable must be a number between 2 and 6');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
