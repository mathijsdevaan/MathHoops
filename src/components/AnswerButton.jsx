export default function AnswerButton({ label, index, onSelect, state, disabled }) {
  const letters = ['A', 'B', 'C', 'D'];

  let bg = 'var(--navy-light)';
  let border = '2px solid transparent';
  if (state === 'correct') {
    bg = 'var(--green)';
    border = '2px solid var(--green)';
  } else if (state === 'wrong') {
    bg = 'var(--red)';
    border = '2px solid var(--red)';
  } else if (state === 'reveal') {
    bg = 'var(--green)';
    border = '2px solid var(--green)';
  }

  return (
    <button
      onClick={() => onSelect(index)}
      disabled={disabled}
      style={{
        width: '100%',
        padding: '14px 16px',
        background: bg,
        border,
        borderRadius: 'var(--radius)',
        color: 'var(--white)',
        fontSize: '1rem',
        textAlign: 'left',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        transition: 'all 0.2s',
        opacity: disabled && !state ? 0.5 : 1,
      }}
    >
      <span style={{
        width: 28,
        height: 28,
        borderRadius: '50%',
        background: state ? 'rgba(255,255,255,0.2)' : 'var(--orange)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.8rem',
        fontWeight: 700,
        flexShrink: 0,
      }}>
        {letters[index]}
      </span>
      <span>{label}</span>
    </button>
  );
}
