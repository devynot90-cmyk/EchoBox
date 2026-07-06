import { v4 as uuidv4 } from 'uuid';
import { allQuery, getQuery, runQuery } from './init';
import type { Song } from '@/types/index';

export const addSong = async (song: Omit<Song, 'id'>): Promise<Song> => {
  const id = uuidv4();
  await runQuery(
    `INSERT INTO songs (id, title, artist, album, genre, year, duration, filePath, trackNumber, albumArt, plays, lastPlayed, dateAdded, isFavorite)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, song.title, song.artist, song.album, song.genre, song.year, song.duration, song.filePath, song.trackNumber, song.albumArt, 0, null, Date.now(), 0]
  );
  return { ...song, id };
};

export const getSong = async (id: string): Promise<Song | undefined> => {
  return await getQuery('SELECT * FROM songs WHERE id = ?', [id]);
};

export const getAllSongs = async (): Promise<Song[]> => {
  return await allQuery('SELECT * FROM songs ORDER BY dateAdded DESC');
};

export const searchSongs = async (query: string): Promise<Song[]> => {
  const searchTerm = `%${query}%`;
  return await allQuery(
    `SELECT * FROM songs WHERE title LIKE ? OR artist LIKE ? OR album LIKE ? OR genre LIKE ? ORDER BY title`,
    [searchTerm, searchTerm, searchTerm, searchTerm]
  );
};

export const updateSongPlayCount = async (id: string): Promise<void> => {
  await runQuery('UPDATE songs SET plays = plays + 1, lastPlayed = ? WHERE id = ?', [Date.now(), id]);
};

export const toggleFavorite = async (id: string): Promise<void> => {
  await runQuery('UPDATE songs SET isFavorite = NOT isFavorite WHERE id = ?', [id]);
};

export const getFavoriteSongs = async (): Promise<Song[]> => {
  return await allQuery('SELECT * FROM songs WHERE isFavorite = 1 ORDER BY title');
};

export const deleteSong = async (id: string): Promise<void> => {
  await runQuery('DELETE FROM songs WHERE id = ?', [id]);
};

export const getSongsByAlbum = async (album: string): Promise<Song[]> => {
  return await allQuery('SELECT * FROM songs WHERE album = ? ORDER BY trackNumber', [album]);
};

export const getSongsByArtist = async (artist: string): Promise<Song[]> => {
  return await allQuery('SELECT * FROM songs WHERE artist = ? ORDER BY album, trackNumber', [artist]);
};
