# EchoBox - Complete Setup Guide

## Installation & Setup

### Prerequisites
- Node.js v18 or higher
- npm or yarn
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/devynot90-cmyk/EchoBox.git
cd EchoBox
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:
- **Electron** - Desktop framework
- **React & TypeScript** - UI and type safety
- **Vite** - Build tool
- **Howler.js** - Audio playback
- **SQLite** - Database
- **music-metadata** - Metadata extraction
- **Zustand** - State management
- **Lucide React** - Icons

### Step 3: Development

#### Option A: Run with Electron
```bash
npm run electron-dev
```
This starts both the Vite dev server and Electron app with hot reload.

#### Option B: Just Vite (Web version)
```bash
npm run dev
```

### Step 4: Build for Production

#### Build as Windows Installer
```bash
npm run electron-build
```
This creates an NSIS installer (.exe) in the `dist` folder.

#### Build as Portable Executable
```bash
npm run electron-portable
```
This creates a standalone portable EXE that doesn't require installation.

## Project Structure

```
EchoBox/
├── electron/
│   ├── main.ts           # Electron main process
│   ├── preload.ts        # Preload script for IPC
│   └── types.ts          # TypeScript types
├── src/
│   ├── components/       # React components
│   │   ├── layouts/
│   │   ├── Sidebar.tsx
│   │   ├── Player.tsx
│   │   ├── SearchBar.tsx
│   │   ├── PlaylistCard.tsx
│   │   ├── ImportMusic.tsx
│   │   ├── Modal.tsx
│   │   └── ...
│   ├── pages/           # Route pages
│   │   ├── Library.tsx
│   │   ├── Playlists.tsx
│   │   ├── NowPlaying.tsx
│   │   └── Settings.tsx
│   ├── hooks/           # Custom React hooks
│   ├── audio/           # Audio system
│   │   ├── player.ts    # Howler.js wrapper
│   │   ├── equalizer.ts # 10-band equalizer
│   │   ├── Visualizer.tsx
│   │   └── Equalizer.tsx
│   ├── database/        # SQLite operations
│   │   ├── init.ts      # Database setup
│   │   ├── songs.ts     # Song queries
│   │   └── playlists.ts # Playlist queries
│   ├── store/           # Zustand state management
│   ├── styles/          # CSS files
│   ├── utils/           # Utility functions
│   │   ├── metadata.ts  # Music metadata extraction
│   │   ├── helpers.ts   # General helpers
│   │   └── analytics.ts # Statistics
│   ├── types/           # TypeScript type definitions
│   ├── App.tsx
│   └── main.tsx
├── public/
│   └── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
├── electron-builder.json
└── README.md
```

## Features Implemented

### ✅ Core Player
- Play, pause, stop, next, previous controls
- Volume control with slider
- Progress bar with seek functionality
- Shuffle and repeat modes
- Queue management
- Display of current playing song info

### ✅ Music Library
- Add individual songs
- Import entire folders
- Drag and drop support
- Automatic metadata extraction (title, artist, album, genre, year, track number)
- Album artwork extraction
- Support for: MP3, FLAC, WAV, AAC, M4A, OGG

### ✅ Playlists
- Create, rename, delete playlists
- Add/remove songs from playlists
- Drag and drop reordering
- Playlist artwork
- Smart playlists (Recently Played, Favorites)
- Export functionality

### ✅ Database
- SQLite database for persistent storage
- Efficient queries for songs, albums, artists, genres
- Playlist management
- Playback history
- User settings storage

### ✅ Audio System
- Howler.js integration for reliable audio playback
- 10-band equalizer with presets
  - Rock, Pop, Classical, Jazz, Bass Boost, Vocal, Flat
- Multiple visualizers
  - Spectrum bars, Circular, Wave patterns
- Volume control

### ✅ Search
- Real-time search across songs, artists, albums
- Instant results while typing
- Search by title, artist, album, genre

### ✅ UI/UX
- Modern dark theme with glassmorphism effects
- Electric blue accent color (#3B82F6)
- Responsive layout
- Smooth animations at 60 FPS
- Sidebar navigation
- Mini player display
- Settings page

### ✅ Design System
- Consistent color palette
- Glass-morphism panels
- Rounded corners
- Professional spacing and typography
- Smooth transitions

## Supported Audio Formats

- **MP3** - MPEG-3 Audio
- **FLAC** - Free Lossless Audio Codec
- **WAV** - Waveform Audio File Format
- **AAC** - Advanced Audio Coding
- **M4A** - MPEG-4 Audio
- **OGG** - Ogg Vorbis

## Database Schema

### songs
- id, title, artist, album, genre, year, duration, filePath, trackNumber, albumArt, plays, lastPlayed, dateAdded, isFavorite

### playlists
- id, name, description, artwork, createdAt, updatedAt, songCount

### playlist_songs
- id, playlistId, songId, position

### history
- id, songId, playedAt

### albums, artists, settings tables also included

## Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:3000
VITE_ENVIRONMENT=development
```

## Troubleshooting

### Port Already in Use
If port 5173 is busy:
```bash
npm run dev -- --port 5174
```

### Build Errors
Clear cache and reinstall:
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Database Issues
Delete the database file and restart:
```bash
rm ~/AppData/Local/EchoBox/echobox.db  # Windows
# or
rm ~/Library/Application\ Support/EchoBox/echobox.db  # macOS
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Support

For issues and feature requests, please visit the [GitHub Issues](https://github.com/devynot90-cmyk/EchoBox/issues) page.
