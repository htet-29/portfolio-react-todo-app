import { Search } from 'lucide-react';
import clsx from 'clsx';

interface SearchFilterProps {
  filter: string;
  setFilter: React.Dispatch<React.SetStateAction<string>>;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
}

const SearchFilter = ({ filter, setFilter, searchQuery, setSearchQuery }: SearchFilterProps) => {
  return (
    <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-4 sm:flex-row">
      <div className="relative w-full sm:w-64">
        <Search className="absolute top-1/2 left-3 -translate-y-1/2 text-slate-400" size={18} />
        <input
          type="text"
          placeholder="Search tasks..."
          className="w-full rounded-lg bg-slate-50 py-2 pr-4 pl-10 text-sm outline-none focus:ring-1 focus:ring-slate-300"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={clsx(
              'rounded-md px-4 py-1.5 text-xs font-bold capitalize transition-all',
              filter === f
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700',
            )}
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchFilter;
