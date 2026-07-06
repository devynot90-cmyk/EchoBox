import type { Song, Album, Artist, Playlist, PlaylistSong, QueueItem } from './index';

export interface AppState {
  currentSong: Song | null;
  isPlaying: boolean;
  queue: QueueItem[];
  currentIndex: number;
  volume: number;
  shuffle: boolean;
  repeat: 'off' | 'all' | 'one';
}

export interface LibraryState {
  songs: Song[];
  albums: Album[];
  artists: Artist[];
  playlists: Playlist[];
  loading: boolean;
  error: string | null;
}

export interface UIState {
  theme: 'dark' | 'light';
  accentColor: string;
  sidebarOpen: boolean;
  miniPlayerOpen: boolean;
  settingsOpen: boolean;
}
