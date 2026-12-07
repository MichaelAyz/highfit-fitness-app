/**
 * @file fitnessRoutes.js
 * Express routes for analysis, optimistic simulation, and atomic plan generation.
 */

import { Router } from 'express';
import crypto from 'crypto';
import { generateUserConstraints } from '../engine/index.js';
import { assembleSimulation } from '../planner/assembler.js';
import { generateFinalPlan } from '../ai/service.js';
import { exercises } from '../data/exercises.js';
import { query } from '../db/index.js';
import { requireAuth } from '../auth/index.js';

const router = Router();
const firstStr = (v) => (Array.isArray(v) ? v[0] : v);

/**
 * POST /api/v1/analyze
 * Generates deterministic constraints and template simulation WITHOUT calling AI.
 * Allows user to review "Optimistic Logic" first.
 */
router.post('/analyze', async (req, res, next) => {
  try {
    const rawInput = req.body;

    // 1. Generate deterministic constraints
    const constraints = generateUserConstraints(rawInput);

    // 2. Assemble slot-based workout simulation
    const simulation = assembleSimulation(rawInput, constraints);

    // Return the response matching spec (+ plain-English summary for Step 4)
    res.status(200).json({
      lifestyle_scores: constraints.lifestyle_scores,
      training_strategy: constraints.training_strategy,
      nutrition: constraints.nutrition,
      summary: simulation.summary,
      simulation
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/v1/generate-plan
 * Executes AI selection within deterministic valid options and saves atomically.
 */
router.post('/generate-plan', requireAuth, async (req, res, next) => {
  try {
    const { simulation, raw_input } = req.body;

    let targetSimulation;
    let derivedConstraints = null;

    // Always derive constraints & simulation server-side when raw_input is supplied
    if (raw_input) {
      derivedConstraints = generateUserConstraints(raw_input);
      targetSimulation = assembleSimulation(raw_input, derivedConstraints);
    } else if (simulation?.days && Array.isArray(simulation.days)) {
      targetSimulation = simulation;
    } else {
      return res.status(400).json({
        error: 'Missing required payload: provide either "raw_input" or valid "simulation"'
      });
    }

    // 1. Check DB-backed per-user and global 24h AI caps before calling Gemini
    const targetUserId = req.user.id;
    const maxUserAi = Math.max(0, Number(process.env.MAX_USER_AI_PLANS_PER_DAY ?? 2));
    const maxGlobalAi = Math.max(0, Number(process.env.MAX_GLOBAL_AI_PLANS_PER_DAY ?? 50));
    const sinceIso = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    let forceSolver = false;
    let fallbackReason = null;

    try {
      const [userCountRes, globalCountRes] = await Promise.all([
        query(
          `SELECT COUNT(*) FROM plans WHERE user_id = $1 AND generation_source = 'ai' AND created_at >= $2`,
          [targetUserId, sinceIso]
        ),
        query(
          `SELECT COUNT(*) FROM plans WHERE generation_source = 'ai' AND created_at >= $1`,
          [sinceIso]
        )
      ]);

      const userAiToday = Number(userCountRes.rows[0]?.count || 0);
      const globalAiToday = Number(globalCountRes.rows[0]?.count || 0);

      if (userAiToday >= maxUserAi) {
        forceSolver = true;
        fallbackReason = `User daily AI cap reached (${userAiToday}/${maxUserAi})`;
      } else if (globalAiToday >= maxGlobalAi) {
        forceSolver = true;
        fallbackReason = `Global daily AI cap reached (${globalAiToday}/${maxGlobalAi})`;
      }
    } catch (quotaErr) {
      console.warn('[AI Quota Check] Skipping quota check due to query warning:', quotaErr.message);
    }

    // 2. Finalize plan through AI service (falls back to deterministic solver when capped or offline)
    const finalPlan = await generateFinalPlan(targetSimulation, { forceSolver, fallbackReason });
    const generationSource = finalPlan.generation_source || 'solver';

    // 3. Persist profile & active plan strictly scoped to authenticated req.user.id (never trust req.body.user_id)
    const planId = crypto.randomUUID();

    try {
      await query(
        `INSERT INTO users (id, email) VALUES ($1, $2) ON CONFLICT (id) DO NOTHING`,
        [targetUserId, `${targetUserId}@local.highfit`]
      );

      if (raw_input && derivedConstraints) {
        const assessmentVersion = Array.isArray(raw_input.focusAreas) ? 3 : (raw_input.trainingLocation ? 2 : 1);
        await query(
          `INSERT INTO profiles (user_id, assessment_version, assessment_json, constraints_json, updated_at)
           VALUES ($1, $2, $3, $4, CURRENT_TIMESTAMP)
           ON CONFLICT (user_id) DO UPDATE SET
             assessment_version = EXCLUDED.assessment_version,
             assessment_json = EXCLUDED.assessment_json,
             constraints_json = EXCLUDED.constraints_json,
             updated_at = CURRENT_TIMESTAMP`,
          [targetUserId, assessmentVersion, JSON.stringify(raw_input), JSON.stringify(derivedConstraints)]
        );
      }

      await query(`UPDATE plans SET active = FALSE WHERE user_id = $1`, [targetUserId]);
      await query(
        `INSERT INTO plans (id, user_id, active, generation_source, structure_json) VALUES ($1, $2, $3, $4, $5)`,
        [planId, targetUserId, true, generationSource, JSON.stringify(finalPlan)]
      );
    } catch (dbErr) {
      console.error('[Database Error] Failed to persist plan:', dbErr);
      const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
      return res.status(500).json({
        error: 'Database persistence failed',
        details: isProd ? 'Please try again shortly.' : dbErr.message
      });
    }

    res.status(200).json({
      success: true,
      plan_id: planId,
      user_id: targetUserId,
      generation_source: generationSource,
      ai_quota_fallback: forceSolver,
      plan: finalPlan,
      days: finalPlan.days // Include top-level days array for direct spec compatibility
    });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/v1/plans/active
 * Persists user exercise swaps on their currently active plan.
 */
router.put('/plans/active', requireAuth, async (req, res, next) => {
  try {
    const plan = req.body?.plan;
    if (!plan || !Array.isArray(plan.days)) {
      return res.status(400).json({ error: 'Valid plan object with days array is required.' });
    }
    const updated = await query(
      `UPDATE plans SET structure_json = $1 WHERE user_id = $2 AND active = TRUE RETURNING id`,
      [JSON.stringify(plan), req.user.id]
    );

    if (updated.rows.length > 0) {
      return res.status(200).json({ success: true, plan_id: updated.rows[0].id });
    }

    const planId = crypto.randomUUID();
    await query(
      `INSERT INTO plans (id, user_id, active, generation_source, structure_json) VALUES ($1, $2, $3, $4, $5)`,
      [planId, req.user.id, true, 'solver', JSON.stringify(plan)]
    );

    res.status(200).json({ success: true, plan_id: planId });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/v1/workouts
 * Persists a completed workout log for the authenticated user (all weights stored in kg).
 */
router.post('/workouts', requireAuth, async (req, res, next) => {
  try {
    const {
      plan_id = null,
      day_label = 'Workout Session',
      completed_at = new Date().toISOString(),
      duration_seconds = 0,
      total_volume_kg = 0,
      sets_completed = 0,
      sets = []
    } = req.body || {};

    const id = crypto.randomUUID();
    const result = await query(
      `INSERT INTO workout_logs (id, user_id, plan_id, day_label, completed_at, duration_seconds, total_volume_kg, sets_completed, sets_json)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9) RETURNING *`,
      [
        id,
        req.user.id,
        plan_id,
        String(day_label).slice(0, 160),
        completed_at,
        Math.max(0, Math.round(Number(duration_seconds) || 0)),
        Math.max(0, Number(total_volume_kg) || 0),
        Math.max(0, Math.round(Number(sets_completed) || 0)),
        JSON.stringify(Array.isArray(sets) ? sets : [])
      ]
    );

    res.status(201).json({
      success: true,
      log: {
        ...result.rows[0],
        sets: Array.isArray(sets) ? sets : []
      }
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/v1/exercises
 * Returns the curated 50+ exercise library.
 */
router.get('/exercises', (req, res) => {
  const pattern = firstStr(req.query.pattern);
  const equipment = firstStr(req.query.equipment);
  const difficulty = firstStr(req.query.difficulty);
  const fatigue_cost = firstStr(req.query.fatigue_cost);
  let filtered = [...exercises];

  if (pattern) {
    filtered = filtered.filter(e => e.pattern.toLowerCase() === pattern.toLowerCase());
  }
  if (equipment) {
    filtered = filtered.filter(e => e.equipment.some(eq => eq.toLowerCase() === equipment.toLowerCase()));
  }
  if (difficulty) {
    filtered = filtered.filter(e => e.difficulty.toLowerCase() === difficulty.toLowerCase());
  }
  if (fatigue_cost) {
    filtered = filtered.filter(e => e.fatigue_cost.toLowerCase() === fatigue_cost.toLowerCase());
  }

  res.status(200).json({
    total: filtered.length,
    exercises: filtered
  });
});

/**
 * GET /api/v1/plans
 * Fetches saved plans strictly scoped to the authenticated user (prevents IDOR).
 */
router.get('/plans', requireAuth, async (req, res, next) => {
  try {
    const result = await query(
      'SELECT * FROM plans WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.status(200).json({
      total: result.rowCount || result.rows.length,
      plans: result.rows
    });
  } catch (err) {
    next(err);
  }
});

export default router;
