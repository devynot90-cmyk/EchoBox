import sqlite3 from 'sqlite3';
import path from 'path';
import { app } from 'electron';

const dbPath = path.join(app.getPath('userData'), 'echobox.db');

let db: sqlite3.Database;

export const initializeDatabase = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        reject(err);
        return;
      }

      db.serialize(() => {
        // Songs table
        db.run(`
          CREATE TABLE IF NOT EXISTS songs (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            artist TEXT NOT NULL,
            album TEXT NOT NULL,
            genre TEXT,
            year INTEGER,
            duration REAL NOT NULL,
            filePath TEXT UNIQUE NOT NULL,
            trackNumber INTEGER,
            albumArt TEXT,
            plays INTEGER DEFAULT 0,
            lastPlayed INTEGER,
            dateAdded INTEGER NOT NULL,
            isFavorite BOOLEAN DEFAULT 0
          )
        `);

        // Playlists table
        db.run(`
          CREATE TABLE IF NOT EXISTS playlists (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL UNIQUE,
            description TEXT,
            artwork TEXT,
            createdAt INTEGER NOT NULL,
            updatedAt INTEGER NOT NULL,
            songCount INTEGER DEFAULT 0
          )
        `);

        // Playlist songs junction table
        db.run(`
          CREATE TABLE IF NOT EXISTS playlist_songs (
            id TEXT PRIMARY KEY,
            playlistId TEXT NOT NULL,
            songId TEXT NOT NULL,
            position INTEGER NOT NULL,
            FOREIGN KEY(playlistId) REFERENCES playlists(id) ON DELETE CASCADE,
            FOREIGN KEY(songId) REFERENCES songs(id) ON DELETE CASCADE
          )
        `);

        // History table
        db.run(`
          CREATE TABLE IF NOT EXISTS history (
            id TEXT PRIMARY KEY,
            songId TEXT NOT NULL,
            playedAt INTEGER NOT NULL,
            FOREIGN KEY(songId) REFERENCES songs(id) ON DELETE CASCADE
          )
        `);

        // Settings table
        db.run(`
          CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT NOT NULL
          )
        `);

        // Albums table
        db.run(`
          CREATE TABLE IF NOT EXISTS albums (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL,
            artist TEXT NOT NULL,
            year INTEGER,
            artwork TEXT,
            songCount INTEGER DEFAULT 0
          )
        `);

        // Artists table
        db.run(`
          CREATE TABLE IF NOT EXISTS artists (
            id TEXT PRIMARY KEY,
            name TEXT NOT NULL UNIQUE,
            songCount INTEGER DEFAULT 0,
            albumCount INTEGER DEFAULT 0
          )
        `, (err) => {
          if (err) {
            reject(err);
          } else {
            resolve();
          }
        });
      });
    });
  });
};

export const getDatabase = (): sqlite3.Database => {
  return db;
};

export const runQuery = (sql: string, params: any[] = []): Promise<any> => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) {
        reject(err);
      } else {
        resolve({ id: this.lastID, changes: this.changes });
      }
    });
  });
};

export const getQuery = (sql: string, params: any[] = []): Promise<any> => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

export const allQuery = (sql: string, params: any[] = []): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows || []);
      }
    });
  });
};

export const closeDatabase = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    if (db) {
      db.close((err) => {
        if (err) {
          reject(err);
        } else {
          resolve();
        }
      });
    } else {
      resolve();
    }
  });
};
