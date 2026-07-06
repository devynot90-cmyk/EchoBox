import React from 'react';

const Playlists: React.FC = () => {
  return (
    <div style={{ padding: 'var(--spacing-lg)' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: 'var(--spacing-lg)' }}>Playlists</h1>
      <p style={{ color: 'var(--color-text-tertiary)' }}>Create and manage your playlists here</p>
    </div>
  );
};

export default Playlists;
