import { create } from 'zustand';
import type { Song, Playlist, QueueItem } from '@types/index';

interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  queue: QueueItem[];
  currentIndex: number;
  volume: number;
  shuffle: boolean;
  repeat: 'off' | 'all' | 'one';
  setCurrentSong: (song: Song) => void;
  setIsPlaying: (isPlaying: boolean) => void;
  setQueue: (queue: QueueItem[]) => void;
  setCurrentIndex: (index: number) => void;
  setVolume: (volume: number) => void;
  setShuffle: (shuffle: boolean) => void;
  setRepeat: (repeat: 'off' | 'all' | 'one') => void;
  nextTrack: () => void;
  previousTrack: () => void;
}

export const usePlayer = create<PlayerState>((set) => ({
  currentSong: null,
  isPlaying: false,
  queue: [],
  currentIndex: 0,
  volume: 1,
  shuffle: false,
  repeat: 'off',
  setCurrentSong: (song) => set({ currentSong: song }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setQueue: (queue) => set({ queue }),
  setCurrentIndex: (index) => set({ currentIndex: index }),
  setVolume: (volume) => set({ volume }),
  setShuffle: (shuffle) => set({ shuffle }),
  setRepeat: (repeat) => set({ repeat }),
  nextTrack: () => set((state) => ({
    currentIndex: (state.currentIndex + 1) % state.queue.length,
  })),
  previousTrack: () => set((state) => ({
    currentIndex: state.currentIndex === 0 ? state.queue.length - 1 : state.currentIndex - 1,
  })),
}));

interface LibraryState {
  songs: Song[];
  playlists: Playlist[];
  addSongs: (songs: Song[]) => void;
  removeSong: (songId: string) => void;
  addPlaylist: (playlist: Playlist) => void;
  removePlaylist: (playlistId: string) => void;
}

export const useLibrary = create<LibraryState>((set) => ({
  songs: [],
  playlists: [],
  addSongs: (songs) => set((state) => ({
    songs: [...state.songs, ...songs],
  })),
  removeSong: (songId) => set((state) => ({
    songs: state.songs.filter((s) => s.id !== songId),
  })),
  addPlaylist: (playlist) => set((state) => ({
    playlists: [...state.playlists, playlist],
  })),
  removePlaylist: (playlistId) => set((state) => ({
    playlists: state.playlists.filter((p) => p.id !== playlistId),
  })),
}));
