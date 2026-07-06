import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/globals.css';
import MainLayout from '@/components/layouts/MainLayout';
import Library from '@/pages/Library';
import Playlists from '@/pages/Playlists';
import NowPlaying from '@/pages/NowPlaying';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Library />} />
          <Route path="/playlists" element={<Playlists />} />
          <Route path="/now-playing" element={<NowPlaying />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
