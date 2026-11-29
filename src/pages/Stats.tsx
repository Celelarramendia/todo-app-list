import { useTasks } from '../context/TasksContext';

export default function Stats() {
  const { tasks } = useTasks();

  const total = tasks.length;

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  const pending = total - completed;

  const percentage =
    total === 0
      ? 0
      : Math.round((completed / total) * 100);

  return (
    <main className="page">
      <section className="panel">

        <p className="eyebrow">
          RESUMEN DE PRODUCTIVIDAD
        </p>

        <h1>Estadísticas</h1>

        <p className="subtitle">
          Consultá el estado actual de tus tareas.
        </p>

        <div className="stats-grid">

          <article className="stat-card">
            <span className="stat-icon">📋</span>
            <p>Total de tareas</p>
            <strong>{total}</strong>
          </article>

          <article className="stat-card">
            <span className="stat-icon">✅</span>
            <p>Completadas</p>
            <strong>{completed}</strong>
          </article>

          <article className="stat-card">
            <span className="stat-icon">⏳</span>
            <p>Pendientes</p>
            <strong>{pending}</strong>
          </article>

          <article className="stat-card">
            <span className="stat-icon">📈</span>
            <p>Progreso</p>
            <strong>{percentage}%</strong>
          </article>

        </div>

        <div className="progress-section">

          <div className="progress-label">
            <span>Progreso de tareas</span>
            <strong>{percentage}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${percentage}%` }}
            />
          </div>

          {total === 0 ? (
            <p className="progress-note">
              Todavía no agregaste tareas. Cuando agregues
              algunas, tus estadísticas aparecerán aquí.
            </p>
          ) : (
            <p className="progress-note">
              Completaste {completed} de {total} tareas.
            </p>
          )}

        </div>

      </section>
    </main>
  );
}