import { X, Edit3 } from 'lucide-react';

const INJURY_LABELS = {
  lower_back_load: 'Lower Back Sensitivity',
  shoulder_impingement: 'Shoulder Impingement',
  knee_acute_pain: 'Knee Patellar Pain',
  wrist_pain: 'Wrist Tendon Strain',
  neck_strain: 'Neck / Upper Traps',
  elbow_pain: 'Elbow Tendonitis',
  hip_impingement: 'Hip / Groin Tightness',
  ankle_instability: 'Ankle Instability'
};

const FOCUS_LABELS = {
  bigger_arms: 'Bigger Arms',
  wider_back: 'Wider Back',
  bigger_chest: 'Bigger Chest & Shoulders',
  stronger_legs: 'Stronger Legs & Glutes',
  less_belly_fat: 'Less Belly Fat & Toned Core'
};

export default function ProfileDetailsModal({
  currentUser,
  userData,
  settings,
  plan,
  onEditProfile,
  onClose
}) {
  const weightUnit = settings?.weightUnit || userData?.weightUnit || 'kg';
  const heightUnit = settings?.heightUnit || userData?.heightUnit || 'cm';

  const weightDisplay = weightUnit === 'lbs'
    ? `${Math.round((userData?.weightKg || 70) * 2.20462)} lbs`
    : `${userData?.weightKg || 70} kg`;

  const totalInches = Math.round((userData?.heightCm || 175) / 2.54);
  const heightDisplay = heightUnit === 'ft'
    ? `${Math.floor(totalInches / 12)}' ${totalInches % 12}"`
    : `${userData?.heightCm || 175} cm`;

  const rows = [
    { label: 'Name', value: currentUser?.name || 'HighFit Member' },
    { label: 'Email', value: currentUser?.email || 'Not signed in' },
    { label: 'Sex', value: userData?.gender === 'Unspecified' ? 'Prefer not to say' : (userData?.gender || 'Not set') },
    { label: 'Age', value: userData?.age ? `${userData.age} yrs` : 'Not set' },
    { label: 'Weight', value: weightDisplay },
    { label: 'Height', value: heightDisplay },
    { label: 'Main Goal', value: userData?.goal === 'FatLoss' ? 'Lose Fat' : 'Build Muscle' },
    {
      label: 'Specialized Focus',
      value: Array.isArray(userData?.focusAreas) && userData.focusAreas.length > 0
        ? userData.focusAreas.map((id) => FOCUS_LABELS[id] || id).join(', ')
        : 'Balanced Full Body'
    },
    { label: 'Schedule', value: `${userData?.daysAvailable || 3} days/wk · ${userData?.timeAvailable || 45} min` },
    { label: 'Equipment', value: (userData?.equipment_access || []).join(', ') || 'Bodyweight' },
    {
      label: 'Protected Areas',
      value: (userData?.injuries || []).length > 0
        ? userData.injuries.map((id) => INJURY_LABELS[id] || id).join(', ')
        : 'None selected'
    },
    { label: 'Plan Engine', value: plan?.generation_source === 'ai' ? 'Gemini AI' : 'Deterministic Engine' }
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)' }}>
              Your Profile Details
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Biometrics, schedule, equipment, and safety settings
            </p>
          </div>
          <button onClick={onClose} className="header-btn" style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        <div style={{
          background: 'var(--bg-surface-subtle)',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-md)',
          padding: '6px 14px',
          marginBottom: '18px'
        }}>
          {rows.map((r, idx) => (
            <div
              key={r.label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                padding: '10px 0',
                borderBottom: idx < rows.length - 1 ? '1px solid var(--border-subtle)' : 'none',
                fontSize: '13px'
              }}
            >
              <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>{r.label}</span>
              <span style={{ color: 'var(--text-main)', fontWeight: '700', textAlign: 'right' }}>{r.value}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="btn-start-workout"
          style={{ width: '100%', justifyContent: 'center', padding: '14px' }}
          onClick={() => {
            onClose();
            if (onEditProfile) onEditProfile();
          }}
        >
          <Edit3 size={15} />
          Edit Profile &amp; Assessment
        </button>
      </div>
    </div>
  );
}
