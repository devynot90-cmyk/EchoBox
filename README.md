# EchoBox - Modern Desktop Music Player

EchoBox is a production-ready, cross-platform desktop music player built with Electron, React, and TypeScript. Experience your music with a modern glassmorphism design, powerful playlist management, and advanced audio controls.

## Features

### Music Library
- Import single files or entire folders
- Drag and drop support
- Folder watching for new music
- Support for MP3, FLAC, WAV, AAC, M4A, OGG
- Automatic metadata extraction
- Album artwork support with smart placeholders

### Playlists
- Create, rename, and delete playlists
- Drag and drop song reordering
- Smart playlists: Favorites, Recently Played, Recently Added, Most Played
- Shuffle and export functionality

### Audio Player
- Full playback controls (play, pause, stop, next, previous)
- Shuffle and repeat modes
- Volume control
- Seek bar with elapsed/remaining time
- Queue management
- Media key support

### Advanced Features
- 10-band equalizer with presets
- Multiple visualizer modes
- Mini player
- Album view
- Instant search
- Settings and customization

### Design
- Modern dark theme with glassmorphism
- Electric blue accent color (#3B82F6)
- Smooth 60 FPS animations
- Responsive layout
- Professional desktop appearance

## Prerequisites

- Node.js (v18+)
- npm or yarn

## Installation

```bash
# Clone the repository
git clone https://github.com/devynot90-cmyk/EchoBox.git
cd EchoBox

# Install dependencies
npm install
```

## Development

```bash
# Start development server with Electron
npm run electron-dev

# Or run just the Vite dev server
npm run dev
```

## Building

```bash
# Build for Windows
npm run electron-build

# Build portable Windows executable
npm run electron-portable
```

## Project Structure

```
EchoBox/
├── electron/
│   ├── main.ts
│   ├── preload.ts
│   └── types.ts
├── src/
│   ├── components/
│   ├── pages/
│   ├── hooks/
│   ├── audio/
│   ├── database/
│   ├── styles/
│   ├── assets/
│   ├── utils/
│   ├── types/
│   ├── App.tsx
│   └── main.tsx
├── public/
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Technology Stack

- **Electron** - Desktop application framework
- **React** - UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **SQLite** - Local database
- **Howler.js** - Audio playback
- **music-metadata** - Metadata extraction
- **Zustand** - State management

## License

MIT
