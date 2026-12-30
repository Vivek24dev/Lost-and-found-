import { AppNotification, ItemCategory, ItemClaim, LostFoundItem, User } from '../types';

export const ITEM_CATEGORIES: ItemCategory[] = [
  'Electronics',
  'ID cards',
  'Books and notebooks',
  'Wallets and purses',
  'Keys',
  'Clothing',
  'Personal belongings',
  'Bags',
  'Other',
];

export const CAMPUS_LOCATIONS = [
  { value: 'all', label: 'All Locations' },
  { value: 'Library', label: 'Central Library' },
  { value: 'CS', label: 'Computer Science Block' },
  { value: 'Mechanical', label: 'Mechanical Block' },
  { value: 'Canteen', label: 'Main Canteen' },
  { value: 'Auditorium', label: 'Auditorium' },
  { value: 'Sports', label: 'Sports Ground' },
];

export const SEED_USERS: User[] = [
  {
    id: 'u-admin',
    fullName: 'Prof. K. Sharma (Coordinator)',
    email: 'admin@college.edu.in',
    usn: 'FAC001',
    department: 'Computer Science',
    password: 'admin123',
    role: 'admin',
  },
  {
    id: 'u-yashwanth',
    fullName: 'Yashwanth D. T.',
    email: 'yashwanth@college.edu.in',
    usn: '1VT21CS089',
    department: 'Computer Science',
    password: 'student123',
    role: 'student',
  },
  {
    id: 'u-ananya',
    fullName: 'Ananya Rao',
    email: 'ananya@college.edu.in',
    usn: '1VT21EC045',
    department: 'Electronics & Comm.',
    password: 'student123',
    role: 'student',
  },
  {
    id: 'u-rahul',
    fullName: 'Rahul Verma',
    email: 'rahul@college.edu.in',
    usn: '1VT22ME012',
    department: 'Mechanical Engg',
    password: 'student123',
    role: 'student',
  },
];

export const SEED_ITEMS: LostFoundItem[] = [
  {
    id: 'item-1',
    userId: 'u-yashwanth',
    reportType: 'found',
    title: 'Casio fx-991EX Scientific Calculator',
    category: 'Electronics',
    location: 'CS Block - Lab 3 (Desk 14)',
    itemDate: '2026-12-27',
    publicDescription:
      'ClassWiz series black scientific calculator with cover attached. Found left on the corner desk after afternoon lab.',
    privateClue:
      "Back cover has a tiny yellow smiley sticker on the top right corner and initials 'R.V.' faintly scratched.",
    imageUrl:
      'https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=600&auto=format&fit=crop&q=80',
    status: 'active',
    createdAt: '2026-12-27T14:30:00.000Z',
  },
  {
    id: 'item-2',
    userId: 'u-ananya',
    reportType: 'found',
    title: 'College RFID Student ID Card with Lanyard',
    category: 'ID cards',
    location: 'Central Library - Reading Room 2',
    itemDate: '2026-12-28',
    publicDescription:
      'Official college blue lanyard with RFID identity card in transparent plastic case.',
    privateClue:
      'Card belongs to Mechanical Dept (USN starts with 1VT22ME...). Lanyard has a small Batman metal pin.',
    imageUrl:
      'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
    status: 'claim_pending',
    createdAt: '2026-12-28T11:15:00.000Z',
  },
  {
    id: 'item-3',
    userId: 'u-rahul',
    reportType: 'lost',
    title: 'Titan Brown Leather Wallet',
    category: 'Wallets and purses',
    location: 'Main Canteen or Sports Ground',
    itemDate: '2026-12-26',
    publicDescription:
      "Dark brown bifold leather wallet lost between 1:30 PM and 2:30 PM. Contains college bus pass and driver's license.",
    privateClue: 'Inside coin pocket contains a 10 rupee coin and an old metro card.',
    imageUrl:
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=80',
    status: 'active',
    createdAt: '2026-12-26T15:00:00.000Z',
  },
  {
    id: 'item-4',
    userId: 'u-yashwanth',
    reportType: 'lost',
    title: 'boAt Airdopes 141 Earbuds Case (Black)',
    category: 'Electronics',
    location: 'Auditorium - Row G',
    itemDate: '2026-12-25',
    publicDescription:
      'Black matte charging case with one left earbud inside. Left on the chair during the technical symposium.',
    privateClue: 'Small scratch near the USB-C port.',
    imageUrl:
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&auto=format&fit=crop&q=80',
    status: 'active',
    createdAt: '2026-12-25T17:45:00.000Z',
  },
  {
    id: 'item-5',
    userId: 'u-ananya',
    reportType: 'found',
    title: 'Steel Water Bottle (Milton 750ml)',
    category: 'Personal belongings',
    location: 'Mechanical Block Ground Floor Water Cooler',
    itemDate: '2026-12-24',
    publicDescription: 'Silver stainless steel Milton bottle with insulated black cap.',
    privateClue: 'Cap has a slight dent on the rim.',
    imageUrl:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80',
    status: 'resolved',
    createdAt: '2026-12-24T10:20:00.000Z',
  },
  {
    id: 'item-6',
    userId: 'u-rahul',
    reportType: 'lost',
    title: 'Data Structures & Algorithms in C++ (Mark Allen Weiss)',
    category: 'Books and notebooks',
    location: 'CS Dept Library Rack B',
    itemDate: '2026-12-22',
    publicDescription:
      'Hardcover reference book with sticky notes on Tree Traversals and Graph algorithms chapters.',
    privateClue: 'First page has library stamp dated 12 Sept 2026.',
    imageUrl:
      'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
    status: 'resolved',
    createdAt: '2026-12-22T09:10:00.000Z',
  },
];

export const SEED_CLAIMS: ItemClaim[] = [
  {
    id: 'claim-1',
    itemId: 'item-2',
    claimantId: 'u-rahul',
    proofDescription:
      'This is my ID card! My USN is 1VT22ME012, and my lanyard has a small black Batman badge near the clip.',
    status: 'pending',
    createdAt: '2026-12-28T12:10:00.000Z',
  },
];

export const SEED_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif-1',
    userId: 'u-ananya',
    itemId: 'item-2',
    title: 'New Claim Request',
    message:
      'Rahul Verma submitted an ownership claim for your found item: College RFID Student ID Card with Lanyard.',
    isRead: false,
    createdAt: '2026-12-28T12:10:00.000Z',
  },
];
