import { NavLink } from 'react-router-dom';
import logo from '../../assets/logo.png';

const navigation = [
  { label: 'Home', to: '/', icon: 'home', end: true },
  { label: 'Timeline', to: '/timeline', icon: 'timeline' },
  { label: 'Stats', to: '/stats', icon: 'stats' },
];

function NavIcon({ name }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v11h14V9M9 20v-6h6v6" /></>,
    timeline: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    stats: <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 5-6" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      className="nav-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <NavLink className="brand-link" to="/" aria-label="KeenKeeper home">
          <img className="brand-logo" src={logo} alt="KeenKeeper" />
        </NavLink>
        <nav className="primary-nav" aria-label="Main navigation">
          {navigation.map(({ label, to, icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => `nav-link${isActive ? ' nav-link--active' : ''}`}
            >
              <NavIcon name={icon} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
