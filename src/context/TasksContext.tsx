import {
  createContext,
  useContext,
  useMemo,
  type ReactNode
} from 'react';

import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Task } from '../types/task';

interface TasksContextValue {
  tasks: Task[];
  addTask: (text: string) => void;
  toggleTask: (id: string) => void;
  editTask: (id: string, text: string) => void;
  deleteTask: (id: string) => void;
}

const TasksContext = createContext<TasksContextValue | undefined>(
  undefined
);

export function TasksProvider({
  children
}: {
  children: ReactNode;
}) {
  const [tasks, setTasks] = useLocalStorage<Task[]>(
    'todo-tasks',
    []
  );

  const addTask = (text: string) => {
    const cleanText = text.trim();

    if (!cleanText) return;

    const newTask: Task = {
      id: crypto.randomUUID(),
      text: cleanText,
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTasks((current) => [newTask, ...current]);
  };

  const toggleTask = (id: string) => {
    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const editTask = (id: string, text: string) => {
    const cleanText = text.trim();

    if (!cleanText) return;

    setTasks((current) =>
      current.map((task) =>
        task.id === id
          ? { ...task, text: cleanText }
          : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks((current) =>
      current.filter((task) => task.id !== id)
    );
  };

  const contextValue = useMemo(
    () => ({
      tasks,
      addTask,
      toggleTask,
      editTask,
      deleteTask
    }),
    [tasks]
  );

  return (
    <TasksContext.Provider value={contextValue}>
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error(
      'useTasks debe utilizarse dentro de TasksProvider'
    );
  }

  return context;
}