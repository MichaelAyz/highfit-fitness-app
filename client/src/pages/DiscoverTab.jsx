import { useState } from 'react';
import { ShieldAlert, Search, X, Eye } from 'lucide-react';
import ExercisePreview from '../components/ExercisePreview';

export default function DiscoverTab({ exercises = [], searchQuery = '', setSearchQuery }) {
  const [selectedPattern, setSelectedPattern] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const patterns = [
    'All',
    'Squat',
    'Lunge',
    'Hinge',
    'Push_Horizontal',
    'Push_Vertical',
    'Pull_Horizontal',
    'Pull_Vertical',
    'Core',
    'Carry'
  ];

  const q = searchQuery.trim().toLowerCase();
  const filtered = exercises.filter((ex) => {
    const matchesPattern = selectedPattern === 'All' || ex.pattern === selectedPattern;
    const matchesSearch = !q ||
      ex.name.toLowerCase().includes(q) ||
      ex.pattern.toLowerCase().replace('_', ' ').includes(q) ||
      ex.equipment.some(eq => eq.toLowerCase().includes(q)) ||
      (ex.muscles_primary || []).some(m => m.toLowerCase().includes(q));
    return matchesPattern && matchesSearch;
  });

  return (
    <div>
      <div className="section-header" style={{ marginTop: '0' }}>
        <h2 className="section-title">Exercise Library</h2>
        <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>
          {filtered.length} shown
        </span>
      </div>

      {/* Live Search Bar */}
      <div className="search-container" style={{ marginTop: '8px', marginBottom: '12px' }}>
        <Search size={16} className="search-icon" />
        <input
          type="text"
          className="search-input"
          placeholder="Search by exercise, muscle, or equipment..."
          aria-label="Search exercises"
          value={searchQuery}
          onChange={(e) => setSearchQuery && setSearchQuery(e.target.value)}
        />
        {searchQuery && setSearchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              background: 'none',
              border: 'none',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <X size={15} />
          </button>
        )}
      </div>

      {/* Pattern Filter Pills */}
      <div className="pill-group" style={{ marginBottom: '16px' }}>
        {patterns.map((pat) => (
          <button
            key={pat}
            className={`pill-item ${selectedPattern === pat ? 'active' : ''}`}
            onClick={() => setSelectedPattern(pat)}
          >
            {pat.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Exercise Cards */}
      {filtered.length === 0 ? (
        <div style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-light)',
          borderRadius: 'var(--radius-md)',
          padding: '28px 16px',
          textAlign: 'center',
          color: 'var(--text-secondary)',
          fontSize: '13px'
        }}>
          No exercises match "{searchQuery}". Try another muscle, movement, or equipment name.
        </div>
      ) : (
      <div className="responsive-cards-grid">
        {filtered.map((ex) => (
          <div
            key={ex.id}
            style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-md)',
              padding: '14px',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                <ExercisePreview
                  exerciseId={ex.id}
                  exerciseName={ex.name}
                  images={ex.images}
                  compact
                />
                <div>
                  <span className="slot-pattern-badge" style={{ marginBottom: '4px', display: 'inline-block' }}>
                    {ex.pattern.replace('_', ' ')}
                  </span>
                  <h4 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>
                    {ex.name}
                  </h4>
                </div>
              </div>

              <span style={{
                fontSize: '10px',
                fontWeight: '700',
                padding: '2px 7px',
                borderRadius: '9999px',
                flexShrink: 0,
                background: ex.fatigue_cost === 'High' ? '#FFEBEE' : ex.fatigue_cost === 'Medium' ? '#FFF8E1' : '#E8F5E9',
                color: ex.fatigue_cost === 'High' ? '#C62828' : ex.fatigue_cost === 'Medium' ? '#F57F17' : '#2E7D32'
              }}>
                {ex.fatigue_cost} Fatigue
              </span>
            </div>

            {expandedId === ex.id && (
              <ExercisePreview
                exerciseId={ex.id}
                exerciseName={ex.name}
                images={ex.images}
                formCues={ex.form_cues}
              />
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                <strong>Equipment:</strong> {ex.equipment?.join(', ')} · <strong>Difficulty:</strong> {ex.difficulty}
              </div>
              <button
                type="button"
                className="btn-slot-alt"
                onClick={() => setExpandedId(expandedId === ex.id ? null : ex.id)}
                style={{ flexShrink: 0 }}
              >
                <Eye size={11} style={{ display: 'inline', marginRight: '3px' }} />
                {expandedId === ex.id ? 'Hide' : 'Guide'}
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {ex.muscles_primary?.map((m) => (
                <span
                  key={m}
                  style={{
                    background: 'var(--bg-surface-subtle)',
                    border: '1px solid var(--border-subtle)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    color: 'var(--text-secondary)'
                  }}
                >
                  {m}
                </span>
              ))}

              {ex.injury_conflict?.length > 0 && (
                <span
                  style={{
                    background: '#FFF3E0',
                    color: '#E65100',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    fontSize: '10px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px'
                  }}
                >
                  <ShieldAlert size={10} />
                  {ex.injury_conflict.join(', ')}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}
