import { CheckCircle } from 'lucide-react';
import type { todo } from '../../types';
import Todo from './Todo';

interface TodoListProps {
  todos: todo[];
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
}

const TodoList = ({ todos, toggleTodo, deleteTodo }: TodoListProps) => {
  return (
    <div className="space-y-3">
      {todos.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-slate-200 bg-white py-20 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-slate-50">
            <CheckCircle className="text-slate-300" size={32} />
          </div>
          <p className="font-medium text-slate-400">No tasks found</p>
        </div>
      ) : (
        todos.map((todo) => (
          <Todo key={todo.id} todo={todo} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
        ))
      )}
    </div>
  );
};

export default TodoList;
