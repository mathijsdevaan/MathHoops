import { useParams, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { getCourtStats } from '../utils/storage';
import { getModule } from '../modules';
import MasteryRing from '../components/MasteryRing';

export default function CourtDetail() {
  const { courtId } = useParams();
  const { gameData } = useGame();
  const navigate = useNavigate();
  const mod = getModule(courtId);

  if (!mod) {
    return (
      <div className="text-center mt-3">
        <p>Court not found.</p>
        <button className="btn-primary mt-2" onClick={() => navigate('/courts')}>
          Back to Courts
        </button>
      </div>
    );
  }

  const stats = getCourtStats(gameData, courtId);

  return (
    <div className="animate-fade-in" style={{ textAlign: 'center' }}>
      <span style={{ fontSize: '3.5rem' }}>{mod.icon}</span>
      <h2 style={{ fontSize: '1.6rem', marginTop: 8, marginBottom: 4 }}>{mod.name}</h2>
      <p style={{ color: 'var(--gray)', marginBottom: 20, fontSize: '0.9rem' }}>{mod.description}</p>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 24 }}>
        <MasteryRing mastery={stats.mastery} size={80} />
      </div>

      {stats.gamesPlayed > 0 && (
        <div className="card" style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>{stats.gamesPlayed}</div>
            <div style={{ color: 'var(--gray)', fontSize: '0.7rem' }}>GAMES</div>
          </div>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>
              {stats.totalAttempted > 0 ? Math.round((stats.totalCorrect / stats.totalAttempted) * 100) : 0}%
            </div>
            <div style={{ color: 'var(--gray)', fontSize: '0.7rem' }}>ACCURACY</div>
          </div>
          <div>
            <div style={{ fontSize: '1.2rem', fontWeight: 700 }}>{stats.bestScore}</div>
            <div style={{ color: 'var(--gray)', fontSize: '0.7rem' }}>BEST SCORE</div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', gap: 12 }}>
        <button
          className="btn-secondary"
          style={{ flex: 1 }}
          onClick={() => navigate(`/court/${courtId}/learn`)}
        >
          Learn
        </button>
        <button
          className="btn-primary"
          style={{ flex: 1 }}
          onClick={() => navigate(`/court/${courtId}/play`)}
        >
          Play
        </button>
      </div>

      <button
        style={{
          marginTop: 16,
          background: 'none',
          color: 'var(--gray)',
          fontSize: '0.85rem',
          textDecoration: 'underline',
        }}
        onClick={() => navigate('/courts')}
      >
        Back to Courts
      </button>
    </div>
  );
}
