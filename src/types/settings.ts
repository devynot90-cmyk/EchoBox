import type { Song } from './index';

export interface AppSettings {
  theme: 'dark' | 'light';
  accentColor: string;
  audioDevice: string;
  language: string;
  autoPlay: boolean;
  notifications: boolean;
  libraryFolders: string[];
  startupBehavior: 'resume' | 'empty' | 'last-playlist';
}

export interface ImportProgress {
  total: number;
  current: number;
  fileName: string;
  status: 'importing' | 'completed' | 'error';
}

export interface SearchResult {
  type: 'song' | 'artist' | 'album' | 'playlist';
  data: Song | any;
}
