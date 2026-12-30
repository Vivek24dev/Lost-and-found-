export type UserRole = 'student' | 'admin';

export interface User {
  id: string;
  fullName: string;
  email: string;
  usn: string;
  department: string;
  password: string;
  role: UserRole;
}

export type ReportType = 'lost' | 'found';
export type ItemStatus = 'active' | 'claim_pending' | 'resolved';

export type ItemCategory =
  | 'Electronics'
  | 'ID cards'
  | 'Books and notebooks'
  | 'Wallets and purses'
  | 'Keys'
  | 'Clothing'
  | 'Personal belongings'
  | 'Bags'
  | 'Other';

export interface LostFoundItem {
  id: string;
  userId: string;
  reportType: ReportType;
  title: string;
  category: ItemCategory;
  location: string;
  itemDate: string;
  publicDescription: string;
  privateClue: string;
  imageUrl?: string;
  status: ItemStatus;
  createdAt: string;
}

export type ClaimStatus = 'pending' | 'approved' | 'rejected';

export interface ItemClaim {
  id: string;
  itemId: string;
  claimantId: string;
  proofDescription: string;
  status: ClaimStatus;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  userId: string;
  itemId?: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export type ActiveView = 'browse' | 'activity' | 'admin';
export type TypeFilter = 'all' | 'lost' | 'found' | 'resolved';
export type SortOrder = 'newest' | 'oldest';
