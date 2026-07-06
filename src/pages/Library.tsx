import React from 'react';
import { useLibrary } from '@/store/player';
import '../../styles/library.css';

const Library: React.FC = () => {
  const { songs } = useLibrary();

  return (
    <div className="library">
      <div className="library-header">
        <h1 className="library-title">Your Library</h1>
        <div className="library-actions">
          <button className="btn-primary">+ Add Music</button>
          <button className="btn-secondary">Import Folder</button>
        </div>
      </div>

      {songs.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--color-text-tertiary)' }}>
          <p style={{ fontSize: '18px', marginBottom: '10px' }}>No songs in your library yet</p>
          <p>Click "Add Music" to get started</p>
        </div>
      ) : (
        <div className="library-content">
          {songs.map((song) => (
            <div key={song.id} className="song-card">
              <div className="song-artwork">♪</div>
              <div className="song-info">
                <div className="song-title">{song.title}</div>
                <div className="song-artist">{song.artist}</div>
                <div className="song-duration">{Math.floor(song.duration / 60)}:{String(Math.floor(song.duration % 60)).padStart(2, '0')}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Library;
