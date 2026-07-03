import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Plus, Award, Trash2, Key, RefreshCw, LogOut, CheckCircle, HelpCircle } from 'lucide-react';

const Admin = () => {
  const { 
    user, 
    isAdmin, 
    participants, 
    scores, 
    actionLoading, 
    isMock,
    matchCenter,
    editMatchCenter,
    login, 
    logout, 
    addNewParticipant, 
    awardPoints, 
    removePoints,
    recalculateRanks
  } = useApp();

  // Form states
  const [newUsername, setNewUsername] = useState('');
  
  const [selectedUser, setSelectedUser] = useState('');
  const [selectedEvent, setSelectedEvent] = useState('Quiz Challenge');
  const [points, setPoints] = useState(10);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  // Match Center States
  const [featuredMatch, setFeaturedMatch] = useState('');
  const [matchTime, setMatchTime] = useState('');
  const [matchFacts, setMatchFacts] = useState('');
  const [playersToWatch, setPlayersToWatch] = useState('');
  const [schedule, setSchedule] = useState('');

  // Load Match Center current values
  useEffect(() => {
    if (matchCenter) {
      setFeaturedMatch(matchCenter.featuredMatch || '');
      setMatchTime(matchCenter.matchTime || '');
      setMatchFacts(matchCenter.matchFacts || '');
      setPlayersToWatch(matchCenter.playersToWatch || '');
      setSchedule(matchCenter.schedule || '');
    }
  }, [matchCenter]);



  // Alphabetical list of users for dropdown
  const sortedParticipants = useMemo(() => {
    return [...participants].sort((a, b) => a.username.localeCompare(b.username));
  }, [participants]);

  // Set default selected user once list loads
  useEffect(() => {
    if (sortedParticipants.length > 0 && !selectedUser) {
      setSelectedUser(sortedParticipants[0].username);
    }
  }, [sortedParticipants, selectedUser]);

  const handleAddParticipant = async (e) => {
    e.preventDefault();
    if (!newUsername.trim()) return;
    
    const success = await addNewParticipant(newUsername.trim());
    if (success) {
      setNewUsername('');
    }
  };

  const handleAwardPoints = async (e) => {
    e.preventDefault();
    if (!selectedUser || !selectedEvent || isNaN(points)) {
      alert("Please check all fields.");
      return;
    }

    const success = await awardPoints(selectedUser, selectedEvent, points, date);
    if (success) {
      alert(`Successfully awarded ${points} points to ${selectedUser} for ${selectedEvent}!`);
    }
  };

  const handleDeleteScore = async (scoreId, username, scorePoints) => {
    if (window.confirm(`Are you sure you want to delete this score record? This will deduct ${scorePoints} points from ${username}.`)) {
      await removePoints(scoreId, username, scorePoints);
    }
  };

  const handleUpdateMatchCenter = async (e) => {
    e.preventDefault();
    await editMatchCenter({
      featuredMatch,
      matchTime,
      matchFacts,
      playersToWatch,
      schedule
    });
  };

  /* ==========================================
     UNAUTHENTICATED / SIGN-IN SCREEN
     ========================================== */
  if (!user) {
    return (
      <div className="container animate-slide-up" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <div className="glass-card" style={{ width: '100%', maxWidth: '400px', textAlign: 'center', padding: '40px 24px', border: '1px solid rgba(0,240,255,0.1)' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'rgba(0, 240, 255, 0.1)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-cyan)',
            marginBottom: '20px'
          }}>
            <Key size={30} />
          </div>
          <h2 style={{ fontSize: '22px', marginBottom: '8px' }}>Admin Dashboard</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '24px' }}>
            Only authorized organizers can access points management tools. Sign in with Google to proceed.
          </p>
          <button onClick={login} className="btn" style={{ width: '100%' }}>
            Sign In with Google
          </button>
        </div>
      </div>
    );
  }

  /* ==========================================
     AUTHENTICATED BUT RESTRICTED/NOT ADMIN
     ========================================== */
  if (!isAdmin) {
    return (
      <div className="container animate-slide-up" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' }}>
        <div className="glass-card" style={{ width: '100%', maxWidth: '400px', textAlign: 'center', padding: '40px 24px', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
          <div style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            background: 'rgba(239, 68, 68, 0.1)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--danger)',
            marginBottom: '20px'
          }}>
            <Shield size={30} />
          </div>
          <h2 style={{ fontSize: '20px', color: 'var(--danger)', marginBottom: '8px' }}>Access Denied</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '12px' }}>
            Your account <strong>{user.email}</strong> is not whitelisted as an administrator.
          </p>
          <p style={{ color: 'var(--text-muted)', fontSize: '11px', marginBottom: '24px' }}>
            {isMock 
              ? "Tip: In developer mode, enter 'admin1@gmail.com' to bypass this check." 
              : "If this email should be an admin, please update the VITE_ADMIN_EMAILS environment variable."}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button onClick={logout} className="btn btn-secondary" style={{ width: '100%' }}>
              <LogOut size={16} /> Sign Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* ==========================================
     ADMINISTRATOR DASHBOARD
     ========================================== */
  return (
    <div className="container animate-slide-up">
      <header style={{ margin: '24px 0 16px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '26px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Shield size={26} style={{ color: 'var(--accent-cyan)' }} /> Admin Panel
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '12px', marginTop: '2px' }}>
            Organizer dashboard ({user.email})
          </p>
        </div>
        
        <button 
          onClick={recalculateRanks} 
          disabled={actionLoading}
          className="btn btn-secondary" 
          style={{ padding: '8px 12px', fontSize: '12px', display: 'flex', gap: '6px' }}
          title="Recalculate and sort all rankings"
        >
          <RefreshCw size={14} className={actionLoading ? "spin" : ""} /> Recalc Ranks
        </button>
      </header>

      {/* Admin stats */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px', marginBottom: '24px' }}>
        <div className="glass-card" style={{ padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Players</div>
          <div style={{ fontSize: '24px', fontWeight: '800', fontFamily: 'var(--font-title)' }}>{participants.length}</div>
        </div>
        <div className="glass-card" style={{ padding: '16px', textAlign: 'center' }}>
          <div style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Logs</div>
          <div style={{ fontSize: '24px', fontWeight: '800', fontFamily: 'var(--font-title)' }}>{scores.length}</div>
        </div>
      </section>

      {/* Add Participant Card */}
      <section className="glass-card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '15px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
          <Plus size={16} style={{ color: 'var(--accent-cyan)' }} /> Add New Participant
        </h3>
        
        <form onSubmit={handleAddParticipant} style={{ display: 'flex', gap: '8px' }}>
          <div style={{ flex: 1 }}>
            <input 
              type="text" 
              placeholder="@instagram_handle" 
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              className="input-field"
              style={{ width: '100%', padding: '10px 14px', fontSize: '14px' }}
              disabled={actionLoading}
            />
          </div>
          <button type="submit" disabled={actionLoading || !newUsername.trim()} className="btn" style={{ padding: '10px 16px' }}>
            Register
          </button>
        </form>
      </section>

      {/* Award Points Card */}
      <section className="glass-card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '15px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
          <Award size={16} style={{ color: 'var(--accent-cyan)' }} /> Award Points
        </h3>

        {participants.length === 0 ? (
          <div style={{ color: 'var(--text-muted)', fontSize: '13px', textAlign: 'center', padding: '10px 0' }}>
            Register at least one participant first to award points.
          </div>
        ) : (
          <form onSubmit={handleAwardPoints}>
            {/* User Dropdown */}
            <div className="input-group">
              <label>Select Participant</label>
              <select 
                value={selectedUser} 
                onChange={(e) => setSelectedUser(e.target.value)}
                className="input-field"
                disabled={actionLoading}
                style={{ width: '100%', background: 'var(--bg-tertiary)' }}
              >
                {sortedParticipants.map(u => (
                  <option key={u.id} value={u.username}>{u.username}</option>
                ))}
              </select>
            </div>

            {/* Event Dropdown */}
            <div className="input-group">
              <label>Challenge Event</label>
              <select 
                value={selectedEvent} 
                onChange={(e) => setSelectedEvent(e.target.value)}
                className="input-field"
                disabled={actionLoading}
                style={{ width: '100%', background: 'var(--bg-tertiary)' }}
              >
                <option value="Guess Who">Guess Who</option>
                <option value="Quiz Challenge">Quiz Challenge</option>
                <option value="Match Prediction">Match Prediction</option>
                <option value="Exact Score Prediction">Exact Score Prediction</option>
                <option value="Lucky Challenge">Lucky Challenge</option>
                <option value="Player Rating">Player Rating</option>
              </select>
            </div>

            {/* Point input */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="input-group">
                <label>Points</label>
                <input 
                  type="number" 
                  value={points} 
                  onChange={(e) => setPoints(parseInt(e.target.value) || 0)}
                  className="input-field"
                  disabled={actionLoading}
                />
              </div>

              <div className="input-group">
                <label>Date</label>
                <input 
                  type="date" 
                  value={date} 
                  onChange={(e) => setDate(e.target.value)}
                  className="input-field"
                  disabled={actionLoading}
                />
              </div>
            </div>

            <button type="submit" disabled={actionLoading} className="btn" style={{ width: '100%', marginTop: '8px' }}>
              Award Points
            </button>
          </form>
        )}
      </section>

      {/* Match Center Editor Card */}
      <section className="glass-card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '15px', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
          <RefreshCw size={16} style={{ color: 'var(--accent-cyan)' }} /> Update Match Center
        </h3>
        
        <form onSubmit={handleUpdateMatchCenter}>
          <div className="input-group">
            <label>Featured Match Name</label>
            <input 
              type="text" 
              placeholder="e.g. Argentina vs France" 
              value={featuredMatch}
              onChange={(e) => setFeaturedMatch(e.target.value)}
              className="input-field"
              disabled={actionLoading}
            />
          </div>

          <div className="input-group">
            <label>Match Date & Time</label>
            <input 
              type="text" 
              placeholder="e.g. June 15, 2026 - 22:30 IST" 
              value={matchTime}
              onChange={(e) => setMatchTime(e.target.value)}
              className="input-field"
              disabled={actionLoading}
            />
          </div>

          <div className="input-group">
            <label>Players to Watch (separate with new lines)</label>
            <textarea 
              placeholder="• player 1 - detail&#10;• player 2 - detail" 
              value={playersToWatch}
              onChange={(e) => setPlayersToWatch(e.target.value)}
              className="input-field"
              rows={3}
              style={{ resize: 'vertical', fontFamily: 'inherit' }}
              disabled={actionLoading}
            />
          </div>

          <div className="input-group">
            <label>Match Facts (separate with new lines)</label>
            <textarea 
              placeholder="• fact 1&#10;• fact 2" 
              value={matchFacts}
              onChange={(e) => setMatchFacts(e.target.value)}
              className="input-field"
              rows={4}
              style={{ resize: 'vertical', fontFamily: 'inherit' }}
              disabled={actionLoading}
            />
          </div>

          <div className="input-group">
            <label>Day-to-day Schedule (separate with new lines)</label>
            <textarea 
              placeholder="• date - match details" 
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
              className="input-field"
              rows={4}
              style={{ resize: 'vertical', fontFamily: 'inherit' }}
              disabled={actionLoading}
            />
          </div>

          <button type="submit" disabled={actionLoading} className="btn" style={{ width: '100%', marginTop: '8px' }}>
            Update Match Center
          </button>
        </form>
      </section>

      {/* Recent Point Logs / Activity Log */}
      <section className="glass-card">
        <h3 style={{ fontSize: '15px', color: 'var(--text-primary)', marginBottom: '16px' }}>
          Recent Points Log
        </h3>

        {scores.length === 0 ? (
          <div style={{ color: 'var(--text-muted)', fontSize: '13px', textAlign: 'center', padding: '20px 0' }}>
            No point entries logged yet.
          </div>
        ) : (
          <div className="table-container">
            <table className="scoreboard-table" style={{ fontSize: '13px' }}>
              <thead>
                <tr>
                  <th>Player</th>
                  <th>Challenge</th>
                  <th style={{ width: '50px', textAlign: 'center' }}>Pts</th>
                  <th style={{ width: '40px', textAlign: 'center' }}>Del</th>
                </tr>
              </thead>
              <tbody>
                {scores.slice(0, 15).map((score) => (
                  <tr key={score.id}>
                    <td style={{ fontWeight: '600' }}>{score.username}</td>
                    <td>
                      <div>{score.event}</div>
                      <div style={{ fontSize: '9px', color: 'var(--text-secondary)' }}>{score.date}</div>
                    </td>
                    <td style={{ textAlign: 'center', color: 'var(--success)', fontWeight: '700' }}>
                      +{score.points}
                    </td>
                    <td style={{ textAlign: 'center' }}>
                      <button 
                        onClick={() => handleDeleteScore(score.id, score.username, score.points)}
                        disabled={actionLoading}
                        style={{ background: 'none', border: 'none', color: 'var(--danger)', cursor: 'pointer', display: 'flex', margin: '0 auto' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default Admin;
