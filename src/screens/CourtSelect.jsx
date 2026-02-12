import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { getCourtStats } from '../utils/storage';
import MasteryRing from '../components/MasteryRing';
import { modules } from '../modules';

export default function CourtSelect() {
  const { gameData } = useGame();
  const navigate = useNavigate();

  return (
    <div className="animate-fade-in">
      <h2 style={{ fontSize: '1.5rem', marginBottom: 4, textAlign: 'center' }}>
        SELECT YOUR COURT
      </h2>
      <p style={{ color: 'var(--gray)', textAlign: 'center', marginBottom: 20, fontSize: '0.85rem' }}>
        Choose a math topic to learn and play
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {modules.map(mod => {
          const stats = getCourtStats(gameData, mod.id);
          return (
            <button
              key={mod.id}
              onClick={() => navigate(`/court/${mod.id}`)}
              style={{
                background: 'var(--navy-light)',
                borderRadius: 'var(--radius)',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                color: 'var(--white)',
                textAlign: 'left',
                border: '2px solid transparent',
                transition: 'border-color 0.2s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--orange)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'transparent'}
            >
              <span style={{ fontSize: '2rem' }}>{mod.icon}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 2 }}>
                  {mod.name}
                </div>
                <div style={{ color: 'var(--gray)', fontSize: '0.8rem' }}>
                  {mod.description}
                </div>
                {stats.gamesPlayed > 0 && (
                  <div style={{ color: 'var(--orange)', fontSize: '0.75rem', marginTop: 4 }}>
                    {stats.gamesPlayed} games played
                  </div>
                )}
              </div>
              <MasteryRing mastery={stats.mastery} size={48} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
