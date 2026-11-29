import { useState, type FormEvent } from 'react';

interface TaskInputProps {
  onAddTask: (text: string) => void;
}

export default function TaskInput({
  onAddTask
}: TaskInputProps) {
  const [text, setText] = useState('');

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!text.trim()) return;

    onAddTask(text);
    setText('');
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="¿Qué tarea necesitás realizar?"
        aria-label="Nueva tarea"
        maxLength={120}
      />

      <button type="submit">
        Agregar tarea
      </button>
    </form>
  );
}