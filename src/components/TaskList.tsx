import { useState } from 'react';
import type { Task } from '../types/task';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskList({
  tasks,
  onToggle,
  onEdit,
  onDelete
}: TaskListProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const startEditing = (task: Task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  const saveEdit = (id: string) => {
    if (editText.trim()) {
      onEdit(id, editText);
    }

    setEditingId(null);
    setEditText('');
  };

  if (tasks.length === 0) {
    return (
      <p className="empty-message">
        No hay tareas para mostrar.
      </p>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li
          className={`task-item ${
            task.completed ? 'completed' : ''
          }`}
          key={task.id}
        >
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />

          {editingId === task.id ? (
            <div className="edit-area">
              <input
                value={editText}
                onChange={(event) =>
                  setEditText(event.target.value)
                }
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    saveEdit(task.id);
                  }

                  if (event.key === 'Escape') {
                    setEditingId(null);
                  }
                }}
                autoFocus
              />

              <button
                type="button"
                onClick={() => saveEdit(task.id)}
              >
                Guardar
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => setEditingId(null)}
              >
                Cancelar
              </button>
            </div>
          ) : (
            <>
              <span className="task-text">
                {task.text}
              </span>

              <div className="task-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => startEditing(task)}
                >
                  Editar
                </button>

                <button
                  type="button"
                  className="delete-button"
                  onClick={() => onDelete(task.id)}
                >
                  Eliminar
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}