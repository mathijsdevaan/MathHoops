import { getAchievement } from '../utils/achievements';

export default function TrophyBadge({ id, earned = false }) {
  const achievement = getAchievement(id);
  if (!achievement) return null;

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      padding: 14,
      background: earned ? 'var(--navy-light)' : 'rgba(42, 27, 122, 0.4)',
      borderRadius: 'var(--radius)',
      opacity: earned ? 1 : 0.5,
      border: earned ? '2px solid var(--orange)' : '2px solid transparent',
    }}>
      <span style={{ fontSize: '1.8rem', filter: earned ? 'none' : 'grayscale(1)' }}>
        {achievement.icon}
      </span>
      <div>
        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>
          {achievement.name}
        </div>
        <div style={{ color: 'var(--gray)', fontSize: '0.8rem' }}>
          {achievement.desc}
        </div>
      </div>
      {earned && (
        <span style={{ marginLeft: 'auto', color: 'var(--green)', fontSize: '0.8rem', fontWeight: 700 }}>
          EARNED
        </span>
      )}
    </div>
  );
}
