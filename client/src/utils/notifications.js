/**
 * @file notifications.js
 * Client-side event-driven & once-per-day notification generator (no server cron needed).
 */

const DAILY_TIPS = [
  'Consistency beats perfection. Even a focused 30-minute session moves the needle.',
  'Control the lowering phase of each rep for better muscle stimulus and safer joints.',
  'Aim to hit your daily protein goal steadily across 3–4 meals for optimal recovery.',
  'Log your actual weights and reps today — small progress every week adds up fast.',
  'Good sleep is your strongest recovery tool. Protect your wind-down routine tonight.',
  'Warm up with 1–2 lighter sets on your first lift before jumping to working weight.',
  'Rest the full prescribed time between heavy sets so your next set stays strong.',
  'Hydration directly impacts strength output. Drink water before and during training.',
  'If you hit the top of your rep range with clean form, level up the weight next time.',
  'Show up for the first exercise — momentum usually carries the rest of the session.'
];

export function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDailyTipForDate(dateKey) {
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) % DAILY_TIPS.length;
  }
  return DAILY_TIPS[Math.abs(hash) % DAILY_TIPS.length];
}

function storageKey(userId) {
  return `highfit_notifications_${userId || 'guest'}`;
}

export function loadNotifications(userId) {
  try {
    const raw = localStorage.getItem(storageKey(userId));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveNotifications(userId, list) {
  try {
    localStorage.setItem(storageKey(userId), JSON.stringify(list.slice(0, 20)));
  } catch {
    // ignore quota errors
  }
}

/**
 * Generates at most one "Today's session ready" and one "Daily tip" notification per local day.
 */
export function syncDailyNotifications({ userId, plan, activities = [] }) {
  const existing = loadNotifications(userId);
  const todayKey = getLocalDateKey();
  const existingIds = new Set(existing.map((n) => n.id));
  const additions = [];

  const trainedToday = activities.some((a) => {
    if (!a?.completed_at) return false;
    return getLocalDateKey(new Date(a.completed_at)) === todayKey;
  });

  const sessionId = `session_${todayKey}`;
  if (!trainedToday && plan?.days?.length > 0 && !existingIds.has(sessionId)) {
    const nextDay = plan.days[activities.length % plan.days.length] || plan.days[0];
    additions.push({
      id: sessionId,
      type: 'session',
      title: "Today's session is ready",
      message: `${nextDay.day} (${nextDay.slots?.length || 0} exercises) is queued up when you are.`,
      createdAt: new Date().toISOString(),
      read: false
    });
  }

  const tipId = `tip_${todayKey}`;
  if (!existingIds.has(tipId)) {
    additions.push({
      id: tipId,
      type: 'motivation',
      title: 'Daily Coach Tip',
      message: getDailyTipForDate(todayKey),
      createdAt: new Date().toISOString(),
      read: false
    });
  }

  if (additions.length === 0) return existing;

  const merged = [...additions, ...existing].slice(0, 20);
  saveNotifications(userId, merged);
  return merged;
}

/**
 * Builds real event notifications when a workout is completed or a level-up is unlocked.
 */
export function buildWorkoutEventNotifications(record, weightUnit = 'kg') {
  const items = [];
  const now = new Date().toISOString();
  const volumeKg = Number(record.total_volume_kg) || 0;
  const displayVol = weightUnit === 'lbs'
    ? `${Math.round(volumeKg * 2.20462).toLocaleString()} lbs`
    : `${Math.round(volumeKg).toLocaleString()} kg`;

  items.push({
    id: `done_${Date.now()}`,
    type: 'completed',
    title: 'Workout Completed!',
    message: `${record.title}: ${record.sets_completed || 0} sets logged${volumeKg > 0 ? ` · ${displayVol} total volume` : ''}.`,
    createdAt: now,
    read: false
  });

  if (Array.isArray(record.leveled_up) && record.leveled_up.length > 0) {
    const inc = weightUnit === 'lbs' ? '+5 lbs' : '+2.5 kg';
    items.push({
      id: `levelup_${Date.now() + 1}`,
      type: 'progress',
      title: 'Weight Level-Up Unlocked!',
      message: `You hit top reps on ${record.leveled_up.slice(0, 2).join(', ')} — try adding ${inc} next session.`,
      createdAt: now,
      read: false
    });
  }

  return items;
}
