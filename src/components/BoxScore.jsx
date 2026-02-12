import { useNavigate } from 'react-router-dom';

export default function BoxScore({ results, score, courtName, onPlayAgain }) {
  const navigate = useNavigate();
  const correct = results.filter(r => r.correct).length;
  const total = results.length;
  const pct = Math.round((correct / total) * 100);

  let message = 'Keep practicing!';
  if (pct === 100) message = 'PERFECT GAME! Swish!';
  else if (pct >= 80) message = 'Great shooting!';
  else if (pct >= 60) message = 'Solid performance!';

  return (
    <div className="animate-slide-up" style={{ textAlign: 'center' }}>
      <h2 style={{ fontSize: '1.6rem', marginBottom: 4 }}>BOX SCORE</h2>
      <p style={{ color: 'var(--gray)', marginBottom: 20 }}>{courtName} — End of Quarter</p>

      <div className="card" style={{ marginBottom: 20 }}>
        <div style={{ fontSize: '3rem', fontWeight: 700, color: 'var(--orange)' }}>
          {score}
        </div>
        <div style={{ color: 'var(--gray)', fontSize: '0.85rem', marginBottom: 16 }}>
          POINTS SCORED
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-around' }}>
          <div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700 }}>{correct}/{total}</div>
            <div style={{ color: 'var(--gray)', fontSize: '0.75rem' }}>CORRECT</div>
          </div>
          <div>
            <div style={{ fontSize: '1.4rem', fontWeight: 700 }}>{pct}%</div>
            <div style={{ color: 'var(--gray)', fontSize: '0.75rem' }}>ACCURACY</div>
          </div>
        </div>
      </div>

      <p style={{ fontSize: '1.2rem', marginBottom: 24, fontWeight: 600 }}>{message}</p>

      <div style={{ display: 'flex', gap: 12 }}>
        <button className="btn-primary" style={{ flex: 1 }} onClick={onPlayAgain}>
          Play Again
        </button>
        <button className="btn-secondary" style={{ flex: 1 }} onClick={() => navigate('/courts')}>
          Back to Courts
        </button>
      </div>
    </div>
  );
}
