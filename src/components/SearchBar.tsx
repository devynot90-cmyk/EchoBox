import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useLibrary } from '@/store/player';
import type { SearchResult } from '@/types/settings';

const SearchBar: React.FC = () => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const { songs, playlists } = useLibrary();

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);

    if (searchQuery.length === 0) {
      setResults([]);
      return;
    }

    const searchLower = searchQuery.toLowerCase();
    const songResults = songs
      .filter(
        (song) =>
          song.title.toLowerCase().includes(searchLower) ||
          song.artist.toLowerCase().includes(searchLower) ||
          song.album.toLowerCase().includes(searchLower) ||
          song.genre.toLowerCase().includes(searchLower)
      )
      .map((song) => ({ type: 'song' as const, data: song }));

    const playlistResults = playlists
      .filter((playlist) => playlist.name.toLowerCase().includes(searchLower))
      .map((playlist) => ({ type: 'playlist' as const, data: playlist }));

    setResults([...songResults, ...playlistResults]);
  };

  return (
    <div style={{ position: 'relative' }}>
      <div className="search-box">
        <Search size={20} color="var(--color-text-tertiary)" />
        <input
          type="text"
          placeholder="Search songs, artists, albums..."
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          style={{ flex: 1, background: 'transparent', border: 'none' }}
        />
      </div>

      {results.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            marginTop: 'var(--spacing-sm)',
            maxHeight: '400px',
            overflowY: 'auto',
            zIndex: 1000,
          }}
        >
          {results.map((result, index) => (
            <div
              key={index}
              style={{
                padding: 'var(--spacing-md) var(--spacing-lg)',
                borderBottom: '1px solid var(--color-border)',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'var(--color-surface-light)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
            >
              <p style={{ color: 'var(--color-text-primary)', fontSize: '14px', fontWeight: '600' }}>
                {result.type === 'song' ? result.data.title : result.data.name}
              </p>
              <p style={{ color: 'var(--color-text-tertiary)', fontSize: '12px' }}>
                {result.type === 'song' ? result.data.artist : `Playlist • ${result.data.songCount} songs`}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
