export interface WaitlistFormInput {
  name: string;
  email: string;
  university: string;
  curiosity: string;
}

export interface WaitlistFieldErrors {
  name?: string;
  email?: string;
  university?: string;
  curiosity?: string;
}

export interface WaitlistValidationResult {
  isValid: boolean;
  errors: WaitlistFieldErrors;
  sanitized: WaitlistFormInput;
}

/**
 * Synchronized verbatim with firebase-blueprint.json and firestore.rules.
 */
export const WAITLIST_CONSTRAINTS = {
  name: { minLength: 1, maxLength: 100 },
  email: {
    minLength: 5,
    maxLength: 254,
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  },
  university: { minLength: 2, maxLength: 150 },
  curiosity: { minLength: 0, maxLength: 500 },
  emailHash: {
    length: 64,
    pattern: /^[a-f0-9]{64}$/,
  },
} as const;

export function normalizeEmail(raw: string): string {
  return raw.trim().toLowerCase();
}

export function sanitizeWaitlistInput(input: WaitlistFormInput): WaitlistFormInput {
  return {
    name: input.name.trim(),
    email: normalizeEmail(input.email),
    university: input.university.trim(),
    curiosity: input.curiosity.trim(),
  };
}

export function validateWaitlistForm(input: WaitlistFormInput): WaitlistValidationResult {
  const sanitized = sanitizeWaitlistInput(input);
  const errors: WaitlistFieldErrors = {};

  if (sanitized.name.length < WAITLIST_CONSTRAINTS.name.minLength) {
    errors.name = 'Enter your name so we know who you are.';
  } else if (sanitized.name.length > WAITLIST_CONSTRAINTS.name.maxLength) {
    errors.name = `Keep your name under ${WAITLIST_CONSTRAINTS.name.maxLength} characters.`;
  }

  if (sanitized.email.length === 0) {
    errors.email = 'Enter your email address.';
  } else if (
    sanitized.email.length < WAITLIST_CONSTRAINTS.email.minLength ||
    sanitized.email.length > WAITLIST_CONSTRAINTS.email.maxLength ||
    !WAITLIST_CONSTRAINTS.email.pattern.test(sanitized.email)
  ) {
    errors.email = 'Enter a valid email address (for example, alex@university.edu).';
  }

  if (sanitized.university.length === 0) {
    errors.university = 'Enter your university or college.';
  } else if (sanitized.university.length < WAITLIST_CONSTRAINTS.university.minLength) {
    errors.university = 'Enter the full name or abbreviation of your university.';
  } else if (sanitized.university.length > WAITLIST_CONSTRAINTS.university.maxLength) {
    errors.university = `Keep your university name under ${WAITLIST_CONSTRAINTS.university.maxLength} characters.`;
  }

  if (sanitized.curiosity.length > WAITLIST_CONSTRAINTS.curiosity.maxLength) {
    errors.curiosity = `Keep this note under ${WAITLIST_CONSTRAINTS.curiosity.maxLength} characters.`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    sanitized,
  };
}

/**
 * Pure TypeScript SHA-256 fallback so deterministic hashing works in both
 * secure browser contexts, non-HTTPS local preview contexts, and Node tests.
 */
function sha256Fallback(message: string): string {
  const encoder = new TextEncoder();
  const data = encoder.encode(message);

  const K = new Uint32Array([
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ]);

  const H = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);

  const bitLen = data.length * 8;
  const paddedLen = Math.ceil((data.length + 9) / 64) * 64;
  const padded = new Uint8Array(paddedLen);
  padded.set(data);
  padded[data.length] = 0x80;

  const view = new DataView(padded.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let offset = 0; offset < paddedLen; offset += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let [a, b, c, d, e, f, g, h] = H;

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    H[0] = (H[0] + a) >>> 0;
    H[1] = (H[1] + b) >>> 0;
    H[2] = (H[2] + c) >>> 0;
    H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0;
    H[5] = (H[5] + f) >>> 0;
    H[6] = (H[6] + g) >>> 0;
    H[7] = (H[7] + h) >>> 0;
  }

  return Array.from(H)
    .map((word) => word.toString(16).padStart(8, '0'))
    .join('');
}

export async function hashEmail(email: string): Promise<string> {
  const normalized = normalizeEmail(email);
  if (typeof globalThis.crypto !== 'undefined' && globalThis.crypto.subtle) {
    try {
      const bytes = new TextEncoder().encode(normalized);
      const digest = await globalThis.crypto.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    } catch {
      return sha256Fallback(normalized);
    }
  }
  return sha256Fallback(normalized);
}

/**
 * Mirrors firestore.rules `isValidWaitlistSignup` for deterministic unit testing
 * of security invariants against adversarial payloads.
 */
export function validateWaitlistPayloadForRules(
  payload: Record<string, unknown>,
  docId: string
): { allowed: boolean; reason?: string } {
  if (!WAITLIST_CONSTRAINTS.emailHash.pattern.test(docId)) {
    return { allowed: false, reason: 'Invalid document ID hash' };
  }

  const requiredKeys = ['name', 'email', 'university', 'curiosity', 'emailHash', 'createdAt'];
  const keys = Object.keys(payload);
  if (keys.length !== requiredKeys.length || !requiredKeys.every((k) => keys.includes(k))) {
    return { allowed: false, reason: 'Unexpected or missing keys' };
  }

  const { name, email, university, curiosity, emailHash, createdAt } = payload;

  if (
    typeof name !== 'string' ||
    name.length < WAITLIST_CONSTRAINTS.name.minLength ||
    name.length > WAITLIST_CONSTRAINTS.name.maxLength
  ) {
    return { allowed: false, reason: 'Invalid name' };
  }

  if (
    typeof email !== 'string' ||
    email.length < WAITLIST_CONSTRAINTS.email.minLength ||
    email.length > WAITLIST_CONSTRAINTS.email.maxLength ||
    !WAITLIST_CONSTRAINTS.email.pattern.test(email)
  ) {
    return { allowed: false, reason: 'Invalid email' };
  }

  if (
    typeof university !== 'string' ||
    university.length < WAITLIST_CONSTRAINTS.university.minLength ||
    university.length > WAITLIST_CONSTRAINTS.university.maxLength
  ) {
    return { allowed: false, reason: 'Invalid university' };
  }

  if (
    typeof curiosity !== 'string' ||
    curiosity.length < WAITLIST_CONSTRAINTS.curiosity.minLength ||
    curiosity.length > WAITLIST_CONSTRAINTS.curiosity.maxLength
  ) {
    return { allowed: false, reason: 'Invalid curiosity note' };
  }

  if (
    typeof emailHash !== 'string' ||
    emailHash !== docId ||
    !WAITLIST_CONSTRAINTS.emailHash.pattern.test(emailHash)
  ) {
    return { allowed: false, reason: 'Mismatched or invalid emailHash' };
  }

  if (createdAt !== '__SERVER_TIMESTAMP__') {
    return { allowed: false, reason: 'Timestamp must equal request.time' };
  }

  return { allowed: true };
}
