import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Leaderboard from './pages/Leaderboard';
import MatchCenter from './pages/MatchCenter';
import UserProfile from './pages/UserProfile';
import Rules from './pages/Rules';
import Admin from './pages/Admin';

function App() {
  return (
    <AppProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/match-center" element={<MatchCenter />} />
          <Route path="/profile/:username" element={<UserProfile />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
        <footer style={{
          textAlign: 'center',
          padding: '24px 16px 40px 16px',
          fontSize: '11px',
          color: 'var(--text-muted)',
          borderTop: '1px solid var(--glass-border)',
          maxWidth: '500px',
          margin: '20px auto 0 auto',
          fontFamily: 'var(--font-title)',
          fontWeight: '700',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '6px'
        }}>
          <span style={{ color: 'var(--accent-cyan)' }}>★</span> Powered by KSU CEM UNIT <span style={{ color: 'var(--accent-cyan)' }}>★</span>
        </footer>
      </Router>
    </AppProvider>
  );
}

export default App;
