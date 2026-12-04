import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, ChevronLeft, Check, Volume2, Plus, TrendingUp, Eye } from 'lucide-react';
import confetti from 'canvas-confetti';
import ExercisePreview from './ExercisePreview';

const KG_TO_LBS = 2.20462;

function parsePrescribedSetCount(setsStr) {
  const match = String(setsStr || '3').match(/\d+/);
  const count = match ? Number(match[0]) : 3;
  return Math.max(1, Math.min(8, count));
}

function parsePrescribedRestSeconds(restStr) {
  const match = String(restStr || '60s').match(/\d+/);
  const secs = match ? Number(match[0]) : 60;
  return Math.max(15, Math.min(300, secs));
}

function parseTopRepTarget(repsStr) {
  const nums = String(repsStr || '10').match(/\d+/g);
  if (!nums || nums.length === 0) return 10;
  return Number(nums[nums.length - 1]);
}

function findLastExerciseSets(activities = [], exerciseId, exerciseName) {
  for (const act of activities) {
    const sets = act.sets || [];
    const matching = sets.filter(
      (s) =>
        (exerciseId && s.exercise_id === exerciseId) ||
        (exerciseName && s.exercise_name === exerciseName)
    );
    if (matching.length > 0) return matching;
  }
  return [];
}

function buildInitialRowsForSlot(slot, activities, weightUnit) {
  const count = parsePrescribedSetCount(slot?.prescription?.sets);
  const topRep = parseTopRepTarget(slot?.prescription?.reps);
  const prevSets = findLastExerciseSets(
    activities,
    slot?.selected_exercise_id,
    slot?.selected_exercise_name
  );

  // Ready to level up if user hit top rep target on every set in their last session
  const readyToLevelUp =
    prevSets.length > 0 && prevSets.every((s) => Number(s.reps) >= (Number(s.top_rep_target) || topRep));

  const rows = Array.from({ length: count }, (_, idx) => {
    const prev = prevSets[idx] || prevSets[prevSets.length - 1];
    let displayWeight = '';
    if (prev && Number(prev.weight_kg) > 0) {
      const val = weightUnit === 'lbs'
        ? Math.round(Number(prev.weight_kg) * KG_TO_LBS)
        : Math.round(Number(prev.weight_kg) * 10) / 10;
      displayWeight = String(val);
    }
    const defaultReps = prev && Number(prev.reps) > 0 ? String(prev.reps) : String(topRep);
    return {
      weight: displayWeight,
      reps: defaultReps,
      done: false
    };
  });

  return { rows, readyToLevelUp, topRep, prevSets };
}

