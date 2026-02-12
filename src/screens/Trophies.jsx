import { useGame } from '../context/GameContext';
import { ACHIEVEMENTS } from '../utils/achievements';
import TrophyBadge from '../components/TrophyBadge';

export default function Trophies() {
  const { gameData } = useGame();
  const earned = new Set(gameData.achievements);

  return (
    <div className="animate-fade-in">
      <h2 style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: 4 }}>
        TROPHY CASE
      </h2>
      <p style={{ color: 'var(--gray)', textAlign: 'center', marginBottom: 20, fontSize: '0.85rem' }}>
        {earned.size} of {ACHIEVEMENTS.length} trophies earned
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {ACHIEVEMENTS.map(a => (
          <TrophyBadge key={a.id} id={a.id} earned={earned.has(a.id)} />
        ))}
      </div>
    </div>
  );
}
