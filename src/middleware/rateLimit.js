/**
 * @file rateLimit.js
 * Lightweight, zero-dependency in-memory IP burst rate limiter for Express routes.
 */

export function createIpRateLimiter({
  windowMs = 15 * 60 * 1000,
  max = 15,
  message = 'Too many requests. Please wait a few minutes and try again.'
} = {}) {
  const hits = new Map();

  return function ipRateLimitMiddleware(req, res, next) {
    const forwarded = req.headers?.['x-forwarded-for'];
    const ip =
      (typeof forwarded === 'string' && forwarded.split(',')[0].trim()) ||
      req.ip ||
      req.socket?.remoteAddress ||
      'unknown';

    const now = Date.now();
    const record = hits.get(ip);

    if (!record || now > record.resetAt) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      // Prune stale entries periodically so memory stays bounded
      if (hits.size > 1000) {
        for (const [k, v] of hits.entries()) {
          if (now > v.resetAt) hits.delete(k);
        }
      }
      return next();
    }

    record.count += 1;
    if (record.count > max) {
      const retryAfterSec = Math.max(1, Math.ceil((record.resetAt - now) / 1000));
      res.setHeader('Retry-After', String(retryAfterSec));
      return res.status(429).json({ error: message });
    }

    return next();
  };
}
