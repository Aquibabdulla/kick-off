import React from 'react';
import { BookOpen, HelpCircle, Award, ShieldAlert, Sparkles } from 'lucide-react';

const Rules = () => {
  return (
    <div className="container animate-slide-up">
      <header style={{ margin: '24px 0 16px 0' }}>
        <h1 style={{ fontSize: '28px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <BookOpen size={28} style={{ color: 'var(--accent-cyan)' }} /> Rules & Points System
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
          Understand how points are calculated and how you can climb the KickOff'26 leaderboard.
        </p>
      </header>

      {/* Point Allocation Cards */}
      <section className="glass-card" style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <Award size={20} style={{ color: 'var(--accent-cyan)' }} /> Challenge Categories
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: 'white' }}>Correct Quiz Answer</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>Answer daily World Cup trivia correctly on Instagram stories.</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: 'white' }}>Match Winner Prediction</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>Correctly guess which team will win a fixture.</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: 'white' }}>Exact Score Prediction</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>Correctly predict the final scoreline (e.g. 2-1).</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.02)', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--glass-border)' }}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: 'white' }}>Bonus Question</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>Special challenges, "Who will score first?" or player ratings.</div>
          </div>

          <div style={{ background: 'rgba(245,158,11,0.05)', padding: '12px 16px', borderRadius: 'var(--radius-sm)', border: '1px dashed rgba(245,158,11,0.3)' }}>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#f59e0b', display: 'flex', alignItems: 'center', gap: '4px' }}><Sparkles size={14} /> Active Streak Bonus</div>
            <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginTop: '2px' }}>Participate in 5 consecutive days of challenges to earn bonus points.</div>
          </div>
        </div>
      </section>

      {/* Rules and Guidelines */}
      <section className="glass-card" style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <ShieldAlert size={20} style={{ color: 'var(--danger)' }} /> Rules & Guidelines
        </h2>

        <ul style={{ color: 'var(--text-secondary)', fontSize: '13px', paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <li>
            <strong>Instagram platform:</strong> All daily challenges, quizzes, and match polls are conducted exclusively through Instagram stories. Check our stories daily so you don't miss out!
          </li>
          <li>
            <strong>Submission deadlines:</strong> Predictions and poll answers must be submitted on the story before the match/event begins or the story poll timer expires.
          </li>
          <li>
            <strong>Point adjustments:</strong> Admin posts points regularly. Any issues or queries about points allocation should be reported directly to our Instagram page within 24 hours of posting.
          </li>
          <li>
            <strong>Cheating prevention:</strong> We track users by their exact Instagram handles. Creating duplicate accounts or editing submissions (where possible) will result in immediate disqualification.
          </li>
        </ul>
      </section>

      {/* Help / FAQ */}
      <section className="glass-card">
        <h2 style={{ fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
          <HelpCircle size={20} style={{ color: 'var(--warning)' }} /> Frequently Asked Questions
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'white', marginBottom: '4px' }}>How do I register?</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>
              Simply participate in our daily Instagram stories. Once you submit a correct answer or prediction, the administrators will add your handle to the scoreboard!
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'white', marginBottom: '4px' }}>How often is the leaderboard updated?</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>
              The scoreboard is updated live by our moderators after daily match summaries and results are calculated. Usually, this happens every evening.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Rules;
