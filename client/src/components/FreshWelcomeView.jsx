import { Dumbbell, ArrowRight, ShieldCheck, Zap, Target, LogOut } from 'lucide-react';

export default function FreshWelcomeView({
  returningUser = null,
  onContinueSession,
  onSwitchAccount,
  onStartAssessment,
  onOpenLogin
}) {
  const features = [
    {
      icon: Target,
      bg: 'rgba(255, 100, 51, 0.16)',
      color: '#FF6433',
      title: 'Built Around Your Real Life',
      desc: 'Calibrates your training days, calories, and volume to your sleep hours, stress, and chosen focus areas.'
    },
    {
      icon: ShieldCheck,
      bg: 'rgba(0, 191, 165, 0.16)',
      color: '#00BFA5',
      title: 'Gym, Home, or Mixed — Joint Safe',
      desc: 'Matches every workout day to the gear you actually have and automatically avoids movements that strain protected joints.'
    },
    {
      icon: Zap,
      bg: 'rgba(124, 77, 255, 0.18)',
      color: '#A78BFA',
      title: 'Form Guides & Real Progress Tracking',
      desc: 'Start/finish photos, guided rest timers, and automatic weight level-up nudges based on what you actually lift.'
    }
  ];

  const firstName = returningUser?.name ? returningUser.name.trim().split(/\s+/)[0] : '';

  return (
    <div className="welcome-hero">
      {/* Clean Landing Top Bar (No app menu or profile avatar) */}
      <header className="welcome-topbar">
        <div className="brand-badge">
          <div className="brand-logo-icon">
            <Dumbbell size={18} />
          </div>
          <div className="brand-title" style={{ color: '#FFFFFF' }}>
            High<span>Fit</span>
          </div>
        </div>

        {returningUser ? (
          <button
            type="button"
            className="welcome-login-btn"
            onClick={onSwitchAccount}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
          >
            <LogOut size={14} />
            Switch Account
          </button>
        ) : (
          <button
            type="button"
            className="welcome-login-btn"
            onClick={onOpenLogin}
          >
            Log in
          </button>
        )}
      </header>

      {/* Main Responsive Hero */}
      <div className="welcome-main">
        <div>
          <div className="welcome-eyebrow">
            {returningUser ? `Welcome back, ${firstName || 'Athlete'}` : 'Personalized Training & Nutrition'}
          </div>

          <h1 className="welcome-headline">
            {returningUser ? (
              <>
                Ready to Pick Up
                <br />
                Where You <span>Left Off</span>?
              </>
            ) : (
              <>
                Train Smarter.
                <br />
                Built for <span>Your Body</span>.
              </>
            )}
          </h1>

          <p className="welcome-subcopy">
            {returningUser
              ? `Signed in as ${returningUser.email}. Continue straight into your saved routine and logged progress, or log in with a different account.`
              : 'Get a realistic weekly workout routine and daily nutrition target tailored to your goals, sleep, equipment, and joints—in under 2 minutes.'}
          </p>

          <div className="welcome-cta-row">
            {returningUser ? (
              <>
                <button
                  type="button"
                  className="btn-start-workout"
                  style={{
                    padding: '15px 28px',
                    fontSize: '15px'
                  }}
                  onClick={onContinueSession}
                >
                  Continue as {firstName || 'Member'} <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  className="welcome-login-btn"
                  style={{ padding: '14px 22px', fontSize: '14px' }}
                  onClick={onSwitchAccount}
                >
                  Log in Afresh
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn-start-workout"
                  style={{
                    padding: '15px 28px',
                    fontSize: '15px'
                  }}
                  onClick={onStartAssessment}
                >
                  Start Free Assessment <ArrowRight size={18} />
                </button>

                <button
                  type="button"
                  className="welcome-login-btn"
                  style={{ padding: '14px 22px', fontSize: '14px' }}
                  onClick={onOpenLogin}
                >
                  I already have an account
                </button>
              </>
            )}
          </div>

          <p style={{ fontSize: '12px', color: '#94A3B8' }}>
            {returningUser
              ? 'Your routine, nutrition targets, and workout history are ready.'
              : 'Preview your full plan summary first — create an account at the end to save it.'}
          </p>
        </div>

        {/* Crisp Solid Feature Highlights */}
        <div className="welcome-features">
          {features.map((f) => {
            const IconComp = f.icon;
            return (
              <div key={f.title} className="welcome-feature-card">
                <div
                  className="welcome-feature-icon"
                  style={{ background: f.bg, color: f.color }}
                >
                  <IconComp size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: '700', color: '#FFFFFF', marginBottom: '3px' }}>
                    {f.title}
                  </div>
                  <div style={{ fontSize: '12px', color: '#94A3B8', lineHeight: 1.5 }}>
                    {f.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
