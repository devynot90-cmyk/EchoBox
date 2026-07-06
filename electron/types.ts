export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  genre: string;
  year: number | null;
  duration: number;
  filePath: string;
  trackNumber: number | null;
  albumArt: string | null;
  plays: number;
  lastPlayed: number | null;
  dateAdded: number;
  isFavorite: boolean;
}

export interface Album {
  id: string;
  name: string;
  artist: string;
  year: number | null;
  artwork: string | null;
  songCount: number;
}

export interface Artist {
  id: string;
  name: string;
  songCount: number;
  albumCount: number;
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  artwork?: string;
  createdAt: number;
  updatedAt: number;
  songCount: number;
}

export interface PlaylistSong {
  id: string;
  playlistId: string;
  songId: string;
  position: number;
}

export interface QueueItem {
  songId: string;
  playlistId?: string;
}
