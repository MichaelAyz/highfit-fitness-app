/**
 * @file index.js
 * Database Connection & Query Layer.
 * Supports PostgreSQL via pg.Pool with automatic seamless fallback to persistent local storage
 * if PostgreSQL is unreachable.
 */

import pg from 'pg';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_DB_PATH = process.env.VERCEL
  ? '/tmp/highfit_local_db.json'
  : path.join(__dirname, 'local_db.json');

export const DEFAULT_USER_SETTINGS = Object.freeze({
  theme: 'light',
  weightUnit: 'kg',
  heightUnit: 'cm',
  soundEnabled: true
});

function loadLocalDb() {
  if (fs.existsSync(LOCAL_DB_PATH)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf8'));
      return {
        users: parsed.users || [],
        profiles: parsed.profiles || [],
        plans: parsed.plans || [],
        workout_logs: parsed.workout_logs || []
      };
    } catch (err) {
      console.warn('Local database parse failed, initializing empty store:', err.message);
    }
  }
  return { users: [], profiles: [], plans: [], workout_logs: [] };
}

function saveLocalDb(data) {
  try {
    fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to write local_db.json', err.message);
  }
}

let localStore = loadLocalDb();
let usePostgres = false;
let pgPool = null;
let schemaInitialized = false;

if (process.env.DATABASE_URL) {
  try {
    const isLocalPg =
      process.env.DATABASE_URL.includes('localhost') ||
      process.env.DATABASE_URL.includes('127.0.0.1');
    pgPool = new pg.Pool({
      connectionString: process.env.DATABASE_URL,
      connectionTimeoutMillis: 10000,
      ...(isLocalPg ? {} : { ssl: { rejectUnauthorized: false } })
    });
    usePostgres = null;
  } catch (e) {
    console.warn('[DB] PostgreSQL pool initialization skipped:', e.message);
    usePostgres = false;
  }
}

