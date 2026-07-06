import fs from 'fs/promises';
import path from 'path';
import { parseFile } from 'music-metadata';
import type { Song } from '@/types/index';

const SUPPORTED_FORMATS = ['mp3', 'flac', 'wav', 'aac', 'm4a', 'ogg'];

export const isSupportedFormat = (filePath: string): boolean => {
  const ext = path.extname(filePath).toLowerCase().slice(1);
  return SUPPORTED_FORMATS.includes(ext);
};

export const extractMetadata = async (filePath: string): Promise<Partial<Song>> => {
  try {
    const metadata = await parseFile(filePath);
    return {
      title: metadata.common?.title || path.parse(filePath).name,
      artist: metadata.common?.artist || 'Unknown Artist',
      album: metadata.common?.album || 'Unknown Album',
      genre: metadata.common?.genre?.[0] || 'Unknown Genre',
      year: metadata.common?.year,
      duration: metadata.format?.duration || 0,
      trackNumber: metadata.common?.track?.no || undefined,
      albumArt: metadata.common?.picture?.[0]?.data ? Buffer.from(metadata.common.picture[0].data).toString('base64') : null,
    };
  } catch (error) {
    console.error(`Failed to extract metadata from ${filePath}:`, error);
    return {
      title: path.parse(filePath).name,
      artist: 'Unknown Artist',
      album: 'Unknown Album',
      genre: 'Unknown Genre',
      duration: 0,
    };
  }
};

export const scanFolderForMusic = async (folderPath: string): Promise<string[]> => {
  const musicFiles: string[] = [];

  const scanDirectory = async (dir: string) => {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await scanDirectory(fullPath);
      } else if (isSupportedFormat(fullPath)) {
        musicFiles.push(fullPath);
      }
    }
  };

  await scanDirectory(folderPath);
  return musicFiles;
};

export const generatePlaceholderArtwork = (initials: string, color: string = '#3B82F6'): string => {
  const canvas = `
    <svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200">
      <rect width="200" height="200" fill="${color}"/>
      <text x="100" y="110" font-size="60" font-weight="bold" fill="white" text-anchor="middle" font-family="Arial">${initials}</text>
    </svg>
  `;
  return `data:image/svg+xml;base64,${Buffer.from(canvas).toString('base64')}`;
};
