import { Play, Clock, Dumbbell } from 'lucide-react';

export default function TrendingCard({ todayWorkout, timeAvailable, onStartWorkout }) {
  const workoutTitle = todayWorkout?.day || 'Day 1 Workout';
  const slotCount = todayWorkout?.slots?.length || 0;

  return (
    <div>
      <div className="section-header">
        <h2 className="section-title">Next Workout</h2>
        <button 
          className="section-action-link"
          onClick={onStartWorkout}
        >
          View Live
        </button>
      </div>

      <div className="trending-banner">
        <div className="trending-tags">
          <span className="trending-tag">Strength Focus</span>
          <span className="trending-tag">{slotCount} Exercises</span>
        </div>

        <h3 className="trending-title">{workoutTitle}</h3>
        <p className="trending-desc">
          Tailored movement selection matching your recovery level and available equipment.
        </p>

        <div className="trending-footer">
          <div className="trending-meta">
            <div className="trending-meta-item">
              <Dumbbell size={15} color="#FF6433" />
              <span>{slotCount} slots</span>
            </div>
            {timeAvailable ? (
              <div className="trending-meta-item">
                <Clock size={15} color="#A0AEC0" />
                <span>{timeAvailable} min target</span>
              </div>
            ) : null}
          </div>

          <button 
            className="btn-start-workout"
            onClick={onStartWorkout}
          >
            <Play size={14} fill="#FFF" />
            Start Session
          </button>
        </div>
      </div>
    </div>
  );
}
