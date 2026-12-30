import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { Shield, Upload, X } from 'lucide-react';
import { ITEM_CATEGORIES } from '../data/seed';
import { ReportPayload } from '../store/usePortalStore';
import { ItemCategory, LostFoundItem, ReportType } from '../types';

interface ReportModalProps {
  isOpen: boolean;
  reportType: ReportType;
  editingItem?: LostFoundItem | null;
  onClose: () => void;
  onSave: (payload: ReportPayload) => void;
}

export function ReportModal({
  isOpen,
  reportType,
  editingItem,
  onClose,
  onSave,
}: ReportModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ItemCategory>('Electronics');
  const [itemDate, setItemDate] = useState(
    new Date().toISOString().split('T')[0],
  );
  const [location, setLocation] = useState('');
  const [publicDescription, setPublicDescription] = useState('');
  const [privateClue, setPrivateClue] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (editingItem) {
      setTitle(editingItem.title);
      setCategory(editingItem.category);
      setItemDate(editingItem.itemDate);
      setLocation(editingItem.location);
      setPublicDescription(editingItem.publicDescription);
      setPrivateClue(editingItem.privateClue);
      setImageUrl(editingItem.imageUrl ?? '');
    } else {
      setTitle('');
      setCategory('Electronics');
      setItemDate(new Date().toISOString().split('T')[0]);
      setLocation('');
      setPublicDescription('');
      setPrivateClue('');
      setImageUrl('');
    }
  }, [editingItem, isOpen]);

  if (!isOpen) return null;

  const effectiveType = editingItem ? editingItem.reportType : reportType;
  const isFound = effectiveType === 'found';

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImageUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave({
      id: editingItem?.id,
      reportType: effectiveType,
      title,
      category,
      location,
      itemDate,
      publicDescription,
      privateClue,
      imageUrl: imageUrl || undefined,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-modal-in my-8">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                isFound
                  ? 'bg-emerald-100 text-emerald-700'
                  : 'bg-rose-100 text-rose-700'
              }`}
            >
              {isFound ? 'Found' : 'Lost'}
            </span>
            <h3 className="font-display font-bold text-lg text-slate-900">
              {editingItem
                ? 'Edit Report'
                : isFound
                  ? 'Report Found Item'
                  : 'Report Lost Item'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Item Name / Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Casio Scientific Calculator or Black Leather Wallet"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Category *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ItemCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {ITEM_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {isFound ? 'Date Found *' : 'Date Lost *'}
              </label>
              <input
                type="date"
                required
                value={itemDate}
                onChange={(e) => setItemDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              {isFound ? 'Where Was It Found? *' : 'Last Seen Location *'}
            </label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. CS Block Lab 3, Central Library 2nd Floor, Main Canteen"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Public Description *
            </label>
            <textarea
              required
              rows={3}
              value={publicDescription}
              onChange={(e) => setPublicDescription(e.target.value)}
              placeholder="Provide general details. Keep unique identifiers hidden for ownership proof."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Visible to everyone browsing the campus feed.
            </p>
          </div>

          {isFound && (
            <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
              <label className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                <Shield className="w-4 h-4 text-amber-600" />
                Private Verification Clue (Hidden from Public)
              </label>
              <textarea
                rows={2}
                value={privateClue}
                onChange={(e) => setPrivateClue(e.target.value)}
                placeholder="e.g. Hidden sticker on back cover, USN ending in 012, specific keychain..."
                className="w-full px-3 py-2 rounded-lg border border-amber-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <p className="text-[11px] text-amber-800 leading-relaxed">
                <strong>Anti-Theft Protection:</strong> Never shown publicly.
                Claimants must describe this hidden detail to prove ownership.
              </p>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Photo (Optional)
            </label>
            <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-dashed border-slate-300 hover:border-indigo-400 bg-slate-50 cursor-pointer text-xs text-slate-600">
              <Upload className="w-4 h-4 text-slate-400" />
              <span>Upload an image from your device</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
            </label>
            {imageUrl && (
              <div className="mt-2.5 flex items-center gap-3">
                <img
                  src={imageUrl}
                  alt="Preview"
                  className="h-20 w-28 object-cover rounded-lg border border-slate-200"
                />
                <button
                  type="button"
                  onClick={() => setImageUrl('')}
                  className="text-xs text-rose-600 font-medium hover:underline cursor-pointer"
                >
                  Remove photo
                </button>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm cursor-pointer"
            >
              {editingItem ? 'Save Changes' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
