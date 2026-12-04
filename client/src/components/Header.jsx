import { useState, useRef, useEffect } from 'react';
import { Menu, Bell, Dumbbell, Home, Calendar, BarChart2, User, CheckCheck, Trash2 } from 'lucide-react';

export default function Header({
  onOpenMenu,
  onOpenProfile,
  activeTab = 'home',
  setActiveTab,
  showDesktopNav = false,
  userName = '',
  notifications = [],
  onMarkAllRead,
  onClearNotifications
}) {
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const panelRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (!showNotifPanel) return;
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setShowNotifPanel(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showNotifPanel]);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'plan', label: 'Routine', icon: Calendar },
    { id: 'stats', label: 'Analytics', icon: BarChart2 },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const initials = userName
    ? userName.trim().split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase()
    : 'HF';

  return (
    <header className="top-header">
      <div className="top-header-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button
            className="header-btn"
            aria-label="Open Navigation Menu"
            onClick={onOpenMenu}
            title="Menu"
          >
            <Menu size={20} />
          </button>

          <div className="brand-badge">
            <div className="brand-logo-icon">
              <Dumbbell size={18} />
            </div>
            <div className="brand-title">
              High<span>Fit</span>
            </div>
          </div>
        </div>

        {showDesktopNav && setActiveTab && (
          <nav className="desktop-nav" aria-label="Primary Navigation">
            {navItems.map((item) => {
              const IconComp = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`desktop-nav-item ${activeTab === item.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <IconComp size={15} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', position: 'relative' }} ref={panelRef}>
          {showDesktopNav && (
            <button
              className="header-btn"
              style={{ position: 'relative' }}
              aria-label="Notifications"
              title="Notifications"
              onClick={() => setShowNotifPanel((prev) => !prev)}
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span style={{
                  position: 'absolute',
                  top: '-2px',
                  right: '-2px',
                  background: 'var(--primary-orange)',
                  color: '#FFF',
                  fontSize: '10px',
                  fontWeight: '800',
                  borderRadius: '9999px',
                  padding: '1px 5px',
                  lineHeight: '12px'
                }}>
                  {unreadCount}
                </span>
              )}
            </button>
          )}

          {showNotifPanel && (
            <div style={{
              position: 'absolute',
              top: '48px',
              right: '0',
              width: '310px',
              maxWidth: 'calc(100vw - 32px)',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-light)',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 60,
              overflow: 'hidden'
            }}>
              <div style={{
                padding: '12px 14px',
                borderBottom: '1px solid var(--border-subtle)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span style={{ fontSize: '13px', fontWeight: '800', color: 'var(--text-main)' }}>
                  Notifications
                </span>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {unreadCount > 0 && onMarkAllRead && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--primary-orange)',
                        fontSize: '11px',
                        fontWeight: '700',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '3px'
                      }}
                    >
                      <CheckCheck size={12} /> Mark read
                    </button>
                  )}
                  {notifications.length > 0 && onClearNotifications && (
                    <button
                      type="button"
                      onClick={onClearNotifications}
                      title="Clear all"
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center'
                      }}
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
              </div>

              <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                {notifications.length === 0 ? (
                  <div style={{ padding: '24px 16px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)' }}>
                    You're all caught up! Complete a workout or check back tomorrow for updates.
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      style={{
                        padding: '10px 14px',
                        borderBottom: '1px solid var(--border-subtle)',
                        background: n.read ? 'transparent' : 'var(--primary-orange-light)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2px' }}>
                        <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)' }}>
                          {n.title}
                        </span>
                        {!n.read && (
                          <span style={{
                            width: '7px',
                            height: '7px',
                            borderRadius: '9999px',
                            background: 'var(--primary-orange)'
                          }} />
                        )}
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                        {n.message}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          <div
            onClick={onOpenProfile}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '9999px',
              background: '#1A1D24',
              color: '#FFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '12px',
              fontWeight: '700',
              cursor: 'pointer'
            }}
            title="User Profile"
          >
            {initials}
          </div>
        </div>
      </div>
    </header>
  );
}
