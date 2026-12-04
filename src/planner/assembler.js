/**
 * @file assembler.js
 * Deterministic Slot-Based Workout Assembler.
 * Matches structural template slots against the curated exercise database with per-day equipment context.
 */

import { exercises } from '../data/exercises.js';
import { TEMPLATES } from './templates.js';
import { getSlotPrescription } from '../engine/prescriptions.js';
import {
  TIME_CONSTRAINT,
  TRAINING_LOCATION,
  GYM_EQUIPMENT_DEFAULTS,
  HOME_EQUIPMENT_DEFAULTS,
  SLEEP_TIERS,
  INJURY_OPTIONS
} from '../engine/types.js';

/**
 * Selects an appropriate training template based on strategy frequency cap and time constraints.
 */
export function selectTemplate(trainingStrategy, timeConstraint) {
  if (timeConstraint === TIME_CONSTRAINT.SEVERE) {
    return TEMPLATES.TIME_CRUNCH_2_3;
  }

  const cap = trainingStrategy.frequency_cap;
  if (cap <= 3) {
    return TEMPLATES.FULL_BODY_3;
  } else if (cap === 4) {
    return TEMPLATES.UPPER_LOWER_4;
  } else {
    return TEMPLATES.PUSH_PULL_LEGS_5;
  }
}

/**
 * Builds the equipment context for a specific training day (supports Gym, Home, and Mixed schedules).
 */
export function buildDayEquipmentContext(userInput, dayIndex, totalDays) {
  const locationMode = userInput.trainingLocation || null;
  const fallbackEquip = userInput.equipment_access || (userInput.equipment ? [userInput.equipment] : null);

  if (locationMode === TRAINING_LOCATION.MIXED) {
    const requestedGymDays = Number(userInput.gymDaysPerWeek);
    const gymDays = Number.isFinite(requestedGymDays)
      ? Math.max(1, Math.min(totalDays, requestedGymDays))
      : Math.max(1, Math.ceil(totalDays / 2));

    if (dayIndex < gymDays) {
      const gymEquip = Array.isArray(userInput.gymEquipment) && userInput.gymEquipment.length > 0
        ? userInput.gymEquipment
        : [...GYM_EQUIPMENT_DEFAULTS];
      return { location: 'gym', allowed_equipment: gymEquip };
    }
    const homeEquip = Array.isArray(userInput.homeEquipment) && userInput.homeEquipment.length > 0
      ? userInput.homeEquipment
      : [...HOME_EQUIPMENT_DEFAULTS];
    return { location: 'home', allowed_equipment: homeEquip };
  }

  if (locationMode === TRAINING_LOCATION.HOME) {
    const homeEquip = Array.isArray(userInput.homeEquipment) && userInput.homeEquipment.length > 0
      ? userInput.homeEquipment
      : (Array.isArray(fallbackEquip) && fallbackEquip.length > 0 ? fallbackEquip : ['Bodyweight']);
    return { location: 'home', allowed_equipment: homeEquip };
  }

  if (locationMode === TRAINING_LOCATION.GYM) {
    const gymEquip = Array.isArray(userInput.gymEquipment) && userInput.gymEquipment.length > 0
      ? userInput.gymEquipment
      : (Array.isArray(fallbackEquip) && fallbackEquip.length > 0 ? fallbackEquip : [...GYM_EQUIPMENT_DEFAULTS]);
    return { location: 'gym', allowed_equipment: gymEquip };
  }

  // Legacy v1 input compatibility (no trainingLocation specified)
  const inferredLocation =
    Array.isArray(fallbackEquip) &&
    fallbackEquip.length > 0 &&
    !fallbackEquip.some((eq) => ['Barbell', 'Machine', 'Cable'].includes(eq))
      ? 'home'
      : 'gym';

  return {
    location: inferredLocation,
    allowed_equipment: fallbackEquip
  };
}

/**
 * Filters the curated exercise database for a specific slot based on user profile constraints.
 * 
 * Filter hierarchy:
 * 1. Pattern matching (exact match)
 * 2. Equipment accessibility (per-day context)
 * 3. Injury exclusions (strict)
 * 4. Fatigue budget compatibility
 */
export function getValidOptionsForSlot(slot, userEquipment, userInjuries = [], fatigueBudget = 'Med') {
  // 1. Must match slot movement pattern
  let matches = exercises.filter(ex => ex.pattern === slot.pattern);

  // 2. Equipment access filtering (if specified)
  if (userEquipment && Array.isArray(userEquipment) && userEquipment.length > 0) {
    const equipFiltered = matches.filter(ex =>
      ex.equipment.some(eq => userEquipment.includes(eq))
    );
    if (equipFiltered.length > 0) {
      matches = equipFiltered;
    }
  }

  // 3. Injury exclusions (strict)
  if (userInjuries && Array.isArray(userInjuries) && userInjuries.length > 0) {
    matches = matches.filter(ex =>
      !ex.injury_conflict.some(injury => userInjuries.includes(injury))
    );
  }

  // 4. Fatigue budget filtering
  if (fatigueBudget === 'Low') {
    const lowFatigueMatches = matches.filter(ex => ex.fatigue_cost !== 'High');
    if (lowFatigueMatches.length > 0) {
      matches = lowFatigueMatches;
    }
  }

  // Safeguard: If ultra-strict constraints left 0 matches, fallback to pattern matches without injury conflicts
  if (matches.length === 0) {
    matches = exercises.filter(ex =>
      ex.pattern === slot.pattern &&
      !ex.injury_conflict.some(injury => userInjuries.includes(injury))
    );
  }

  // Final safeguard to prevent broken slot
  if (matches.length === 0) {
    matches = exercises.filter(ex => ex.pattern === slot.pattern);
  }

  return matches.map(ex => ({
    id: ex.id,
    name: ex.name,
    pattern: ex.pattern,
    equipment: ex.equipment,
    difficulty: ex.difficulty,
    fatigue_cost: ex.fatigue_cost,
    muscles_primary: ex.muscles_primary,
    images: ex.images || [],
    form_cues: ex.form_cues || []
  }));
}

