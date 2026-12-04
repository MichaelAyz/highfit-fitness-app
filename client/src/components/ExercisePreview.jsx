import { useState } from 'react';

/**
 * Displays locally bundled 2-frame (Start / Finish) exercise reference images
 * with tap-to-toggle frame switching and optional concise form cues.
 */
export default function ExercisePreview({
  exerciseId,
  exerciseName,
  images = [],
  formCues = [],
  compact = false
}) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [failed, setFailed] = useState(false);

  const resolvedImages =
    Array.isArray(images) && images.length > 0
      ? images
      : exerciseId
        ? [`/exercises/${exerciseId}/0.jpg`, `/exercises/${exerciseId}/1.jpg`]
        : [];

  if (resolvedImages.length === 0 || failed) return null;

  const currentSrc = resolvedImages[frameIndex % resolvedImages.length];

  if (compact) {
    return (
      <img
        src={resolvedImages[0]}
        alt={exerciseName || 'Exercise reference'}
        loading="lazy"
        onError={() => setFailed(true)}
        style={{
          width: '54px',
          height: '42px',
          objectFit: 'cover',
          borderRadius: 'var(--radius-xs)',
          border: '1px solid var(--border-light)',
          flexShrink: 0,
          background: 'var(--bg-surface-subtle)'
        }}
      />
    );
  }

  return (
    <div style={{
      background: 'var(--bg-surface-subtle)',
      border: '1px solid var(--border-light)',
      borderRadius: 'var(--radius-sm)',
      padding: '10px',
      marginTop: '10px',
      marginBottom: '10px'
    }}>
      <div style={{ position: 'relative', borderRadius: 'var(--radius-xs)', overflow: 'hidden', background: '#0E1117' }}>
        <img
          src={currentSrc}
          alt={`${exerciseName || 'Exercise'} — ${frameIndex === 0 ? 'Start' : 'Finish'} position`}
          loading="lazy"
          onError={() => setFailed(true)}
          onClick={() => resolvedImages.length > 1 && setFrameIndex((i) => (i + 1) % resolvedImages.length)}
          style={{
            width: '100%',
            maxHeight: '190px',
            objectFit: 'contain',
            display: 'block',
            cursor: resolvedImages.length > 1 ? 'pointer' : 'default'
          }}
        />
        {resolvedImages.length > 1 && (
          <div style={{
            position: 'absolute',
            bottom: '8px',
            right: '8px',
            display: 'flex',
            gap: '4px'
          }}>
            {['Start', 'Finish'].slice(0, resolvedImages.length).map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => setFrameIndex(idx)}
                style={{
                  padding: '3px 8px',
                  fontSize: '10px',
                  fontWeight: '700',
                  borderRadius: '9999px',
                  border: 'none',
                  background: frameIndex === idx ? 'var(--primary-orange)' : 'rgba(17,20,26,0.75)',
                  color: '#FFF',
                  cursor: 'pointer'
                }}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {Array.isArray(formCues) && formCues.length > 0 && (
        <ol style={{
          marginTop: '8px',
          paddingLeft: '16px',
          fontSize: '11px',
          color: 'var(--text-secondary)',
          lineHeight: 1.45,
          display: 'flex',
          flexDirection: 'column',
          gap: '4px'
        }}>
          {formCues.map((cue, idx) => (
            <li key={idx}>{cue}</li>
          ))}
        </ol>
      )}
    </div>
  );
}
