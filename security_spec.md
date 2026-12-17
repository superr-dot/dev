# Dev Orbit Firestore Security Specification

## 1. Data Invariants
1. **Write-Once Public Dropbox**: Public prospective university and entrance students may create a single waitlist document in `/waitlist_signups/{emailHash}` without needing an account.
2. **Strict Admin-Only PII Access**: Only verified Dev Orbit administrators (`request.auth != null && request.auth.token.email_verified == true`, matching the bootstrapped owner email `drjcracker@gmail.com` or an existing `/admins/{uid}` document) may `get`, `list`, or `delete` documents in `/waitlist_signups`. Unauthenticated visitors and non-admin authenticated users are strictly denied all read/list/delete access.
3. **Deterministic Uniqueness (Duplicate Prevention)**: The document ID `{emailHash}` must be a 64-character lowercase hexadecimal SHA-256 string matching `incoming().emailHash`. Because `allow update: if false;`, a second submission for the same normalized email fails atomically on the server.
4. **Strict Volumetric & Type Boundaries**: Every string is bounded (`name`: 1–100, `email`: 5–254 matching email pattern, `university`: 2–150, `curiosity`: 0–500, `emailHash`: 64 hex chars). No shadow/extra fields are allowed (`hasAll` + `hasOnly`).
5. **Temporal Integrity**: `createdAt` must strictly equal `request.time` (server timestamp).
6. **Non-Escalatable Admin Allowlist**: `/admins/{adminUid}` is strictly immutable from client SDKs (`allow create, update, delete, list: if false;`). Users cannot self-assign admin roles.

## 2. The "Dirty Dozen" Adversarial Payloads (All Must Return PERMISSION_DENIED)
1. **Shadow Field Injection**: Valid signup + extra field `isAdmin: true`.
2. **Oversized Name (Denial of Wallet)**: `name` with 101+ characters.
3. **Invalid Email Format**: `email: "not-an-email"`.
4. **Empty University**: `university: ""` (under minLength 2).
5. **Oversized Curiosity Note**: `curiosity` with 501+ characters.
6. **Client-Forged Timestamp**: `createdAt` set to a past or future client `Timestamp` instead of `request.time`.
7. **Mismatched Document ID / Email Hash**: Document ID `{emailHash}` does not match `incoming().emailHash`.
8. **ID Poisoning**: Document ID containing invalid characters or length > 64 (e.g., `../admin` or 1KB string).
9. **Wrong Field Type**: `university: 12345` or `curiosity: ["list"]`.
10. **Duplicate Overwrite (Update Attempt)**: Attempting to overwrite an existing `/waitlist_signups/{emailHash}` document (even as admin).
11. **Email Spoofing / Unverified Token Attack**: Calling `get` or `list` on `/waitlist_signups` with `email == 'drjcracker@gmail.com'` when `email_verified == false`, or as any non-admin signed-in user.
12. **Privilege Escalation Attack**: Attempting to create `/admins/{uid}` from the client SDK to grant oneself admin access, or writing to an unknown collection `/secret_notes/1`.
