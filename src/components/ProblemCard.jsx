export default function ProblemCard({ problem, questionNumber, total }) {
  return (
    <div className="card animate-fade-in" style={{ marginBottom: 16 }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
      }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>
          Q{questionNumber} of {total}
        </span>
      </div>
      <p style={{ fontSize: '1.1rem', lineHeight: 1.6 }}>
        {problem.question}
      </p>
    </div>
  );
}
