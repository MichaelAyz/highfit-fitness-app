import { useState, useEffect } from 'react';
import Header from './components/Header.jsx';
import BottomNav from './components/BottomNav.jsx';
import SideDrawer from './components/SideDrawer.jsx';
import FreshWelcomeView from './components/FreshWelcomeView.jsx';
import HomeTab from './pages/HomeTab.jsx';
import PlanTab from './pages/PlanTab.jsx';
import StatsTab from './pages/StatsTab.jsx';
import DiscoverTab from './pages/DiscoverTab.jsx';
import ProfileTab from './pages/ProfileTab.jsx';
import LiveTimerModal from './components/LiveTimerModal.jsx';
import OnboardingModal from './components/OnboardingModal.jsx';
import AlternativesModal from './components/AlternativesModal.jsx';
import AuthModal from './components/AuthModal.jsx';
import ResetConfirmModal from './components/ResetConfirmModal.jsx';
import {
  fallbackUserData,
  fallbackSimulation,
  fetchExercises,
  fetchCurrentUser,
  logoutAccount,
  updateUserSettings,
  saveActivePlan,
  logWorkoutSession
} from './services/api.js';
import {
  syncDailyNotifications,
  buildWorkoutEventNotifications,
  saveNotifications
} from './utils/notifications.js';
import './styles/theme.css';

const DEFAULT_SETTINGS = {
  theme: 'light',
  weightUnit: 'kg',
  heightUnit: 'cm',
  soundEnabled: true
};

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

