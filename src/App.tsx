import { useState } from 'react';
import type { todo } from './types.ts';
import Header from './components/Header.tsx';
import TaskForm from './components/todos/TodoForm.tsx';
import TodoList from './components/todos/TodoList.tsx';

const App = () => {
  // const [tasks, setTasks] = useState<task[]>([]);
  const [todos, setTodos] = useState<todo[]>([]);

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo)),
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 font-sans text-slate-900 md:p-8">
      <div className="mx-auto max-w-2xl">
        <Header />
        <div className="mb-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-xl shadow-slate-200/50">
          <TaskForm todos={todos} setTodos={setTodos} />
        </div>

        <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />

        {/* Clear Complete Action */}
        {todos.some((t) => t.completed) && (
          <div className="mt-8 flex justify-center">
            <button
              onClick={clearCompleted}
              className="flex items-center gap-2 text-xs font-bold tracking-widest text-slate-400 uppercase transition-colors hover:text-red-500"
            >
              Clear Completed Tasks
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
