import { useGame } from '../context/GameContext';

export default function Navbar() {
  const { gameData } = useGame();

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 100%)',
      borderBottom: '3px solid var(--orange)',
      padding: '12px 16px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: '1.5rem' }}>🏀</span>
        <span style={{ fontSize: '1.2rem', fontWeight: 700, letterSpacing: 1 }}>
          MATH<span style={{ color: 'var(--orange)' }}>HOOPS</span>
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: '0.85rem' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: 'var(--orange)', fontWeight: 700, fontSize: '1.1rem' }}>
            {gameData.totalPoints}
          </div>
          <div style={{ color: 'var(--gray)', fontSize: '0.7rem', textTransform: 'uppercase' }}>
            PTS
          </div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ color: 'var(--orange)', fontWeight: 700, fontSize: '1.1rem' }}>
            {gameData.currentStreak}
          </div>
          <div style={{ color: 'var(--gray)', fontSize: '0.7rem', textTransform: 'uppercase' }}>
            Streak
          </div>
        </div>
        <div style={{
          background: 'var(--orange)',
          color: 'var(--white)',
          padding: '4px 10px',
          borderRadius: 20,
          fontSize: '0.75rem',
          fontWeight: 700,
          textTransform: 'uppercase',
        }}>
          {gameData.level}
        </div>
      </div>
    </nav>
  );
}
