import React from 'react';
import { Music, Play, MoreVertical } from 'lucide-react';
import type { Playlist } from '@/types/index';

interface PlaylistCardProps {
  playlist: Playlist;
  onPlay?: (playlistId: string) => void;
  onEdit?: (playlistId: string) => void;
  onDelete?: (playlistId: string) => void;
}

const PlaylistCard: React.FC<PlaylistCardProps> = ({ playlist, onPlay, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = React.useState(false);

  return (
    <div
      className="glass"
      style={{
        padding: 'var(--spacing-lg)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-md)',
        position: 'relative',
      }}
    >
      <div
        style={{
          width: '100%',
          aspectRatio: '1',
          background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '48px',
          cursor: 'pointer',
        }}
        onClick={() => onPlay?.(playlist.id)}
      >
        <Music size={60} />
      </div>

      <div>
        <h3 style={{ color: 'var(--color-text-primary)', fontWeight: '600', fontSize: '16px' }}>{playlist.name}</h3>
        <p style={{ color: 'var(--color-text-tertiary)', fontSize: '12px' }}>{playlist.songCount} songs</p>
      </div>

      <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
        <button
          onClick={() => onPlay?.(playlist.id)}
          style={{
            flex: 1,
            padding: 'var(--spacing-md)',
            background: 'var(--color-primary)',
            color: 'white',
            border: 'none',
            borderRadius: 'var(--radius-md)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--spacing-sm)',
            fontWeight: '600',
          }}
        >
          <Play size={16} /> Play
        </button>
        <div style={{ position: 'relative' }}>
          <button
            onClick={() => setShowMenu(!showMenu)}
            style={{
              width: '40px',
              height: '40px',
              background: 'var(--color-surface-light)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--color-text-primary)',
            }}
          >
            <MoreVertical size={18} />
          </button>
          {showMenu && (
            <div
              style={{
                position: 'absolute',
                top: '100%',
                right: 0,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                minWidth: '150px',
                zIndex: 100,
              }}
            >
              <button
                onClick={() => {
                  onEdit?.(playlist.id);
                  setShowMenu(false);
                }}
                style={{
                  width: '100%',
                  padding: 'var(--spacing-md) var(--spacing-lg)',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--color-text-secondary)',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                Edit
              </button>
              <button
                onClick={() => {
                  onDelete?.(playlist.id);
                  setShowMenu(false);
                }}
                style={{
                  width: '100%',
                  padding: 'var(--spacing-md) var(--spacing-lg)',
                  background: 'transparent',
                  border: 'none',
                  color: '#EF4444',
                  cursor: 'pointer',
                  textAlign: 'left',
                }}
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaylistCard;
