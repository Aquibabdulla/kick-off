import React from 'react';
import { useApp } from '../context/AppContext';
import { Calendar, Eye, HelpCircle, Activity, Star, Info } from 'lucide-react';

const MatchCenter = () => {
  const { matchCenter, loading } = useApp();

  if (loading) {
    return (
      <div className="container">
        <div className="spinner-container"><div className="spinner"></div></div>
      </div>
    );
  }

  // Fallback defaults if database returns empty
  const data = matchCenter || {
    featuredMatch: "USA vs England",
    matchTime: "June 12, 2026 - 19:30 IST",
    matchFacts: "• England has won their last 3 meetings against the USA.\n• Both teams are currently undefeated in the group stage.",
    playersToWatch: "• Christian Pulisic (USA) - Winger in top form.\n• Jude Bellingham (ENG) - Midfielder to watch.",
    schedule: "• Jun 12 - USA vs England (Group B) - 19:30 IST\n• Jun 13 - Argentina vs Poland (Group C) - 22:30 IST\n• Jun 14 - France vs Denmark (Group D) - 19:30 IST"
  };

  // Helper to split text by newline into list items
  const renderListItems = (text) => {
    if (!text) return null;
    return text.split('\n').map((line, index) => {
      // Strip out leading bullet points if they exist
      const cleanLine = line.replace(/^[•\-\*\s]+/, '').trim();
      if (!cleanLine) return null;
      return (
        <li key={index} style={{ marginBottom: '8px', position: 'relative', listStyleType: 'none', paddingLeft: '20px' }}>
          <span style={{ position: 'absolute', left: '0', color: 'var(--accent-cyan)' }}>•</span>
          {cleanLine}
        </li>
      );
    });
  };

  return (
    <div className="container animate-slide-up">
      <header style={{ margin: '24px 0 16px 0' }}>
        <h1 style={{ fontSize: '28px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={28} style={{ color: 'var(--accent-cyan)' }} /> Match Center
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
          Get the latest statistics, upcoming fixtures, and analysis for the World Cup 2026 matches.
        </p>
      </header>

      {/* Featured Match Card */}
      <section className="glass-card" style={{ marginBottom: '24px', border: '1px solid rgba(0, 240, 255, 0.15)', boxShadow: 'var(--glow-cyan)' }}>
        <div style={{ display: 'inline-flex', padding: '4px 10px', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '20px', fontSize: '10px', color: 'var(--accent-cyan)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
          ★ Highlighted Fixture
        </div>
        
        <div style={{ textAlign: 'center', margin: '12px 0 20px 0' }}>
          <h2 style={{ fontSize: '26px', fontWeight: '900', letterSpacing: '-0.02em', color: 'white' }}>
            {data.featuredMatch}
          </h2>
          <div style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
            <Calendar size={13} style={{ color: 'var(--accent-cyan)' }} /> {data.matchTime}
          </div>
        </div>

        {/* Players to Watch */}
        <div style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '16px' }}>
          <h3 style={{ fontSize: '14px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px', color: 'white' }}>
            <Star size={15} style={{ color: 'var(--gold)' }} /> Players to Watch
          </h3>
          <ul style={{ color: 'var(--text-secondary)', fontSize: '13px', paddingLeft: '0' }}>
            {renderListItems(data.playersToWatch)}
          </ul>
        </div>
      </section>

      {/* Match Facts */}
      <section className="glass-card" style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'white' }}>
          <Info size={18} style={{ color: 'var(--accent-cyan)' }} /> Match Facts
        </h2>
        <ul style={{ color: 'var(--text-secondary)', fontSize: '13px', paddingLeft: '0' }}>
          {renderListItems(data.matchFacts)}
        </ul>
      </section>

      {/* Day to Day Schedule */}
      <section className="glass-card">
        <h2 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'white' }}>
          <Calendar size={18} style={{ color: 'var(--warning)' }} /> Day to Day Schedule
        </h2>
        <ul style={{ color: 'var(--text-secondary)', fontSize: '13px', paddingLeft: '0' }}>
          {renderListItems(data.schedule)}
        </ul>
      </section>
    </div>
  );
};

export default MatchCenter;
