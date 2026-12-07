import test from 'node:test';
import assert from 'node:assert/strict';
import { generateDeterministicPlan, validatePlanResponse } from '../src/ai/service.js';
import { buildSystemPrompt } from '../src/ai/prompts.js';

test('generateDeterministicPlan selects valid exercises from simulation slots', () => {
  const dummySimulation = {
    user_summary: {
      goal: 'MuscleGain',
      lifestyle_scores: { recovery_capacity: 80, time_constraint: 'Moderate' },
      training_strategy: { frequency_cap: 3 }
    },
    days: [
      {
        day: 'Day 1',
        slots: [
          {
            pattern: 'Squat',
            prescription: { sets: '3', reps: '8-10', rpe: 'RPE 8' },
            valid_options: [
              { id: 'squat_goblet', name: 'Goblet Squat', equipment: ['Dumbbell'], fatigue_cost: 'Medium' },
              { id: 'squat_air', name: 'Air Squat', equipment: ['Bodyweight'], fatigue_cost: 'Low' }
            ]
          }
        ]
      }
    ]
  };

  const plan = generateDeterministicPlan(dummySimulation);
  assert.strictEqual(plan.days.length, 1);
  assert.strictEqual(plan.days[0].slots.length, 1);
  const slot = plan.days[0].slots[0];
  assert.ok(slot.selected_exercise_id);
  assert.ok(slot.selected_exercise_name);
  assert.ok(slot.reason.length > 10);
});

test('buildSystemPrompt returns non-empty structured JSON instruction', () => {
  const dummySimulation = {
    user_summary: { goal: 'MuscleGain' },
    template: { id: 'full_body' },
    days: []
  };
  const prompt = buildSystemPrompt(dummySimulation);
  assert.ok(typeof prompt === 'string' && prompt.length > 50);
  assert.ok(prompt.includes('JSON'));
});

test('validatePlanResponse enforces canonical day/pattern and sanitizes non-string reason', () => {
  const sim = {
    user_summary: { lifestyle_scores: { recovery_capacity: 75 } },
    days: [
      {
        day: 'Day 1 - Canonical',
        slots: [
          {
            pattern: 'Squat',
            prescription: { sets: '3', reps: '8-10', rpe: 'RPE 8' },
            valid_options: [
              { id: 'squat_air', name: 'Air Squat', equipment: ['Bodyweight'], muscles_primary: ['Quads'] }
            ]
          }
        ]
      }
    ]
  };
  const llmPayload = {
    days: [
      {
        day: 'Hallucinated Day Name',
        slots: [
          {
            pattern: 'Wrong_Pattern',
            selected_exercise_id: 'squat_air',
            reason: { nested: 'object' }
          }
        ]
      }
    ]
  };

  assert.strictEqual(validatePlanResponse(llmPayload, sim), true);
  assert.strictEqual(llmPayload.days[0].day, 'Day 1 - Canonical');
  assert.strictEqual(llmPayload.days[0].slots[0].pattern, 'Squat');
  assert.strictEqual(typeof llmPayload.days[0].slots[0].reason, 'string');
});

test('generateDeterministicPlan automatically blends bodyweight staples into gym days without repeating exercises', () => {
  const sim = {
    user_summary: {
      goal: 'MuscleGain',
      focus_areas: ['bigger_arms'],
      lifestyle_scores: { recovery_capacity: 85, time_constraint: 'Moderate' }
    },
    days: [
      {
        day: 'Day 1 - Upper',
        equipment_context: { location: 'gym', allowed_equipment: ['Barbell', 'Dumbbell', 'Bodyweight'] },
        slots: [
          {
            pattern: 'Push_Horizontal',
            priority: 'Primary',
            prescription: { sets: '3', reps: '8-10', rpe: 'RPE 8' },
            valid_options: [
              { id: 'push_h_bench_barbell', name: 'Barbell Bench', equipment: ['Barbell'], difficulty: 'Intermediate', fatigue_cost: 'High', muscles_primary: ['Chest'], focus_tags: ['bigger_chest'] }
            ]
          },
          {
            pattern: 'Push_Horizontal',
            priority: 'Accessory',
            focus_target: 'bigger_arms',
            prescription: { sets: '3', reps: '10-12', rpe: 'RPE 8' },
            valid_options: [
              { id: 'push_h_dips_parallel_bodyweight', name: 'Parallel Bar Dips', equipment: ['Bodyweight'], difficulty: 'Intermediate', fatigue_cost: 'Medium', muscles_primary: ['Triceps'], focus_tags: ['bigger_arms'] },
              { id: 'arm_tricep_pushdown_cable', name: 'Cable Tricep Pushdown', equipment: ['Cable'], difficulty: 'Beginner', fatigue_cost: 'Low', muscles_primary: ['Triceps'], focus_tags: ['bigger_arms'] }
            ]
          }
        ]
      }
    ]
  };

  const plan = generateDeterministicPlan(sim);
  assert.strictEqual(plan.days[0].slots[1].selected_exercise_id, 'push_h_dips_parallel_bodyweight');
  assert.ok(plan.days[0].slots[1].reason.includes('Bigger Arms'));
});
