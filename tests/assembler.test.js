import test from 'node:test';
import assert from 'node:assert/strict';
import { selectTemplate, getValidOptionsForSlot, assembleSimulation } from '../src/planner/assembler.js';
import { TIME_CONSTRAINT, MOVEMENT_PATTERN, GOAL, LEVEL_3, GENDER } from '../src/engine/types.js';
import { TEMPLATES } from '../src/planner/templates.js';

test('selectTemplate chooses appropriate routine template based on strategy and time constraints', () => {
  // Severe time constraint always selects time crunch template
  const severe = selectTemplate({ frequency_cap: 4 }, TIME_CONSTRAINT.SEVERE);
  assert.strictEqual(severe.id, TEMPLATES.TIME_CRUNCH_2_3.id);

  // Frequency <= 3 selects Full Body 3
  const fullBody = selectTemplate({ frequency_cap: 3 }, TIME_CONSTRAINT.OPEN);
  assert.strictEqual(fullBody.id, TEMPLATES.FULL_BODY_3.id);

  // Frequency 4 selects Upper / Lower 4
  const upperLower = selectTemplate({ frequency_cap: 4 }, TIME_CONSTRAINT.MODERATE);
  assert.strictEqual(upperLower.id, TEMPLATES.UPPER_LOWER_4.id);

  // Frequency 5-6 selects PPL
  const ppl = selectTemplate({ frequency_cap: 5 }, TIME_CONSTRAINT.OPEN);
  assert.strictEqual(ppl.id, TEMPLATES.PUSH_PULL_LEGS_5.id);
});

test('getValidOptionsForSlot filters by movement pattern and equipment', () => {
  const slot = { pattern: MOVEMENT_PATTERN.SQUAT, priority: 'Primary' };
  const userEquipment = ['Bodyweight'];
  const options = getValidOptionsForSlot(slot, userEquipment, [], 'Med');

  assert.ok(options.length > 0);
  for (const opt of options) {
    assert.strictEqual(opt.pattern, MOVEMENT_PATTERN.SQUAT);
    assert.ok(opt.equipment.includes('Bodyweight'));
  }
});

test('getValidOptionsForSlot strictly excludes injury conflict exercises', () => {
  const slot = { pattern: MOVEMENT_PATTERN.SQUAT, priority: 'Primary' };
  const userEquipment = ['Barbell', 'Dumbbell'];
  const userInjuries = ['lower_back_load']; // Barbell Back Squat has lower_back_load conflict
  const options = getValidOptionsForSlot(slot, userEquipment, userInjuries, 'Med');

  assert.ok(options.length > 0);
  const hasBackSquat = options.some(opt => opt.id === 'squat_back_barbell');
  assert.strictEqual(hasBackSquat, false, 'Expected Barbell Back Squat to be excluded due to lower back injury');
});

test('assembleSimulation constructs full multi-day routine with slots and prescriptions', () => {
  const userInput = {
    age: 29,
    gender: GENDER.MALE,
    weightKg: 80,
    heightCm: 180,
    goal: GOAL.MUSCLE_GAIN,
    sleepQuality: LEVEL_3.HIGH,
    stressLevel: LEVEL_3.LOW,
    timeAvailable: 60,
    daysAvailable: 3,
    equipment_access: ['Barbell', 'Dumbbell', 'Bodyweight'],
    injuries: []
  };

  const userConstraints = {
    nutrition: { bmr: 1780, tdee: 2492, target_calories: 2742, protein_target: 160 },
    lifestyle_scores: { recovery_capacity: 100, stress_load: LEVEL_3.LOW, time_constraint: TIME_CONSTRAINT.MODERATE },
    training_strategy: { frequency_cap: 3, volume_tier: LEVEL_3.MED, intensity_tier: LEVEL_3.MED, fatigue_budget: LEVEL_3.MED }
  };

  const simulation = assembleSimulation(userInput, userConstraints);
  assert.strictEqual(simulation.days.length, 3);
  assert.ok(simulation.template.id.includes('full_body'));

  for (const day of simulation.days) {
    assert.ok(day.day.length > 0);
    assert.ok(day.slots.length >= 4);
    for (const slot of day.slots) {
      assert.ok(slot.valid_options.length > 0, `Slot ${slot.pattern} should have valid options`);
      assert.ok(slot.prescription.sets);
      assert.ok(slot.prescription.reps);
    }
  }
});

test('assembleSimulation assigns per-day Gym vs Home equipment_context on mixed schedules', () => {
  const userInput = {
    age: 29,
    gender: GENDER.MALE,
    weightKg: 80,
    heightCm: 180,
    goal: GOAL.MUSCLE_GAIN,
    sleepQuality: LEVEL_3.HIGH,
    stressLevel: LEVEL_3.LOW,
    timeAvailable: 60,
    daysAvailable: 3,
    trainingLocation: 'mixed',
    gymDaysPerWeek: 2,
    homeEquipment: ['Bodyweight', 'Band'],
    injuries: ['neck_strain', 'elbow_pain']
  };

  const userConstraints = {
    nutrition: { bmr: 1780, tdee: 2492, target_calories: 2742, protein_target: 160 },
    lifestyle_scores: { recovery_capacity: 100, stress_load: LEVEL_3.LOW, time_constraint: TIME_CONSTRAINT.MODERATE },
    training_strategy: { frequency_cap: 3, volume_tier: LEVEL_3.MED, intensity_tier: LEVEL_3.MED, fatigue_budget: LEVEL_3.MED }
  };

  const simulation = assembleSimulation(userInput, userConstraints);
  assert.strictEqual(simulation.days[0].equipment_context.location, 'gym');
  assert.strictEqual(simulation.days[1].equipment_context.location, 'gym');
  assert.strictEqual(simulation.days[2].equipment_context.location, 'home');
  assert.deepStrictEqual(simulation.days[2].equipment_context.allowed_equipment, ['Bodyweight', 'Band']);
  assert.ok(simulation.summary && simulation.summary.why_split && simulation.summary.location_summary.includes('Mixed'));
});

test('assembleSimulation injects specialized focus slots (up to 2) and honest less_belly_fat summary', () => {
  const userInput = {
    age: 27,
    gender: GENDER.MALE,
    weightKg: 82,
    heightCm: 179,
    goal: GOAL.FAT_LOSS,
    focusAreas: ['less_belly_fat', 'wider_back'],
    sleepQuality: LEVEL_3.HIGH,
    stressLevel: LEVEL_3.LOW,
    timeAvailable: 55,
    daysAvailable: 3,
    trainingLocation: 'gym',
    injuries: []
  };

  const userConstraints = {
    nutrition: { bmr: 1800, tdee: 2520, target_calories: 2020, protein_target: 164 },
    lifestyle_scores: { recovery_capacity: 100, stress_load: LEVEL_3.LOW, time_constraint: TIME_CONSTRAINT.MODERATE },
    training_strategy: { frequency_cap: 3, volume_tier: LEVEL_3.MED, intensity_tier: LEVEL_3.MED, fatigue_budget: LEVEL_3.MED }
  };

  const simulation = assembleSimulation(userInput, userConstraints);
  assert.strictEqual(simulation.days[0].slots.some((s) => s.focus_target === 'less_belly_fat'), true);
  assert.strictEqual(simulation.days[1].slots.some((s) => s.focus_target === 'wider_back'), true);
  assert.ok(simulation.summary.focus_summary.toLowerCase().includes('spot-reducing'));
});
