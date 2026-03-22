import { Plus } from 'lucide-react';
import { useState } from 'react';
import type { todo } from '../../types.ts';

interface TaskFormProps {
  todos: todo[];
  setTodos: React.Dispatch<React.SetStateAction<todo[]>>;
}

const TaskForm = ({ todos, setTodos }: TaskFormProps) => {
  const [inputValue, setInputValue] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!inputValue.trim()) return;

    const newTodo: todo = {
      id: crypto.randomUUID(),
      task: inputValue,
      completed: false,
      createdAt: new Date().toISOString(),
      priority: 'medium',
    };

    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  return (
    <form className="mb-6 flex gap-3" onSubmit={handleSubmit}>
      <input
        name="task"
        value={inputValue}
        onChange={handleChange}
        type="text"
        placeholder="What needs to be done?"
        className="flex-1 rounded-xl border-none bg-slate-50 px-4 py-3 transition-all outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <button
        type="submit"
        className="rounded-xl bg-indigo-600 p-3 text-white shadow-lg shadow-indigo-200 transition-colors hover:bg-indigo-700"
      >
        <Plus />
      </button>
    </form>
  );
};

export default TaskForm;