export default function LiveTimerModal({
  workout,
  activities = [],
  weightUnit = 'kg',
  soundEnabled = true,
  onClose,
  onCompleteWorkout
}) {
  const slots = workout?.slots || [];
  const [currentSlotIndex, setCurrentSlotIndex] = useState(0);
  const sessionStartRef = useRef(Date.now());
  const audioCtxRef = useRef(null);
  const endTimeRef = useRef(null);

  const activeSlot = slots[currentSlotIndex] || {
    selected_exercise_id: 'fallback_exercise',
    selected_exercise_name: 'Workout Exercise',
    pattern: 'Strength',
    prescription: { sets: '3', reps: '8–12', rpe: 'RPE 8', rest: '60s' }
  };

  const defaultRestSeconds = parsePrescribedRestSeconds(activeSlot.prescription?.rest);

  // Store per-slot set rows so switching exercises never loses entered weights/reps
  const [slotRowsMap, setSlotRowsMap] = useState(() => {
    const map = {};
    slots.forEach((slot, idx) => {
      map[idx] = buildInitialRowsForSlot(slot, activities, weightUnit);
    });
    if (slots.length === 0) {
      map[0] = buildInitialRowsForSlot(activeSlot, activities, weightUnit);
    }
    return map;
  });

  const currentSlotData = slotRowsMap[currentSlotIndex] || buildInitialRowsForSlot(activeSlot, activities, weightUnit);
  const setRows = currentSlotData.rows;

  const [secondsLeft, setSecondsLeft] = useState(defaultRestSeconds);
  const [isRunning, setIsRunning] = useState(false);
  const [showReference, setShowReference] = useState(false);

  // Close shared AudioContext when modal unmounts
  useEffect(() => {
    return () => {
      if (audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playBeep = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!audioCtxRef.current || audioCtxRef.current.state === 'closed') {
        audioCtxRef.current = new AudioCtx();
      }
      const audioCtx = audioCtxRef.current;
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.6);
    } catch (err) {
      console.warn('AudioContext playback blocked or unavailable:', err);
    }
  };

  // Timestamp-based countdown timer loop
  useEffect(() => {
    if (!isRunning) {
      endTimeRef.current = null;
      return;
    }

    endTimeRef.current = Date.now() + secondsLeft * 1000;
    const timer = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
      setSecondsLeft(remaining);
      if (remaining === 0) {
        setIsRunning(false);
        playBeep();
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      }
    }, 250);

    return () => clearInterval(timer);
  }, [isRunning]);

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const updateCurrentRows = (updater) => {
    setSlotRowsMap((prev) => {
      const entry = prev[currentSlotIndex] || currentSlotData;
      return {
        ...prev,
        [currentSlotIndex]: {
          ...entry,
          rows: updater(entry.rows)
        }
      };
    });
  };

  const handleRowChange = (idx, field, value) => {
    updateCurrentRows((rows) =>
      rows.map((r, i) => (i === idx ? { ...r, [field]: value } : r))
    );
  };

  const toggleSet = (idx) => {
    const willBeDone = !setRows[idx].done;
    const nextRows = setRows.map((r, i) => (i === idx ? { ...r, done: willBeDone } : r));
    updateCurrentRows(() => nextRows);

    if (willBeDone) {
      setSecondsLeft(defaultRestSeconds);
      setIsRunning(true);
      playBeep();
    }

    if (nextRows.length > 0 && nextRows.every((r) => r.done)) {
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    }
  };

  const handleAddSet = () => {
    updateCurrentRows((rows) => {
      const last = rows[rows.length - 1] || { weight: '', reps: String(currentSlotData.topRep) };
      return [...rows, { weight: last.weight, reps: last.reps, done: false }];
    });
  };

  const goToSlot = (nextIdx) => {
    setCurrentSlotIndex(nextIdx);
    const nextSlot = slots[nextIdx];
    setSecondsLeft(parsePrescribedRestSeconds(nextSlot?.prescription?.rest));
    setIsRunning(false);
  };

  const handleNextOrFinish = () => {
    if (currentSlotIndex < slots.length - 1) {
      goToSlot(currentSlotIndex + 1);
      return;
    }

    // Aggregate all real completed sets across all slots (canonical weights stored in kg)
    const loggedSets = [];
    const leveledUpExercises = [];
    let totalVolumeKg = 0;

    slots.forEach((slot, sIdx) => {
      const entry = slotRowsMap[sIdx];
      if (!entry) return;
      const doneRows = entry.rows.filter((r) => r.done);
      if (doneRows.length === 0) return;

      let allHitTopRep = doneRows.length === entry.rows.length;
      doneRows.forEach((row) => {
        const enteredWeight = Math.max(0, Number(row.weight) || 0);
        const weightKg = weightUnit === 'lbs'
          ? Math.round((enteredWeight / KG_TO_LBS) * 100) / 100
          : Math.round(enteredWeight * 100) / 100;
        const reps = Math.max(0, Math.round(Number(row.reps) || 0));

        totalVolumeKg += weightKg * reps;
        const hitTop = reps >= entry.topRep;
        if (!hitTop) allHitTopRep = false;

        loggedSets.push({
          exercise_id: slot.selected_exercise_id,
          exercise_name: slot.selected_exercise_name,
          pattern: slot.pattern,
          weight_kg: weightKg,
          reps,
          top_rep_target: entry.topRep,
          hit_top_rep: hitTop
        });
      });

      if (allHitTopRep && slot.selected_exercise_name) {
        leveledUpExercises.push(slot.selected_exercise_name);
      }
    });

    const durationSeconds = Math.max(60, Math.round((Date.now() - sessionStartRef.current) / 1000));
    const roundedVolumeKg = Math.round(totalVolumeKg * 10) / 10;
    const completedAt = new Date().toISOString();

    confetti({ particleCount: 160, spread: 90, origin: { y: 0.5 } });

    if (onCompleteWorkout) {
      onCompleteWorkout({
        id: `session-${Date.now()}`,
        title: workout?.day || `${slots[0]?.selected_exercise_name || 'Workout'} Session`,
        category: `${slots.length} Exercises`,
        date: 'Today',
        completed_at: completedAt,
        duration_seconds: durationSeconds,
        total_volume_kg: roundedVolumeKg,
        sets_completed: loggedSets.length,
        sets: loggedSets,
        leveled_up: leveledUpExercises,
        reps: `${loggedSets.length} sets logged`,
        completed: true,
        color: '#10E57A'
      });
    }
    onClose();
  };

  const levelUpIncrement = weightUnit === 'lbs' ? '+5 lbs' : '+2.5 kg';

  return (
    <div className="modal-overlay modal-overlay--fullscreen">
      <div style={{ borderBottom: '1px solid var(--border-subtle)', background: 'var(--bg-surface)' }}>
        <div style={{ maxWidth: '640px', width: '100%', margin: '0 auto', padding: '16px 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={onClose} className="header-btn" style={{ width: '36px', height: '36px' }} aria-label="Close session">
            <ChevronLeft size={20} />
          </button>
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-secondary)' }}>
            Active Session · Exercise {currentSlotIndex + 1} of {slots.length || 1}
          </span>
          <div style={{ width: '36px' }} />
        </div>
      </div>

      <div className="screen-scroll-container" style={{ maxWidth: '640px', paddingBottom: '40px', overflowY: 'auto' }}>
        <div className="live-timer-hero" style={{ paddingBottom: '12px' }}>
          <div className="live-step-label">
            {activeSlot.pattern?.replace('_', ' ')} Focus
          </div>
          <h2 className="live-exercise-title" style={{ marginBottom: '10px' }}>
            {activeSlot.selected_exercise_name}
          </h2>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
            justifyContent: 'center',
            background: 'var(--bg-surface-subtle)',
            padding: '6px 14px',
            borderRadius: '9999px',
            fontSize: '12px',
            fontWeight: '600',
            color: 'var(--text-secondary)'
          }}>
            <span>{activeSlot.prescription?.sets || '3'} sets</span>
            <span>·</span>
            <span>{activeSlot.prescription?.reps || '8–12'} reps</span>
            <span>·</span>
            <span>Rest: {activeSlot.prescription?.rest || `${defaultRestSeconds}s`}</span>
          </div>

          {currentSlotData.readyToLevelUp && (
            <div style={{
              marginTop: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'var(--primary-orange-light)',
              border: '1px solid var(--primary-orange-border)',
              color: 'var(--primary-orange)',
              padding: '6px 12px',
              borderRadius: '9999px',
              fontSize: '12px',
              fontWeight: '700'
            }}>
              <TrendingUp size={14} />
              You hit your top reps last time — try adding {levelUpIncrement}!
            </div>
          )}

          <div style={{ marginTop: '10px' }}>
            <button
              type="button"
              className="btn-slot-alt"
              onClick={() => setShowReference((prev) => !prev)}
            >
              <Eye size={12} style={{ display: 'inline', marginRight: '4px' }} />
              {showReference ? 'Hide Form Reference' : 'View Form & Demo'}
            </button>
          </div>

          {showReference && (
            <div style={{ textAlign: 'left', marginTop: '8px' }}>
              <ExercisePreview
                exerciseId={activeSlot.selected_exercise_id}
                exerciseName={activeSlot.selected_exercise_name}
                images={activeSlot.images}
                formCues={activeSlot.form_cues}
              />
            </div>
          )}

          {/* Digital Countdown Timer synced to slot's prescribed rest */}
          <div className="live-countdown-display">
            {formatTime(secondsLeft)}
          </div>

          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>
            Prescribed Rest Timer ({defaultRestSeconds}s)
          </div>

          {/* Controls */}
          <div className="live-controls">
            <button
              className="btn-circle-control"
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(defaultRestSeconds);
              }}
              title="Reset Timer"
            >
              <RotateCcw size={20} />
            </button>

            <button
              className="btn-circle-control primary"
              onClick={() => setIsRunning(!isRunning)}
              title={isRunning ? 'Pause' : 'Start Timer'}
            >
              {isRunning ? <Pause size={28} fill="#FFF" /> : <Play size={28} fill="#FFF" style={{ marginLeft: '4px' }} />}
            </button>

            <button
              className="btn-circle-control"
              onClick={playBeep}
              title={soundEnabled ? 'Test Sound Chime' : 'Sound muted in Profile'}
            >
              <Volume2 size={20} />
            </button>
          </div>
        </div>

        {/* Set Tracker with Real Weight & Reps Logging */}
        <div style={{ marginTop: '16px' }}>
          <div className="section-header">
            <h3 className="section-title">Log Your Sets</h3>
            <button
              type="button"
              className="btn-slot-alt"
              onClick={handleAddSet}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <Plus size={12} /> Add Set
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {setRows.map((row, idx) => (
              <div
                key={idx}
                style={{
                  background: row.done ? 'var(--primary-orange-light)' : 'var(--bg-card)',
                  border: `1px solid ${row.done ? 'var(--primary-orange)' : 'var(--border-light)'}`,
                  borderRadius: 'var(--radius-sm)',
                  padding: '10px 12px',
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr 1fr auto',
                  alignItems: 'center',
                  gap: '10px',
                  transition: 'all 0.15s ease'
                }}
              >
                <div style={{ fontSize: '12px', fontWeight: '800', color: 'var(--text-secondary)', minWidth: '42px' }}>
                  Set {idx + 1}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    className="form-input"
                    style={{ padding: '7px 8px', fontSize: '13px', textAlign: 'center' }}
                    placeholder="0"
                    aria-label={`Set ${idx + 1} weight in ${weightUnit}`}
                    value={row.weight}
                    onChange={(e) => handleRowChange(idx, 'weight', e.target.value)}
                  />
                  <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)' }}>
                    {weightUnit}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    className="form-input"
                    style={{ padding: '7px 8px', fontSize: '13px', textAlign: 'center' }}
                    placeholder={String(currentSlotData.topRep)}
                    aria-label={`Set ${idx + 1} reps`}
                    value={row.reps}
                    onChange={(e) => handleRowChange(idx, 'reps', e.target.value)}
                  />
                  <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)' }}>
                    reps
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleSet(idx)}
                  aria-label={row.done ? `Mark set ${idx + 1} incomplete` : `Complete set ${idx + 1}`}
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '9999px',
                    border: 'none',
                    background: row.done ? 'var(--primary-orange)' : 'var(--bg-surface-subtle)',
                    color: row.done ? '#FFF' : 'var(--text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer'
                  }}
                >
                  <Check size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Exercise Step Navigation */}
        <div style={{ display: 'flex', gap: '10px', marginTop: '24px' }}>
          {currentSlotIndex > 0 && (
            <button
              type="button"
              className="btn-slot-alt"
              style={{ flex: 1, padding: '14px', fontSize: '13px' }}
              onClick={() => goToSlot(currentSlotIndex - 1)}
            >
              ← Previous
            </button>
          )}
          <button
            type="button"
            className="btn-start-workout"
            style={{ flex: 2, justifyContent: 'center', padding: '14px' }}
            onClick={handleNextOrFinish}
          >
            {currentSlotIndex < slots.length - 1 ? 'Next Exercise →' : 'Complete & Save Workout'}
          </button>
        </div>
      </div>
    </div>
  );
}
