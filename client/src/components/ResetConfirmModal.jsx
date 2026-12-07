import { X, RotateCcw } from 'lucide-react';

export default function ResetConfirmModal({ onConfirm, onClose }) {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '420px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: 'var(--radius-sm)',
            background: '#FFEBEE',
            color: '#D32F2F',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <RotateCcw size={20} />
          </div>
          <button onClick={onClose} className="header-btn" style={{ width: '32px', height: '32px' }} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        <h3 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)', marginBottom: '8px' }}>
          Ready for a Fresh Start?
        </h3>

        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '20px' }}>
          This will log you out and take you back to the welcome screen so you can set up a brand-new account or try a fresh plan. You can always log back into this account anytime!
        </p>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="button"
            className="btn-slot-alt"
            style={{ flex: 1, padding: '12px', fontSize: '13px', fontWeight: '700' }}
            onClick={onClose}
          >
            Stay Here
          </button>
          <button
            type="button"
            style={{
              flex: 1.3,
              padding: '12px 16px',
              borderRadius: 'var(--radius-pill)',
              border: 'none',
              background: '#D32F2F',
              color: '#FFFFFF',
              fontSize: '13px',
              fontWeight: '700',
              cursor: 'pointer'
            }}
            onClick={() => {
              onClose();
              if (onConfirm) onConfirm();
            }}
          >
            Log Out &amp; Start Fresh
          </button>
        </div>
      </div>
    </div>
  );
}
