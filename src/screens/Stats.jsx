import { useGame } from '../context/GameContext';
import { getCourtStats } from '../utils/storage';
import { modules } from '../modules';

export default function Stats() {
  const { gameData } = useGame();
  const totalGames = Object.values(gameData.courts).reduce((s, c) => s + c.gamesPlayed, 0);
  const totalCorrect = Object.values(gameData.courts).reduce((s, c) => s + c.totalCorrect, 0);
  const totalAttempted = Object.values(gameData.courts).reduce((s, c) => s + c.totalAttempted, 0);
  const overallPct = totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  return (
    <div className="animate-fade-in">
      <h2 style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: 4 }}>
        CAREER STATS
      </h2>
      <p style={{ color: 'var(--gray)', textAlign: 'center', marginBottom: 20, fontSize: '0.85rem' }}>
        {gameData.playerName}'s Season Averages
      </p>

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-around', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--orange)' }}>
              {gameData.totalPoints}
            </div>
            <div style={{ color: 'var(--gray)', fontSize: '0.7rem' }}>TOTAL PTS</div>
          </div>
          <div>
            <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{totalGames}</div>
            <div style={{ color: 'var(--gray)', fontSize: '0.7rem' }}>GAMES</div>
          </div>
          <div>
            <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{overallPct}%</div>
            <div style={{ color: 'var(--gray)', fontSize: '0.7rem' }}>ACCURACY</div>
          </div>
          <div>
            <div style={{ fontSize: '1.6rem', fontWeight: 700 }}>{gameData.bestStreak}</div>
            <div style={{ color: 'var(--gray)', fontSize: '0.7rem' }}>BEST STREAK</div>
          </div>
        </div>
      </div>

      <h3 style={{ fontSize: '1rem', marginBottom: 12, color: 'var(--gray)' }}>
        PER-COURT BREAKDOWN
      </h3>

      <div style={{ overflowX: 'auto' }}>
        <table style={{
          width: '100%',
          borderCollapse: 'collapse',
          fontSize: '0.8rem',
        }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--orange)' }}>
              <th style={{ textAlign: 'left', padding: '8px 6px', color: 'var(--gray)' }}>COURT</th>
              <th style={{ textAlign: 'center', padding: '8px 6px', color: 'var(--gray)' }}>GP</th>
              <th style={{ textAlign: 'center', padding: '8px 6px', color: 'var(--gray)' }}>ACC%</th>
              <th style={{ textAlign: 'center', padding: '8px 6px', color: 'var(--gray)' }}>BEST</th>
              <th style={{ textAlign: 'center', padding: '8px 6px', color: 'var(--gray)' }}>MST%</th>
            </tr>
          </thead>
          <tbody>
            {modules.map(mod => {
              const stats = getCourtStats(gameData, mod.id);
              const acc = stats.totalAttempted > 0
                ? Math.round((stats.totalCorrect / stats.totalAttempted) * 100)
                : 0;
              return (
                <tr key={mod.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '8px 6px' }}>
                    {mod.icon} {mod.name}
                  </td>
                  <td style={{ textAlign: 'center', padding: '8px 6px' }}>{stats.gamesPlayed}</td>
                  <td style={{ textAlign: 'center', padding: '8px 6px' }}>{acc}%</td>
                  <td style={{ textAlign: 'center', padding: '8px 6px' }}>{stats.bestScore}</td>
                  <td style={{
                    textAlign: 'center',
                    padding: '8px 6px',
                    color: stats.mastery >= 80 ? 'var(--green)' : stats.mastery >= 50 ? 'var(--orange)' : 'var(--white)',
                    fontWeight: 700,
                  }}>
                    {stats.mastery}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {totalGames === 0 && (
        <p style={{ textAlign: 'center', color: 'var(--gray)', marginTop: 20, fontSize: '0.9rem' }}>
          Play some games to see your stats here!
        </p>
      )}
    </div>
  );
}
