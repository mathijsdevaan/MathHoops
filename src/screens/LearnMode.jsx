import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getModule } from '../modules';
import LessonCard from '../components/LessonCard';

export default function LearnMode() {
  const { courtId } = useParams();
  const navigate = useNavigate();
  const mod = getModule(courtId);
  const [index, setIndex] = useState(0);

  if (!mod) return <p>Court not found.</p>;

  const lessons = mod.lessons;
  const isFirst = index === 0;
  const isLast = index === lessons.length - 1;

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
        <span style={{ fontSize: '1.5rem' }}>{mod.icon}</span>
        <h2 style={{ fontSize: '1.2rem' }}>{mod.name} — Learn</h2>
      </div>

      <LessonCard lesson={lessons[index]} index={index} total={lessons.length} />

      <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
        <button
          className="btn-secondary"
          style={{ flex: 1, opacity: isFirst ? 0.4 : 1 }}
          disabled={isFirst}
          onClick={() => setIndex(i => i - 1)}
        >
          Back
        </button>

        {isLast ? (
          <button
            className="btn-primary"
            style={{ flex: 1 }}
            onClick={() => navigate(`/court/${courtId}/play`)}
          >
            Start Playing!
          </button>
        ) : (
          <button
            className="btn-primary"
            style={{ flex: 1 }}
            onClick={() => setIndex(i => i + 1)}
          >
            Next
          </button>
        )}
      </div>

      <button
        style={{
          marginTop: 12,
          background: 'none',
          color: 'var(--gray)',
          fontSize: '0.85rem',
          textDecoration: 'underline',
          display: 'block',
          margin: '12px auto 0',
        }}
        onClick={() => navigate(`/court/${courtId}`)}
      >
        Back to Court
      </button>
    </div>
  );
}