async function ensurePostgresSchema() {
  if (!pgPool || schemaInitialized) return;
  const statements = [
    `CREATE TABLE IF NOT EXISTS users (
      id VARCHAR(64) PRIMARY KEY,
      name VARCHAR(120) DEFAULT 'HighFit Member',
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) DEFAULT 'placeholder_hash',
      settings_json TEXT DEFAULT '{"theme":"light","weightUnit":"kg","heightUnit":"cm","soundEnabled":true}',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS name VARCHAR(120) DEFAULT 'HighFit Member'`,
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS settings_json TEXT DEFAULT '{"theme":"light","weightUnit":"kg","heightUnit":"cm","soundEnabled":true}'`,
    `CREATE TABLE IF NOT EXISTS profiles (
      user_id VARCHAR(64) PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
      assessment_version INTEGER DEFAULT 1,
      assessment_json TEXT,
      constraints_json TEXT,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `ALTER TABLE profiles ADD COLUMN IF NOT EXISTS assessment_version INTEGER DEFAULT 1`,
    `ALTER TABLE profiles ADD COLUMN IF NOT EXISTS assessment_json TEXT`,
    `ALTER TABLE profiles ADD COLUMN IF NOT EXISTS constraints_json TEXT`,
    `CREATE TABLE IF NOT EXISTS plans (
      id VARCHAR(64) PRIMARY KEY,
      user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
      active BOOLEAN DEFAULT TRUE,
      generation_source VARCHAR(16) DEFAULT 'solver',
      structure_json TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `ALTER TABLE plans ADD COLUMN IF NOT EXISTS generation_source VARCHAR(16) DEFAULT 'solver'`,
    `CREATE TABLE IF NOT EXISTS workout_logs (
      id VARCHAR(64) PRIMARY KEY,
      user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
      plan_id VARCHAR(64),
      day_label VARCHAR(160),
      completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      duration_seconds INTEGER DEFAULT 0,
      total_volume_kg NUMERIC DEFAULT 0,
      sets_completed INTEGER DEFAULT 0,
      sets_json TEXT DEFAULT '[]'
    )`
  ];
  for (const sql of statements) {
    await pgPool.query(sql);
  }
  schemaInitialized = true;
}

/**
 * Executes a query with parameters against PostgreSQL, or fallback local store.
 */
export async function query(text, params = []) {
  if (pgPool && usePostgres !== false) {
    try {
      await ensurePostgresSchema();
      const res = await pgPool.query(text, params);
      usePostgres = true;
      return res;
    } catch (err) {
      const isConnErr =
        err.code === 'ECONNREFUSED' ||
        err.code === 'ENOTFOUND' ||
        err.code === 'ETIMEDOUT' ||
        err.message?.includes('connect');
      if (isConnErr) {
        console.warn('[DB] PostgreSQL unavailable. Operating in persistent local storage mode.');
        usePostgres = false;
      } else {
        throw err;
      }
    }
  }

  // Local Storage Fallback Engine
  const trimmed = text.trim();

  if (/^(CREATE|ALTER)\s+TABLE/i.test(trimmed)) {
    return { rows: [], rowCount: 0 };
  }

  // INSERT INTO users
  if (/^INSERT INTO users/i.test(trimmed)) {
    const hasNameCol = /\(\s*id\s*,\s*name\s*,\s*email/i.test(trimmed);
    const id = params[0] || crypto.randomUUID();
    const name = hasNameCol ? (params[1] || 'HighFit Member') : 'HighFit Member';
    const email = (hasNameCol ? params[2] : params[1])?.toLowerCase();
    const password_hash = (hasNameCol ? params[3] : params[2]) || 'placeholder_hash';
    const settings_json = hasNameCol
      ? (typeof params[4] === 'object' ? JSON.stringify(params[4]) : (params[4] || JSON.stringify(DEFAULT_USER_SETTINGS)))
      : JSON.stringify(DEFAULT_USER_SETTINGS);

    const existing = localStore.users.find(
      u => u.id === id || (email && u.email?.toLowerCase() === email)
    );
    if (!existing) {
      const newUser = {
        id,
        name,
        email,
        password_hash,
        settings_json,
        created_at: new Date().toISOString()
      };
      localStore.users.push(newUser);
      saveLocalDb(localStore);
      return { rows: [newUser], rowCount: 1 };
    }
    return { rows: [existing], rowCount: 0 };
  }

  // UPDATE users SET settings_json = $1 WHERE id = $2
  if (/^UPDATE users SET settings_json/i.test(trimmed)) {
    const user = localStore.users.find(u => u.id === params[1]);
    if (!user) return { rows: [], rowCount: 0 };
    user.settings_json = typeof params[0] === 'object' ? JSON.stringify(params[0]) : params[0];
    saveLocalDb(localStore);
    return { rows: [user], rowCount: 1 };
  }

  // SELECT ... FROM users
  if (/FROM users/i.test(trimmed)) {
    let rows = localStore.users;
    if (/WHERE\s+LOWER\(email\)\s*=\s*LOWER\(\$1\)/i.test(trimmed)) {
      const target = String(params[0] || '').toLowerCase();
      rows = rows.filter(u => String(u.email || '').toLowerCase() === target);
    } else if (/WHERE\s+id\s*=\s*\$1/i.test(trimmed)) {
      rows = rows.filter(u => u.id === params[0]);
    }
    return { rows, rowCount: rows.length };
  }

  // UPSERT profiles
  if (/^INSERT INTO profiles/i.test(trimmed)) {
    const [user_id, assessment_version, assessment_json, constraints_json] = params;
    const now = new Date().toISOString();
    const record = {
      user_id,
      assessment_version: assessment_version || 1,
      assessment_json: typeof assessment_json === 'object' ? JSON.stringify(assessment_json) : assessment_json,
      constraints_json: typeof constraints_json === 'object' ? JSON.stringify(constraints_json) : constraints_json,
      updated_at: now
    };
    const idx = localStore.profiles.findIndex(p => p.user_id === user_id);
    if (idx >= 0) {
      localStore.profiles[idx] = record;
    } else {
      localStore.profiles.push(record);
    }
    saveLocalDb(localStore);
    return { rows: [record], rowCount: 1 };
  }

  // SELECT ... FROM profiles
  if (/FROM profiles/i.test(trimmed)) {
    let rows = localStore.profiles;
    if (/WHERE\s+user_id\s*=\s*\$1/i.test(trimmed)) {
      rows = rows.filter(p => p.user_id === params[0]);
    }
    return { rows, rowCount: rows.length };
  }

  // UPDATE plans SET structure_json = $1 WHERE user_id = $2 AND active = TRUE
  if (/^UPDATE plans SET structure_json\s*=\s*\$1/i.test(trimmed)) {
    const structure_json = typeof params[0] === 'object' ? JSON.stringify(params[0]) : params[0];
    const user_id = params[1];
    const updated = [];
    for (const p of localStore.plans) {
      if (p.user_id === user_id && p.active) {
        p.structure_json = structure_json;
        updated.push({ id: p.id });
      }
    }
    if (updated.length > 0) saveLocalDb(localStore);
    return { rows: updated, rowCount: updated.length };
  }

  // UPDATE plans SET active = FALSE WHERE user_id = $1
  if (/^UPDATE plans SET active\s*=\s*FALSE/i.test(trimmed)) {
    let changed = 0;
    for (const p of localStore.plans) {
      if (p.user_id === params[0] && p.active) {
        p.active = false;
        changed++;
      }
    }
    if (changed > 0) saveLocalDb(localStore);
    return { rows: [], rowCount: changed };
  }

  // INSERT INTO plans (supports 4-param legacy and 5-param with generation_source)
  if (/^INSERT INTO plans/i.test(trimmed)) {
    const hasSource = /generation_source/i.test(trimmed);
    const id = params[0] || crypto.randomUUID();
    const user_id = params[1];
    const active = params[2] !== undefined ? params[2] : true;
    const generation_source = hasSource ? (params[3] || 'solver') : 'solver';
    const rawStructure = hasSource ? params[4] : params[3];
    const structure_json = typeof rawStructure === 'object' ? JSON.stringify(rawStructure) : rawStructure;
    const newPlan = {
      id,
      user_id,
      active,
      generation_source,
      structure_json,
      created_at: new Date().toISOString()
    };
    localStore.plans.push(newPlan);
    saveLocalDb(localStore);
    return { rows: [newPlan], rowCount: 1 };
  }

  // SELECT ... FROM plans
  if (/FROM plans/i.test(trimmed)) {
    let rows = localStore.plans;
    if (/WHERE\s+user_id\s*=\s*\$1/i.test(trimmed) && params[0]) {
      rows = rows.filter(p => p.user_id === params[0]);
    }
    if (/generation_source\s*=\s*'ai'/i.test(trimmed)) {
      rows = rows.filter(p => p.generation_source === 'ai');
    }
    const createdParamMatch = trimmed.match(/created_at\s*>=\s*\$(\d+)/i);
    if (createdParamMatch) {
      const sinceIso = params[Number(createdParamMatch[1]) - 1];
      if (sinceIso) {
        rows = rows.filter(p => (p.created_at || '') >= sinceIso);
      }
    }
    if (/AND\s+active\s*=\s*TRUE/i.test(trimmed)) {
      rows = rows.filter(p => p.active === true);
    }
    if (/COUNT\(\*\)/i.test(trimmed)) {
      return { rows: [{ count: String(rows.length) }], rowCount: 1 };
    }
    const sorted = [...rows].sort((a, b) => (b.created_at || '').localeCompare(a.created_at || ''));
    if (/LIMIT\s+1/i.test(trimmed)) {
      const sliced = sorted.slice(0, 1);
      return { rows: sliced, rowCount: sliced.length };
    }
    return { rows: sorted, rowCount: sorted.length };
  }

  // INSERT INTO workout_logs
  if (/^INSERT INTO workout_logs/i.test(trimmed)) {
    const [id, user_id, plan_id, day_label, completed_at, duration_seconds, total_volume_kg, sets_completed, sets_json] = params;
    const log = {
      id: id || crypto.randomUUID(),
      user_id,
      plan_id: plan_id || null,
      day_label: day_label || 'Workout Session',
      completed_at: completed_at || new Date().toISOString(),
      duration_seconds: Number(duration_seconds) || 0,
      total_volume_kg: Number(total_volume_kg) || 0,
      sets_completed: Number(sets_completed) || 0,
      sets_json: typeof sets_json === 'object' ? JSON.stringify(sets_json) : (sets_json || '[]')
    };
    localStore.workout_logs.push(log);
    saveLocalDb(localStore);
    return { rows: [log], rowCount: 1 };
  }

  // SELECT ... FROM workout_logs
  if (/FROM workout_logs/i.test(trimmed)) {
    let rows = localStore.workout_logs;
    if (/WHERE\s+user_id\s*=\s*\$1/i.test(trimmed) && params[0]) {
      rows = rows.filter(l => l.user_id === params[0]);
    }
    const sorted = [...rows].sort((a, b) => (b.completed_at || '').localeCompare(a.completed_at || ''));
    return { rows: sorted, rowCount: sorted.length };
  }

  return { rows: [], rowCount: 0 };
}

export const pool = {
  query,
  on: (event, handler) => {
    if (pgPool) pgPool.on(event, handler);
  },
  end: async () => {
    if (pgPool) await pgPool.end();
  }
};

export default { query, pool, DEFAULT_USER_SETTINGS };
