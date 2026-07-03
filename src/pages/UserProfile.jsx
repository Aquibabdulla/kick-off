import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Trophy, Calendar, Sparkles, ChevronLeft, Award, HelpCircle, Target, Percent, HelpCircle as HelpIcon, ArrowUpRight } from 'lucide-react';

const UserProfile = () => {
  const { username } = useParams();
  const { participants, scores, loading } = useApp();

  const formattedUsername = `@${username.toLowerCase()}`;

  // Find user data
  const player = useMemo(() => {
    return participants.find(p => p.username.toLowerCase() === formattedUsername);
  }, [participants, formattedUsername]);

  // Find user scores log
  const playerScores = useMemo(() => {
    return scores.filter(s => s.username.toLowerCase() === formattedUsername);
  }, [scores, formattedUsername]);

  // Group scores by category
  const categoryPoints = useMemo(() => {
    const breakdown = {
      'Guess Who': 0,
      'Quiz Challenge': 0,
      'Match Prediction': 0,
      'Poll Battle': 0,
      'Lucky Challenge': 0,
      'Player Rating': 0
    };

    playerScores.forEach(s => {
      // Find matching key, allowing loose matches
      const eventName = s.event;
      if (breakdown.hasOwnProperty(eventName)) {
        breakdown[eventName] += s.points;
      } else {
        // Fallback for custom entries - merge into closest category
        const lowerEvent = eventName.toLowerCase();
        if (lowerEvent.includes('guess') || lowerEvent.includes('who')) breakdown['Guess Who'] += s.points;
        else if (lowerEvent.includes('quiz') || lowerEvent.includes('trivia')) breakdown['Quiz Challenge'] += s.points;
        else if (lowerEvent.includes('prediction') || lowerEvent.includes('predict')) breakdown['Match Prediction'] += s.points;
        else if (lowerEvent.includes('poll') || lowerEvent.includes('vote')) breakdown['Poll Battle'] += s.points;
        else if (lowerEvent.includes('lucky') || lowerEvent.includes('bonus')) breakdown['Lucky Challenge'] += s.points;
        else if (lowerEvent.includes('rating') || lowerEvent.includes('stars')) breakdown['Player Rating'] += s.points;
        else {
          // If completely unique, put in Lucky Challenge / Miscellaneous
          breakdown['Lucky Challenge'] += s.points;
        }
      }
    });

    return breakdown;
  }, [playerScores]);

  // Calculate rating tier
  const ratingStars = useMemo(() => {
    if (!player) return 1;
    const points = player.totalPoints || 0;
    if (points >= 100) return 5;
    if (points >= 75) return 4;
    if (points >= 40) return 3;
    if (points >= 15) return 2;
    return 1;
  }, [player]);

  if (loading) {
    return (
      <div className="container">
        <div className="spinner-container"><div className="spinner"></div></div>
      </div>
    );
  }

  if (!player) {
    return (
      <div className="container animate-slide-up" style={{ textAlign: 'center', paddingTop: '40px' }}>
        <h2 style={{ color: 'var(--danger)' }}>Participant Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', margin: '12px 0 24px 0' }}>
          We couldn't find a participant with username: <strong>{formattedUsername}</strong>
        </p>
        <Link to="/leaderboard" className="btn" style={{ display: 'inline-flex' }}>
          <ChevronLeft size={16} /> Back to Scoreboard
        </Link>
      </div>
    );
  }

  return (
    <div className="container animate-slide-up">
      {/* Back button */}
      <div style={{ margin: '16px 0' }}>
        <Link to="/leaderboard" style={{ textDecoration: 'none', color: 'var(--text-secondary)', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <ChevronLeft size={16} /> Back to Leaderboard
        </Link>
      </div>

      {/* Profile Card */}
      <section className="glass-card" style={{ marginBottom: '24px', textAlign: 'center', position: 'relative' }}>
        <div style={{
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          fontWeight: '900',
          color: '#040714',
          marginBottom: '12px',
          boxShadow: 'var(--glow-cyan)'
        }}>
          {player.username.slice(1, 3).toUpperCase()}
        </div>
        
        <h2 style={{ fontSize: '24px', letterSpacing: '-0.02em', marginBottom: '4px' }}>{player.username}</h2>
        
        {/* Stars / Tier Badge */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '2px', color: 'var(--gold)', fontSize: '14px', marginBottom: '16px' }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} style={{ opacity: i < ratingStars ? 1 : 0.2 }}>★</span>
          ))}
          <span style={{ marginLeft: '6px', fontSize: '11px', color: 'var(--text-secondary)', fontWeight: '600', textTransform: 'uppercase', background: 'rgba(255,255,255,0.05)', padding: '1px 6px', borderRadius: '4px' }}>
            Rating Tier: {ratingStars}
          </span>
        </div>

        {/* Major Stats */}
        <div style={{ display: 'flex', borderTop: '1px solid var(--glass-border)', paddingTop: '16px', gap: '16px' }}>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '600' }}>Rank</div>
            <div style={{ fontSize: '24px', fontWeight: '800', color: 'white', fontFamily: 'var(--font-title)' }}>
              #{player.rank}
            </div>
          </div>
          <div style={{ width: '1px', background: 'var(--glass-border)' }}></div>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', textTransform: 'uppercase', fontWeight: '600' }}>Total Points</div>
            <div style={{ fontSize: '24px', fontWeight: '800', color: 'var(--accent-cyan)', fontFamily: 'var(--font-title)', textShadow: '0 0 10px rgba(0,240,255,0.3)' }}>
              {player.totalPoints}
            </div>
          </div>
        </div>
      </section>

      {/* Points Category Breakdown */}
      <section className="glass-card" style={{ marginBottom: '24px' }}>
        <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
          <Award size={18} style={{ color: 'var(--accent-cyan)' }} /> Points Breakdown
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '11px', marginBottom: '16px' }}>
          Breakdown of points awarded across the primary categories.
        </p>

        <div className="points-grid">
          <div className="points-card">
            <div className="points-card-title">Guess Who</div>
            <div className="points-card-value">{categoryPoints['Guess Who']}</div>
          </div>
          <div className="points-card">
            <div className="points-card-title">Quiz Challenge</div>
            <div className="points-card-value">{categoryPoints['Quiz Challenge']}</div>
          </div>
          <div className="points-card">
            <div className="points-card-title">Match Prediction</div>
            <div className="points-card-value">{categoryPoints['Match Prediction']}</div>
          </div>
          <div className="points-card">
            <div className="points-card-title">Poll Battle</div>
            <div className="points-card-value">{categoryPoints['Poll Battle']}</div>
          </div>
          <div className="points-card">
            <div className="points-card-title">Lucky Challenge</div>
            <div className="points-card-value">{categoryPoints['Lucky Challenge']}</div>
          </div>
          <div className="points-card">
            <div className="points-card-title">Player Rating</div>
            <div className="points-card-value">{categoryPoints['Player Rating']}</div>
          </div>
        </div>
      </section>

      {/* Timeline / Score Logs */}
      <section className="glass-card">
        <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <Calendar size={18} style={{ color: 'var(--accent-cyan)' }} /> Activity & History
        </h3>

        {playerScores.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px 0', fontSize: '13px' }}>
            No challenges completed yet.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {playerScores.map((score) => (
              <div 
                key={score.id} 
                style={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center',
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--glass-border)',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-sm)'
                }}
              >
                <div>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: 'white' }}>{score.event}</div>
                  <div style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={10} /> {score.date}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ color: 'var(--success)', fontWeight: '800', fontSize: '14px' }}>+{score.points}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>pts</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default UserProfile;
