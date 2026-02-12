import { useState, useEffect, useRef } from 'react';

export default function ShotClock({ seconds = 30, running = true, onExpire }) {
  const [timeLeft, setTimeLeft] = useState(seconds);
  const intervalRef = useRef(null);

  useEffect(() => {
    setTimeLeft(seconds);
  }, [seconds]);

  useEffect(() => {
    if (!running) {
      clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          onExpire?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [running, onExpire]);

  const isLow = timeLeft <= 5;
  const pct = (timeLeft / seconds) * 100;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{
        width: 100,
        height: 8,
        background: 'var(--navy-light)',
        borderRadius: 4,
        overflow: 'hidden',
      }}>
        <div style={{
          width: `${pct}%`,
          height: '100%',
          background: isLow ? 'var(--red)' : 'var(--orange)',
          borderRadius: 4,
          transition: 'width 1s linear, background 0.3s',
        }} />
      </div>
      <span style={{
        fontWeight: 700,
        fontSize: '0.9rem',
        color: isLow ? 'var(--red)' : 'var(--white)',
        minWidth: 28,
        textAlign: 'right',
      }}>
        {timeLeft}s
      </span>
    </div>
  );
}

export function useShotClock() {
  const [timeLeft, setTimeLeft] = useState(30);
  return timeLeft;
}