function buildPlainEnglishSummary(userInput, userConstraints, template, days) {
  const { lifestyle_scores, training_strategy, nutrition } = userConstraints;
  const sleepTier = SLEEP_TIERS[userInput.sleepQuality] || SLEEP_TIERS.Med;
  const injuries = userInput.injuries || userInput.injury_flags || [];

  const injuryLabelMap = Object.fromEntries(INJURY_OPTIONS.map((i) => [i.id, i.label]));
  const protectedLabels = injuries.map((id) => injuryLabelMap[id] || id);

  const gymCount = days.filter((d) => d.equipment_context?.location === 'gym').length;
  const homeCount = days.filter((d) => d.equipment_context?.location === 'home').length;

  let locationSummary = `${gymCount} Gym day${gymCount === 1 ? '' : 's'} per week`;
  if (gymCount > 0 && homeCount > 0) {
    locationSummary = `Mixed schedule: ${gymCount} Gym day${gymCount === 1 ? '' : 's'} + ${homeCount} Home day${homeCount === 1 ? '' : 's'}`;
  } else if (homeCount > 0 && gymCount === 0) {
    locationSummary = `Home workouts (${homeCount} day${homeCount === 1 ? '' : 's'}/week using your home gear)`;
  }

  const reasons = [];
  if (lifestyle_scores.time_constraint === TIME_CONSTRAINT.SEVERE) {
    reasons.push(`Because your sessions are under 45 minutes (${userInput.timeAvailable} min), we picked compact, high-impact exercises with no filler.`);
  }
  if (training_strategy.frequency_cap < userInput.daysAvailable) {
    reasons.push(`With ${sleepTier.label.toLowerCase()} sleep and your current stress level, we capped training at ${training_strategy.frequency_cap} days/week so you recover properly and keep progressing.`);
  } else {
    reasons.push(`Your ${sleepTier.label.toLowerCase()} sleep and recovery level (${lifestyle_scores.recovery_capacity}%) comfortably support ${training_strategy.frequency_cap} focused training days per week.`);
  }

  const nutritionSummary = userInput.goal === 'FatLoss'
    ? `Aim for ~${nutrition.target_calories.toLocaleString()} kcal/day (a steady fat-loss target that stays safely above your ${nutrition.bmr.toLocaleString()} kcal base rate) with ${nutrition.protein_target}g of protein to protect muscle.`
    : `Aim for ~${nutrition.target_calories.toLocaleString()} kcal/day (a controlled +250 kcal surplus) with ${nutrition.protein_target}g of protein to fuel steady muscle growth.`;

  const safetySummary = protectedLabels.length > 0
    ? `Automatically avoiding high-strain exercises for: ${protectedLabels.join(', ')}.`
    : 'No joint restrictions selected — full safe movement library available.';

  return {
    split_name: template.name,
    sleep_label: sleepTier.label,
    why_split: reasons.join(' '),
    location_summary: locationSummary,
    nutrition_summary: nutritionSummary,
    safety_summary: safetySummary,
    day_previews: days.map((d) => ({
      day: d.day,
      location: d.equipment_context?.location || 'gym',
      slot_count: d.slots.length
    }))
  };
}

/**
 * Assembles the full simulation structure for review and downstream AI selection.
 * 
 * @param {Object} userInput - Raw input or profile (equipment_access, trainingLocation, injuries, goal)
 * @param {Object} userConstraints - Output of generateUserConstraints (nutrition, lifestyle_scores, training_strategy)
 * @returns {Object} Simulation result with days, per-day equipment_context, slots, valid_options, and plain-English summary
 */
export function assembleSimulation(userInput, userConstraints) {
  const { training_strategy, lifestyle_scores, nutrition } = userConstraints;
  const template = selectTemplate(training_strategy, lifestyle_scores.time_constraint);
  const injuries = userInput.injuries || userInput.injury_flags || [];

  const selectedDays = template.days.slice(0, training_strategy.frequency_cap);
  const totalDays = selectedDays.length;

  const days = selectedDays.map((dayConfig, dayIndex) => {
    const equipmentContext = buildDayEquipmentContext(userInput, dayIndex, totalDays);

    const slots = dayConfig.slots.map(slotConfig => {
      const validOptions = getValidOptionsForSlot(
        slotConfig,
        equipmentContext.allowed_equipment,
        injuries,
        training_strategy.fatigue_budget
      );

      const prescription = getSlotPrescription(
        slotConfig.priority,
        training_strategy.volume_tier,
        training_strategy.intensity_tier,
        userInput.goal
      );

      return {
        priority: slotConfig.priority,
        pattern: slotConfig.pattern,
        fatigue_budget: slotConfig.fatigueBudget,
        prescription,
        valid_options: validOptions
      };
    });

    return {
      day: dayConfig.day,
      equipment_context: equipmentContext,
      slots
    };
  });

  const summary = buildPlainEnglishSummary(userInput, userConstraints, template, days);

  return {
    user_summary: {
      goal: userInput.goal,
      nutrition,
      lifestyle_scores,
      training_strategy
    },
    template: {
      id: template.id,
      name: template.name,
      days_per_week: training_strategy.frequency_cap,
      tradeoffs: template.tradeoffs
    },
    summary,
    days
  };
}
