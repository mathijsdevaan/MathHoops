import { NavLink } from 'react-router-dom';

const tabs = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/courts', label: 'Courts', icon: '🏀' },
  { to: '/stats', label: 'Stats', icon: '📊' },
  { to: '/trophies', label: 'Trophies', icon: '🏆' },
];

export default function BottomNav() {
  return (
    <nav style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 100,
      background: 'var(--navy)',
      borderTop: '2px solid var(--navy-light)',
      display: 'flex',
      justifyContent: 'space-around',
      padding: '8px 0 12px',
    }}>
      {tabs.map(tab => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.to === '/'}
          style={({ isActive }) => ({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            textDecoration: 'none',
            color: isActive ? 'var(--orange)' : 'var(--gray)',
            fontSize: '0.7rem',
            fontWeight: isActive ? 700 : 400,
            transition: 'color 0.2s',
          })}
        >
          <span style={{ fontSize: '1.3rem' }}>{tab.icon}</span>
          <span>{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}
