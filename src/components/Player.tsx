import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Repeat, Shuffle } from 'lucide-react';
import { usePlayer } from '@/store/player';
import '../../styles/player.css';

const Player: React.FC = () => {
  const { currentSong, isPlaying, setIsPlaying, volume, setVolume, repeat, setRepeat, shuffle, setShuffle } = usePlayer();
  const [currentTime, setCurrentTime] = useState(0);

  if (!currentSong) {
    return (
      <div className="player">
        <div className="player-info">
          <div className="player-artwork">♪</div>
          <div className="player-details">
            <div className="player-title">No song playing</div>
            <div className="player-artist">Select a song to start</div>
          </div>
        </div>
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="player">
      <div className="player-info">
        <div className="player-artwork">♪</div>
        <div className="player-details">
          <div className="player-title">{currentSong.title}</div>
          <div className="player-artist">{currentSong.artist}</div>
        </div>
      </div>

      <div className="player-progress">
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${(currentTime / currentSong.duration) * 100}%` }} />
        </div>
        <div className="progress-time">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(currentSong.duration)}</span>
        </div>
      </div>

      <div className="player-controls">
        <button
          className={`control-btn ${shuffle ? 'active' : ''}`}
          onClick={() => setShuffle(!shuffle)}
        >
          <Shuffle size={18} />
        </button>

        <button className="control-btn">
          <SkipBack size={20} />
        </button>

        <button
          className="control-btn play-btn"
          onClick={() => setIsPlaying(!isPlaying)}
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>

        <button className="control-btn">
          <SkipForward size={20} />
        </button>

        <button
          className={`control-btn ${repeat !== 'off' ? 'active' : ''}`}
          onClick={() => setRepeat(repeat === 'off' ? 'all' : repeat === 'all' ? 'one' : 'off')}
        >
          <Repeat size={18} />
        </button>
      </div>

      <div className="player-volume">
        <Volume2 size={18} />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(parseFloat(e.target.value))}
          className="volume-slider"
        />
        <span style={{ fontSize: '12px', color: 'var(--color-text-tertiary)', minWidth: '30px' }}>
          {Math.round(volume * 100)}%
        </span>
      </div>
    </div>
  );
};

export default Player;
