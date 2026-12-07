/**
 * @file service.js
 * AI Plan Generation Service.
 * Supports live Gemini LLM with strict JSON mode + robust offline deterministic fallback.
 */

import { buildSystemPrompt } from './prompts.js';
import { FOCUS_GOALS } from '../engine/types.js';

const FOCUS_LABEL_MAP = Object.fromEntries(FOCUS_GOALS.map((f) => [f.id, f.label]));

/**
 * Intelligent deterministic fallback selector when LLM is unavailable or SKIP_AI=true.
 * Automatically blends bodyweight staples alongside weighted lifts and honors specialized focus goals.
 */
export function generateDeterministicPlan(simulationResult) {
  const recovery = simulationResult.user_summary?.lifestyle_scores?.recovery_capacity ?? 70;
  const goal = simulationResult.user_summary?.goal ?? 'MuscleGain';
  const timeConstraint = simulationResult.user_summary?.lifestyle_scores?.time_constraint ?? 'Open';
  const focusAreas = simulationResult.user_summary?.focus_areas || [];

  const days = simulationResult.days.map((dayObj) => {
    const usedIdsThisDay = new Set();
    let hasBodyweightToday = false;

    const slots = dayObj.slots.map((slotObj) => {
      const options = slotObj.valid_options;
      if (!options || options.length === 0) {
        throw new Error(`Slot has zero valid options for pattern ${slotObj.pattern}`);
      }

      // Avoid repeating the exact same exercise twice on the same day when alternatives exist
      const freshOptions = options.filter((o) => !usedIdsThisDay.has(o.id));
      const pool = freshOptions.length > 0 ? freshOptions : options;

      // 1. If this is a dedicated Focus slot (or matches user's chosen focus), narrow to focus-tagged options
      const targetFocus = slotObj.focus_target;
      const focusPool = targetFocus
        ? pool.filter((o) => (o.focus_tags || []).includes(targetFocus))
        : (focusAreas.length > 0
            ? pool.filter((o) => (o.focus_tags || []).some((t) => focusAreas.includes(t)))
            : []);
      const candidatePool = focusPool.length > 0 ? focusPool : pool;

      // 2. Automatically blend bodyweight calisthenics into Secondary / Accessory / Conditioning slots
      let selected = candidatePool[0];
      const isSecondaryOrAccessory = slotObj.priority !== 'Primary';
      const bwOption = candidatePool.find((o) => (o.equipment || []).includes('Bodyweight'));

      if (isSecondaryOrAccessory && !hasBodyweightToday && bwOption) {
        selected = bwOption;
      } else if (recovery < 50) {
        const lowFatigue = candidatePool.find(o => o.fatigue_cost === 'Low') || candidatePool.find(o => o.fatigue_cost === 'Medium');
        if (lowFatigue) selected = lowFatigue;
      } else {
        const staple = candidatePool.find(o => o.difficulty === 'Intermediate') || candidatePool[0];
        if (staple) selected = staple;
      }

      usedIdsThisDay.add(selected.id);
      if ((selected.equipment || []).includes('Bodyweight')) {
        hasBodyweightToday = true;
      }

      // Generate plain-English trainer rationale
      const muscles = selected.muscles_primary?.join(' & ') || 'target muscles';
      let reason = `Selected ${selected.name} to target ${muscles}.`;
      if (targetFocus && FOCUS_LABEL_MAP[targetFocus]) {
        reason = `Added for your ${FOCUS_LABEL_MAP[targetFocus]} focus — targets ${muscles} safely within your setup.`;
      } else if (timeConstraint === 'Severe') {
        reason += ` High-efficiency movement for your compact session.`;
      } else if (recovery < 50) {
        reason += ` Keeps joint and nervous-system fatigue manageable while you recover.`;
      } else if ((selected.equipment || []).includes('Bodyweight') && dayObj.equipment_context?.location === 'gym') {
        reason += ` Great bodyweight staple blended in for functional strength and joint health.`;
      } else {
        reason += ` Fits your ${goal === 'FatLoss' ? 'fat-loss' : 'muscle-building'} plan with steady progression.`;
      }

      return {
        pattern: slotObj.pattern,
        priority: slotObj.priority,
        focus_target: slotObj.focus_target || null,
        selected_exercise_id: selected.id,
        selected_exercise_name: selected.name,
        equipment: selected.equipment,
        images: selected.images || [],
        form_cues: selected.form_cues || [],
        prescription: slotObj.prescription,
        reason
      };
    });

    return {
      day: dayObj.day,
      equipment_context: dayObj.equipment_context || null,
      slots
    };
  });

  return { days };
}

function sanitizeReason(reason, exercise, recoveryCapacity) {
  if (typeof reason === 'string' && reason.trim().length > 0) {
    return reason.trim().slice(0, 280);
  }
  const muscles = exercise.muscles_primary?.join(', ') || 'target muscles';
  return `Selected to target ${muscles} safely at ${recoveryCapacity}% recovery capacity.`;
}

/**
 * Validates AI or fallback plan structure and checks that selected exercises exist in slot options.
 */
