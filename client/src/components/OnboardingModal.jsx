import { useState, useRef, useEffect } from 'react';
import { X, ArrowRight, ShieldCheck, Building2, Home as HomeIcon, Layers } from 'lucide-react';
import { analyzeUserData, generateWorkoutPlan, signupAccount, loginAccount } from '../services/api';

const SLEEP_OPTIONS = [
  { value: 'Low', label: 'Under 5 hrs', sub: 'Short sleep' },
  { value: 'Med', label: '5–7 hrs', sub: 'Average' },
  { value: 'High', label: '7+ hrs', sub: 'Well rested' }
];

const GYM_DEFAULTS = ['Barbell', 'Dumbbell', 'Machine', 'Cable', 'Bodyweight', 'Band'];
const HOME_DEFAULTS = ['Bodyweight', 'Dumbbell', 'Band'];

const INJURY_OPTIONS = [
  { id: 'lower_back_load', label: 'Lower Back Sensitivity' },
  { id: 'shoulder_impingement', label: 'Shoulder Pain / Impingement' },
  { id: 'knee_acute_pain', label: 'Knee Pain' },
  { id: 'wrist_pain', label: 'Wrist / Forearm Strain' },
  { id: 'neck_strain', label: 'Neck / Upper Trap Tension' },
  { id: 'elbow_pain', label: 'Elbow Tendonitis' },
  { id: 'hip_impingement', label: 'Hip / Groin Tightness' },
  { id: 'ankle_instability', label: 'Ankle Instability' }
];

const FOCUS_OPTIONS = [
  { id: 'balanced', label: 'Balanced Full Body' },
  { id: 'bigger_arms', label: 'Bigger Arms' },
  { id: 'wider_back', label: 'Wider Back' },
  { id: 'bigger_chest', label: 'Bigger Chest & Shoulders' },
  { id: 'stronger_legs', label: 'Stronger Legs & Glutes' },
  { id: 'less_belly_fat', label: 'Less Belly Fat & Toned Core' }
];

function cmToFtIn(cm) {
  const totalIn = Math.max(0, Math.round(cm / 2.54));
  return { ft: Math.floor(totalIn / 12), inch: totalIn % 12 };
}

