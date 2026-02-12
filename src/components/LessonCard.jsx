export default function LessonCard({ lesson, index, total }) {
  return (
    <div className="card-hardwood animate-fade-in" style={{ minHeight: 220 }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        marginBottom: 12,
        fontSize: '0.8rem',
        opacity: 0.7,
      }}>
        <span>{index + 1} / {total}</span>
      </div>
      <h3 style={{ fontSize: '1.2rem', marginBottom: 12, color: 'var(--navy)' }}>
        {lesson.title}
      </h3>
      <p style={{ fontSize: '0.95rem', lineHeight: 1.7, marginBottom: 12, color: 'var(--navy)' }}>
        {lesson.body}
      </p>
      {lesson.example && (
        <div style={{
          background: 'rgba(29, 17, 96, 0.1)',
          borderRadius: 8,
          padding: 12,
          fontSize: '0.9rem',
          lineHeight: 1.6,
          color: 'var(--navy)',
        }}>
          <strong>Example:</strong> {lesson.example}
        </div>
      )}
    </div>
  );
}
