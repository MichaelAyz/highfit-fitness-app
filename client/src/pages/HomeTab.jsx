import MetricCards from '../components/MetricCards';
import TrendingCard from '../components/TrendingCard';
import PopularCollections from '../components/PopularCollections';
import GoalProgressList from '../components/GoalProgressList';
import LatestActivityList from '../components/LatestActivityList';

export default function HomeTab({ 
  currentUser,
  settings,
  userData,
  lifestyleScores, 
  nutrition, 
  trainingStrategy, 
  currentWorkout, 
  activities = [],
  onStartWorkout, 
  onSelectCollection 
}) {
  const weightUnit = settings?.weightUnit || userData?.weightUnit || 'kg';
  return (
    <div>
      <div className="responsive-dashboard-grid">
        <div>
          {/* Metrics Section */}
          <MetricCards 
            lifestyleScores={lifestyleScores} 
            nutrition={nutrition} 
            strategy={trainingStrategy} 
          />

          {/* Trending Workout Card */}
          <TrendingCard 
            todayWorkout={currentWorkout}
            timeAvailable={userData?.timeAvailable}
            onStartWorkout={onStartWorkout} 
          />
        </div>

        <div>
          {/* Goal Progress Ring List */}
          <GoalProgressList 
            userId={currentUser?.id || 'guest'}
            goal={userData?.goal}
            targetCalories={nutrition?.target_calories}
            proteinTarget={nutrition?.protein_target}
            weightUnit={weightUnit}
            activities={activities}
            targetFrequency={trainingStrategy?.frequency_cap || 3}
          />

          {/* Latest Activity Stream (With zero-state for fresh users) */}
          <LatestActivityList 
            activities={activities}
            onSelectWorkout={onStartWorkout} 
          />
        </div>
      </div>

      {/* Workout Collections */}
      <PopularCollections 
        onSelectCollection={onSelectCollection} 
      />
    </div>
  );
}