export default function OnboardingModal({ initialData, currentUser, settings, onClose, onPlanGenerated }) {
  const [step, setStep] = useState(1);
  const [weightUnit, setWeightUnit] = useState(settings?.weightUnit || initialData?.weightUnit || 'kg');
  const [heightUnit, setHeightUnit] = useState(settings?.heightUnit || initialData?.heightUnit || 'cm');

  // Value-first account creation fields (shown at Step 4 only for guests)
  const [authMode, setAuthMode] = useState('signup');
  const [accountName, setAccountName] = useState('');
  const [accountEmail, setAccountEmail] = useState('');
  const [accountPassword, setAccountPassword] = useState('');

  // Input states in both units (blank for fresh users, pre-filled when editing an existing profile)
  const hasInitialKg = initialData?.weightKg !== undefined && initialData?.weightKg !== null && initialData?.weightKg !== '';
  const hasInitialCm = initialData?.heightCm !== undefined && initialData?.heightCm !== null && initialData?.heightCm !== '';
  const initialFtIn = hasInitialCm ? cmToFtIn(Number(initialData.heightCm)) : { ft: '', inch: '' };

  const [weightKg, setWeightKg] = useState(hasInitialKg ? Number(initialData.weightKg) : '');
  const [weightLbs, setWeightLbs] = useState(hasInitialKg ? Math.round(Number(initialData.weightKg) * 2.20462) : '');

  const [heightCm, setHeightCm] = useState(hasInitialCm ? Number(initialData.heightCm) : '');
  const [heightFeet, setHeightFeet] = useState(initialFtIn.ft);
  const [heightInches, setHeightInches] = useState(initialFtIn.inch);

  const normalizeLevel = (v) => (v === 'Mid' ? 'Med' : (v || ''));

  const [formData, setFormData] = useState({
    age: initialData?.age ?? '',
    gender: initialData?.gender || '',
    goal: initialData?.goal || '',
    focusAreas: Array.isArray(initialData?.focusAreas) ? initialData.focusAreas.slice(0, 2) : [],
    sleepQuality: normalizeLevel(initialData?.sleepQuality),
    stressLevel: normalizeLevel(initialData?.stressLevel),
    timeAvailable: initialData?.timeAvailable ?? '',
    daysAvailable: initialData?.daysAvailable ?? '',
    trainingLocation: initialData?.trainingLocation || '', // 'gym' | 'home' | 'mixed'
    gymDaysPerWeek: initialData?.gymDaysPerWeek || 2,
    homeEquipment: initialData?.homeEquipment || HOME_DEFAULTS,
    equipment_access: initialData?.equipment_access || GYM_DEFAULTS,
    injuries: initialData?.injuries || []
  });

  const [analyzedResults, setAnalyzedResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const inFlightRef = useRef(false);
  const abortRef = useRef(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const equipmentOptions = ['Barbell', 'Dumbbell', 'Bodyweight', 'Machine', 'Cable', 'Band'];

  // Weight conversion handlers
  const handleWeightKgChange = (val) => {
    if (val === '') {
      setWeightKg('');
      setWeightLbs('');
      return;
    }
    const num = Number(val);
    setWeightKg(val);
    setWeightLbs(Number.isFinite(num) ? Math.round(num * 2.20462) : '');
  };

  const handleWeightLbsChange = (val) => {
    if (val === '') {
      setWeightLbs('');
      setWeightKg('');
      return;
    }
    const num = Number(val);
    setWeightLbs(val);
    setWeightKg(Number.isFinite(num) ? Math.round((num / 2.20462) * 10) / 10 : '');
  };

  // Height conversion handlers
  const handleHeightCmChange = (val) => {
    if (val === '') {
      setHeightCm('');
      setHeightFeet('');
      setHeightInches('');
      return;
    }
    const num = Number(val);
    setHeightCm(val);
    if (Number.isFinite(num)) {
      const { ft, inch } = cmToFtIn(num);
      setHeightFeet(ft);
      setHeightInches(inch);
    }
  };

  const handleHeightFtInChange = (ft, inch) => {
    setHeightFeet(ft);
    setHeightInches(inch);
    if (ft === '' && inch === '') {
      setHeightCm('');
      return;
    }
    const f = Number(ft) || 0;
    const i = Number(inch) || 0;
    setHeightCm(Math.round(f * 30.48 + i * 2.54));
  };

  const validateStep1 = () => {
    if (!formData.goal) {
      setErrorMsg('Please select your main fitness goal.');
      return false;
    }
    const ageNum = formData.age === '' ? NaN : Number(formData.age);
    if (!Number.isFinite(ageNum) || ageNum < 18 || ageNum > 65) {
      setErrorMsg('Please enter an age between 18 and 65.');
      return false;
    }
    if (!formData.gender) {
      setErrorMsg('Please select your gender.');
      return false;
    }
    const weightNum = weightKg === '' ? NaN : Number(weightKg);
    if (!Number.isFinite(weightNum) || weightNum < 30 || weightNum > 300) {
      setErrorMsg('Please enter a valid weight (30–300 kg / 66–660 lbs).');
      return false;
    }
    const heightNum = heightCm === '' ? NaN : Number(heightCm);
    if (!Number.isFinite(heightNum) || heightNum < 100 || heightNum > 250) {
      setErrorMsg('Please enter a valid height (100–250 cm / 3\'4"–8\'2").');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const validateStep2 = () => {
    if (!formData.sleepQuality) {
      setErrorMsg('Please select how many hours you typically sleep per night.');
      return false;
    }
    if (!formData.stressLevel) {
      setErrorMsg('Please select your current stress level.');
      return false;
    }
    const timeNum = formData.timeAvailable === '' ? NaN : Number(formData.timeAvailable);
    if (!Number.isFinite(timeNum) || timeNum < 15 || timeNum > 240) {
      setErrorMsg('Please enter a workout duration between 15 and 240 minutes.');
      return false;
    }
    const daysNum = formData.daysAvailable === '' ? NaN : Number(formData.daysAvailable);
    if (!Number.isFinite(daysNum) || daysNum < 2 || daysNum > 6) {
      setErrorMsg('Please enter days per week between 2 and 6.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const validateStep3 = () => {
    if (!formData.trainingLocation) {
      setErrorMsg('Please select where you will train.');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleLocationSelect = (loc) => {
    if (loc === 'gym') {
      setFormData({ ...formData, trainingLocation: 'gym', equipment_access: GYM_DEFAULTS });
    } else if (loc === 'home') {
      const homeGear = formData.homeEquipment?.length > 0 ? formData.homeEquipment : HOME_DEFAULTS;
      setFormData({ ...formData, trainingLocation: 'home', homeEquipment: homeGear, equipment_access: homeGear });
    } else {
      const totalDays = Number(formData.daysAvailable) || 3;
      const maxGymDays = Math.max(1, totalDays - 1);
      const gymDays = Math.min(formData.gymDaysPerWeek || 2, maxGymDays);
      setFormData({
        ...formData,
        trainingLocation: 'mixed',
        gymDaysPerWeek: gymDays,
        equipment_access: GYM_DEFAULTS
      });
    }
  };

  const handleEquipmentToggle = (item, targetField = 'equipment_access') => {
    const list = formData[targetField] || [];
    const next = list.includes(item) ? list.filter(i => i !== item) : [...list, item];
    const safeNext = next.length > 0 ? next : ['Bodyweight'];
    if (targetField === 'homeEquipment' && formData.trainingLocation === 'home') {
      setFormData({ ...formData, homeEquipment: safeNext, equipment_access: safeNext });
    } else {
      setFormData({ ...formData, [targetField]: safeNext });
    }
  };

  const handleFocusToggle = (focusId) => {
    if (focusId === 'balanced') {
      setFormData({ ...formData, focusAreas: [] });
      return;
    }
    const list = formData.focusAreas || [];
    if (list.includes(focusId)) {
      setFormData({ ...formData, focusAreas: list.filter((f) => f !== focusId) });
    } else if (list.length < 2) {
      setFormData({ ...formData, focusAreas: [...list, focusId] });
    } else {
      // Keep max 2 focuses by replacing the earliest selection smoothly
      setFormData({ ...formData, focusAreas: [list[1], focusId] });
    }
  };

  const handleInjuryToggle = (id) => {
    const list = formData.injuries || [];
    if (list.includes(id)) {
      setFormData({ ...formData, injuries: list.filter(i => i !== id) });
    } else {
      setFormData({ ...formData, injuries: [...list, id] });
    }
  };

  const buildApiPayload = () => ({
    ...formData,
    age: Number(formData.age),
    timeAvailable: Number(formData.timeAvailable),
    daysAvailable: Number(formData.daysAvailable),
    weightKg: Number(weightKg),
    heightCm: Number(heightCm),
    weightUnit,
    heightUnit,
    trainingLocation: formData.trainingLocation || 'gym',
    gymEquipment: formData.trainingLocation === 'gym' ? formData.equipment_access : GYM_DEFAULTS,
    homeEquipment: formData.homeEquipment?.length > 0 ? formData.homeEquipment : ['Bodyweight'],
    sleepQuality: normalizeLevel(formData.sleepQuality) || 'Med',
    stressLevel: normalizeLevel(formData.stressLevel) || 'Med',
  });

  // Step 3 -> 4: Run /api/v1/analyze to review plain-English plan summary
  const handleProceedToReview = async () => {
    if (!validateStep3()) return;
    if (inFlightRef.current) return;
    inFlightRef.current = true;
    setErrorMsg('');
    setLoading(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const results = await analyzeUserData(buildApiPayload(), controller.signal);
      setAnalyzedResults(results);
      setStep(4);
    } catch (e) {
      if (e.name !== 'AbortError') {
        console.error(e);
        setErrorMsg(e.message || 'Could not analyze profile. Check your inputs.');
      }
    } finally {
      inFlightRef.current = false;
      setLoading(false);
    }
  };

  // Final Step: Value-first account creation (if guest) + Generate & Persist Plan
  const handleFinalizePlan = async () => {
    if (inFlightRef.current || !analyzedResults) return;
    setErrorMsg('');

    if (!currentUser) {
      if (authMode === 'signup' && accountName.trim().length < 2) {
        setErrorMsg('Please enter your name (at least 2 characters) to save your plan.');
        return;
      }
      if (!accountEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(accountEmail.trim())) {
        setErrorMsg('Please enter a valid email address.');
        return;
      }
      if (accountPassword.length < 6) {
        setErrorMsg('Password must be at least 6 characters.');
        return;
      }
    }

    inFlightRef.current = true;
    setLoading(true);

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    const apiPayload = buildApiPayload();

    try {
      let authedUser = currentUser;
      let updatedSettings = { ...(settings || {}), weightUnit, heightUnit };

      if (!authedUser) {
        if (authMode === 'signup') {
          const authRes = await signupAccount({
            name: accountName.trim(),
            email: accountEmail.trim(),
            password: accountPassword,
            settings: updatedSettings
          });
          authedUser = authRes.user;
          updatedSettings = authRes.settings || updatedSettings;
        } else {
          const authRes = await loginAccount({
            email: accountEmail.trim(),
            password: accountPassword
          });
          authedUser = authRes.user;
          updatedSettings = { ...(authRes.settings || {}), weightUnit, heightUnit };
        }
      }

      const response = await generateWorkoutPlan({
        user_id: authedUser?.id,
        constraints: {
          nutrition: analyzedResults.nutrition,
          lifestyle_scores: analyzedResults.lifestyle_scores,
          training_strategy: analyzedResults.training_strategy
        },
        simulation: analyzedResults.simulation,
        raw_input: apiPayload
      }, controller.signal);

      onPlanGenerated({
        user: authedUser,
        settings: updatedSettings,
        userData: apiPayload,
        lifestyleScores: analyzedResults.lifestyle_scores,
        trainingStrategy: analyzedResults.training_strategy,
        nutrition: analyzedResults.nutrition,
        plan: {
          ...(response.plan || response),
          id: response.plan_id,
          generation_source: response.generation_source || response.plan?.generation_source || 'solver'
        }
      });
      onClose();
    } catch (err) {
      if (err.name !== 'AbortError') {
        console.error(err);
        setErrorMsg(err.message || 'Plan creation failed. Please try again.');
      }
    } finally {
      inFlightRef.current = false;
      setLoading(false);
    }
  };

  const summary = analyzedResults?.summary || analyzedResults?.simulation?.summary;
  const maxGymDaysChoice = Math.max(1, (Number(formData.daysAvailable) || 3) - 1);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)' }}>
              {step === 4 ? 'Your Personalized Plan Summary' : 'Personalized Assessment'}
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Step {step} of 4 · Tailored to your goals, sleep, and setup
            </p>
          </div>
          <button onClick={onClose} className="header-btn" style={{ width: '32px', height: '32px' }}>
            <X size={16} />
          </button>
        </div>

        {errorMsg && (
          <div style={{
            background: '#FFEBEE',
            border: '1px solid #FFCDD2',
            color: '#C62828',
            borderRadius: 'var(--radius-sm)',
            padding: '10px 12px',
            fontSize: '12px',
            fontWeight: '600',
            marginBottom: '14px'
          }}>
            {errorMsg}
          </div>
        )}

        {/* STEP 1: BIOMETRICS & GOAL */}
        {step === 1 && (
          <div>
            <div className="form-group">
              <label className="form-label">What is your main fitness goal?</label>
              <div className="pill-group">
                {['MuscleGain', 'FatLoss'].map((g) => (
                  <button
                    key={g}
                    type="button"
                    className={`pill-item ${formData.goal === g ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, goal: g })}
                  >
                    {g === 'MuscleGain' ? 'Build Muscle (+250 kcal)' : 'Lose Fat (Safe Deficit)'}
                  </button>
                ))}
              </div>
            </div>

            {/* SPECIALIZED FOCUS GOALS (Optional, up to 2) */}
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label className="form-label" style={{ margin: 0 }}>Specialize your focus (Optional, up to 2)</label>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600' }}>
                  {(formData.focusAreas || []).length}/2 selected
                </span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {FOCUS_OPTIONS.map((f) => {
                  const active = f.id === 'balanced'
                    ? (formData.focusAreas || []).length === 0
                    : (formData.focusAreas || []).includes(f.id);
                  return (
                    <button
                      key={f.id}
                      type="button"
                      className={`pill-item ${active ? 'active' : ''}`}
                      style={{ fontSize: '12px', padding: '6px 11px' }}
                      onClick={() => handleFocusToggle(f.id)}
                    >
                      {active && f.id !== 'balanced' ? '✓ ' : ''}{f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Age</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="e.g. 25"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select
                  className="form-input"
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                >
                  <option value="" disabled>Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Unspecified">Prefer not to say</option>
                </select>
              </div>
            </div>

            {/* WEIGHT WITH KG / LBS TOGGLE */}
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label className="form-label" style={{ margin: 0 }}>Weight</label>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {['kg', 'lbs'].map((u) => (
                    <button
                      key={u}
                      type="button"
                      onClick={() => setWeightUnit(u)}
                      style={{
                        padding: '2px 8px',
                        fontSize: '11px',
                        fontWeight: '700',
                        borderRadius: '4px',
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

              {weightUnit === 'kg' ? (
                <input
                  type="number"
                  step="0.5"
                  className="form-input"
                  placeholder="e.g. 75 kg"
                  value={weightKg}
                  onChange={(e) => handleWeightKgChange(e.target.value)}
                />
              ) : (
                <input
                  type="number"
                  step="1"
                  className="form-input"
                  placeholder="e.g. 165 lbs"
                  value={weightLbs}
                  onChange={(e) => handleWeightLbsChange(e.target.value)}
                />
              )}
            </div>

            {/* HEIGHT WITH CM / FT+IN TOGGLE */}
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                <label className="form-label" style={{ margin: 0 }}>Height</label>
                <div style={{ display: 'flex', gap: '4px' }}>
                  {[
                    { id: 'cm', label: 'cm' },
                    { id: 'ft', label: 'ft / in' }
                  ].map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => setHeightUnit(u.id)}
                      style={{
                        padding: '2px 8px',
                        fontSize: '11px',
                        fontWeight: '700',
                        borderRadius: '4px',
                        border: '1px solid var(--border-light)',
                        background: heightUnit === u.id ? 'var(--primary-orange)' : 'var(--bg-surface-subtle)',
                        color: heightUnit === u.id ? '#FFF' : 'var(--text-secondary)',
                        cursor: 'pointer'
                      }}
                    >
                      {u.label}
                    </button>
                  ))}
                </div>
              </div>

              {heightUnit === 'cm' ? (
                <input
                  type="number"
                  className="form-input"
                  placeholder="e.g. 175 cm"
                  value={heightCm}
                  onChange={(e) => handleHeightCmChange(e.target.value)}
                />
              ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div>
                    <input
                      type="number"
                      placeholder="Feet"
                      className="form-input"
                      value={heightFeet}
                      onChange={(e) => handleHeightFtInChange(e.target.value, heightInches)}
                    />
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Feet</span>
                  </div>
                  <div>
                    <input
                      type="number"
                      placeholder="Inches"
                      className="form-input"
                      value={heightInches}
                      onChange={(e) => handleHeightFtInChange(heightFeet, e.target.value)}
                    />
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Inches</span>
                  </div>
                </div>
              )}
            </div>

            <button
              className="btn-start-workout"
              style={{ width: '100%', justifyContent: 'center', marginTop: '16px' }}
              onClick={() => { if (validateStep1()) setStep(2); }}
            >
              Continue to Sleep &amp; Schedule <ArrowRight size={16} />
            </button>
          </div>
        )}

        {/* STEP 2: LIFESTYLE, CONTIGUOUS SLEEP RANGES & AVAILABILITY */}
        {step === 2 && (
          <div>
            <div className="form-group">
              <label className="form-label">How many hours do you typically sleep per night?</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {SLEEP_OPTIONS.map((opt) => {
                  const active = formData.sleepQuality === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, sleepQuality: opt.value })}
                      style={{
                        padding: '10px 8px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${active ? 'var(--primary-orange)' : 'var(--border-light)'}`,
                        background: active ? 'var(--primary-orange)' : 'var(--bg-surface-subtle)',
                        color: active ? '#FFF' : 'var(--text-main)',
                        cursor: 'pointer',
                        textAlign: 'center'
                      }}
                    >
                      <div style={{ fontSize: '13px', fontWeight: '800' }}>{opt.label}</div>
                      <div style={{ fontSize: '10px', opacity: active ? 0.9 : 0.7 }}>{opt.sub}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Current Life Stress</label>
              <div className="pill-group">
                {[
                  { value: 'Low', label: 'Low Stress' },
                  { value: 'Med', label: 'Average Stress' },
                  { value: 'High', label: 'High Stress' }
                ].map((st) => (
                  <button
                    key={st.value}
                    type="button"
                    className={`pill-item ${formData.stressLevel === st.value ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, stressLevel: st.value })}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Workout Time (Minutes)</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="e.g. 45"
                  value={formData.timeAvailable}
                  onChange={(e) => setFormData({ ...formData, timeAvailable: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Days per Week (2–6)</label>
                <input
                  type="number"
                  min="2"
                  max="6"
                  className="form-input"
                  placeholder="e.g. 4"
                  value={formData.daysAvailable}
                  onChange={(e) => setFormData({ ...formData, daysAvailable: e.target.value })}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
              <button
                type="button"
                className="btn-slot-alt"
                style={{ flex: 1 }}
                onClick={() => { setErrorMsg(''); setStep(1); }}
              >
                Back
              </button>
              <button
                className="btn-start-workout"
                style={{ flex: 2, justifyContent: 'center' }}
                onClick={() => { if (validateStep2()) setStep(3); }}
              >
                Next: Gym Access &amp; Safety <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: GYM/HOME/MIXED ACCESS, EQUIPMENT & 8 AREAS TO PROTECT */}
        {step === 3 && (
          <div>
            <div className="form-group">
              <label className="form-label">Where will you train?</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {[
                  { id: 'gym', label: 'Gym Only', icon: Building2 },
                  { id: 'home', label: 'Home Only', icon: HomeIcon },
                  { id: 'mixed', label: 'Mixed', icon: Layers }
                ].map((loc) => {
                  const IconComp = loc.icon;
                  const active = formData.trainingLocation === loc.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => handleLocationSelect(loc.id)}
                      style={{
                        padding: '10px 8px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${active ? 'var(--primary-orange)' : 'var(--border-light)'}`,
                        background: active ? 'var(--primary-orange)' : 'var(--bg-surface-subtle)',
                        color: active ? '#FFF' : 'var(--text-main)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: '4px',
                        fontSize: '12px',
                        fontWeight: '700'
                      }}
                    >
                      <IconComp size={16} />
                      <span>{loc.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {formData.trainingLocation === 'mixed' && (
              <div className="form-group" style={{ background: 'var(--bg-surface-subtle)', padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
                <label className="form-label" style={{ marginBottom: '8px' }}>
                  How many of your {formData.daysAvailable} days will be at the gym?
                </label>
                <div className="pill-group">
                  {Array.from({ length: maxGymDaysChoice }, (_, idx) => idx + 1).map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`pill-item ${formData.gymDaysPerWeek === n ? 'active' : ''}`}
                      onClick={() => setFormData({ ...formData, gymDaysPerWeek: n })}
                    >
                      {n} Gym · {Math.max(1, formData.daysAvailable - n)} Home
                    </button>
                  ))}
                </div>
              </div>
            )}

            {formData.trainingLocation && (
              <div className="form-group">
                <label className="form-label">
                  {formData.trainingLocation === 'mixed'
                    ? 'Equipment available for your Home days:'
                    : formData.trainingLocation === 'home'
                      ? 'What equipment do you have at home?'
                      : 'Gym equipment available (adjust if needed):'}
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {equipmentOptions.map((eq) => {
                    const targetField = formData.trainingLocation === 'gym' ? 'equipment_access' : 'homeEquipment';
                    const active = (formData[targetField] || []).includes(eq);
                    return (
                      <button
                        key={eq}
                        type="button"
                        className={`pill-item ${active ? 'active' : ''}`}
                        onClick={() => handleEquipmentToggle(eq, targetField)}
                      >
                        {active ? '✓ ' : '+ '} {eq}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="form-group" style={{ marginTop: '14px' }}>
              <label className="form-label">Any areas to protect? (Optional)</label>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '8px' }}>
                We automatically swap out high-strain movements for selected areas (not medical advice).
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {INJURY_OPTIONS.map((inj) => {
                  const checked = (formData.injuries || []).includes(inj.id);
                  return (
                    <div
                      key={inj.id}
                      onClick={() => handleInjuryToggle(inj.id)}
                      style={{
                        padding: '9px 10px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1px solid ${checked ? '#FF6433' : 'var(--border-light)'}`,
                        background: checked ? 'var(--primary-orange-light)' : 'var(--bg-surface-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '6px',
                        cursor: 'pointer'
                      }}
                    >
                      <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)' }}>
                        {inj.label}
                      </span>
                      {checked && <span style={{ color: 'var(--primary-orange)', fontWeight: '800', fontSize: '11px' }}>✓</span>}
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
              <button
                type="button"
                className="btn-slot-alt"
                style={{ flex: 1 }}
                onClick={() => { setErrorMsg(''); setStep(2); }}
              >
                Back
              </button>
              <button
                className="btn-start-workout"
                style={{ flex: 2, justifyContent: 'center' }}
                onClick={handleProceedToReview}
                disabled={loading}
              >
                {loading ? 'Calculating...' : 'Review Plan →'}
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: DETAILED PLAIN-ENGLISH PLAN SUMMARY + VALUE-FIRST SIGNUP */}
        {step === 4 && analyzedResults && (
          <div>
            <div style={{
              background: 'var(--bg-surface-subtle)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-md)',
              padding: '16px',
              marginBottom: '14px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <ShieldCheck size={20} color="var(--primary-orange)" />
                <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--text-main)' }}>
                  {summary?.split_name || 'Your Custom Training Split'}
                </span>
              </div>

              {summary?.why_split && (
                <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '12px' }}>
                  {summary.why_split}
                </p>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', fontSize: '12px', marginBottom: '12px' }}>
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>Recovery Level:</span>
                  <div style={{ fontWeight: '800', fontSize: '16px', color: 'var(--text-main)' }}>
                    {analyzedResults.lifestyle_scores.recovery_capacity}%
                  </div>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>Workout Frequency:</span>
                  <div style={{ fontWeight: '800', fontSize: '16px', color: 'var(--primary-orange)' }}>
                    {analyzedResults.training_strategy.frequency_cap} Days / week
                  </div>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>Daily Calories:</span>
                  <div style={{ fontWeight: '800', fontSize: '16px', color: 'var(--text-main)' }}>
                    {analyzedResults.nutrition.target_calories.toLocaleString()} kcal
                  </div>
                </div>
                <div>
                  <span style={{ color: 'var(--text-secondary)' }}>Daily Protein:</span>
                  <div style={{ fontWeight: '800', fontSize: '16px', color: 'var(--text-main)' }}>
                    {analyzedResults.nutrition.protein_target}g / day
                  </div>
                </div>
              </div>

              {summary && (
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '10px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                  {summary.focus_summary && (
                    <div><strong style={{ color: 'var(--text-main)' }}>Focus:</strong> {summary.focus_summary}</div>
                  )}
                  <div><strong style={{ color: 'var(--text-main)' }}>Setup:</strong> {summary.location_summary}</div>
                  <div><strong style={{ color: 'var(--text-main)' }}>Food Guide:</strong> {summary.nutrition_summary}</div>
                  <div><strong style={{ color: 'var(--text-main)' }}>Joint Safety:</strong> {summary.safety_summary}</div>
                </div>
              )}

              {summary?.day_previews?.length > 0 && (
                <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {summary.day_previews.map((d, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: '11px',
                        fontWeight: '700',
                        padding: '3px 8px',
                        borderRadius: '9999px',
                        background: 'var(--bg-card)',
                        border: '1px solid var(--border-light)',
                        color: 'var(--text-main)'
                      }}
                    >
                      Day {i + 1} · {d.location === 'home' ? 'Home' : 'Gym'} ({d.slot_count})
                    </span>
                  ))}
                </div>
              )}
            </div>

            {!currentUser && (
              <div style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-light)',
                borderRadius: 'var(--radius-md)',
                padding: '14px',
                marginBottom: '14px'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text-main)' }}>
                    {authMode === 'signup' ? 'Create Account to Save Your Plan' : 'Log In to Save Your Plan'}
                  </span>
                  <button
                    type="button"
                    onClick={() => { setErrorMsg(''); setAuthMode(authMode === 'signup' ? 'login' : 'signup'); }}
                    style={{ background: 'none', border: 'none', color: 'var(--primary-orange)', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}
                  >
                    {authMode === 'signup' ? 'Have an account? Log in' : 'Need an account? Sign up'}
                  </button>
                </div>

                {authMode === 'signup' && (
                  <div className="form-group" style={{ marginBottom: '10px' }}>
                    <label className="form-label">Your Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="e.g. Alex"
                      value={accountName}
                      onChange={(e) => setAccountName(e.target.value)}
                    />
                  </div>
                )}

                <div className="form-group" style={{ marginBottom: '10px' }}>
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="you@example.com"
                    value={accountEmail}
                    onChange={(e) => setAccountEmail(e.target.value)}
                  />
                </div>

                <div className="form-group" style={{ marginBottom: '0' }}>
                  <label className="form-label">Password</label>
                  <input
                    type="password"
                    className="form-input"
                    placeholder="At least 6 characters"
                    value={accountPassword}
                    onChange={(e) => setAccountPassword(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                className="btn-slot-alt"
                style={{ flex: 1 }}
                onClick={() => { setErrorMsg(''); setStep(3); }}
              >
                Back
              </button>
              <button
                className="btn-start-workout"
                style={{ flex: 2, justifyContent: 'center', padding: '14px' }}
                onClick={handleFinalizePlan}
                disabled={loading}
              >
                {loading
                  ? 'Saving Your Routine...'
                  : !currentUser
                    ? (authMode === 'signup' ? 'Create Account & Save Plan' : 'Log In & Save Plan')
                    : 'Update My Plan'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
