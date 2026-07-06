import type { Song } from '@/types/index';

export const calculateArtistStats = (songs: Song[]) => {
  const artists: Record<string, number> = {};
  songs.forEach(song => {
    artists[song.artist] = (artists[song.artist] || 0) + 1;
  });
  return artists;
};

export const calculateAlbumStats = (songs: Song[]) => {
  const albums: Record<string, { artist: string; count: number }> = {};
  songs.forEach(song => {
    if (!albums[song.album]) {
      albums[song.album] = { artist: song.artist, count: 0 };
    }
    albums[song.album].count++;
  });
  return albums;
};

export const calculateGenreStats = (songs: Song[]) => {
  const genres: Record<string, number> = {};
  songs.forEach(song => {
    genres[song.genre] = (genres[song.genre] || 0) + 1;
  });
  return genres;
};

export const getTopSongs = (songs: Song[], limit: number = 10): Song[] => {
  return [...songs].sort((a, b) => b.plays - a.plays).slice(0, limit);
};

export const getRecentlySongs = (songs: Song[], limit: number = 10): Song[] => {
  return [...songs]
    .filter(s => s.lastPlayed !== null)
    .sort((a, b) => (b.lastPlayed || 0) - (a.lastPlayed || 0))
    .slice(0, limit);
};
