import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import {
  buildFirestoreErrorInfo,
  db,
  isFirebaseConfigured,
  OperationType,
} from './firebase';
import {
  hashEmail,
  validateWaitlistForm,
  type WaitlistFieldErrors,
  type WaitlistFormInput,
} from '../utils/waitlistValidation';

const SUBMITTED_HASHES_KEY = 'dev_orbit_waitlist_hashes_v1';

export type WaitlistSubmissionResult =
  | {
      status: 'saved';
      name: string;
      email: string;
      university: string;
    }
  | {
      status: 'duplicate';
      email: string;
      message: string;
    }
  | {
      status: 'validation_error';
      errors: WaitlistFieldErrors;
    }
  | {
      status: 'unconfigured';
      message: string;
    }
  | {
      status: 'error';
      message: string;
    };

function readLocalHashes(): Set<string> {
  try {
    const raw = window.localStorage.getItem(SUBMITTED_HASHES_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return new Set(parsed.filter((item): item is string => typeof item === 'string'));
    }
    return new Set();
  } catch {
    return new Set();
  }
}

function rememberLocalHash(emailHash: string): void {
  try {
    const hashes = readLocalHashes();
    hashes.add(emailHash);
    window.localStorage.setItem(SUBMITTED_HASHES_KEY, JSON.stringify(Array.from(hashes)));
  } catch {
    // Storage unavailable (e.g. strict privacy mode); server-side rule check still protects against duplicates.
  }
}

export function hasLocalWaitlistSubmission(): boolean {
  return readLocalHashes().size > 0;
}

export async function submitWaitlistEntry(
  input: WaitlistFormInput
): Promise<WaitlistSubmissionResult> {
  const validation = validateWaitlistForm(input);
  if (!validation.isValid) {
    return {
      status: 'validation_error',
      errors: validation.errors,
    };
  }

  if (!isFirebaseConfigured() || !db) {
    return {
      status: 'unconfigured',
      message:
        'Waitlist storage is not connected right now, so your signup was not saved. Please check back soon once the database connection is active.',
    };
  }

  const { name, email, university, curiosity } = validation.sanitized;
  const emailHash = await hashEmail(email);

  // Fast client-side check to avoid unnecessary Firestore writes for repeat submissions in this browser.
  if (readLocalHashes().has(emailHash)) {
    return {
      status: 'duplicate',
      email,
      message: `${email} is already on the Dev Orbit waitlist.`,
    };
  }

  const collectionPath = 'waitlist_signups';
  const docPath = `${collectionPath}/${emailHash}`;

  try {
    await setDoc(doc(db, collectionPath, emailHash), {
      name,
      email,
      university,
      curiosity,
      emailHash,
      createdAt: serverTimestamp(),
    });

    rememberLocalHash(emailHash);

    return {
      status: 'saved',
      name,
      email,
      university,
    };
  } catch (error: unknown) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code)
        : '';
    const message = error instanceof Error ? error.message : String(error);

    // Because waitlist_signups allows create on a valid new emailHash and denies update,
    // a permission-denied response for a client-validated payload indicates an existing signup for this email.
    if (code === 'permission-denied' || message.includes('Missing or insufficient permissions')) {
      const errInfo = buildFirestoreErrorInfo(error, OperationType.CREATE, docPath);
      console.info('Waitlist duplicate or write restriction encountered:', JSON.stringify(errInfo));
      rememberLocalHash(emailHash);
      return {
        status: 'duplicate',
        email,
        message: `${email} is already on the Dev Orbit waitlist.`,
      };
    }

    if (code === 'resource-exhausted' || message.toLowerCase().includes('quota')) {
      return {
        status: 'error',
        message:
          'We hit a temporary waitlist capacity limit and could not save your signup. Please try again later.',
      };
    }

    if (code === 'unavailable' || message.toLowerCase().includes('offline')) {
      return {
        status: 'error',
        message:
          'We could not reach the waitlist database. Check your internet connection and try submitting again.',
      };
    }

    return {
      status: 'error',
      message: 'Something went wrong while saving your signup. Please try again in a moment.',
    };
  }
}
