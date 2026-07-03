import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Search, Trophy, ArrowUpRight, ArrowDownRight, Minus, User } from 'lucide-react';

const Leaderboard = () => {
  const { participants, loading } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  // Filter participants
  const filteredParticipants = participants.filter(p => 
    p.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Helper to render rank indicator trend based on username (for visual completeness)
  // Real apps would track previous rank snapshot.
  const getTrendIndicator = (player) => {
    const code = player.username.charCodeAt(1) || 0;
    const change = (code % 5) - 2; // Returns -2, -1, 0, 1, 2
    
    if (change > 0) {
      return (
        <span style={{ color: 'var(--success)', display: 'inline-flex', alignItems: 'center', fontSize: '12px', fontWeight: '600', gap: '2px' }}>
          <ArrowUpRight size={14} /> {change}
        </span>
      );
    } else if (change < 0) {
      return (
        <span style={{ color: 'var(--danger)', display: 'inline-flex', alignItems: 'center', fontSize: '12px', fontWeight: '600', gap: '2px' }}>
          <ArrowDownRight size={14} /> {Math.abs(change)}
        </span>
      );
    } else {
      return (
        <span style={{ color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', fontSize: '12px', gap: '2px' }}>
          <Minus size={14} />
        </span>
      );
    }
  };

  return (
    <div className="container animate-slide-up">
      <header style={{ margin: '24px 0 16px 0' }}>
        <h1 style={{ fontSize: '28px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Trophy size={28} style={{ color: 'var(--accent-cyan)' }} /> Leaderboard
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
          Rankings are updated instantly as soon as admin uploads points from Instagram challenges.
        </p>
      </header>

      {/* Search Field */}
      <div className="glass-card" style={{ padding: '10px 16px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Search size={18} style={{ color: 'var(--text-muted)' }} />
        <input 
          type="text" 
          placeholder="Search by Instagram @username..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)}
          className="input-field"
          style={{ flex: 1, background: 'none', border: 'none', padding: '0', fontSize: '14px' }}
        />
        {searchTerm && (
          <button 
            onClick={() => setSearchTerm('')} 
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '12px', fontWeight: '600' }}
          >
            Clear
          </button>
        )}
      </div>

      {/* Leaderboard Table Card */}
      <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
        {loading ? (
          <div className="spinner-container"><div className="spinner"></div></div>
        ) : filteredParticipants.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '40px 20px' }}>
            {searchTerm ? "No participants match your search." : "No participants registered yet."}
          </div>
        ) : (
          <div className="table-container">
            <table className="scoreboard-table">
              <thead>
                <tr>
                  <th style={{ width: '60px', textAlign: 'center' }}>Rank</th>
                  <th>Participant</th>
                  <th style={{ width: '80px', textAlign: 'center' }}>Trend</th>
                  <th style={{ width: '100px', textAlign: 'right' }}>Points</th>
                </tr>
              </thead>
              <tbody>
                {filteredParticipants.map((player) => {
                  let rankClass = "rank-other";
                  if (player.rank === 1) rankClass = "rank-1";
                  if (player.rank === 2) rankClass = "rank-2";
                  if (player.rank === 3) rankClass = "rank-3";

                  const cleanUsername = player.username.startsWith('@') 
                    ? player.username.substring(1) 
                    : player.username;

                  return (
                    <tr key={player.id}>
                      <td style={{ textAlign: 'center' }}>
                        <span className={`rank-badge ${rankClass}`}>{player.rank}</span>
                      </td>
                      <td>
                        <Link 
                          to={`/profile/${cleanUsername}`} 
                          style={{ 
                            textDecoration: 'none', 
                            color: 'white', 
                            fontWeight: '600', 
                            display: 'flex', 
                            alignItems: 'center',
                            gap: '8px'
                          }}
                        >
                          <div style={{ 
                            width: '24px', 
                            height: '24px', 
                            borderRadius: '50%', 
                            background: 'rgba(255,255,255,0.05)', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justifyContent: 'center' 
                          }}>
                            <User size={12} style={{ color: 'var(--text-secondary)' }} />
                          </div>
                          {player.username}
                        </Link>
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        {getTrendIndicator(player)}
                      </td>
                      <td style={{ textAlign: 'right', fontWeight: '800', fontFamily: 'var(--font-title)', color: 'var(--accent-cyan)' }}>
                        {player.totalPoints} pts
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
