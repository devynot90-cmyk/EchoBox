import React, { useEffect, useState } from 'react';
import { Music, Settings, Info } from 'lucide-react';
import '../../styles/globals.css';

const Settings: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [accentColor, setAccentColor] = useState('#3B82F6');
  const [notifications, setNotifications] = useState(true);
  const [autoPlay, setAutoPlay] = useState(true);

  return (
    <div style={{ padding: 'var(--spacing-lg)', maxWidth: '600px' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
        <Settings size={32} /> Settings
      </h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
        <div className="glass" style={{ padding: 'var(--spacing-lg)' }}>
          <h3 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--color-text-primary)' }}>Appearance</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
            <div>
              <label style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>Theme</label>
              <select value={theme} onChange={(e) => setTheme(e.target.value as 'dark' | 'light')}>
                <option value="dark">Dark</option>
                <option value="light">Light</option>
              </select>
            </div>
            <div>
              <label style={{ color: 'var(--color-text-secondary)', fontSize: '14px' }}>Accent Color</label>
              <input type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="glass" style={{ padding: 'var(--spacing-lg)' }}>
          <h3 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--color-text-primary)' }}>Notifications</h3>
          <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', cursor: 'pointer' }}>
            <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} />
            <span style={{ color: 'var(--color-text-secondary)' }}>Enable notifications</span>
          </label>
        </div>

        <div className="glass" style={{ padding: 'var(--spacing-lg)' }}>
          <h3 style={{ marginBottom: 'var(--spacing-md)', color: 'var(--color-text-primary)' }}>Playback</h3>
          <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', cursor: 'pointer' }}>
            <input type="checkbox" checked={autoPlay} onChange={(e) => setAutoPlay(e.target.checked)} />
            <span style={{ color: 'var(--color-text-secondary)' }}>Auto-play on startup</span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Settings;
