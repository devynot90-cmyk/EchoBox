import { v4 as uuidv4 } from 'uuid';
import { allQuery, getQuery, runQuery } from './init';
import type { Playlist } from '@/types/index';

export const createPlaylist = async (name: string, description?: string): Promise<Playlist> => {
  const id = uuidv4();
  const now = Date.now();
  await runQuery(
    `INSERT INTO playlists (id, name, description, createdAt, updatedAt, songCount) VALUES (?, ?, ?, ?, ?, ?)`,
    [id, name, description || '', now, now, 0]
  );
  return { id, name, description, createdAt: now, updatedAt: now, songCount: 0 };
};

export const getPlaylist = async (id: string): Promise<Playlist | undefined> => {
  return await getQuery('SELECT * FROM playlists WHERE id = ?', [id]);
};

export const getAllPlaylists = async (): Promise<Playlist[]> => {
  return await allQuery('SELECT * FROM playlists ORDER BY name');
};

export const updatePlaylistName = async (id: string, name: string): Promise<void> => {
  await runQuery('UPDATE playlists SET name = ?, updatedAt = ? WHERE id = ?', [name, Date.now(), id]);
};

export const deletePlaylist = async (id: string): Promise<void> => {
  await runQuery('DELETE FROM playlists WHERE id = ?', [id]);
};

export const addSongToPlaylist = async (playlistId: string, songId: string): Promise<void> => {
  const id = uuidv4();
  const position = await getQuery(
    'SELECT MAX(position) as maxPos FROM playlist_songs WHERE playlistId = ?',
    [playlistId]
  );
  const nextPosition = (position?.maxPos || 0) + 1;

  await runQuery(
    `INSERT INTO playlist_songs (id, playlistId, songId, position) VALUES (?, ?, ?, ?)`,
    [id, playlistId, songId, nextPosition]
  );

  await runQuery(
    'UPDATE playlists SET songCount = songCount + 1, updatedAt = ? WHERE id = ?',
    [Date.now(), playlistId]
  );
};

export const removeSongFromPlaylist = async (playlistId: string, songId: string): Promise<void> => {
  await runQuery('DELETE FROM playlist_songs WHERE playlistId = ? AND songId = ?', [playlistId, songId]);
  await runQuery(
    'UPDATE playlists SET songCount = songCount - 1, updatedAt = ? WHERE id = ?',
    [Date.now(), playlistId]
  );
};

export const reorderPlaylistSongs = async (playlistId: string, songIds: string[]): Promise<void> => {
  for (let i = 0; i < songIds.length; i++) {
    await runQuery(
      'UPDATE playlist_songs SET position = ? WHERE playlistId = ? AND songId = ?',
      [i, playlistId, songIds[i]]
    );
  }
  await runQuery('UPDATE playlists SET updatedAt = ? WHERE id = ?', [Date.now(), playlistId]);
};
