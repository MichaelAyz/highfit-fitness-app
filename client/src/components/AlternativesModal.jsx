import { useState } from 'react';
import { X, Check, Search } from 'lucide-react';
import ExercisePreview from './ExercisePreview';

export default function AlternativesModal({
  slot,
  allExercises = [],
  userInjuries = [],
  userEquipment = [],
  dayLocation = null,
  onSelectAlternative,
  onClose
}) {
  const [query, setQuery] = useState('');
  if (!slot) return null;

  // Enforce pattern match and strict injury exclusions
  const patternSafe = allExercises.filter(
    (e) =>
      e.pattern === slot.pattern &&
      !(e.injury_conflict || []).some((inj) => userInjuries.includes(inj))
  );

  // Prefer options matching user's equipment if any exist
  const equipMatched =
    userEquipment.length > 0
      ? patternSafe.filter((e) => e.equipment?.some((eq) => userEquipment.includes(eq)))
      : patternSafe;

  const baseOptions = equipMatched.length > 0 ? equipMatched : patternSafe;
  const q = query.trim().toLowerCase();
  const validOptions = q
    ? baseOptions.filter(
        (opt) =>
          opt.name.toLowerCase().includes(q) ||
          (opt.equipment || []).some((eq) => eq.toLowerCase().includes(q))
      )
    : baseOptions;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)' }}>
              Swap Exercise
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Pattern: <strong>{slot.pattern.replace('_', ' ')}</strong>
              {dayLocation ? ` · ${dayLocation === 'home' ? 'Home Day gear' : 'Gym Day gear'}` : ''} · Joint-safe options
            </p>
          </div>
          <button
            onClick={onClose}
            className="header-btn"
            style={{ width: '32px', height: '32px' }}
          >
            <X size={16} />
          </button>
        </div>

        <div className="search-container" style={{ marginTop: '0', marginBottom: '12px' }}>
          <Search size={15} className="search-icon" />
          <input
            type="text"
            className="search-input"
            style={{ padding: '10px 14px 10px 38px', fontSize: '13px' }}
            placeholder="Filter alternatives by name or equipment..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '55vh', overflowY: 'auto' }}>
          {validOptions.length === 0 ? (
            <div style={{ padding: '20px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
              No matching alternatives found.
            </div>
          ) : (
            validOptions.map((opt) => {
              const isCurrent = (slot.selected_exercise_id === opt.id) || (slot.selected_exercise_name === opt.name);

              return (
                <div
                  key={opt.id}
                  onClick={() => {
                    onSelectAlternative(opt);
                    onClose();
                  }}
                  style={{
                    background: isCurrent ? 'var(--primary-orange-light)' : 'var(--bg-card)',
                    border: `1px solid ${isCurrent ? 'var(--primary-orange)' : 'var(--border-light)'}`,
                    borderRadius: 'var(--radius-sm)',
                    padding: '12px 14px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                    <ExercisePreview
                      exerciseId={opt.id}
                      exerciseName={opt.name}
                      images={opt.images}
                      compact
                    />
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>
                        {opt.name}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                        {opt.equipment?.join(', ')} · Difficulty: {opt.difficulty} · Fatigue: {opt.fatigue_cost}
                      </div>
                    </div>
                  </div>

                  {isCurrent && (
                    <div style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '9999px',
                      background: 'var(--primary-orange)',
                      color: '#FFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Check size={14} />
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
