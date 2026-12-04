import { TrendingUp } from 'lucide-react';

function getStartOfLocalWeek(now = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffToMonday = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - diffToMonday);
  return start;
}

export default function OverallStatCard({
  userWeight = 70,
  weightUnit = 'kg',
  targetDays = 3,
  activities = []
}) {
  const displayWeight = weightUnit === 'lbs'
    ? `${Math.round(userWeight * 2.20462)} lbs`
    : `${userWeight} kg`;

  const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const now = new Date();
  const weekStart = getStartOfLocalWeek(now);
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 7);
  const todayIdx = (now.getDay() + 6) % 7;

  // Map actual completed_at timestamps in the current local Mon-Sun week to their exact weekday
  const completedDaySet = new Set();
  let sessionsThisWeek = 0;

  for (const act of activities) {
    if (!act?.completed_at) continue;
    const dt = new Date(act.completed_at);
    if (Number.isNaN(dt.getTime())) continue;
    if (dt >= weekStart && dt < weekEnd) {
      sessionsThisWeek += 1;
      completedDaySet.add((dt.getDay() + 6) % 7);
    }
  }

  const weeklyBars = daysOfWeek.map((day, idx) => {
    const isCompleted = completedDaySet.has(idx);
    const isToday = idx === todayIdx;
    return {
      label: day,
      height: isCompleted ? 76 : isToday ? 36 : 24,
      completed: isCompleted,
      isToday
    };
  });

  return (
    <div style={{
      background: '#11141A',
      color: '#FFFFFF',
      borderRadius: 'var(--radius-lg)',
      padding: '20px',
      marginBottom: '20px',
      boxShadow: 'var(--shadow-md)',
      position: 'relative'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
        <div>
          <div style={{ fontSize: '11px', color: '#8E98A8', fontWeight: '600', textTransform: 'uppercase' }}>
            Current Body Weight
          </div>
          <div style={{ fontSize: '26px', fontWeight: '800', letterSpacing: '-0.5px' }}>
            {displayWeight}
          </div>
        </div>

        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          background: '#1E232E',
          padding: '6px 12px',
          borderRadius: '9999px',
          fontSize: '11px',
          fontWeight: '700',
          color: sessionsThisWeek >= targetDays ? '#10E57A' : '#FF6433'
        }}>
          {sessionsThisWeek}/{targetDays} This Week
        </div>
      </div>

      {/* Accurate Mon-Sun Bar Chart */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: '110px',
        padding: '12px 6px 0 6px',
        borderBottom: '1px solid #1E232E',
        marginBottom: '14px'
      }}>
        {weeklyBars.map((bar) => (
          <div
            key={bar.label}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}
          >
            {bar.completed && (
              <span style={{
                fontSize: '9px',
                fontWeight: '800',
                color: '#11141A',
                background: '#10E57A',
                padding: '1px 5px',
                borderRadius: '9999px',
                marginBottom: '-2px'
              }}>
                ✓
              </span>
            )}
            <div
              style={{
                width: '22px',
                height: `${bar.height}px`,
                borderRadius: '12px',
                background: bar.completed ? '#10E57A' : bar.isToday ? '#40485A' : '#2A303C',
                transition: 'all 0.3s ease'
              }}
            />
            <span style={{
              fontSize: '11px',
              color: bar.completed ? '#10E57A' : bar.isToday ? '#FFFFFF' : '#657084',
              fontWeight: bar.completed || bar.isToday ? '700' : '500'
            }}>
              {bar.label}
            </span>
          </div>
        ))}
      </div>

      {/* Status Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: sessionsThisWeek > 0 ? '#10E57A' : '#8E98A8', fontWeight: '700' }}>
          <TrendingUp size={15} />
          <span>
            {sessionsThisWeek === 0
              ? 'Complete a workout to light up today'
              : `${sessionsThisWeek} workout${sessionsThisWeek > 1 ? 's' : ''} completed this week`}
          </span>
        </div>
        <span style={{ fontSize: '11px', color: '#8E98A8' }}>
          Mon – Sun
        </span>
      </div>
    </div>
  );
}
