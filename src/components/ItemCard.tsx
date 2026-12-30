import { Calendar, Eye, MapPin, Package, ShieldCheck, User as UserIcon } from 'lucide-react';
import { LostFoundItem, User } from '../types';

interface ItemCardProps {
  item: LostFoundItem;
  reporter?: User;
  pendingClaimsCount: number;
  onSelect: (item: LostFoundItem) => void;
}

export function ItemCard({
  item,
  reporter,
  pendingClaimsCount,
  onSelect,
}: ItemCardProps) {
  const isLost = item.reportType === 'lost';
  const isResolved = item.status === 'resolved';

  return (
    <article
      onClick={() => onSelect(item)}
      className="group bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 shadow-xs hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col cursor-pointer"
    >
      {/* Image Header */}
      <div className="relative h-44 bg-slate-100 overflow-hidden">
        {item.imageUrl ? (
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 bg-gradient-to-br from-slate-100 to-slate-200">
            <Package className="w-10 h-10 mb-1.5" />
            <span className="text-xs font-medium">{item.category}</span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide shadow-xs ${
              isLost
                ? 'bg-rose-600 text-white'
                : 'bg-emerald-600 text-white'
            }`}
          >
            {isLost ? 'Lost' : 'Found'}
          </span>

          {isResolved ? (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-800/85 text-white backdrop-blur-xs">
              Resolved
            </span>
          ) : item.status === 'claim_pending' ? (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500 text-white shadow-xs">
              Claim Pending ({pendingClaimsCount})
            </span>
          ) : null}
        </div>

        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-white/90 backdrop-blur-xs text-[11px] font-semibold text-slate-700 shadow-xs">
          {item.category}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-display font-bold text-base text-slate-900 line-clamp-1 mb-1.5 group-hover:text-indigo-600 transition-colors">
          {item.title}
        </h3>

        <p className="text-xs text-slate-600 line-clamp-2 mb-3.5 leading-relaxed">
          {item.publicDescription}
        </p>

        <div className="mt-auto space-y-1.5 text-xs text-slate-500 pt-3 border-t border-slate-100">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{item.location}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {item.itemDate}
            </span>
            <span className="flex items-center gap-1 truncate">
              <UserIcon className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {reporter?.fullName.split(' ')[0] ?? 'Student'}
            </span>
          </div>
        </div>

        <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between">
          {item.reportType === 'found' && !isResolved ? (
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600">
              <ShieldCheck className="w-3.5 h-3.5" /> Proof Required
            </span>
          ) : (
            <span className="text-[11px] text-slate-400">
              {isResolved ? 'Handover Complete' : 'Active Listing'}
            </span>
          )}

          <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
            <Eye className="w-3.5 h-3.5" />
            {isResolved ? 'View' : isLost ? 'Details' : 'View / Claim'}
          </span>
        </div>
      </div>
    </article>
  );
}
