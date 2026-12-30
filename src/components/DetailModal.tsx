import { FormEvent, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Edit3,
  Lock,
  MapPin,
  Package,
  Shield,
  Trash2,
  User as UserIcon,
  X,
} from 'lucide-react';
import { ItemClaim, LostFoundItem, User } from '../types';

interface DetailModalProps {
  item: LostFoundItem | null;
  users: User[];
  claims: ItemClaim[];
  currentUser: User | null;
  onClose: () => void;
  onOpenAuth: () => void;
  onEdit: (item: LostFoundItem) => void;
  onDelete: (itemId: string) => void;
  onMarkResolved: (itemId: string) => void;
  onSubmitClaim: (
    itemId: string,
    proof: string,
  ) => { ok: boolean; error?: string };
  onReviewClaim: (claimId: string, decision: 'approved' | 'rejected') => void;
}

export function DetailModal({
  item,
  users,
  claims,
  currentUser,
  onClose,
  onOpenAuth,
  onEdit,
  onDelete,
  onMarkResolved,
  onSubmitClaim,
  onReviewClaim,
}: DetailModalProps) {
  const [proof, setProof] = useState('');
  const [claimError, setClaimError] = useState('');
  const [claimSuccess, setClaimSuccess] = useState('');

  if (!item) return null;

  const reporter = users.find((u) => u.id === item.userId);
  const isOwner = currentUser?.id === item.userId;
  const isAdmin = currentUser?.role === 'admin';
  const canManage = isOwner || isAdmin;
  const isResolved = item.status === 'resolved';
  const itemClaims = claims.filter((c) => c.itemId === item.id);

  const handleClaimSubmit = (e: FormEvent) => {
    e.preventDefault();
    setClaimError('');
    setClaimSuccess('');
    const res = onSubmitClaim(item.id, proof);
    if (!res.ok) {
      setClaimError(res.error ?? 'Could not submit claim.');
      return;
    }
    setProof('');
    setClaimSuccess(
      'Verification submitted! The reporter has been notified and will review your proof.',
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-modal-in my-8">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                item.reportType === 'lost'
                  ? 'bg-rose-100 text-rose-700'
                  : 'bg-emerald-100 text-emerald-700'
              }`}
            >
              {item.reportType}
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
              {item.category}
            </span>
            {isResolved && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-800 text-white">
                Resolved
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-5">
            <div className="sm:col-span-2">
              {item.imageUrl ? (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-44 object-cover rounded-xl border border-slate-200"
                />
              ) : (
                <div className="w-full h-44 rounded-xl border border-slate-200 bg-slate-100 flex flex-col items-center justify-center text-slate-400">
                  <Package className="w-10 h-10 mb-1" />
                  <span className="text-xs">No photo uploaded</span>
                </div>
              )}
            </div>

            <div className="sm:col-span-3 space-y-3">
              <h2 className="font-display font-extrabold text-xl text-slate-900">
                {item.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.publicDescription}
              </p>

              <div className="space-y-1.5 text-xs text-slate-600 pt-1">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-indigo-500" />
                  <span>
                    <strong>Location:</strong> {item.location}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-indigo-500" />
                  <span>
                    <strong>Date:</strong> {item.itemDate}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <UserIcon className="w-4 h-4 text-indigo-500" />
                  <span>
                    <strong>Reported by:</strong> {reporter?.fullName ?? 'Student'}{' '}
                    ({reporter?.department ?? 'Campus'})
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Private Clue (Owner & Admin Only) */}
          {canManage && item.privateClue && (
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 mb-1">
                <Lock className="w-3.5 h-3.5 text-amber-600" />
                Private Verification Clue (Visible only to you &amp; Admin)
              </div>
              <p className="text-xs text-amber-800">{item.privateClue}</p>
            </div>
          )}

          {/* Safe Handover Protocol */}
          <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 flex items-start gap-2.5 text-xs text-indigo-900">
            <Shield className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <strong>Safe Handover Protocol:</strong> Always complete item
              handovers at the <strong>Campus Main Security Booth</strong> or
              the <strong>Department HOD Office</strong>.
            </div>
          </div>

          {/* Owner / Admin Actions */}
          {canManage && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => {
                  onClose();
                  onEdit(item);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Report
              </button>
              {!isResolved && (
                <button
                  onClick={() => onMarkResolved(item.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Mark Resolved
                </button>
              )}
              <button
                onClick={() => {
                  onDelete(item.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold cursor-pointer ml-auto"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          )}

          {/* Claims Review Section (for Owner or Admin) */}
          {canManage && itemClaims.length > 0 && (
            <div className="border-t border-slate-200 pt-4 space-y-3">
              <h4 className="font-display font-bold text-sm text-slate-900">
                Submitted Verification Claims ({itemClaims.length})
              </h4>
              <div className="space-y-2.5">
                {itemClaims.map((claim) => {
                  const claimant = users.find((u) => u.id === claim.claimantId);
                  return (
                    <div
                      key={claim.id}
                      className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-slate-900">
                          {claimant?.fullName ?? 'Student'} ({claimant?.usn})
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-semibold capitalize ${
                            claim.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-700'
                              : claim.status === 'rejected'
                                ? 'bg-rose-100 text-rose-700'
                                : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {claim.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                        {claim.proofDescription}
                      </p>
                      {claim.status === 'pending' && (
                        <div className="flex items-center gap-2 pt-1">
                          <button
                            onClick={() => onReviewClaim(claim.id, 'approved')}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" /> Approve &amp; Resolve
                          </button>
                          <button
                            onClick={() => onReviewClaim(claim.id, 'rejected')}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold cursor-pointer"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Claim Submission Form (for Non-owners on Active items) */}
          {!isOwner && !isResolved && (
            <div className="border-t border-slate-200 pt-4">
              {!currentUser ? (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                  <p className="text-xs text-slate-600">
                    {item.reportType === 'found'
                      ? 'Think this belongs to you? Login to submit ownership proof.'
                      : 'Did you find this item? Login to notify the owner.'}
                  </p>
                  <button
                    onClick={() => {
                      onClose();
                      onOpenAuth();
                    }}
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shrink-0 cursor-pointer"
                  >
                    Login to Claim
                  </button>
                </div>
              ) : (
                <form onSubmit={handleClaimSubmit} className="space-y-3">
                  <h4 className="font-display font-bold text-sm text-slate-900">
                    {item.reportType === 'found'
                      ? 'Claim This Item (Two-Step Verification)'
                      : 'I Found This Item'}
                  </h4>
                  {claimError && (
                    <div className="p-2.5 rounded-lg bg-rose-50 text-xs text-rose-700 border border-rose-200">
                      {claimError}
                    </div>
                  )}
                  {claimSuccess && (
                    <div className="p-2.5 rounded-lg bg-emerald-50 text-xs text-emerald-700 border border-emerald-200">
                      {claimSuccess}
                    </div>
                  )}
                  <textarea
                    required
                    rows={2}
                    value={proof}
                    onChange={(e) => setProof(e.target.value)}
                    placeholder={
                      item.reportType === 'found'
                        ? 'Describe hidden/unique details (stickers, wallpaper, contents, USN) to verify ownership...'
                        : 'Mention where you found it and where the owner can collect it (e.g. Main Security Booth)...'
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs cursor-pointer"
                  >
                    {item.reportType === 'found'
                      ? 'Submit Verification Claim'
                      : 'Notify Owner'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
