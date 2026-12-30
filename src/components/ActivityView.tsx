import { ArrowLeft, FileText, Send } from 'lucide-react';
import { ItemClaim, LostFoundItem, User } from '../types';

interface ActivityViewProps {
  currentUser: User;
  items: LostFoundItem[];
  claims: ItemClaim[];
  users: User[];
  onBack: () => void;
  onSelectItem: (item: LostFoundItem) => void;
}

export function ActivityView({
  currentUser,
  items,
  claims,
  users,
  onBack,
  onSelectItem,
}: ActivityViewProps) {
  const myReports = items.filter((i) => i.userId === currentUser.id);
  const myClaims = claims.filter((c) => c.claimantId === currentUser.id);

  return (
    <section className="space-y-6 pb-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-2xl text-slate-900">
            My Campus Activity
          </h2>
          <p className="text-sm text-slate-500">
            Manage reports you submitted and track your ownership claims
          </p>
        </div>
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Browse
        </button>
      </div>

      {/* My Reports */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
          <FileText className="w-4 h-4 text-indigo-600" />
          <h3 className="font-display font-bold text-base text-slate-900">
            Reports I Submitted ({myReports.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3">Title</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Claims</th>
                <th className="px-5 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myReports.length === 0 ? (
                <tr>
                  <td
                    colSpan={7}
                    className="px-5 py-8 text-center text-xs text-slate-500"
                  >
                    You haven&apos;t submitted any lost or found reports yet.
                  </td>
                </tr>
              ) : (
                myReports.map((item) => {
                  const count = claims.filter((c) => c.itemId === item.id).length;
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
                      <td className="px-5 py-3.5 font-semibold text-slate-900">
                        {item.title}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {item.category}
                      </td>
                      <td className="px-5 py-3.5 text-slate-500">
                        {item.itemDate}
                      </td>
                      <td className="px-5 py-3.5 capitalize text-xs font-medium text-slate-700">
                        {item.status.replace('_', ' ')}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">{count}</td>
                      <td className="px-5 py-3.5">
                        <button
                          onClick={() => onSelectItem(item)}
                          className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
                        >
                          View / Review
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* My Claims */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center gap-2">
          <Send className="w-4 h-4 text-emerald-600" />
          <h3 className="font-display font-bold text-base text-slate-900">
            Claims I Submitted ({myClaims.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-5 py-3">Item Title</th>
                <th className="px-5 py-3">Reporter</th>
                <th className="px-5 py-3">My Proof Submitted</th>
                <th className="px-5 py-3">Claim Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {myClaims.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-8 text-center text-xs text-slate-500"
                  >
                    You haven&apos;t submitted any ownership claims yet.
                  </td>
                </tr>
              ) : (
                myClaims.map((claim) => {
                  const target = items.find((i) => i.id === claim.itemId);
                  const finder = users.find((u) => u.id === target?.userId);
                  return (
                    <tr key={claim.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-3.5 font-semibold text-slate-900">
                        {target?.title ?? 'Deleted Item'}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600">
                        {finder?.fullName ?? 'Student'}
                      </td>
                      <td className="px-5 py-3.5 text-slate-600 max-w-md truncate">
                        {claim.proofDescription}
                      </td>
                      <td className="px-5 py-3.5">
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
                            claim.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-700'
                              : claim.status === 'rejected'
                                ? 'bg-rose-100 text-rose-700'
                                : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {claim.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
