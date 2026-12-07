import test from 'node:test';
import assert from 'node:assert/strict';
import { createIpRateLimiter } from '../src/middleware/rateLimit.js';
import { generateFinalPlan } from '../src/ai/service.js';

test('createIpRateLimiter blocks requests exceeding max within window with 429', () => {
  const limiter = createIpRateLimiter({ windowMs: 60000, max: 2, message: 'Slow down' });
  const req = { ip: '198.51.100.7', headers: {} };

  let nextCalls = 0;
  const makeRes = () => ({
    statusCode: 200,
    headers: {},
    body: null,
    setHeader(k, v) { this.headers[k] = v; },
    status(code) { this.statusCode = code; return this; },
    json(obj) { this.body = obj; return this; }
  });

  limiter(req, makeRes(), () => { nextCalls++; });
  limiter(req, makeRes(), () => { nextCalls++; });
  assert.strictEqual(nextCalls, 2);

  const blockedRes = makeRes();
  limiter(req, blockedRes, () => { nextCalls++; });
  assert.strictEqual(nextCalls, 2);
  assert.strictEqual(blockedRes.statusCode, 429);
  assert.strictEqual(blockedRes.body.error, 'Slow down');
  assert.ok(Number(blockedRes.headers['Retry-After']) >= 1);
});

test('generateFinalPlan honors forceSolver cap override without calling Gemini', async () => {
  const sim = {
    user_summary: {
      goal: 'MuscleGain',
      lifestyle_scores: { recovery_capacity: 80, time_constraint: 'Moderate' }
    },
    days: [
      {
        day: 'Day 1',
        slots: [
          {
            pattern: 'Squat',
            priority: 'Primary',
            prescription: { sets: '3', reps: '8-10', rpe: 'RPE 8', rest: '90s' },
            valid_options: [
              { id: 'squat_air_bodyweight', name: 'Bodyweight Air Squat', equipment: ['Bodyweight'], difficulty: 'Beginner', fatigue_cost: 'Low', muscles_primary: ['Quads'] }
            ]
          }
        ]
      }
    ]
  };

  const plan = await generateFinalPlan(sim, { forceSolver: true, fallbackReason: 'Daily cap reached' });
  assert.strictEqual(plan.generation_source, 'solver');
  assert.strictEqual(plan.days[0].slots[0].selected_exercise_id, 'squat_air_bodyweight');
});
