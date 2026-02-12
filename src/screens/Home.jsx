import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';

export default function Home() {
  const { gameData, setPlayerName } = useGame();
  const navigate = useNavigate();
  const [nameInput, setNameInput] = useState('');

  const totalGames = Object.values(gameData.courts).reduce((s, c) => s + c.gamesPlayed, 0);

  // First-time visitor: show name entry screen
  if (!gameData.playerName) {
    return (
      <div className="animate-fade-in" style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '4rem', marginBottom: 8 }}>🏀</div>
        <h1 style={{ fontSize: '2.2rem', marginBottom: 4 }}>
          MATH<span style={{ color: 'var(--orange)' }}>HOOPS</span>
        </h1>
        <p style={{ color: 'var(--gray)', marginBottom: 40 }}>
          Where basketball meets math
        </p>

        <div className="card" style={{ marginBottom: 24 }}>
          <p style={{ fontSize: '1.1rem', marginBottom: 16 }}>
            What's your name, rookie?
          </p>
          <input
            type="text"
            value={nameInput}
            onChange={e => setNameInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && nameInput.trim()) {
                setPlayerName(nameInput.trim());
              }
            }}
            placeholder="Enter your name"
            maxLength={20}
            autoFocus
            style={{
              width: '100%',
              padding: '14px 16px',
              borderRadius: 'var(--radius)',
              border: '2px solid var(--orange)',
              background: 'var(--navy)',
              color: 'var(--white)',
              fontSize: '1.1rem',
              textAlign: 'center',
              fontFamily: 'inherit',
              outline: 'none',
            }}
          />
        </div>

        <button
          className="btn-primary"
          style={{
            width: '100%',
            fontSize: '1.1rem',
            padding: '16px 24px',
            opacity: nameInput.trim() ? 1 : 0.4,
          }}
          disabled={!nameInput.trim()}
          onClick={() => setPlayerName(nameInput.trim())}
        >
          Let's Go!
        </button>
      </div>
    );
  }

  // Returning player: show normal home screen
  return (
    <div className="animate-fade-in" style={{ textAlign: 'center' }}>
      <div style={{ fontSize: '4rem', marginBottom: 8 }}>🏀</div>
      <h1 style={{ fontSize: '2.2rem', marginBottom: 4 }}>
        MATH<span style={{ color: 'var(--orange)' }}>HOOPS</span>
      </h1>
      <p style={{ color: 'var(--gray)', marginBottom: 32 }}>
        Where basketball meets math
      </p>

      <div className="card" style={{ marginBottom: 20 }}>
        <p style={{ fontSize: '1.1rem', marginBottom: 4 }}>Welcome back,</p>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--orange)', marginBottom: 12 }}>
          {gameData.playerName}!
        </h2>
        <div style={{
          display: 'inline-block',
          background: 'var(--orange)',
          padding: '4px 16px',
          borderRadius: 20,
          fontSize: '0.85rem',
          fontWeight: 700,
          textTransform: 'uppercase',
          marginBottom: 16,
        }}>
          {gameData.level}
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'space-around',
          marginTop: 12,
          paddingTop: 16,
          borderTop: '1px solid rgba(255,255,255,0.1)',
        }}>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{gameData.totalPoints}</div>
            <div style={{ color: 'var(--gray)', fontSize: '0.75rem' }}>Career Points</div>
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{totalGames}</div>
            <div style={{ color: 'var(--gray)', fontSize: '0.75rem' }}>Games Played</div>
          </div>
          <div>
            <div style={{ fontSize: '1.5rem', fontWeight: 700 }}>{gameData.bestStreak}</div>
            <div style={{ color: 'var(--gray)', fontSize: '0.75rem' }}>Best Streak</div>
          </div>
        </div>
      </div>

      <button
        className="btn-primary"
        style={{ width: '100%', fontSize: '1.1rem', padding: '16px 24px', marginBottom: 12 }}
        onClick={() => navigate('/courts')}
      >
        Hit the Courts
      </button>

      {totalGames === 0 && (
        <p style={{ color: 'var(--gray)', fontSize: '0.85rem', marginTop: 8 }}>
          Pick a court to start your math journey!
        </p>
      )}
    </div>
  );
}
