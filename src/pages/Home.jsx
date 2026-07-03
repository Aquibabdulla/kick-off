import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Flame, Trophy, Award, Gift, Eye, ArrowRight, Instagram, Users, Sparkles } from 'lucide-react';

const Home = () => {
  const { participants, scores, loading } = useApp();

  // Calculate stats
  const totalParticipants = participants.length;
  const totalPoints = participants.reduce((sum, p) => sum + (p.totalPoints || 0), 0);
  
  // Calculate distinct events
  const uniqueEvents = new Set(scores.map(s => s.event));
  const totalEvents = uniqueEvents.size || 6; // default fallback if empty

  // Get top 3 for podium
  const top3 = participants.slice(0, 3);
  const podiumOrder = [];
  if (top3.length > 1) podiumOrder.push(top3[1]); // 2nd place on left
  if (top3.length > 0) podiumOrder.push(top3[0]); // 1st place in middle
  if (top3.length > 2) podiumOrder.push(top3[2]); // 3rd place on right

  return (
    <div className="container animate-slide-up">
      {/* Banner */}
      <header className="glass-card" style={{ textAlign: 'center', margin: '24px 0', padding: '30px 20px', border: '1px solid rgba(0, 240, 255, 0.15)', boxShadow: 'var(--glow-cyan)' }}>
        <div style={{ display: 'inline-flex', padding: '4px 12px', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '20px', fontSize: '11px', color: 'var(--accent-cyan)', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '12px', alignItems: 'center', gap: '4px' }}>
          <Sparkles size={12} /> World Cup 2026 Scoreboard
        </div>
        <h1 style={{ fontSize: '38px', fontWeight: '900', letterSpacing: '-0.04em', lineHeight: '1', marginBottom: '8px' }}>
          KICK<span style={{ color: 'var(--accent-cyan)' }}>OFF'26</span>
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px', maxWidth: '360px', margin: '0 auto' }}>
          The official points tracker for Instagram story quizzes, prediction battles, and trivia challenges.
        </p>
        <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: '12px' }}>
          Powered by KSU CEM UNIT
        </div>
      </header>

      {/* Stats Summary */}
      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', marginBottom: '24px' }}>
        <div className="glass-card" style={{ padding: '12px', textAlignment: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Users size={20} style={{ color: 'var(--accent-cyan)', marginBottom: '4px' }} />
          <span style={{ fontSize: '18px', fontWeight: '800', fontFamily: 'var(--font-title)' }}>{totalParticipants}</span>
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Players</span>
        </div>
        <div className="glass-card" style={{ padding: '12px', textAlignment: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Trophy size={20} style={{ color: 'var(--gold)', marginBottom: '4px' }} />
          <span style={{ fontSize: '18px', fontWeight: '800', fontFamily: 'var(--font-title)' }}>{totalEvents}</span>
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Challenges</span>
        </div>
        <div className="glass-card" style={{ padding: '12px', textAlignment: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Award size={20} style={{ color: 'var(--success)', marginBottom: '4px' }} />
          <span style={{ fontSize: '18px', fontWeight: '800', fontFamily: 'var(--font-title)' }}>{totalPoints}</span>
          <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>Total Pts</span>
        </div>
      </section>

      {/* Podium Section */}
      <section className="glass-card" style={{ marginBottom: '24px', position: 'relative' }}>
        <h2 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
          <Trophy size={20} style={{ color: 'var(--gold)' }} /> Top Players Podium
        </h2>

        {loading ? (
          <div className="spinner-container"><div className="spinner"></div></div>
        ) : participants.length === 0 ? (
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '20px 0' }}>No participants registered yet.</div>
        ) : (
          <div>
            <div className="podium-container">
              {/* If we only have 1 participant, let's put them in center */}
              {participants.length === 1 ? (
                <div className="podium-column first animate-slide-up">
                  <div className="podium-avatar-wrapper">
                    <div className="podium-avatar">
                      {participants[0].username.slice(1, 3).toUpperCase()}
                    </div>
                    <div className="podium-badge">1</div>
                  </div>
                  <div className="podium-name">{participants[0].username}</div>
                  <div className="podium-pts">{participants[0].totalPoints} pts</div>
                  <div className="podium-bar"></div>
                </div>
              ) : (
                podiumOrder.map((player) => {
                  const isFirst = player.rank === 1;
                  const isSecond = player.rank === 2;
                  const isThird = player.rank === 3;
                  let rankClass = "third";
                  if (isFirst) rankClass = "first";
                  if (isSecond) rankClass = "second";

                  return (
                    <div key={player.id} className={`podium-column ${rankClass} animate-slide-up`}>
                      <div className="podium-avatar-wrapper">
                        <Link to={`/profile/${player.username.substring(1)}`} style={{ textDecoration: 'none' }}>
                          <div className="podium-avatar">
                            {player.username.slice(1, 3).toUpperCase()}
                          </div>
                        </Link>
                        <div className="podium-badge">{player.rank}</div>
                      </div>
                      <Link to={`/profile/${player.username.substring(1)}`} className="podium-name" style={{ textDecoration: 'none' }}>
                        {player.username}
                      </Link>
                      <div className="podium-pts">{player.totalPoints} pts</div>
                      <div className="podium-bar"></div>
                    </div>
                  );
                })
              )}
            </div>

            <div style={{ textAlign: 'center' }}>
              <Link to="/leaderboard" className="btn" style={{ display: 'inline-flex', padding: '8px 16px', fontSize: '13px' }}>
                View Full Scoreboard <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Today's Challenge Banner */}
      <section className="glass-card" style={{ marginBottom: '24px', border: '1px dashed rgba(0, 240, 255, 0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--danger)', fontSize: '12px', fontWeight: '700', textTransform: 'uppercase', marginBottom: '4px' }}>
              <Flame size={14} /> Today's Live Challenge
            </div>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Match Prediction & Guess Who</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginTop: '4px' }}>
              Submit your predictions on our Instagram Stories right now to win up to 35 points!
            </p>
          </div>
        </div>
        <a 
          href="https://instagram.com" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn" 
          style={{ width: '100%', gap: '8px', background: 'linear-gradient(135deg, #e1306c, #c13584)' }}
        >
          <Instagram size={18} /> Open Instagram Stories
        </a>
      </section>

      {/* Rewards and Point system preview */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="glass-card">
          <h3 style={{ fontSize: '16px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
            <Gift size={18} style={{ color: 'var(--accent-cyan)' }} /> Tournament Rewards
          </h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '16px' }}>
            Prizes for the tournament will be officially revealed soon! Keep competing to secure your spot at the top.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--glass-border)' }}>
              <span style={{ fontSize: '20px' }}>🥇</span>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--gold)' }}>Grand Champion</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>🎁 To Be Announced!</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--glass-border)' }}>
              <span style={{ fontSize: '20px' }}>🥈</span>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--silver)' }}>First Runner Up</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>🎁 To Be Announced!</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--glass-border)' }}>
              <span style={{ fontSize: '20px' }}>🥉</span>
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--bronze)' }}>Second Runner Up</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>🎁 To Be Announced!</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
