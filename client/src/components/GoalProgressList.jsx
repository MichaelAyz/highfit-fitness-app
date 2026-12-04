import { useState, useEffect } from 'react';
import { Target, Flame, TrendingUp, Check } from 'lucide-react';

function getTodayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getSessionsThisWeek(activities = []) {
  const now = new Date();
  const weekStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 7);

  return activities.filter((a) => {
    if (!a?.completed_at) return false;
    const dt = new Date(a.completed_at);
    return !Number.isNaN(dt.getTime()) && dt >= weekStart && dt < weekEnd;
  }).length;
}

function getLevelUpExercises(activities = []) {
  const ready = new Set();
  for (const act of activities) {
    if (Array.isArray(act.leveled_up)) {
      act.leveled_up.forEach((name) => ready.add(name));
    }
    const sets = act.sets || [];
    const byExercise = {};
    for (const s of sets) {
      if (!s.exercise_name) continue;
      if (!byExercise[s.exercise_name]) byExercise[s.exercise_name] = [];
      byExercise[s.exercise_name].push(s);
    }
    for (const [name, exSets] of Object.entries(byExercise)) {
      if (exSets.length > 0 && exSets.every((s) => s.hit_top_rep)) {
        ready.add(name);
      }
    }
  }
  return [...ready];
}

export default function GoalProgressList({
  userId = 'guest',
  goal = 'MuscleGain',
  targetCalories,
  proteinTarget,
  weightUnit = 'kg',
  activities = [],
  targetFrequency = 3
}) {
  const todayKey = getTodayKey();
  const storageKey = `highfit_food_checkin_${userId}_${todayKey}`;

  const [foodStatus, setFoodStatus] = useState(() => {
    try {
      return localStorage.getItem(storageKey) || '';
    } catch {
      return '';
    }
  });

  useEffect(() => {
    try {
      setFoodStatus(localStorage.getItem(storageKey) || '');
    } catch {
      setFoodStatus('');
    }
  }, [storageKey]);

  const handleFoodCheckIn = (status) => {
    const next = foodStatus === status ? '' : status;
    setFoodStatus(next);
    try {
      if (next) localStorage.setItem(storageKey, next);
      else localStorage.removeItem(storageKey);
    } catch {
      // ignore storage quota errors
    }
  };

  const sessionsThisWeek = getSessionsThisWeek(activities);
  const weeklyPercent = targetFrequency > 0
    ? Math.min(100, Math.round((sessionsThisWeek / targetFrequency) * 100))
    : 0;

  const readyExercises = getLevelUpExercises(activities);
  const incrementLabel = weightUnit === 'lbs' ? '+5 lbs' : '+2.5 kg';

  const radius = 16;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (weeklyPercent / 100) * circ;

  return (
    <div style={{ marginBottom: '24px' }}>
      <div className="section-header">
        <h2 className="section-title">Your Goals</h2>
        <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600' }}>
          Simple Daily &amp; Weekly Targets
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {/* 1. Weekly Workouts (Real count this Mon-Sun week) */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-surface-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FF6433',
              flexShrink: 0
            }}>
              <Flame size={18} />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>
                Weekly Workouts
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                {sessionsThisWeek} of {targetFrequency} workouts done this week
              </div>
            </div>
          </div>

          <div style={{ position: 'relative', width: '42px', height: '42px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="42" height="42" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="21" cy="21" r={radius} stroke="var(--border-light)" strokeWidth="3.5" fill="transparent" />
              <circle
                cx="21"
                cy="21"
                r={radius}
                stroke="#FF6433"
                strokeWidth="3.5"
                fill="transparent"
                strokeDasharray={circ}
                strokeDashoffset={offset}
                strokeLinecap="round"
              />
            </svg>
            <span style={{ position: 'absolute', fontSize: '10px', fontWeight: '800', color: 'var(--text-main)' }}>
              {weeklyPercent}%
            </span>
          </div>
        </div>

        {/* 2. Daily Food Target (Interactive 1-tap check-in — zero fake numbers) */}
        {targetCalories ? (
          <div
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-md)',
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-surface-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#00BFA5',
                flexShrink: 0
              }}>
                <Target size={18} />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>
                  {goal === 'FatLoss' ? 'Daily Fat-Loss Food Goal' : 'Daily Muscle-Building Food Goal'}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                  {targetCalories.toLocaleString()} kcal{proteinTarget ? ` · ${proteinTarget}g protein` : ''} — hit it today?
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '6px', flexShrink: 0 }}>
              {[
                { id: 'hit', label: 'Yes' },
                { id: 'close', label: 'Close' }
              ].map((opt) => {
                const active = foodStatus === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleFoodCheckIn(opt.id)}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '9999px',
                      border: `1px solid ${active ? '#00BFA5' : 'var(--border-light)'}`,
                      background: active ? '#00BFA5' : 'var(--bg-surface-subtle)',
                      color: active ? '#FFF' : 'var(--text-secondary)',
                      fontSize: '11px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '3px'
                    }}
                  >
                    {active && <Check size={11} />}
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {/* 3. Level Up Your Weights (Real Progression Tracker) */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--bg-surface-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#7C4DFF',
              flexShrink: 0
            }}>
              <TrendingUp size={18} />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>
                Level Up Your Weights
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                {readyExercises.length > 0
                  ? `Ready to add ${incrementLabel} on: ${readyExercises.slice(0, 2).join(', ')}${readyExercises.length > 2 ? ` +${readyExercises.length - 2} more` : ''}`
                  : 'Hit the top of your rep range in a workout to unlock a weight increase'}
              </div>
            </div>
          </div>

          <span style={{
            fontSize: '11px',
            fontWeight: '800',
            color: readyExercises.length > 0 ? '#7C4DFF' : 'var(--text-muted)',
            background: readyExercises.length > 0 ? 'var(--accent-purple-light)' : 'var(--bg-surface-subtle)',
            padding: '4px 10px',
            borderRadius: '9999px',
            whiteSpace: 'nowrap',
            flexShrink: 0
          }}>
            {readyExercises.length} ready
          </span>
        </div>
      </div>
    </div>
  );
}
