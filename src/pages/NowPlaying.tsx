import React from 'react';

const NowPlaying: React.FC = () => {
  return (
    <div style={{ padding: 'var(--spacing-lg)' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: 'var(--spacing-lg)' }}>Now Playing</h1>
      <p style={{ color: 'var(--color-text-tertiary)' }}>Queue and now playing view</p>
    </div>
  );
};

export default NowPlaying;
