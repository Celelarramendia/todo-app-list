import {
  Navigate,
  Route,
  Routes
} from 'react-router-dom';

import Navigation from './components/Navigation';
import Home from './pages/Home';
import Stats from './pages/Stats';

export default function App() {
  return (
    <div className="app-shell">

      <header className="app-header">

        <div className="brand">
          <span className="brand-mark">✓</span>
          <span>TaskFlow</span>
        </div>

        <Navigation />

      </header>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/stats"
          element={<Stats />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

      <footer className="app-footer">
        To-Do List App · React + TypeScript + React Router
      </footer>

    </div>
  );
}