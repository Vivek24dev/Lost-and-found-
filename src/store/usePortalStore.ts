import { useCallback, useEffect, useState } from 'react';
import {
  SEED_CLAIMS,
  SEED_ITEMS,
  SEED_NOTIFICATIONS,
  SEED_USERS,
} from '../data/seed';
import {
  AppNotification,
  ItemClaim,
  LostFoundItem,
  ReportType,
  User,
} from '../types';

const STORAGE_KEYS = {
  users: 'clf_users_v1',
  items: 'clf_items_v1',
  claims: 'clf_claims_v1',
  notifications: 'clf_notifications_v1',
  currentUserId: 'clf_current_user_id_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export interface ReportPayload {
  id?: string;
  reportType: ReportType;
  title: string;
  category: LostFoundItem['category'];
  location: string;
  itemDate: string;
  publicDescription: string;
  privateClue: string;
  imageUrl?: string;
}

export function usePortalStore() {
  const [users, setUsers] = useState<User[]>(() =>
    readStorage(STORAGE_KEYS.users, SEED_USERS),
  );
  const [items, setItems] = useState<LostFoundItem[]>(() =>
    readStorage(STORAGE_KEYS.items, SEED_ITEMS),
  );
  const [claims, setClaims] = useState<ItemClaim[]>(() =>
    readStorage(STORAGE_KEYS.claims, SEED_CLAIMS),
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    readStorage(STORAGE_KEYS.notifications, SEED_NOTIFICATIONS),
  );
  const [currentUserId, setCurrentUserId] = useState<string | null>(() =>
    readStorage<string | null>(STORAGE_KEYS.currentUserId, null),
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.claims, JSON.stringify(claims));
  }, [claims]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.notifications,
      JSON.stringify(notifications),
    );
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEYS.currentUserId,
      JSON.stringify(currentUserId),
    );
  }, [currentUserId]);

  const currentUser = users.find((u) => u.id === currentUserId) ?? null;

  const login = useCallback(
    (email: string, password: string): { ok: boolean; error?: string } => {
      const normalized = email.trim().toLowerCase();
      const found = users.find(
        (u) => u.email.toLowerCase() === normalized && u.password === password,
      );
      if (!found) {
        return { ok: false, error: 'Invalid college email or password.' };
      }
      setCurrentUserId(found.id);
      return { ok: true };
    },
    [users],
  );

  const quickLogin = useCallback((userId: string) => {
    setCurrentUserId(userId);
  }, []);

  const signup = useCallback(
    (payload: {
      fullName: string;
      email: string;
      usn: string;
      department: string;
      password: string;
    }): { ok: boolean; error?: string } => {
      const normalized = payload.email.trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === normalized)) {
        return {
          ok: false,
          error: 'An account with this email already exists.',
        };
      }
      const newUser: User = {
        id: `u-${Date.now()}`,
        fullName: payload.fullName.trim(),
        email: normalized,
        usn: payload.usn.trim().toUpperCase(),
        department: payload.department.trim(),
        password: payload.password,
        role: 'student',
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUserId(newUser.id);
      return { ok: true };
    },
    [users],
  );

  const logout = useCallback(() => {
    setCurrentUserId(null);
  }, []);

  const saveReport = useCallback(
    (payload: ReportPayload) => {
      if (!currentUser) return null;
      if (payload.id) {
        setItems((prev) =>
          prev.map((item) =>
            item.id === payload.id
              ? {
                  ...item,
                  title: payload.title.trim(),
                  category: payload.category,
                  location: payload.location.trim(),
                  itemDate: payload.itemDate,
                  publicDescription: payload.publicDescription.trim(),
                  privateClue: payload.privateClue.trim(),
                  imageUrl: payload.imageUrl || item.imageUrl,
                }
              : item,
          ),
        );
        return payload.id;
      }

      const newItem: LostFoundItem = {
        id: `item-${Date.now()}`,
        userId: currentUser.id,
        reportType: payload.reportType,
        title: payload.title.trim(),
        category: payload.category,
        location: payload.location.trim(),
        itemDate: payload.itemDate,
        publicDescription: payload.publicDescription.trim(),
        privateClue: payload.privateClue.trim(),
        imageUrl: payload.imageUrl || undefined,
        status: 'active',
        createdAt: new Date().toISOString(),
      };
      setItems((prev) => [newItem, ...prev]);
      return newItem.id;
    },
    [currentUser],
  );

  const deleteItem = useCallback((itemId: string) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
    setClaims((prev) => prev.filter((c) => c.itemId !== itemId));
  }, []);

  const markItemResolved = useCallback((itemId: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, status: 'resolved' } : item,
      ),
    );
  }, []);

  const submitClaim = useCallback(
    (itemId: string, proofDescription: string) => {
      if (!currentUser) return { ok: false, error: 'Please login first.' };
      const targetItem = items.find((i) => i.id === itemId);
      if (!targetItem) return { ok: false, error: 'Item not found.' };

      const alreadyPending = claims.some(
        (c) =>
          c.itemId === itemId &&
          c.claimantId === currentUser.id &&
          c.status === 'pending',
      );
      if (alreadyPending) {
        return {
          ok: false,
          error: 'You already have a pending claim on this item.',
        };
      }

      const newClaim: ItemClaim = {
        id: `claim-${Date.now()}`,
        itemId,
        claimantId: currentUser.id,
        proofDescription: proofDescription.trim(),
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      setClaims((prev) => [newClaim, ...prev]);
      setItems((prev) =>
        prev.map((i) =>
          i.id === itemId && i.status === 'active'
            ? { ...i, status: 'claim_pending' }
            : i,
        ),
      );

      const notif: AppNotification = {
        id: `notif-${Date.now()}`,
        userId: targetItem.userId,
        itemId,
        title:
          targetItem.reportType === 'found'
            ? 'New Ownership Claim'
            : 'Someone Found Your Item!',
        message: `${currentUser.fullName} submitted verification details for "${targetItem.title}".`,
        isRead: false,
        createdAt: new Date().toISOString(),
      };
      setNotifications((prev) => [notif, ...prev]);
      return { ok: true };
    },
    [claims, currentUser, items],
  );

  const reviewClaim = useCallback(
    (claimId: string, decision: 'approved' | 'rejected') => {
      const targetClaim = claims.find((c) => c.id === claimId);
      if (!targetClaim) return;
      const targetItem = items.find((i) => i.id === targetClaim.itemId);
      if (!targetItem) return;

      setClaims((prev) =>
        prev.map((c) => {
          if (c.id === claimId) return { ...c, status: decision };
          if (
            decision === 'approved' &&
            c.itemId === targetItem.id &&
            c.status === 'pending'
          ) {
            return { ...c, status: 'rejected' };
          }
          return c;
        }),
      );

      if (decision === 'approved') {
        setItems((prev) =>
          prev.map((i) =>
            i.id === targetItem.id ? { ...i, status: 'resolved' } : i,
          ),
        );
      } else {
        const remainingPending = claims.some(
          (c) =>
            c.itemId === targetItem.id &&
            c.id !== claimId &&
            c.status === 'pending',
        );
        if (!remainingPending) {
          setItems((prev) =>
            prev.map((i) =>
              i.id === targetItem.id && i.status === 'claim_pending'
                ? { ...i, status: 'active' }
                : i,
            ),
          );
        }
      }

      const notif: AppNotification = {
        id: `notif-${Date.now()}`,
        userId: targetClaim.claimantId,
        itemId: targetItem.id,
        title:
          decision === 'approved'
            ? 'Claim Approved — Ready for Safe Handover!'
            : 'Claim Not Approved',
        message:
          decision === 'approved'
            ? `Your claim for "${targetItem.title}" was approved! Please collect it at the Campus Main Security Booth or Department HOD Office.`
            : `Your claim for "${targetItem.title}" did not match the verification clue.`,
        isRead: false,
        createdAt: new Date().toISOString(),
      };
      setNotifications((prev) => [notif, ...prev]);
    },
    [claims, items],
  );

  const markAllNotifsRead = useCallback(() => {
    if (!currentUser) return;
    setNotifications((prev) =>
      prev.map((n) => (n.userId === currentUser.id ? { ...n, isRead: true } : n)),
    );
  }, [currentUser]);

  const resetDemoData = useCallback(() => {
    setUsers(SEED_USERS);
    setItems(SEED_ITEMS);
    setClaims(SEED_CLAIMS);
    setNotifications(SEED_NOTIFICATIONS);
    setCurrentUserId(null);
  }, []);

  return {
    users,
    items,
    claims,
    notifications,
    currentUser,
    login,
    quickLogin,
    signup,
    logout,
    saveReport,
    deleteItem,
    markItemResolved,
    submitClaim,
    reviewClaim,
    markAllNotifsRead,
    resetDemoData,
  };
}