export function validatePlanResponse(planJson, simulationResult) {
  if (!planJson || typeof planJson !== 'object' || !Array.isArray(planJson.days)) {
    throw new Error('Plan response must contain a "days" array');
  }

  if (planJson.days.length !== simulationResult.days.length) {
    throw new Error(`Plan day count (${planJson.days.length}) does not match expected (${simulationResult.days.length})`);
  }

  const recovery = simulationResult.user_summary?.lifestyle_scores?.recovery_capacity ?? 70;

  for (let d = 0; d < simulationResult.days.length; d++) {
    const expectedDay = simulationResult.days[d];
    const actualDay = planJson.days[d];

    if (!actualDay || !Array.isArray(actualDay.slots)) {
      throw new Error(`Day ${d + 1} is missing slots array`);
    }

    if (actualDay.slots.length !== expectedDay.slots.length) {
      throw new Error(`Slot count mismatch on ${expectedDay.day}`);
    }

    actualDay.day = expectedDay.day;
    if (expectedDay.equipment_context) {
      actualDay.equipment_context = expectedDay.equipment_context;
    }

    for (let s = 0; s < expectedDay.slots.length; s++) {
      const expectedSlot = expectedDay.slots[s];
      const actualSlot = actualDay.slots[s];

      if (!actualSlot || typeof actualSlot.selected_exercise_id !== 'string' || !actualSlot.selected_exercise_id) {
        throw new Error(`Missing selected_exercise_id for slot ${s + 1} on ${expectedDay.day}`);
      }

      const found = expectedSlot.valid_options.find(
        opt => opt.id === actualSlot.selected_exercise_id
      );

      if (!found) {
        throw new Error(
          `Constraint Violation: Exercise '${actualSlot.selected_exercise_id}' is not in valid_options for ${expectedSlot.pattern}`
        );
      }

      // Enforce canonical slot metadata & safe string rationale
      actualSlot.pattern = expectedSlot.pattern;
      actualSlot.priority = expectedSlot.priority;
      actualSlot.focus_target = expectedSlot.focus_target || null;
      actualSlot.selected_exercise_name = found.name;
      actualSlot.equipment = found.equipment;
      actualSlot.images = found.images || [];
      actualSlot.form_cues = found.form_cues || [];
      actualSlot.prescription = expectedSlot.prescription;
      actualSlot.reason = sanitizeReason(actualSlot.reason, found, recovery);
    }
  }

  return true;
}

const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';

/**
 * Calls the Google Gemini API with strict JSON schema enforcement and an AbortController timeout.
 * Model selection is strictly server-side via process.env.GEMINI_MODEL.
 */
async function callGeminiApi(prompt, apiKey, timeoutMs = 12000) {
  const model = (process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL).trim();
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error('Gemini API request timed out')), timeoutMs);

  const payload = {
    contents: [
      {
        parts: [{ text: prompt }]
      }
    ],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.2
    }
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey
      },
      signal: controller.signal,
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errText = await response.text();
      const err = new Error(`Gemini API error (${response.status}): ${errText}`);
      err.status = response.status;
      throw err;
    }

    const data = await response.json();
    const textContent = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!textContent) {
      throw new Error('Gemini API returned empty response');
    }

    const cleaned = textContent.replace(/^```(?:json)?\s*|\s*```$/gi, '').trim();
    return JSON.parse(cleaned);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Main AI Service Entry: Generates the finalized workout plan.
 * 
 * @param {Object} simulationResult - Output from assembleSimulation
 * @returns {Promise<Object>} Finalized plan JSON matching required schema + generation_source ('ai' | 'solver')
 */
export async function generateFinalPlan(simulationResult, options = {}) {
  const { forceSolver = false, fallbackReason = null } = options;
  const apiKey = process.env.GEMINI_API_KEY;
  const skipAi = forceSolver || process.env.SKIP_AI === 'true' || !apiKey || apiKey === 'your_key_here' || apiKey === 'paste_your_gemini_api_key_here';

  if (skipAi) {
    if (fallbackReason) {
      console.info(`[AI Service] ${fallbackReason} — serving deterministic solver.`);
    }
    const fallbackPlan = generateDeterministicPlan(simulationResult);
    validatePlanResponse(fallbackPlan, simulationResult);
    fallbackPlan.generation_source = 'solver';
    return fallbackPlan;
  }

  const prompt = buildSystemPrompt(simulationResult);

  // Attempt API call with a brief delay on transient errors
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const rawPlan = await callGeminiApi(prompt, apiKey);
      validatePlanResponse(rawPlan, simulationResult);
      rawPlan.generation_source = 'ai';
      return rawPlan;
    } catch (err) {
      const isAuthErr = err.status === 401 || err.status === 403;
      if (isAuthErr || attempt === 2) {
        // Fallback to deterministic plan rather than crashing the user workflow
        console.warn(`[AI Service] Gemini call failed (${err.message}). Falling back to deterministic solver.`);
        const fallback = generateDeterministicPlan(simulationResult);
        validatePlanResponse(fallback, simulationResult);
        fallback.generation_source = 'solver';
        return fallback;
      }
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
}
