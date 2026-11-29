import { useMemo, useState } from 'react';

import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';
import { useTasks } from '../context/TasksContext';

type Filter = 'all' | 'pending' | 'completed';

export default function Home() {
  const {
    tasks,
    addTask,
    toggleTask,
    editTask,
    deleteTask
  } = useTasks();

  const [filter, setFilter] = useState<Filter>('all');

  const pendingCount = tasks.filter(
    (task) => !task.completed
  ).length;

  const filteredTasks = useMemo(() => {
    if (filter === 'pending') {
      return tasks.filter((task) => !task.completed);
    }

    if (filter === 'completed') {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  }, [tasks, filter]);

  return (
    <main className="page">
      <section className="panel">

        <div className="page-heading">
          <div>
            <p className="eyebrow">
              ORGANIZÁ TU DÍA
            </p>

            <h1>Mi lista de tareas</h1>

            <p className="subtitle">
              Anotá tus actividades y llevá el control
              de tu progreso.
            </p>
          </div>

          <div className="pending-badge">
            <strong>{pendingCount}</strong>
            <span>pendientes</span>
          </div>
        </div>

        <TaskInput onAddTask={addTask} />

        <div className="filter-row">

          <button
            className={
              filter === 'all'
                ? 'filter-button selected'
                : 'filter-button'
            }
            onClick={() => setFilter('all')}
          >
            Todas ({tasks.length})
          </button>

          <button
            className={
              filter === 'pending'
                ? 'filter-button selected'
                : 'filter-button'
            }
            onClick={() => setFilter('pending')}
          >
            Pendientes ({pendingCount})
          </button>

          <button
            className={
              filter === 'completed'
                ? 'filter-button selected'
                : 'filter-button'
            }
            onClick={() => setFilter('completed')}
          >
            Completadas ({tasks.length - pendingCount})
          </button>

        </div>

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onEdit={editTask}
          onDelete={deleteTask}
        />

      </section>
    </main>
  );
}