/**
 * @file app.js
 * Express Application configuration with CORS, JSON body parser, routes, and global error handling.
 */

import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import fitnessRoutes from './routes/fitnessRoutes.js';

const app = express();
app.set('trust proxy', 1);

// CORS: restrict to ALLOWED_ORIGINS when configured; permissive for local dev when unset
const allowedOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

if (process.env.VERCEL_URL) {
  allowedOrigins.push(`https://${process.env.VERCEL_URL}`);
}
if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
  allowedOrigins.push(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
}

app.use(cors({
  credentials: true,
  origin(origin, callback) {
    if (!origin || allowedOrigins.length === 0 || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error(`Origin not allowed by CORS: ${origin}`));
  }
}));
app.use(express.json());

// Health Check
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api/v1', authRoutes);
app.use('/api/v1', fitnessRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Application Error]:', err.message || err);

  const status = err.status || 500;
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const safeMessage =
    isProd && status >= 500
      ? 'An unexpected internal server error occurred'
      : err.message || 'An unexpected internal server error occurred';

  res.status(status).json({
    error: err.name || 'ApplicationError',
    message: safeMessage,
    details: isProd && status >= 500 ? null : (err.details || null)
  });
});

export default app;
