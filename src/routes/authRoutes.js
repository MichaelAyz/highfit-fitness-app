/**
 * @file authRoutes.js
 * Authentication (signup, login, logout, session hydration) and per-user settings endpoints.
 */

import { Router } from 'express';
import crypto from 'crypto';
import { query, DEFAULT_USER_SETTINGS } from '../db/index.js';
import {
  hashPassword,
  verifyPassword,
  setSessionCookie,
  clearSessionCookie,
  requireAuth
} from '../auth/index.js';
import { createIpRateLimiter } from '../middleware/rateLimit.js';

const router = Router();
const authBurstLimiter = createIpRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 15,
  message: 'Too many signup or login attempts from this device. Please wait 15 minutes and try again.'
});

function safeJsonParse(raw, fallback) {
  if (!raw) return fallback;
  if (typeof raw === 'object') return raw;
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function sanitizeSettings(rawSettings = {}) {
  const merged = { ...DEFAULT_USER_SETTINGS, ...(rawSettings || {}) };
  return {
    theme: merged.theme === 'dark' ? 'dark' : 'light',
    weightUnit: merged.weightUnit === 'lbs' ? 'lbs' : 'kg',
    heightUnit: merged.heightUnit === 'ft' ? 'ft' : 'cm',
    soundEnabled: merged.soundEnabled !== false
  };
}

async function hydrateUserAccount(userRow) {
  const settings = sanitizeSettings(safeJsonParse(userRow.settings_json, DEFAULT_USER_SETTINGS));

  const [profileRes, planRes, logsRes] = await Promise.all([
    query('SELECT * FROM profiles WHERE user_id = $1', [userRow.id]),
    query('SELECT * FROM plans WHERE user_id = $1 AND active = TRUE ORDER BY created_at DESC LIMIT 1', [userRow.id]),
    query('SELECT * FROM workout_logs WHERE user_id = $1 ORDER BY completed_at DESC', [userRow.id])
  ]);

  const profileRow = profileRes.rows[0] || null;
  const planRow = planRes.rows[0] || null;

  return {
    user: {
      id: userRow.id,
      name: userRow.name || 'HighFit Member',
      email: userRow.email
    },
    settings,
    profile: profileRow
      ? {
          assessment_version: profileRow.assessment_version || 1,
          assessment: safeJsonParse(profileRow.assessment_json, null),
          constraints: safeJsonParse(profileRow.constraints_json, null),
          updated_at: profileRow.updated_at
        }
      : null,
    activePlan: planRow
      ? {
          id: planRow.id,
          generation_source: planRow.generation_source || 'solver',
          created_at: planRow.created_at,
          ...safeJsonParse(planRow.structure_json, { days: [] })
        }
      : null,
    workoutLogs: logsRes.rows.map((row) => ({
      id: row.id,
      plan_id: row.plan_id,
      day_label: row.day_label,
      completed_at: row.completed_at,
      duration_seconds: Number(row.duration_seconds) || 0,
      total_volume_kg: Number(row.total_volume_kg) || 0,
      sets_completed: Number(row.sets_completed) || 0,
      sets: safeJsonParse(row.sets_json, [])
    }))
  };
}

/**
 * POST /api/v1/auth/signup
 */
router.post('/auth/signup', authBurstLimiter, async (req, res, next) => {
  try {
    const name = String(req.body?.name || '').trim();
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!name || name.length < 2) {
      return res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters.' });
    }

    const existing = await query('SELECT * FROM users WHERE LOWER(email) = LOWER($1)', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'An account with this email already exists. Please log in.' });
    }

    const userId = crypto.randomUUID();
    const passwordHash = hashPassword(password);
    const settings = sanitizeSettings(req.body?.settings);

    const inserted = await query(
      `INSERT INTO users (id, name, email, password_hash, settings_json) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [userId, name.slice(0, 120), email, passwordHash, JSON.stringify(settings)]
    );

    const userRow = inserted.rows[0] || { id: userId, name, email, settings_json: JSON.stringify(settings) };
    setSessionCookie(res, userRow);

    res.status(201).json({
      user: { id: userRow.id, name: userRow.name, email: userRow.email },
      settings
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/v1/auth/login
 */
router.post('/auth/login', authBurstLimiter, async (req, res, next) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase();
    const password = String(req.body?.password || '');

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const result = await query('SELECT * FROM users WHERE LOWER(email) = LOWER($1)', [email]);
    const userRow = result.rows[0];
    if (!userRow || !verifyPassword(password, userRow.password_hash)) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    setSessionCookie(res, userRow);
    const hydrated = await hydrateUserAccount(userRow);
    res.status(200).json(hydrated);
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/v1/auth/logout
 */
router.post('/auth/logout', (req, res) => {
  clearSessionCookie(res);
  res.status(200).json({ success: true });
});

/**
 * GET /api/v1/auth/me
 */
router.get('/auth/me', requireAuth, async (req, res, next) => {
  try {
    const result = await query('SELECT * FROM users WHERE id = $1', [req.user.id]);
    const userRow = result.rows[0];
    if (!userRow) {
      clearSessionCookie(res);
      return res.status(401).json({ error: 'Session expired. Please log in again.' });
    }
    const hydrated = await hydrateUserAccount(userRow);
    res.status(200).json(hydrated);
  } catch (err) {
    next(err);
  }
});

/**
 * PATCH /api/v1/settings
 */
router.patch('/settings', requireAuth, async (req, res, next) => {
  try {
    const userRes = await query('SELECT * FROM users WHERE id = $1', [req.user.id]);
    const userRow = userRes.rows[0];
    if (!userRow) {
      return res.status(404).json({ error: 'User not found' });
    }

    const current = safeJsonParse(userRow.settings_json, DEFAULT_USER_SETTINGS);
    const nextSettings = sanitizeSettings({ ...current, ...(req.body || {}) });

    await query('UPDATE users SET settings_json = $1 WHERE id = $2', [
      JSON.stringify(nextSettings),
      req.user.id
    ]);

    res.status(200).json({ settings: nextSettings });
  } catch (err) {
    next(err);
  }
});

export default router;
