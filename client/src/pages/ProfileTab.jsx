import { useState } from 'react';
import { User, Star, Moon, Clock, ShieldCheck, RefreshCw, RotateCcw, ChevronRight, LogOut, Volume2 } from 'lucide-react';
import ProfileDetailsModal from '../components/ProfileDetailsModal';

export default function ProfileTab({
  currentUser,
  settings,
  userData,
  lifestyleScores,
  nutrition,
  trainingStrategy,
  plan,
  activities = [],
  onUpdateSettings,
  onOpenOnboarding,
  onLogout,
  onResetToFreshUser
}) {
  const [showProfileDetails, setShowProfileDetails] = useState(false);

  const darkMode = settings?.theme === 'dark';
  const soundEnabled = settings?.soundEnabled !== false;
  const weightUnit = settings?.weightUnit || userData?.weightUnit || 'kg';
  const heightUnit = settings?.heightUnit || userData?.heightUnit || 'cm';

  const toggleDarkMode = () => {
    if (onUpdateSettings) {
      onUpdateSettings({ theme: darkMode ? 'light' : 'dark' });
    }
  };

  const toggleSound = () => {
    if (onUpdateSettings) {
      onUpdateSettings({ soundEnabled: !soundEnabled });
    }
  };

  const userWeightDisplay = weightUnit === 'lbs'
    ? `${Math.round((userData?.weightKg || 70) * 2.20462)} lbs`
    : `${userData?.weightKg || 70} kg`;

  const totalInches = Math.round((userData?.heightCm || 175) / 2.54);
  const userHeightDisplay = heightUnit === 'ft'
    ? `${Math.floor(totalInches / 12)}' ${totalInches % 12}"`
    : `${userData?.heightCm || 175} cm`;

  // Real summed active workout time from logged sessions
  const totalMinutes = Math.round(
    activities.reduce((sum, a) => sum + (Number(a.duration_seconds) || 0), 0) / 60
  );
  const timeActiveDisplay = totalMinutes >= 60
    ? `${Math.floor(totalMinutes / 60)}h ${totalMinutes % 60}m`
    : `${totalMinutes}m`;

  const displayName = currentUser?.name || 'HighFit Member';
  const initials = displayName
    .trim()
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const planSourceLabel = plan?.generation_source === 'ai' ? 'Gemini AI' : 'Deterministic Engine';

  return (
    <div className="responsive-dashboard-grid">
      <div>
        {/* Clickable Profile Header Card -> opens ProfileDetailsModal */}
        <div
          onClick={() => setShowProfileDetails(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setShowProfileDetails(true); }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-lg)',
            padding: '20px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginBottom: '16px',
            boxShadow: 'var(--shadow-sm)',
            cursor: 'pointer'
          }}
        >
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '9999px',
            background: 'linear-gradient(135deg, var(--primary-orange), #FF8A50)',
            color: '#FFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '18px',
            fontWeight: '800',
            flexShrink: 0
          }}>
            {initials || 'HF'}
          </div>

          <div style={{ flex: 1, minWidth: 0 }}>
            <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)' }}>
              {displayName}
            </h3>
            {currentUser?.email && (
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '2px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {currentUser.email}
              </div>
            )}
            <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              {userWeightDisplay} · {userHeightDisplay} · {userData?.goal === 'MuscleGain' ? 'Build Muscle' : 'Lose Fat'}
            </span>
            <div style={{ fontSize: '11px', color: 'var(--primary-orange)', fontWeight: '700', marginTop: '3px' }}>
              Tap to view profile details →
            </div>
          </div>

          {/* Real Logged Time Active Chip */}
          <div style={{
            background: 'var(--bg-surface-subtle)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-sm)',
            padding: '8px 12px',
            textAlign: 'right',
            flexShrink: 0
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', fontWeight: '800', color: 'var(--primary-orange)' }}>
              <Clock size={13} />
              {timeActiveDisplay}
            </div>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
              Time Logged
            </div>
          </div>
        </div>

        {/* Plan Rules & Constraints Panel */}
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-md)',
          padding: '16px',
          marginBottom: '20px',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={18} color="var(--primary-orange)" />
              <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text-main)' }}>Active Training Rules</span>
            </div>
            <button
              onClick={onOpenOnboarding}
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--primary-orange)',
                fontSize: '11px',
                fontWeight: '700',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '3px'
              }}
            >
              <RefreshCw size={11} /> Recalibrate
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '12px' }}>
            <div style={{ background: 'var(--bg-surface-subtle)', padding: '10px', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ color: 'var(--text-muted)', fontSize: '10px' }}>RECOVERY LEVEL</div>
              <div style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text-main)' }}>
                {lifestyleScores?.recovery_capacity}%
              </div>
            </div>
            <div style={{ background: 'var(--bg-surface-subtle)', padding: '10px', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ color: 'var(--text-muted)', fontSize: '10px' }}>WORKOUT DAYS</div>
              <div style={{ fontSize: '15px', fontWeight: '800', color: 'var(--primary-orange)' }}>
                {trainingStrategy?.frequency_cap} Days / wk
              </div>
            </div>
            <div style={{ background: 'var(--bg-surface-subtle)', padding: '10px', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ color: 'var(--text-muted)', fontSize: '10px' }}>TARGET ENERGY</div>
              <div style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text-main)' }}>
                {nutrition?.target_calories} kcal
              </div>
            </div>
            <div style={{ background: 'var(--bg-surface-subtle)', padding: '10px', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ color: 'var(--text-muted)', fontSize: '10px' }}>PROTEIN GOAL</div>
              <div style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text-main)' }}>
                {nutrition?.protein_target}g / day
              </div>
            </div>
          </div>

          <div style={{ marginTop: '10px', fontSize: '11px', color: 'var(--text-muted)', display: 'flex', justifyContent: 'space-between' }}>
            <span>Plan generated by:</span>
            <strong style={{ color: 'var(--text-secondary)' }}>{planSourceLabel}</strong>
          </div>
        </div>
      </div>

      {/* Menu Options */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {[
          { id: 'edit', label: 'Edit Profile & Biometrics', icon: User, action: onOpenOnboarding },
          { id: 'goal', label: 'Set My Goals & Equipment', icon: Star, action: onOpenOnboarding },
          { id: 'dark', label: 'Dark Mode', icon: Moon, action: toggleDarkMode, isToggle: true, checked: darkMode },
          { id: 'sound', label: 'Rest Timer Chime Sound', icon: Volume2, action: toggleSound, isToggle: true, checked: soundEnabled },
        ].map((opt) => {
          const IconComp = opt.icon;
          return (
            <div
              key={opt.id}
              onClick={opt.action}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                padding: '14px 16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--bg-surface-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-main)'
                }}>
                  <IconComp size={18} />
                </div>
                <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>
                  {opt.label}
                </span>
              </div>

              {opt.isToggle ? (
                <div style={{
                  width: '38px',
                  height: '22px',
                  borderRadius: '9999px',
                  background: opt.checked ? 'var(--primary-orange)' : 'var(--border-light)',
                  position: 'relative',
                  transition: 'background 0.2s'
                }}>
                  <div style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '9999px',
                    background: '#FFF',
                    position: 'absolute',
                    top: '2px',
                    left: opt.checked ? '18px' : '2px',
                    transition: 'left 0.2s'
                  }} />
                </div>
              ) : (
                <ChevronRight size={18} color="var(--text-muted)" />
              )}
            </div>
          );
        })}

        {/* Unit Preference Toggle (Persisted per user) */}
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-light)',
            borderRadius: 'var(--radius-md)',
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>
            Weight Units
          </span>
          <div style={{ display: 'flex', gap: '6px' }}>
            {['kg', 'lbs'].map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => onUpdateSettings && onUpdateSettings({ weightUnit: u })}
                style={{
                  padding: '4px 12px',
                  fontSize: '12px',
                  fontWeight: '700',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--border-light)',
                  background: weightUnit === u ? 'var(--primary-orange)' : 'var(--bg-surface-subtle)',
                  color: weightUnit === u ? '#FFF' : 'var(--text-secondary)',
                  cursor: 'pointer'
                }}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        {/* Log Out (when signed in) */}
        {currentUser && onLogout && (
          <div
            onClick={onLogout}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-md)',
              padding: '14px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              cursor: 'pointer',
              marginTop: '4px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-surface-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--text-main)'
              }}>
                <LogOut size={18} />
              </div>
              <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>
                Log Out
              </span>
            </div>
            <ChevronRight size={18} color="var(--text-muted)" />
          </div>
        )}

        {/* Reset to Fresh User */}
        <div
          onClick={() => {
            if (confirm('Start fresh as a new user? This will sign you out and clear local state.')) {
              onResetToFreshUser();
            }
          }}
          style={{
            background: 'var(--bg-card)',
            border: '1px solid #FFCDD2',
            borderRadius: 'var(--radius-md)',
            padding: '14px 16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            cursor: 'pointer',
            marginTop: '4px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: 'var(--radius-sm)',
              background: '#FFEBEE',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#D32F2F'
            }}>
              <RotateCcw size={18} />
            </div>
            <div>
              <div style={{ fontSize: '14px', fontWeight: '700', color: '#D32F2F' }}>
                Reset to Fresh User
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>
                Clear local session &amp; restart onboarding
              </div>
            </div>
          </div>
          <ChevronRight size={18} color="#D32F2F" />
        </div>
      </div>

      {showProfileDetails && (
        <ProfileDetailsModal
          currentUser={currentUser}
          userData={userData}
          settings={settings}
          plan={plan}
          onEditProfile={onOpenOnboarding}
          onClose={() => setShowProfileDetails(false)}
        />
      )}
    </div>
  );
}
