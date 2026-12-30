import { ArrowLeft, CheckCircle2, RotateCcw, Trash2 } from 'lucide-react';
import { ItemClaim, LostFoundItem, User } from '../types';

interface AdminViewProps {
  items: LostFoundItem[];
  claims: ItemClaim[];
  users: User[];
  onBack: () => void;
  onSelectItem: (item: LostFoundItem) => void;
  onMarkResolved: (itemId: string) => void;
  onDeleteItem: (itemId: string) => void;
  onResetDemo: () => void;
}

export function AdminView({
  items,
  claims,
  users,
  onBack,
  onSelectItem,
  onMarkResolved,
  onDeleteItem,
  onResetDemo,
}: AdminViewProps) {
  const totalItems = items.length;
  const resolvedCount = items.filter((i) => i.status === 'resolved').length;
  const lostCount = items.filter((i) => i.reportType === 'lost').length;
  const foundCount = items.filter((i) => i.reportType === 'found').length;
  const recoveryRate =
    totalItems > 0 ? Math.round((resolvedCount / totalItems) * 100) : 0;

  return (
    <section className="space-y-6 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900">
            Campus Admin &amp; Coordinator Portal
          </h2>
          <p className="text-sm text-slate-500">
            Moderation, recovery analytics, and societal impact metrics
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onResetDemo}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Demo Data
          </button>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Browse
          </button>
        </div>
      </div>

      {/* Analytics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">
            Total Reports
          </span>
          <div className="font-display font-extrabold text-3xl text-slate-900 mt-1">
            {totalItems}
          </div>
          <span className="text-[11px] text-slate-400">
            {lostCount} Lost &bull; {foundCount} Found
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">
            Items Recovered
          </span>
          <div className="font-display font-extrabold text-3xl text-emerald-600 mt-1">
            {resolvedCount}
          </div>
          <span className="text-[11px] text-slate-400">
            Verified safe handovers
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">
            Recovery Rate
          </span>
          <div className="font-display font-extrabold text-3xl text-indigo-600 mt-1">
            {recoveryRate}%
          </div>
          <span className="text-[11px] text-slate-400">
            Campus resolution index
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-500">
            Total Claims Filed
          </span>
          <div className="font-display font-extrabold text-3xl text-amber-600 mt-1">
            {claims.length}
          </div>
          <span className="text-[11px] text-slate-400">
            {claims.filter((c) => c.status === 'pending').length} pending review
          </span>
        </div>
      </div>

      {/* Moderation Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h3 className="font-display font-bold text-base text-slate-900">
            Platform Items Moderation
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Item Title</th>
                <th className="px-5 py-3">Reporter</th>
                <th className="px-5 py-3">Location</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Moderation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((item) => {
                const reporter = users.find((u) => u.id === item.userId);
                return (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                          item.reportType === 'lost'
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {item.reportType}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <button
                        onClick={() => onSelectItem(item)}
                        className="font-semibold text-slate-900 hover:text-indigo-600 text-left cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600 text-xs">
                      {reporter?.fullName ?? 'Student'}
                    </td>
                    <td className="px-5 py-3.5 text-slate-500 text-xs">
                      {item.location}
                    </td>
                    <td className="px-5 py-3.5 capitalize text-xs font-medium text-slate-700">
                      {item.status.replace('_', ' ')}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        {item.status !== 'resolved' && (
                          <button
                            onClick={() => onMarkResolved(item.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-semibold cursor-pointer"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" /> Resolve
                          </button>
                        )}
                        <button
                          onClick={() => onDeleteItem(item.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Remove
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
