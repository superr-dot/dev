import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  type DocumentData,
  type QueryDocumentSnapshot,
  type Timestamp,
} from 'firebase/firestore';
import {
  auth,
  buildFirestoreErrorInfo,
  db,
  isFirebaseConfigured,
  OperationType,
} from './firebase';
import type { WaitlistRecord } from '../utils/waitlistExport';

export const OWNER_ADMIN_EMAIL = 'drjcracker@gmail.com';
export const ADMIN_PAGE_SIZE = 200;

export interface FetchWaitlistPageResult {
  records: WaitlistRecord[];
  lastDoc: QueryDocumentSnapshot<DocumentData> | null;
  hasMore: boolean;
}

function extractIsoAndMs(createdAt: unknown): { iso: string; ms: number } {
  if (createdAt && typeof createdAt === 'object' && 'toDate' in createdAt) {
    const date = (createdAt as Timestamp).toDate();
    return { iso: date.toISOString(), ms: date.getTime() };
  }
  if (typeof createdAt === 'string') {
    const parsed = Date.parse(createdAt);
    if (!Number.isNaN(parsed)) {
      return { iso: new Date(parsed).toISOString(), ms: parsed };
    }
  }
  return { iso: '', ms: 0 };
}

function mapDocToWaitlistRecord(snap: QueryDocumentSnapshot<DocumentData>): WaitlistRecord {
  const data = snap.data();
  const { iso, ms } = extractIsoAndMs(data.createdAt);
  return {
    id: snap.id,
    name: typeof data.name === 'string' ? data.name : '',
    email: typeof data.email === 'string' ? data.email : '',
    university: typeof data.university === 'string' ? data.university : '',
    curiosity: typeof data.curiosity === 'string' ? data.curiosity : '',
    emailHash: typeof data.emailHash === 'string' ? data.emailHash : snap.id,
    createdAtIso: iso,
    createdAtMs: ms,
  };
}

export function subscribeToAuthState(callback: (user: User | null) => void): () => void {
  if (!auth) {
    callback(null);
    return () => undefined;
  }
  return onAuthStateChanged(auth, callback);
}

export async function signInAdminWithGoogle(): Promise<User> {
  if (!auth || !isFirebaseConfigured()) {
    throw new Error('Firebase authentication is not configured for this project.');
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const result = await signInWithPopup(auth, provider);
  return result.user;
}

export async function signOutAdmin(): Promise<void> {
  if (!auth) return;
  await signOut(auth);
}

export async function checkIsAuthorizedAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (user.email?.toLowerCase() === OWNER_ADMIN_EMAIL) {
    return true;
  }
  if (!db) return false;
  try {
    const adminSnap = await getDoc(doc(db, 'admins', user.uid));
    return adminSnap.exists();
  } catch {
    return false;
  }
}

export async function fetchWaitlistSignupsPage(
  cursor: QueryDocumentSnapshot<DocumentData> | null = null,
  pageSize: number = ADMIN_PAGE_SIZE
): Promise<FetchWaitlistPageResult> {
  if (!db || !isFirebaseConfigured()) {
    throw new Error('Firebase Firestore is not configured.');
  }

  const collectionPath = 'waitlist_signups';
  try {
    const constraints = cursor
      ? [orderBy('createdAt', 'desc'), startAfter(cursor), limit(pageSize + 1)]
      : [orderBy('createdAt', 'desc'), limit(pageSize + 1)];

    const snapshot = await getDocs(query(collection(db, collectionPath), ...constraints));
    const hasMore = snapshot.docs.length > pageSize;
    const pageDocs = hasMore ? snapshot.docs.slice(0, pageSize) : snapshot.docs;

    return {
      records: pageDocs.map(mapDocToWaitlistRecord),
      lastDoc: pageDocs.length > 0 ? pageDocs[pageDocs.length - 1] : null,
      hasMore,
    };
  } catch (error: unknown) {
    const errInfo = buildFirestoreErrorInfo(error, OperationType.LIST, collectionPath);
    console.error('Firestore Error:', JSON.stringify(errInfo));
    throw error;
  }
}

export async function deleteWaitlistSignup(recordId: string): Promise<void> {
  if (!db || !isFirebaseConfigured()) {
    throw new Error('Firebase Firestore is not configured.');
  }
  const docPath = `waitlist_signups/${recordId}`;
  try {
    await deleteDoc(doc(db, 'waitlist_signups', recordId));
  } catch (error: unknown) {
    const errInfo = buildFirestoreErrorInfo(error, OperationType.DELETE, docPath);
    console.error('Firestore Error:', JSON.stringify(errInfo));
    throw error;
  }
}
