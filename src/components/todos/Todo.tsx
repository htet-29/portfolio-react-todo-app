import type { todo } from '../../types';
import { CheckCircle2, Trash2, Circle, Clock } from 'lucide-react';
import clsx from 'clsx';

interface TodoProps {
  todo: todo;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
}

const Todo = ({ todo, toggleTodo, deleteTodo }: TodoProps) => {
  return (
    <div
      className={clsx(
        'group flex items-center gap-4 rounded-xl border bg-white p-4 transition-all duration-300',
        todo.completed
          ? 'border-slate-100 bg-slate-50/50 opacity-75'
          : 'border-white shadow-sm hover:border-indigo-100 hover:shadow-md',
      )}
    >
      <button
        className="transition-transform focus:outline-none active:scale-90"
        onClick={() => toggleTodo(todo.id)}
      >
        {todo.completed ? (
          <CheckCircle2 className="fill-indigo-50 text-indigo-500" size={26} />
        ) : (
          <Circle className="text-slate-300 group-hover:text-indigo-400" size={26} />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={clsx(
            'truncate text-sm font-medium transition-all md:text-base',
            todo.completed ? 'text-slate-400 line-through' : 'text-slate-700',
          )}
        >
          {todo.task}
        </p>
        <div className="mt-1 flex items-center gap-3 text-[10px] font-bold tracking-wider text-slate-400 uppercase">
          <span className="flex items-center gap-1">
            <Clock size={10} />
            {new Date(todo.createdAt).toLocaleString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
        </div>
      </div>

      <button
        onClick={() => deleteTodo(todo.id)}
        className="rounded-lg p-2 text-slate-300 opacity-0 transition-all group-hover:opacity-100 hover:bg-red-50 hover:text-red-500"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};

export default Todo;