function mapLogToActivity(log) {
  const dateObj = log.completed_at ? new Date(log.completed_at) : new Date();
  const isToday = dateObj.toDateString() === new Date().toDateString();
  return {
    id: log.id,
    title: log.day_label || 'Workout Completed',
    category: 'Logged Session',
    date: isToday ? 'Today' : dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    completed_at: log.completed_at,
    duration_seconds: Number(log.duration_seconds) || 0,
    total_volume_kg: Number(log.total_volume_kg) || 0,
    sets_completed: Number(log.sets_completed) || 0,
    sets: log.sets || [],
    reps: `${Number(log.sets_completed) || 0} sets logged`,
    completed: true,
    color: '#10E57A'
  };
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Account & per-user settings
  const [currentUser, setCurrentUser] = useState(() => readStorage('highfit_account', null));
  const [settings, setSettings] = useState(() => readStorage('highfit_settings', DEFAULT_SETTINGS));

  // Onboarding state
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(() => {
    return localStorage.getItem('highfit_has_onboarded') === 'true';
  });

  // Per-tab entry gate: resets automatically when the browser tab is closed
  // so reopening the app offers "Continue as <Name>" or "Log in Afresh"
  const [enteredApp, setEnteredApp] = useState(() => {
    try {
      return sessionStorage.getItem('highfit_tab_entered') === 'true';
    } catch {
      return false;
    }
  });

  const enterAppInTab = () => {
    setEnteredApp(true);
    try {
      sessionStorage.setItem('highfit_tab_entered', 'true');
    } catch {
      // ignore storage errors
    }
  };

  // User domain state
  const [userData, setUserData] = useState(() => readStorage('highfit_user_data', fallbackUserData));
  const [lifestyleScores, setLifestyleScores] = useState(() => readStorage('highfit_lifestyle', fallbackSimulation.lifestyle_scores));
  const [trainingStrategy, setTrainingStrategy] = useState(() => readStorage('highfit_strategy', fallbackSimulation.training_strategy));
  const [nutrition, setNutrition] = useState(() => readStorage('highfit_nutrition', fallbackSimulation.nutrition));
  const [plan, setPlan] = useState(() => readStorage('highfit_plan', fallbackSimulation));
  const [activities, setActivities] = useState(() => readStorage('highfit_activities', []));
  const [allExercises, setAllExercises] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Modals
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showLiveWorkout, setShowLiveWorkout] = useState(false);
  const [activeWorkoutForSession, setActiveWorkoutForSession] = useState(null);
  const [slotForAlternatives, setSlotForAlternatives] = useState(null);
  const [slotMeta, setSlotMeta] = useState(null);

  // Sync dark/light theme attribute on <html>
  useEffect(() => {
    document.documentElement.dataset.theme = settings?.theme === 'dark' ? 'dark' : 'light';
  }, [settings?.theme]);

  // Generate once-per-day session reminder + daily motivation tip on app open
  useEffect(() => {
    if (!hasCompletedOnboarding) {
      setNotifications([]);
      return;
    }
    const nextList = syncDailyNotifications({
      userId: currentUser?.id || 'guest',
      plan,
      activities
    });
    setNotifications(nextList);
  }, [hasCompletedOnboarding, currentUser?.id, plan, activities.length]);

  const clearLocalSessionState = () => {
    localStorage.removeItem('highfit_has_onboarded');
    localStorage.removeItem('highfit_account');
    localStorage.removeItem('highfit_settings');
    localStorage.removeItem('highfit_user_data');
    localStorage.removeItem('highfit_lifestyle');
    localStorage.removeItem('highfit_strategy');
    localStorage.removeItem('highfit_nutrition');
    localStorage.removeItem('highfit_plan');
    localStorage.removeItem('highfit_activities');

    setCurrentUser(null);
    setSettings(DEFAULT_SETTINGS);
    setHasCompletedOnboarding(false);
    setEnteredApp(false);
    try {
      sessionStorage.removeItem('highfit_tab_entered');
    } catch {
      // ignore
    }
    setUserData(fallbackUserData);
    setLifestyleScores(fallbackSimulation.lifestyle_scores);
    setTrainingStrategy(fallbackSimulation.training_strategy);
    setNutrition(fallbackSimulation.nutrition);
    setPlan(fallbackSimulation);
    setActivities([]);
    setNotifications([]);
  };

  const applyHydratedAccount = (account) => {
    if (!account?.user) return;
    // Always reset domain slices cleanly first so a new user never inherits prior browser cache
    setCurrentUser(account.user);
    localStorage.setItem('highfit_account', JSON.stringify(account.user));

    const nextSettings = account.settings || DEFAULT_SETTINGS;
    setSettings(nextSettings);
    localStorage.setItem('highfit_settings', JSON.stringify(nextSettings));

    const nextAssessment = account.profile?.assessment || fallbackUserData;
    setUserData(nextAssessment);
    localStorage.setItem('highfit_user_data', JSON.stringify(nextAssessment));

    const c = account.profile?.constraints || {};
    const nextLifestyle = c.lifestyle_scores || fallbackSimulation.lifestyle_scores;
    const nextStrategy = c.training_strategy || fallbackSimulation.training_strategy;
    const nextNutrition = c.nutrition || fallbackSimulation.nutrition;
    setLifestyleScores(nextLifestyle);
    setTrainingStrategy(nextStrategy);
    setNutrition(nextNutrition);
    localStorage.setItem('highfit_lifestyle', JSON.stringify(nextLifestyle));
    localStorage.setItem('highfit_strategy', JSON.stringify(nextStrategy));
    localStorage.setItem('highfit_nutrition', JSON.stringify(nextNutrition));

    if (account.activePlan?.days?.length > 0) {
      setPlan(account.activePlan);
      localStorage.setItem('highfit_plan', JSON.stringify(account.activePlan));
      setHasCompletedOnboarding(true);
      localStorage.setItem('highfit_has_onboarded', 'true');
    } else {
      setPlan(fallbackSimulation);
      localStorage.removeItem('highfit_plan');
      setHasCompletedOnboarding(false);
      localStorage.removeItem('highfit_has_onboarded');
    }

    const mappedLogs = Array.isArray(account.workoutLogs)
      ? account.workoutLogs.map(mapLogToActivity)
      : [];
    setActivities(mappedLogs);
    localStorage.setItem('highfit_activities', JSON.stringify(mappedLogs));
  };

  // Hydrate authenticated session + exercise catalog on mount
  useEffect(() => {
    let cancelled = false;
    async function bootstrap() {
      const [sessionData, list] = await Promise.all([fetchCurrentUser(), fetchExercises()]);
      if (cancelled) return;

      if (sessionData?.user) {
        applyHydratedAccount(sessionData);
      } else if (sessionData === null && localStorage.getItem('highfit_account')) {
        // Server session cookie expired or was cleared — wipe stale cached user state
        clearLocalSessionState();
      }

      if (list && list.length > 0) {
        setAllExercises(list);
      } else {
        import('../../src/data/exercises.js')
          .then((module) => {
            if (!cancelled) setAllExercises(module.exercises || []);
          })
          .catch((err) => {
            console.warn('Fallback exercise load failed:', err.message);
          });
      }
    }
    bootstrap();
    return () => { cancelled = true; };
  }, []);

  const handleUpdateSettings = async (partial) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      localStorage.setItem('highfit_settings', JSON.stringify(next));
      return next;
    });
    if (currentUser) {
      try {
        const res = await updateUserSettings(partial);
        if (res?.settings) {
          setSettings(res.settings);
          localStorage.setItem('highfit_settings', JSON.stringify(res.settings));
        }
      } catch (err) {
        console.warn('Settings sync failed:', err.message);
      }
    }
  };

  const handleStartWorkout = (workout) => {
    setActiveWorkoutForSession(workout || plan.days[0]);
    setShowLiveWorkout(true);
  };

  const handleCompleteWorkout = async (completedRecord) => {
    const normalized = {
      ...completedRecord,
      completed_at: completedRecord.completed_at || new Date().toISOString(),
      duration_seconds: Number(completedRecord.duration_seconds) || 0,
      total_volume_kg: Number(completedRecord.total_volume_kg) || 0,
      sets_completed: Number(completedRecord.sets_completed) || 0
    };

    setActivities((prev) => {
      const updated = [normalized, ...prev];
      localStorage.setItem('highfit_activities', JSON.stringify(updated));
      return updated;
    });

    // Push real workout completion & level-up notifications
    const eventItems = buildWorkoutEventNotifications(
      normalized,
      settings?.weightUnit || userData?.weightUnit || 'kg'
    );
    setNotifications((prev) => {
      const merged = [...eventItems, ...prev].slice(0, 20);
      saveNotifications(currentUser?.id || 'guest', merged);
      return merged;
    });

    if (currentUser) {
      try {
        await logWorkoutSession({
          plan_id: plan?.id || null,
          day_label: normalized.title,
          completed_at: normalized.completed_at,
          duration_seconds: normalized.duration_seconds,
          total_volume_kg: normalized.total_volume_kg,
          sets_completed: normalized.sets_completed,
          sets: normalized.sets || []
        });
      } catch (err) {
        console.warn('Failed to persist workout log:', err.message);
      }
    }
  };

  const handleOpenAlternatives = (slot, slotIndex, dayIndex, equipmentContext = null) => {
    setSlotForAlternatives(slot);
    setSlotMeta({ slotIndex, dayIndex, equipmentContext });
  };

  const handleSelectAlternative = async (newExercise) => {
    if (!slotMeta || !plan) return;
    const { dayIndex, slotIndex } = slotMeta;

    const updatedDays = [...plan.days];
    const targetDay = { ...updatedDays[dayIndex] };
    const targetSlots = [...targetDay.slots];

    targetSlots[slotIndex] = {
      ...targetSlots[slotIndex],
      selected_exercise_id: newExercise.id,
      selected_exercise_name: newExercise.name,
      equipment: newExercise.equipment,
      images: newExercise.images || [],
      form_cues: newExercise.form_cues || [],
      reason: `Customized choice: selected ${newExercise.name} for balanced mechanics.`
    };

    targetDay.slots = targetSlots;
    updatedDays[dayIndex] = targetDay;
    const newPlan = { ...plan, days: updatedDays };
    setPlan(newPlan);
    localStorage.setItem('highfit_plan', JSON.stringify(newPlan));

    if (currentUser) {
      try {
        await saveActivePlan(newPlan);
      } catch (err) {
        console.warn('Failed to sync exercise swap:', err.message);
      }
    }
  };

  const handlePlanGenerated = (result) => {
    if (result.user) {
      setCurrentUser(result.user);
      localStorage.setItem('highfit_account', JSON.stringify(result.user));
    }
    if (result.settings) {
      setSettings(result.settings);
      localStorage.setItem('highfit_settings', JSON.stringify(result.settings));
    }
    if (result.userData) {
      setUserData(result.userData);
      localStorage.setItem('highfit_user_data', JSON.stringify(result.userData));
    }
    if (result.lifestyleScores) {
      setLifestyleScores(result.lifestyleScores);
      localStorage.setItem('highfit_lifestyle', JSON.stringify(result.lifestyleScores));
    }
    if (result.trainingStrategy) {
      setTrainingStrategy(result.trainingStrategy);
      localStorage.setItem('highfit_strategy', JSON.stringify(result.trainingStrategy));
    }
    if (result.nutrition) {
      setNutrition(result.nutrition);
      localStorage.setItem('highfit_nutrition', JSON.stringify(result.nutrition));
    }
    if (result.plan) {
      const parsedPlan = result.plan.days ? result.plan : { days: result.plan };
      setPlan(parsedPlan);
      localStorage.setItem('highfit_plan', JSON.stringify(parsedPlan));
    }

    setHasCompletedOnboarding(true);
    localStorage.setItem('highfit_has_onboarded', 'true');
    enterAppInTab();
    setActiveTab('plan');
  };

  const handleSwitchAccountFromWelcome = async () => {
    await handleResetToFreshUser();
    setShowLoginModal(true);
  };

  const isInsideApp = hasCompletedOnboarding && enteredApp;

  const handleResetToFreshUser = async () => {
    try {
      await logoutAccount();
    } catch {
      // Ignore if backend unreachable
    }
    clearLocalSessionState();
    setActiveTab('home');
    setShowOnboarding(false);
    setShowLiveWorkout(false);
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => {
      const updated = prev.map((n) => ({ ...n, read: true }));
      saveNotifications(currentUser?.id || 'guest', updated);
      return updated;
    });
  };

  const handleClearNotifications = () => {
    setNotifications([]);
    saveNotifications(currentUser?.id || 'guest', []);
  };

  return (
    <div className="app-viewport">
      <div className="mobile-frame">
        {/* Only render app header, side drawer, and navigation AFTER entering the app */}
        {isInsideApp && (
          <>
            <Header
              onOpenMenu={() => setIsMenuOpen(true)}
              onOpenProfile={() => setActiveTab('profile')}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              showDesktopNav={isInsideApp}
              userName={currentUser?.name || ''}
              notifications={notifications}
              onMarkAllRead={handleMarkAllNotificationsRead}
              onClearNotifications={handleClearNotifications}
            />

            <SideDrawer
              isOpen={isMenuOpen}
              onClose={() => setIsMenuOpen(false)}
              activeTab={activeTab}
              setActiveTab={setActiveTab}
              onOpenOnboarding={() => setShowOnboarding(true)}
              onResetToFreshUser={() => setShowResetModal(true)}
            />
          </>
        )}

        {/* Full-bleed Welcome Hero (fresh visitor OR returning user opening a new tab) */}
        {!isInsideApp ? (
          <FreshWelcomeView
            returningUser={hasCompletedOnboarding && currentUser ? currentUser : null}
            onContinueSession={enterAppInTab}
            onSwitchAccount={handleSwitchAccountFromWelcome}
            onStartAssessment={() => setShowOnboarding(true)}
            onOpenLogin={() => setShowLoginModal(true)}
          />
        ) : (
          <main className="screen-scroll-container">
            {activeTab === 'home' && (
              <HomeTab
                currentUser={currentUser}
                settings={settings}
                userData={userData}
                lifestyleScores={lifestyleScores}
                nutrition={nutrition}
                trainingStrategy={trainingStrategy}
                currentWorkout={plan?.days?.[0]}
                activities={activities}
                onStartWorkout={() => handleStartWorkout(plan?.days?.[0])}
                onSelectCollection={() => setActiveTab('discover')}
              />
            )}

            {activeTab === 'plan' && (
              <PlanTab
                plan={plan}
                onStartWorkout={handleStartWorkout}
                onOpenAlternatives={handleOpenAlternatives}
                onOpenOnboarding={() => setShowOnboarding(true)}
              />
            )}

            {activeTab === 'stats' && (
              <StatsTab
                currentUser={currentUser}
                userData={userData}
                settings={settings}
                trainingStrategy={trainingStrategy}
                nutrition={nutrition}
                activities={activities}
              />
            )}

            {activeTab === 'discover' && (
              <DiscoverTab
                exercises={allExercises}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            )}

            {activeTab === 'profile' && (
              <ProfileTab
                currentUser={currentUser}
                settings={settings}
                userData={userData}
                lifestyleScores={lifestyleScores}
                nutrition={nutrition}
                trainingStrategy={trainingStrategy}
                plan={plan}
                activities={activities}
                onUpdateSettings={handleUpdateSettings}
                onOpenOnboarding={() => setShowOnboarding(true)}
                onLogout={handleResetToFreshUser}
                onResetToFreshUser={() => setShowResetModal(true)}
              />
            )}
          </main>
        )}

        {/* Fixed Mobile Bottom Navigation Dock (4 tabs) */}
        {isInsideApp && (
          <BottomNav
            activeTab={activeTab}
            setActiveTab={setActiveTab}
          />
        )}

        {/* Live Workout Session & Rest Timer Modal */}
        {showLiveWorkout && (
          <LiveTimerModal
            workout={activeWorkoutForSession}
            activities={activities}
            weightUnit={settings?.weightUnit || userData?.weightUnit || 'kg'}
            soundEnabled={settings?.soundEnabled !== false}
            onClose={() => setShowLiveWorkout(false)}
            onCompleteWorkout={handleCompleteWorkout}
          />
        )}

        {/* Onboarding & Value-First Assessment Stepper */}
        {showOnboarding && (
          <OnboardingModal
            initialData={hasCompletedOnboarding ? userData : null}
            currentUser={currentUser}
            settings={settings}
            onClose={() => setShowOnboarding(false)}
            onPlanGenerated={handlePlanGenerated}
          />
        )}

        {/* Returning User Login Modal */}
        {showLoginModal && (
          <AuthModal
            onClose={() => setShowLoginModal(false)}
            onLoginSuccess={(account) => {
              applyHydratedAccount(account);
              if (account.activePlan?.days?.length > 0) {
                enterAppInTab();
              } else {
                setShowOnboarding(true);
              }
            }}
            onStartAssessment={() => setShowOnboarding(true)}
          />
        )}

        {/* Friendly Start Fresh Confirmation Modal */}
        {showResetModal && (
          <ResetConfirmModal
            onConfirm={handleResetToFreshUser}
            onClose={() => setShowResetModal(false)}
          />
        )}

        {/* Alternatives / Slot Swap Drawer (respects per-day Gym/Home equipment context) */}
        {slotForAlternatives && (
          <AlternativesModal
            slot={slotForAlternatives}
            allExercises={allExercises}
            userInjuries={userData?.injuries || []}
            userEquipment={slotMeta?.equipmentContext?.allowed_equipment || userData?.equipment_access || []}
            dayLocation={slotMeta?.equipmentContext?.location || null}
            onSelectAlternative={handleSelectAlternative}
            onClose={() => setSlotForAlternatives(null)}
          />
        )}
      </div>
    </div>
  );
}
