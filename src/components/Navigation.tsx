import { NavLink } from 'react-router-dom';

export default function Navigation() {
  return (
    <nav className="navigation">
      <NavLink
        to="/"
        end
        className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }
      >
        🏠 Home
      </NavLink>

      <NavLink
        to="/stats"
        className={({ isActive }) =>
          isActive ? 'nav-link active' : 'nav-link'
        }
      >
        📊 Stats
      </NavLink>
    </nav>
  );
}