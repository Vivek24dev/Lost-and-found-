import { useState } from 'react';
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  GraduationCap,
  LayoutGrid,
  LogIn,
  LogOut,
  Menu,
  Shield,
  UserCheck,
  X,
} from 'lucide-react';
import { ActiveView, AppNotification, ReportType, User } from '../types';

interface NavbarProps {
  currentUser: User | null;
  activeView: ActiveView;
  notifications: AppNotification[];
  onSwitchView: (view: ActiveView) => void;
  onOpenReport: (type: ReportType) => void;
  onOpenAuth: () => void;
  onQuickLogin: (userId: string) => void;
  onLogout: () => void;
  onMarkAllNotifsRead: () => void;
}

export function Navbar({
  currentUser,
  activeView,
  notifications,
  onSwitchView,
  onOpenReport,
  onOpenAuth,
  onQuickLogin,
  onLogout,
  onMarkAllNotifsRead,
}: NavbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const userNotifs = currentUser
    ? notifications.filter((n) => n.userId === currentUser.id)
    : [];
  const unreadCount = userNotifs.filter((n) => !n.isRead).length;

  return (
    <>
      {/* Quick Demo Utility Bar */}
      <div className="bg-[#0f172a] text-slate-300 px-4 py-2 text-xs flex flex-wrap items-center justify-center gap-2 border-b border-white/10">
        <span>
          💡 <strong className="text-white">Quick Demo Mode:</strong> Test with
          pre-seeded accounts:
        </span>
        <button
          onClick={() => onQuickLogin('u-yashwanth')}
          className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-indigo-600 text-white font-medium transition cursor-pointer"
        >
          Student (Yashwanth)
        </button>
        <button
          onClick={() => onQuickLogin('u-admin')}
          className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-indigo-600 text-white font-medium transition cursor-pointer"
        >
          Admin (Prof. Sharma)
        </button>
        <button
          onClick={() => onQuickLogin('u-rahul')}
          className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-indigo-600 text-white font-medium transition cursor-pointer"
        >
          Student 2 (Rahul)
        </button>
        <button
          onClick={() => onQuickLogin('u-ananya')}
          className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-indigo-600 text-white font-medium transition cursor-pointer"
        >
          Student 3 (Ananya)
        </button>
      </div>

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-[1220px] mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <button
            onClick={() => onSwitchView('browse')}
            className="flex items-center gap-2.5 font-display font-extrabold text-lg text-slate-900 cursor-pointer"
          >
            <span className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <GraduationCap className="w-5 h-5" />
            </span>
            <span>Campus Lost &amp; Found</span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              onClick={() => onSwitchView('browse')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                activeView === 'browse'
                  ? 'bg-indigo-50 text-indigo-600'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
              Browse Items
            </button>

            <button
              onClick={() => onOpenReport('lost')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition cursor-pointer"
            >
              <AlertCircle className="w-4 h-4" />
              Report Lost
            </button>

            <button
              onClick={() => onOpenReport('found')}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 transition cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Report Found
            </button>

            {currentUser && (
              <button
                onClick={() => onSwitchView('activity')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                  activeView === 'activity'
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <UserCheck className="w-4 h-4" />
                My Activity
              </button>
            )}

            {currentUser?.role === 'admin' && (
              <button
                onClick={() => onSwitchView('admin')}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition cursor-pointer ${
                  activeView === 'admin'
                    ? 'bg-indigo-50 text-indigo-600'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Shield className="w-4 h-4" />
                Admin Panel
              </button>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotifOpen((o) => !o)}
                className="relative p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 transition cursor-pointer"
                title="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-600 text-white text-[10px] font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl border border-slate-200 shadow-xl z-50 overflow-hidden">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                    <strong className="text-sm text-slate-900">
                      Notifications
                    </strong>
                    {unreadCount > 0 && (
                      <button
                        onClick={onMarkAllNotifsRead}
                        className="text-xs font-medium text-indigo-600 hover:underline cursor-pointer"
                      >
                        Mark all read
                      </button>
                    )}
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {!currentUser ? (
                      <div className="p-6 text-center text-xs text-slate-500">
                        Login to see your item &amp; claim alerts.
                      </div>
                    ) : userNotifs.length === 0 ? (
                      <div className="p-6 text-center text-xs text-slate-500">
                        No notifications yet.
                      </div>
                    ) : (
                      userNotifs.map((n) => (
                        <div
                          key={n.id}
                          className={`p-3.5 text-xs ${
                            n.isRead ? 'bg-white' : 'bg-indigo-50/50'
                          }`}
                        >
                          <div className="font-semibold text-slate-900 mb-0.5">
                            {n.title}
                          </div>
                          <p className="text-slate-600 leading-relaxed">
                            {n.message}
                          </p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Auth Control */}
            {currentUser ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex flex-col items-end leading-tight">
                  <span className="text-xs font-semibold text-slate-900">
                    {currentUser.fullName}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {currentUser.usn} &bull; {currentUser.role}
                  </span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-xs font-semibold text-slate-700 transition cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-sm transition cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Login / Sign Up
              </button>
            )}

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden p-2 rounded-lg border border-slate-200 text-slate-700 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-5 py-3 flex flex-col gap-1.5">
            <button
              onClick={() => {
                onSwitchView('browse');
                setMobileOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              <LayoutGrid className="w-4 h-4" /> Browse Items
            </button>
            <button
              onClick={() => {
                onOpenReport('lost');
                setMobileOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-rose-600 hover:bg-rose-50"
            >
              <AlertCircle className="w-4 h-4" /> Report Lost
            </button>
            <button
              onClick={() => {
                onOpenReport('found');
                setMobileOpen(false);
              }}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-emerald-600 hover:bg-emerald-50"
            >
              <CheckCircle2 className="w-4 h-4" /> Report Found
            </button>
            {currentUser && (
              <button
                onClick={() => {
                  onSwitchView('activity');
                  setMobileOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                <UserCheck className="w-4 h-4" /> My Activity
              </button>
            )}
            {currentUser?.role === 'admin' && (
              <button
                onClick={() => {
                  onSwitchView('admin');
                  setMobileOpen(false);
                }}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-indigo-600 hover:bg-indigo-50"
              >
                <Shield className="w-4 h-4" /> Admin Panel
              </button>
            )}
          </div>
        )}
      </header>
    </>
  );
}
