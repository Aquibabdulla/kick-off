import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Trophy, Home, BookOpen, ShieldAlert, LogOut, LogIn, Activity } from 'lucide-react';

const Navbar = () => {
  const { user, isAdmin, login, logout, isMock } = useApp();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: '1.1', textDecoration: 'none' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <span style={{ color: 'var(--accent-cyan)' }}>KickOff'26</span>
            <span style={{ fontSize: '14px' }}>🏆</span>
          </div>
          <span style={{ fontSize: '9px', color: 'var(--text-secondary)', fontWeight: '700', letterSpacing: '0.05em', marginTop: '2px', textTransform: 'uppercase' }}>KSU CEM UNIT</span>
        </Link>
        
        <div className="navbar-links">
          <Link to="/" className={`navbar-link ${isActive('/')}`} title="Home">
            <Home size={18} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
            <span style={{ display: 'none' }} className="nav-text">Home</span>
          </Link>
          
          <Link to="/leaderboard" className={`navbar-link ${isActive('/leaderboard')}`} title="Leaderboard">
            <Trophy size={18} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
            <span style={{ display: 'none' }} className="nav-text">Leaderboard</span>
          </Link>

          <Link to="/match-center" className={`navbar-link ${isActive('/match-center')}`} title="Match Center">
            <Activity size={18} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
            <span style={{ display: 'none' }} className="nav-text">Match Center</span>
          </Link>
          
          <Link to="/rules" className={`navbar-link ${isActive('/rules')}`} title="Rules & Rewards">
            <BookOpen size={18} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
            <span style={{ display: 'none' }} className="nav-text">Rules</span>
          </Link>
          
          <Link to="/admin" className={`navbar-link ${isActive('/admin')}`} title="Admin Panel">
            <ShieldAlert size={18} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
            <span style={{ display: 'none' }} className="nav-text">Admin</span>
          </Link>

          {user ? (
            <button 
              onClick={logout} 
              className="navbar-link" 
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              title={`Logged in as ${user.displayName || user.email}. Click to Logout.`}
            >
              <LogOut size={18} style={{ color: 'var(--danger)' }} />
            </button>
          ) : (
            <button 
              onClick={login} 
              className="navbar-link" 
              style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
              title="Admin Login"
            >
              <LogIn size={18} style={{ color: 'var(--accent-cyan)' }} />
            </button>
          )}
        </div>
      </div>
      
      {isMock && (
        <div style={{
          background: 'rgba(245, 158, 11, 0.15)',
          borderBottom: '1px solid rgba(245, 158, 11, 0.3)',
          color: '#f59e0b',
          fontSize: '11px',
          textAlign: 'center',
          padding: '2px 0',
          fontWeight: '600',
          letterSpacing: '0.05em'
        }}>
          ⚠️ RUNNING IN LOCAL DEVELOPER MOCK MODE (NO FIREBASE DETECTED)
        </div>
      )}
    </nav>
  );
};

export default Navbar;
