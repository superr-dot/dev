# Dev Orbit Firestore Security Specification

## 1. Data Invariants
1. **Write-Once Public Dropbox**: Public prospective undergraduate students may create a single waitlist document in `/waitlist_signups/{emailHash}` without needing an account.
2. **Strict PII Isolation**: No client (authenticated or unauthenticated) may `get`, `list`, `update`, or `delete` documents in `/waitlist_signups`. Student emails, names, and universities are strictly write-only from the client SDK.
3. **Deterministic Uniqueness (Duplicate Prevention)**: The document ID `{emailHash}` must be a 64-character lowercase hexadecimal SHA-256 string matching `incoming().emailHash`. Because `allow update: if false;`, a second submission for the same normalized email fails atomically on the server.
4. **Strict Volumetric & Type Boundaries**: Every string is bounded (`name`: 1–100, `email`: 5–254 matching email pattern, `university`: 2–150, `curiosity`: 0–500, `emailHash`: 64 hex chars). No shadow/extra fields are allowed (`hasAll` + `hasOnly`).
5. **Temporal Integrity**: `createdAt` must strictly equal `request.time` (server timestamp).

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
10. **Duplicate Overwrite (Update Attempt)**: Attempting to overwrite an existing `/waitlist_signups/{emailHash}` document.
11. **PII Read Attempt (`get`)**: Attempting to read `/waitlist_signups/{emailHash}` directly.
12. **PII Scrape Attempt (`list`)**: Attempting to list `/waitlist_signups` or write to an unknown collection `/secret_notes/1`.
