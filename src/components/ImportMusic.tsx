import React, { useState, useCallback } from 'react';
import { Upload, FolderOpen } from 'lucide-react';
import { addSong } from '@/database/songs';
import { useLibrary } from '@/store/player';
import { extractMetadata, isSupportedFormat } from '@/utils/metadata';
import type { ImportProgress } from '@/types/settings';

const ImportMusic: React.FC = () => {
  const [isImporting, setIsImporting] = useState(false);
  const [progress, setProgress] = useState<ImportProgress>({
    total: 0,
    current: 0,
    fileName: '',
    status: 'importing',
  });
  const { addSongs } = useLibrary();

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.style.backgroundColor = 'var(--color-primary)';
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.currentTarget.style.backgroundColor = 'transparent';
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.style.backgroundColor = 'transparent';

    const files = Array.from(e.dataTransfer.files);
    const musicFiles = files.filter((f) => isSupportedFormat(f.path));

    if (musicFiles.length === 0) {
      alert('No supported music files found');
      return;
    }

    setIsImporting(true);
    setProgress({ total: musicFiles.length, current: 0, fileName: '', status: 'importing' });

    try {
      const importedSongs = [];
      for (let i = 0; i < musicFiles.length; i++) {
        const file = musicFiles[i];
        setProgress({
          total: musicFiles.length,
          current: i + 1,
          fileName: file.name,
          status: 'importing',
        });

        const metadata = await extractMetadata(file.path);
        const song = await addSong({
          ...metadata,
          filePath: file.path,
          dateAdded: Date.now(),
          plays: 0,
          lastPlayed: null,
          isFavorite: false,
        } as any);
        importedSongs.push(song);
      }

      addSongs(importedSongs);
      setProgress({ ...progress, status: 'completed' });
      setTimeout(() => setIsImporting(false), 2000);
    } catch (error) {
      console.error('Import error:', error);
      setProgress({ ...progress, status: 'error' });
      setIsImporting(false);
    }
  }, [addSongs]);

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{
        border: '2px dashed var(--color-primary)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--spacing-2xl)',
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
      }}
    >
      {!isImporting ? (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--spacing-md)' }}>
          <Upload size={48} color="var(--color-primary)" />
          <div>
            <p style={{ fontSize: '18px', fontWeight: '600', color: 'var(--color-text-primary)' }}>Drag music files here</p>
            <p style={{ fontSize: '14px', color: 'var(--color-text-tertiary)' }}>Supports MP3, FLAC, WAV, AAC, M4A, OGG</p>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
          <p style={{ color: 'var(--color-text-primary)' }}>{progress.fileName}</p>
          <div style={{ background: 'var(--color-surface-light)', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
            <div
              style={{
                background: 'var(--color-primary)',
                height: '4px',
                width: `${(progress.current / progress.total) * 100}%`,
                transition: 'width 0.3s ease',
              }}
            />
          </div>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            {progress.current} / {progress.total}
          </p>
        </div>
      )}
    </div>
  );
};

export default ImportMusic;
