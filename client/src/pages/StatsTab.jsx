import OverallStatCard from '../components/OverallStatCard';
import GoalProgressList from '../components/GoalProgressList';
import { Award, Zap } from 'lucide-react';

function countSessionsThisWeek(activities = []) {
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

export default function StatsTab({ currentUser, userData, settings, trainingStrategy, nutrition, activities = [] }) {
  const weightUnit = settings?.weightUnit || userData?.weightUnit || 'kg';
  const sessionsThisWeek = countSessionsThisWeek(activities);
  const targetFrequency = trainingStrategy?.frequency_cap || 3;
  const adherencePercent = targetFrequency > 0 
    ? Math.min(100, Math.round((sessionsThisWeek / targetFrequency) * 100)) 
    : 0;

  // Real logged sets & volume strictly from recorded workout sessions (stored in kg)
  const totalWorkSets = activities.reduce((sum, a) => sum + (Number(a.sets_completed) || 0), 0);
  const totalVolumeKg = activities.reduce((sum, a) => sum + (Number(a.total_volume_kg) || 0), 0);
  const displayVolume = weightUnit === 'lbs'
    ? Math.round(totalVolumeKg * 2.20462)
    : Math.round(totalVolumeKg);

  return (
    <div>
      <div className="section-header" style={{ marginTop: '0' }}>
        <h2 className="section-title">Analytics &amp; Progress</h2>
        <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
          Live Session Tracking
        </span>
      </div>

      <div className="responsive-dashboard-grid">
        <div>
          {/* Dynamic Overall Stat Card (Actual Mon-Sun Weekdays) */}
          <OverallStatCard 
            userWeight={userData?.weightKg || 70}
            weightUnit={weightUnit}
            targetDays={targetFrequency}
            activities={activities}
          />

          {/* Live Performance Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-md)',
              padding: '14px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary-orange)', marginBottom: '4px' }}>
                <Zap size={16} />
                <span style={{ fontSize: '11px', fontWeight: '700' }}>WEEKLY ADHERENCE</span>
              </div>
              <div style={{ fontSize: '20px', fontWeight: '800' }}>
                {adherencePercent}%
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                {sessionsThisWeek === 0 ? 'First session this week pending' : `${sessionsThisWeek} of ${targetFrequency} target sessions`}
              </div>
            </div>

            <div style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-md)',
              padding: '14px',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--accent-teal)', marginBottom: '4px' }}>
                <Award size={16} />
                <span style={{ fontSize: '11px', fontWeight: '700' }}>TOTAL VOLUME</span>
              </div>
              <div style={{ fontSize: '20px', fontWeight: '800' }}>
                {displayVolume > 0 ? displayVolume.toLocaleString() : '0'}{' '}
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  {weightUnit === 'lbs' ? 'lbs' : 'kg'}
                </span>
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                {totalWorkSets === 0 ? '0 work sets logged' : `Across ${totalWorkSets} work sets`}
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Plain-English Interactive Goals List */}
        <GoalProgressList 
          userId={currentUser?.id || 'guest'}
          goal={userData?.goal}
          targetCalories={nutrition?.target_calories}
          proteinTarget={nutrition?.protein_target}
          weightUnit={weightUnit}
          activities={activities}
          targetFrequency={targetFrequency}
        />
      </div>
    </div>
  );
}
