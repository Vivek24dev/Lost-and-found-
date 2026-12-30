import { useMemo, useState } from 'react';
import { PlusCircle, Search, Shield } from 'lucide-react';
import { ActivityView } from './components/ActivityView';
import { AdminView } from './components/AdminView';
import { AuthModal } from './components/AuthModal';
import { DetailModal } from './components/DetailModal';
import { ItemCard } from './components/ItemCard';
import { Navbar } from './components/Navbar';
import { ReportModal } from './components/ReportModal';
import { CAMPUS_LOCATIONS, ITEM_CATEGORIES } from './data/seed';
import { usePortalStore } from './store/usePortalStore';
import {
  ActiveView,
  LostFoundItem,
  ReportType,
  SortOrder,
  TypeFilter,
} from './types';

export default function App() {
  const store = usePortalStore();

  const [activeView, setActiveView] = useState<ActiveView>('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('newest');
  const [typeFilter, setTypeFilter] = useState<TypeFilter>('all');

  const [authOpen, setAuthOpen] = useState(false);
  const [reportModalState, setReportModalState] = useState<{
    open: boolean;
    type: ReportType;
    editing: LostFoundItem | null;
  }>({ open: false, type: 'lost', editing: null });
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const selectedItem =
    store.items.find((i) => i.id === selectedItemId) ?? null;

  const stats = useMemo(() => {
    const total = store.items.length;
    const recovered = store.items.filter((i) => i.status === 'resolved').length;
    const active = store.items.filter((i) => i.status !== 'resolved').length;
    const rate = total > 0 ? Math.round((recovered / total) * 100) : 0;
    return { recovered, active, rate };
  }, [store.items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return store.items
      .filter((item) => {
        if (typeFilter === 'resolved') {
          if (item.status !== 'resolved') return false;
        } else if (typeFilter === 'lost' || typeFilter === 'found') {
          if (item.reportType !== typeFilter || item.status === 'resolved') {
            return false;
          }
        }

        if (categoryFilter !== 'all' && item.category !== categoryFilter) {
          return false;
        }

        if (
          locationFilter !== 'all' &&
          !item.location.toLowerCase().includes(locationFilter.toLowerCase())
        ) {
          return false;
        }

        if (q) {
          const hay = `${item.title} ${item.publicDescription} ${item.location} ${item.category}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }

        return true;
      })
      .sort((a, b) => {
        const diff =
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        return sortOrder === 'newest' ? diff : -diff;
      });
  }, [
    categoryFilter,
    locationFilter,
    searchQuery,
    sortOrder,
    store.items,
    typeFilter,
  ]);

  const handleOpenReport = (type: ReportType, editing: LostFoundItem | null = null) => {
    if (!store.currentUser) {
      setAuthOpen(true);
      return;
    }
    setReportModalState({ open: true, type, editing });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f8fb]">
      <Navbar
        currentUser={store.currentUser}
        activeView={activeView}
        notifications={store.notifications}
        onSwitchView={(view) => {
          if (view === 'admin' && store.currentUser?.role !== 'admin') return;
          setActiveView(view);
        }}
        onOpenReport={(type) => handleOpenReport(type)}
        onOpenAuth={() => setAuthOpen(true)}
        onQuickLogin={(userId) => {
          store.quickLogin(userId);
          setActiveView('browse');
        }}
        onLogout={() => {
          store.logout();
          setActiveView('browse');
        }}
        onMarkAllNotifsRead={store.markAllNotifsRead}
      />

      {/* Hero Section (Browse view) */}
      {activeView === 'browse' && (
        <section className="relative overflow-hidden bg-gradient-to-br from-[#eef2ff] via-white to-[#ecfdf5] border-b border-slate-200/80 py-12 sm:py-16">
          <div className="max-w-[1220px] mx-auto px-5 text-center">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-indigo-100/80 text-indigo-700 text-xs font-bold tracking-wide mb-4">
              Campus Recovery System &bull; Verified Handovers
            </span>
            <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-slate-900 leading-tight mb-4">
              Lost Something on Campus?
              <br />
              <span className="text-indigo-600">Let&apos;s Find It Together.</span>
            </h1>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto mb-7">
              A secure, community-driven platform to report misplaced items,
              verify legitimate ownership with hidden clues, and coordinate safe
              campus handovers.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              <button
                onClick={() => handleOpenReport('lost')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-semibold text-sm shadow-md shadow-rose-600/20 transition cursor-pointer"
              >
                <Search className="w-4 h-4" /> I Lost Something
              </button>
              <button
                onClick={() => handleOpenReport('found')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-md shadow-emerald-600/20 transition cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" /> I Found Something
              </button>
            </div>

            {/* Live Stats */}
            <div className="inline-grid grid-cols-3 gap-6 sm:gap-12 px-6 sm:px-10 py-4 rounded-2xl bg-white/85 backdrop-blur-xs border border-slate-200 shadow-xs">
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-emerald-600">
                  {stats.recovered}
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-slate-500">
                  Items Recovered
                </div>
              </div>
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-indigo-600">
                  {stats.active}
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-slate-500">
                  Active Listings
                </div>
              </div>
              <div>
                <div className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900">
                  {stats.rate}%
                </div>
                <div className="text-[11px] sm:text-xs font-medium text-slate-500">
                  Recovery Rate
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <main className="max-w-[1220px] w-full mx-auto px-5 py-7 flex-1">
        {/* Safety Handover Notice */}
        <div className="mb-6 p-4 rounded-2xl bg-indigo-50/90 border border-indigo-200/80 flex items-start gap-3 text-xs sm:text-sm text-indigo-950">
          <Shield className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
          <div>
            <strong>Campus Safe Recovery Protocol:</strong> For your security,
            never arrange off-campus or isolated private handovers. All item
            transfers should occur at the{' '}
            <strong>Campus Main Security Booth</strong> or the respective{' '}
            <strong>Department HOD Office</strong>.
          </div>
        </div>

        {activeView === 'browse' && (
          <>
            {/* Search & Filters Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 mb-6 space-y-3.5">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-5 relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by item name, description, or landmark..."
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div className="md:col-span-3">
                  <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="all">All Categories</option>
                    {ITEM_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <select
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {CAMPUS_LOCATIONS.map((loc) => (
                      <option key={loc.value} value={loc.value}>
                        {loc.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value as SortOrder)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  {(
                    [
                      ['all', 'All Items'],
                      ['lost', 'Lost Items'],
                      ['found', 'Found Items'],
                      ['resolved', 'Resolved History'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      onClick={() => setTypeFilter(key)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                        typeFilter === key
                          ? 'bg-indigo-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-medium text-slate-500">
                  Showing {filteredItems.length}{' '}
                  {filteredItems.length === 1 ? 'report' : 'reports'}
                </span>
              </div>
            </div>

            {/* Items Grid */}
            {filteredItems.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
                <p className="font-display font-bold text-slate-900 mb-1">
                  No matching items found
                </p>
                <p className="text-xs text-slate-500">
                  Try clearing your search filters or report a new lost/found
                  item above.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pb-10">
                {filteredItems.map((item) => {
                  const reporter = store.users.find((u) => u.id === item.userId);
                  const pendingCount = store.claims.filter(
                    (c) => c.itemId === item.id && c.status === 'pending',
                  ).length;
                  return (
                    <ItemCard
                      key={item.id}
                      item={item}
                      reporter={reporter}
                      pendingClaimsCount={pendingCount}
                      onSelect={(it) => setSelectedItemId(it.id)}
                    />
                  );
                })}
              </div>
            )}
          </>
        )}

        {activeView === 'activity' && store.currentUser && (
          <ActivityView
            currentUser={store.currentUser}
            items={store.items}
            claims={store.claims}
            users={store.users}
            onBack={() => setActiveView('browse')}
            onSelectItem={(it) => setSelectedItemId(it.id)}
          />
        )}

        {activeView === 'admin' && store.currentUser?.role === 'admin' && (
          <AdminView
            items={store.items}
            claims={store.claims}
            users={store.users}
            onBack={() => setActiveView('browse')}
            onSelectItem={(it) => setSelectedItemId(it.id)}
            onMarkResolved={store.markItemResolved}
            onDeleteItem={store.deleteItem}
            onResetDemo={() => {
              store.resetDemoData();
              setActiveView('browse');
            }}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-5 text-center text-xs text-slate-500">
        Campus Lost &amp; Found Portal &bull; Built with React, TypeScript &amp;
        Tailwind CSS
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onLogin={store.login}
        onSignup={store.signup}
      />

      <ReportModal
        isOpen={reportModalState.open}
        reportType={reportModalState.type}
        editingItem={reportModalState.editing}
        onClose={() =>
          setReportModalState((s) => ({ ...s, open: false, editing: null }))
        }
        onSave={(payload) => {
          store.saveReport(payload);
        }}
      />

      <DetailModal
        item={selectedItem}
        users={store.users}
        claims={store.claims}
        currentUser={store.currentUser}
        onClose={() => setSelectedItemId(null)}
        onOpenAuth={() => setAuthOpen(true)}
        onEdit={(it) => handleOpenReport(it.reportType, it)}
        onDelete={store.deleteItem}
        onMarkResolved={store.markItemResolved}
        onSubmitClaim={store.submitClaim}
        onReviewClaim={store.reviewClaim}
      />
    </div>
  );
}
