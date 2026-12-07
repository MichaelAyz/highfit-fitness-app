import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateUserRawInput,
  GENDER,
  GOAL,
  LEVEL_3,
  SLEEP_TIERS,
  INJURY_OPTIONS,
  FOCUS_GOALS,
  normalizeFocusAreas,
  MOVEMENT_PATTERN,
  EQUIPMENT,
} from '../src/engine/types.js';

test('validateUserRawInput accepts valid user profile', () => {
  const validUser = {
    age: 28,
    gender: GENDER.MALE,
    weightKg: 78,
    heightCm: 178,
    goal: GOAL.MUSCLE_GAIN,
    sleepQuality: LEVEL_3.HIGH,
    stressLevel: LEVEL_3.LOW,
    timeAvailable: 60,
    daysAvailable: 4,
  };
  const result = validateUserRawInput(validUser);
  assert.strictEqual(result.valid, true);
  assert.strictEqual(result.errors.length, 0);
});

test('validateUserRawInput catches invalid or out-of-range fields', () => {
  const invalidUser = {
    age: 14, // below 18
    gender: 'UnknownGender',
    weightKg: -5,
    heightCm: 50,
    goal: 'GetShredded',
    sleepQuality: 'Poor',
    stressLevel: 'Insane',
    timeAvailable: 10,
    daysAvailable: 8,
  };
  const result = validateUserRawInput(invalidUser);
  assert.strictEqual(result.valid, false);
  assert.ok(result.errors.some(e => e.includes('age')));
  assert.ok(result.errors.some(e => e.includes('gender')));
  assert.ok(result.errors.some(e => e.includes('weightKg')));
  assert.ok(result.errors.some(e => e.includes('heightCm')));
  assert.ok(result.errors.some(e => e.includes('goal')));
  assert.ok(result.errors.some(e => e.includes('sleepQuality')));
  assert.ok(result.errors.some(e => e.includes('stressLevel')));
  assert.ok(result.errors.some(e => e.includes('timeAvailable')));
  assert.ok(result.errors.some(e => e.includes('daysAvailable')));
});

test('validateUserRawInput rejects non-object inputs', () => {
  assert.strictEqual(validateUserRawInput(null).valid, false);
  assert.strictEqual(validateUserRawInput(undefined).valid, false);
  assert.strictEqual(validateUserRawInput('string').valid, false);
});

test('validateUserRawInput rejects NaN and Infinity on numeric fields', () => {
  const nanUser = {
    age: NaN,
    gender: GENDER.MALE,
    weightKg: Infinity,
    heightCm: 175,
    goal: GOAL.MUSCLE_GAIN,
    sleepQuality: LEVEL_3.HIGH,
    stressLevel: LEVEL_3.LOW,
    timeAvailable: NaN,
    daysAvailable: 4,
  };
  const result = validateUserRawInput(nanUser);
  assert.strictEqual(result.valid, false);
  assert.ok(result.errors.some(e => e.includes('age')));
  assert.ok(result.errors.some(e => e.includes('weightKg')));
  assert.ok(result.errors.some(e => e.includes('timeAvailable')));
});

test('constants and enums are frozen and well-formed', () => {
  assert.ok(Object.isFrozen(GENDER));
  assert.ok(Object.isFrozen(GOAL));
  assert.ok(Object.isFrozen(LEVEL_3));
  assert.ok(Object.isFrozen(SLEEP_TIERS));
  assert.strictEqual(SLEEP_TIERS.Low.label, 'Under 5 hrs');
  assert.strictEqual(SLEEP_TIERS.Med.label, '5–7 hrs');
  assert.strictEqual(SLEEP_TIERS.High.label, '7+ hrs');
  assert.strictEqual(INJURY_OPTIONS.length, 8);
  assert.strictEqual(FOCUS_GOALS.length, 6);
  assert.deepStrictEqual(normalizeFocusAreas(['less_belly_fat', 'wider_back', 'bigger_arms']), ['less_belly_fat', 'wider_back']);
  assert.deepStrictEqual(normalizeFocusAreas(['balanced', 'invalid']), []);
  assert.ok(Object.isFrozen(MOVEMENT_PATTERN));
  assert.ok(Object.isFrozen(EQUIPMENT));
});
