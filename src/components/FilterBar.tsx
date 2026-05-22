import clsx from 'clsx';
import type { Filter } from '@/types';

type FilterBarProps = {
  filter: Filter;
  setFilter: (f: Filter) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
];

export default function FilterBar({
  filter,
  setFilter,
  activeCount,
  completedCount,
  onClearCompleted,
}: FilterBarProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-slate-600">
      <span>
        <strong className="text-slate-800">{activeCount}</strong> item{activeCount === 1 ? '' : 's'} left
      </span>

      <div className="flex gap-1 bg-white border border-slate-200 rounded-lg p-1">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={clsx(
              'px-3 py-1 rounded-md font-medium transition',
              filter === f.key
                ? 'bg-brand text-white'
                : 'text-slate-600 hover:bg-slate-100'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <button
        onClick={onClearCompleted}
        disabled={completedCount === 0}
        className="text-left sm:text-right hover:text-red-500 disabled:opacity-40 disabled:hover:text-slate-600 transition"
      >
        Clear completed
      </button>
    </div>
  );
}
