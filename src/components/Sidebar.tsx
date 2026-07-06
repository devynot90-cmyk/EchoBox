import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Music, ListMusic, Clock, Heart } from 'lucide-react';
import '../../styles/sidebar.css';

const Sidebar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Music, label: 'Library' },
    { path: '/playlists', icon: ListMusic, label: 'Playlists' },
  ];

  const smartPlaylists = [
    { id: 'recently-played', label: 'Recently Played', icon: Clock },
    { id: 'favorites', label: 'Favorites', icon: Heart },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">♪</div>
        <div className="sidebar-title">EchoBox</div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <item.icon className="nav-icon" />
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="sidebar-playlists">
        <div className="sidebar-playlists-header">Smart Playlists</div>
        <div className="playlist-list">
          {smartPlaylists.map((playlist) => (
            <div key={playlist.id} className="playlist-item">
              {playlist.label}
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <button className="sidebar-btn">Settings</button>
        <button className="sidebar-btn">Help</button>
      </div>
    </div>
  );
};

export default Sidebar;
