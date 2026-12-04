-- Database Schema for HighFit AI Fitness Application
-- Compatible with PostgreSQL (with automatic local JSON fallback in src/db/index.js)

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(120) DEFAULT 'HighFit Member',
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) DEFAULT 'placeholder_hash',
  settings_json TEXT DEFAULT '{"theme":"light","weightUnit":"kg","heightUnit":"cm","soundEnabled":true}',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS profiles (
  user_id VARCHAR(64) PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  assessment_version INTEGER DEFAULT 1,
  assessment_json TEXT,
  constraints_json TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS plans (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
  active BOOLEAN DEFAULT TRUE,
  generation_source VARCHAR(16) DEFAULT 'solver',
  structure_json TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS workout_logs (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) REFERENCES users(id) ON DELETE CASCADE,
  plan_id VARCHAR(64),
  day_label VARCHAR(160),
  completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  duration_seconds INTEGER DEFAULT 0,
  total_volume_kg NUMERIC DEFAULT 0,
  sets_completed INTEGER DEFAULT 0,
  sets_json TEXT DEFAULT '[]'
);
