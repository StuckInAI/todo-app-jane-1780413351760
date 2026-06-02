import clsx from 'clsx';

type StatsBarProps = {
  stats: { total: number; completed: number; active: number };
};

export default function StatsBar({ stats }: StatsBarProps) {
  const pct = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-5">
      <div className="flex justify-between items-center mb-3">
        <div className="flex gap-5">
          <Stat label="Total" value={stats.total} color="text-gray-700" />
          <Stat label="Active" value={stats.active} color="text-indigo-600" />
          <Stat label="Done" value={stats.completed} color="text-emerald-600" />
        </div>
        <span className="text-sm font-semibold text-gray-500">{pct}% complete</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div
          className={clsx('h-2 rounded-full transition-all duration-500', {
            'bg-emerald-400': pct === 100,
            'bg-indigo-400': pct < 100,
          })}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

type StatProps = { label: string; value: number; color: string };
function Stat({ label, value, color }: StatProps) {
  return (
    <div className="flex flex-col items-center">
      <span className={clsx('text-xl font-bold', color)}>{value}</span>
      <span className="text-xs text-gray-400 uppercase tracking-wide">{label}</span>
    </div>
  );
}
