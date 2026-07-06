import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '@/components/Sidebar';
import Player from '@/components/Player';
import '../styles/globals.css';

const MainLayout: React.FC = () => {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <main style={{ flex: 1, overflow: 'auto' }}>
          <Outlet />
        </main>
        <Player />
      </div>
    </div>
  );
};

export default MainLayout;
