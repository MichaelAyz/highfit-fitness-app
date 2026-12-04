import { useState } from 'react';
import { X, LogIn } from 'lucide-react';
import { loginAccount } from '../services/api';

export default function AuthModal({ onClose, onLoginSuccess, onStartAssessment }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (loading) return;
    setErrorMsg('');

    if (!email.trim() || !password) {
      setErrorMsg('Please enter your email and password.');
      return;
    }

    setLoading(true);
    try {
      const accountData = await loginAccount({ email: email.trim(), password });
      onLoginSuccess(accountData);
      onClose();
    } catch (err) {
      setErrorMsg(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)' }}>
              Welcome Back
            </h3>
            <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Log in to load your saved routine, settings, and progress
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

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-input"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="btn-start-workout"
            style={{ width: '100%', justifyContent: 'center', padding: '14px', marginTop: '8px' }}
            disabled={loading}
          >
            <LogIn size={16} />
            {loading ? 'Logging in...' : 'Log In'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '14px' }}>
          <button
            type="button"
            onClick={() => {
              onClose();
              if (onStartAssessment) onStartAssessment();
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--text-secondary)',
              fontSize: '12px',
              fontWeight: '600',
              cursor: 'pointer'
            }}
          >
            New to HighFit? <span style={{ color: 'var(--primary-orange)' }}>Start your free assessment</span>
          </button>
        </div>
      </div>
    </div>
  );
}
