import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchContext } from '../context/SearchContext';
import { DarkModeContext } from '../context/DarkModeContext';
import './Navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen, setSearchQuery } = useContext(SearchContext);
  const { isDarkMode, toggleDarkMode } = useContext(DarkModeContext);
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      setSearchQuery(search);
      navigate(`/search?q=${search}`);
      setSearch('');
    }
  };

  return (
    <>
      <nav className="navbar youtube-navbar">
        <div className="navbar-left">
          <button
            className="hamburger-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            title="Menu"
            aria-label="Open menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <rect x="3" y="6" width="18" height="2" rx="1" fill="currentColor" />
              <rect x="3" y="11" width="18" height="2" rx="1" fill="currentColor" />
              <rect x="3" y="16" width="12" height="2" rx="1" fill="currentColor" />
            </svg>
          </button>

          <div className="logo" onClick={() => navigate('/')}>
            <span className="logo-badge" aria-hidden>
              <svg width="28" height="20" viewBox="0 0 28 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="28" height="20" rx="4" fill="#FF0000" />
                <path d="M11 6L18 10L11 14V6Z" fill="white" />
              </svg>
            </span>
            <span className="logo-text">YouTubeClone</span>
          </div>
        </div>

        <form className="search-bar" onSubmit={handleSearch} role="search">
          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search"
          />

          <button type="submit" className="search-btn" aria-label="Search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </button>

          <button type="button" className="mic-btn" title="Search with your voice" aria-label="Voice search">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 14a3 3 0 0 0 3-3V7a3 3 0 0 0-6 0v4a3 3 0 0 0 3 3z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M19 11v1a7 7 0 0 1-14 0v-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 19v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </form>

        <div className="navbar-right">
          <button className="create-btn" title="Create" aria-label="Create">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span>Create</span>
          </button>

          <button className="icon-btn notification" title="Notifications" aria-label="Notifications">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 17h5l-1.405-1.405A2.032 2.032 0 0 1 18 14.158V11a6 6 0 0 0-5-5.917V4a1 1 0 1 0-2 0v1.083A6 6 0 0 0 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h11z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span className="badge">9+</span>
          </button>

          <button 
            className="icon-btn theme-toggle"
            title={isDarkMode ? "Light Mode" : "Dark Mode"}
            onClick={toggleDarkMode}
            aria-label="Toggle theme"
          >
            {isDarkMode ? '☀️' : '🌙'}
          </button>

          <button className="profile-btn" title="Profile" onClick={() => navigate('/profile')} aria-label="Open profile">
            <img src="https://i.pravatar.cc/40" alt="Profile" />
          </button>
        </div>
      </nav>

      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-menu">
          <button className="sidebar-item active" onClick={() => navigate('/')}>
            <span className="sidebar-icon">🏠</span>
            <span className="sidebar-text">Home</span>
          </button>
          <button className="sidebar-item" onClick={() => navigate('/')}>
            <span className="sidebar-icon">🔥</span>
            <span className="sidebar-text">Trending</span>
          </button>
          <button className="sidebar-item" onClick={() => navigate('/')}>
            <span className="sidebar-icon">▶️</span>
            <span className="sidebar-text">Subscriptions</span>
          </button>
        </div>

        <hr />

        <div className="sidebar-menu">
          <div className="sidebar-title">EXPLORE</div>
          <button className="sidebar-item" onClick={() => navigate('/')}>
            <span className="sidebar-icon">🎵</span>
            <span className="sidebar-text">Music</span>
          </button>
          <button className="sidebar-item" onClick={() => navigate('/')}>
            <span className="sidebar-icon">🎬</span>
            <span className="sidebar-text">Movies</span>
          </button>
          <button className="sidebar-item" onClick={() => navigate('/')}>
            <span className="sidebar-icon">📺</span>
            <span className="sidebar-text">Live</span>
          </button>
          <button className="sidebar-item" onClick={() => navigate('/')}>
            <span className="sidebar-icon">🎮</span>
            <span className="sidebar-text">Gaming</span>
          </button>
          <button className="sidebar-item" onClick={() => navigate('/')}>
            <span className="sidebar-icon">📰</span>
            <span className="sidebar-text">News</span>
          </button>
        </div>
      </aside>
    </>
  );
}
