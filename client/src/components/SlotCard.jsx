import { useState } from 'react';
import { Shuffle, Info, Eye } from 'lucide-react';
import ExercisePreview from './ExercisePreview';

export default function SlotCard({ slot, index, onOpenAlternatives }) {
  const [showFormGuide, setShowFormGuide] = useState(false);
  const isCompleted = slot.completed;

  return (
    <div className="slot-card" style={{ borderColor: isCompleted ? '#10E57A' : 'var(--border-light)' }}>
      <div className="slot-card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <span className="slot-pattern-badge">
            {slot.pattern.replace('_', ' ')}
          </span>
          {slot.focus_target && (
            <span style={{
              fontSize: '10px',
              fontWeight: '700',
              padding: '2px 7px',
              borderRadius: '9999px',
              background: 'var(--accent-purple-light)',
              color: 'var(--accent-purple)'
            }}>
              Focus Pick
            </span>
          )}
          <span className="slot-priority-badge">
            Slot {index + 1} · {slot.priority || 'Primary'}
          </span>
        </div>

        {slot.equipment && (
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600' }}>
            {slot.equipment.join(' / ')}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
        <ExercisePreview
          exerciseId={slot.selected_exercise_id}
          exerciseName={slot.selected_exercise_name}
          images={slot.images}
          compact
        />
        <div className="slot-title" style={{ marginBottom: 0 }}>
          {slot.selected_exercise_name || slot.selected_exercise_id}
        </div>
      </div>

      {showFormGuide && (
        <ExercisePreview
          exerciseId={slot.selected_exercise_id}
          exerciseName={slot.selected_exercise_name}
          images={slot.images}
          formCues={slot.form_cues}
        />
      )}

      {slot.prescription && (
        <div className="slot-prescription">
          <div><strong>Sets:</strong> {slot.prescription.sets}</div>
          <div><strong>Reps:</strong> {slot.prescription.reps}</div>
          <div><strong>Load:</strong> {slot.prescription.rpe}</div>
          <div><strong>Rest:</strong> {slot.prescription.rest}</div>
        </div>
      )}

      {slot.reason && (
        <div className="slot-reason">
          <Info size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: '-1px', color: 'var(--primary-orange)' }} />
          {slot.reason}
        </div>
      )}

      <div className="slot-actions">
        <button
          type="button"
          className="btn-slot-alt"
          onClick={() => setShowFormGuide((prev) => !prev)}
        >
          <Eye size={12} style={{ display: 'inline', marginRight: '4px' }} />
          {showFormGuide ? 'Hide Form' : 'How to Do It'}
        </button>

        {onOpenAlternatives && (
          <button
            type="button"
            className="btn-slot-alt"
            onClick={() => onOpenAlternatives(slot, index)}
          >
            <Shuffle size={12} style={{ display: 'inline', marginRight: '4px' }} />
            Swap Exercise
          </button>
        )}
      </div>
    </div>
  );
}
