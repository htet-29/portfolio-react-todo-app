import { Calendar } from 'lucide-react';

interface HeaderProps {
  stats: { total: number; active: number; completed: number };
}

const Header = ({ stats }: HeaderProps) => {
  return (
    <header className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-800">My Tasks</h1>
        <p className="mt-1 flex items-center gap-2 text-slate-500">
          <Calendar size={16} />
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>
      <div className="flex gap-2">
        <div className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm">
          {stats.active} Pending
        </div>
        <div className="rounded-full border border-green-100 bg-green-50 px-3 py-1 text-xs font-semibold text-green-600 shadow-sm">
          {stats.completed} Done
        </div>
      </div>
    </header>
  );
};

export default Header;
