import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {
  WAITLIST_CONSTRAINTS,
  validateWaitlistPayloadForRules,
} from './src/utils/waitlistValidation';

const VALID_HASH = 'a'.repeat(64);
const SERVER_TIME_TOKEN = '__SERVER_TIMESTAMP__';

function makeValidPayload() {
  return {
    name: 'Areeba Khan',
    email: 'areeba@student.nust.edu.pk',
    university: 'National University of Sciences & Technology (NUST)',
    curiosity: 'AI agents and open-source tooling',
    emailHash: VALID_HASH,
    createdAt: SERVER_TIME_TOKEN,
  };
}

test('firestore.rules includes default-deny safety net, verified-admin checks, and write-once waitlist rules', () => {
  const rules = fs.readFileSync('firestore.rules', 'utf8');
  assert.match(rules, /rules_version\s*=\s*'2';/);
  assert.match(rules, /match \/\{document=\*\*\}\s*\{\s*allow read, write: if false;/);
  assert.match(rules, /request\.auth\.token\.email_verified == true/);
  assert.match(rules, /match \/admins\/\{adminUid\}/);
  assert.match(rules, /match \/waitlist_signups\/\{emailHash\}/);
  assert.match(rules, /allow get: if isValidEmailHash\(emailHash\) && isAdmin\(\);/);
  assert.match(rules, /allow list: if isAdmin\(\);/);
  assert.match(rules, /allow update: if false;/);
  assert.match(rules, /allow delete: if isValidEmailHash\(emailHash\) && isAdmin\(\);/);
  assert.match(rules, /data\.createdAt == request\.time/);
});

test('valid waitlist payload satisfies all blueprint & rule invariants', () => {
  const result = validateWaitlistPayloadForRules(makeValidPayload(), VALID_HASH);
  assert.equal(result.allowed, true);
});

test('Dirty Dozen #1: rejects shadow field injection', () => {
  const payload = { ...makeValidPayload(), isAdmin: true };
  assert.equal(validateWaitlistPayloadForRules(payload, VALID_HASH).allowed, false);
});

test('Dirty Dozen #2: rejects oversized name (> maxLength)', () => {
  const payload = { ...makeValidPayload(), name: 'A'.repeat(WAITLIST_CONSTRAINTS.name.maxLength + 1) };
  assert.equal(validateWaitlistPayloadForRules(payload, VALID_HASH).allowed, false);
});

test('Dirty Dozen #3: rejects invalid email format', () => {
  const payload = { ...makeValidPayload(), email: 'not-an-email' };
  assert.equal(validateWaitlistPayloadForRules(payload, VALID_HASH).allowed, false);
});

test('Dirty Dozen #4: rejects empty or too-short university', () => {
  const payload = { ...makeValidPayload(), university: 'U' };
  assert.equal(validateWaitlistPayloadForRules(payload, VALID_HASH).allowed, false);
});

test('Dirty Dozen #5: rejects oversized curiosity note (> maxLength)', () => {
  const payload = {
    ...makeValidPayload(),
    curiosity: 'x'.repeat(WAITLIST_CONSTRAINTS.curiosity.maxLength + 1),
  };
  assert.equal(validateWaitlistPayloadForRules(payload, VALID_HASH).allowed, false);
});

test('Dirty Dozen #6: rejects client-forged timestamp', () => {
  const payload = { ...makeValidPayload(), createdAt: '2026-01-01T00:00:00Z' };
  assert.equal(validateWaitlistPayloadForRules(payload, VALID_HASH).allowed, false);
});

test('Dirty Dozen #7: rejects mismatched document ID and emailHash', () => {
  const payload = makeValidPayload();
  assert.equal(validateWaitlistPayloadForRules(payload, 'b'.repeat(64)).allowed, false);
});

test('Dirty Dozen #8: rejects poisoned document ID', () => {
  const payload = { ...makeValidPayload(), emailHash: '../admin' };
  assert.equal(validateWaitlistPayloadForRules(payload, '../admin').allowed, false);
});

test('Dirty Dozen #9: rejects invalid field types', () => {
  const payload = { ...makeValidPayload(), university: 12345 as unknown as string };
  assert.equal(validateWaitlistPayloadForRules(payload, VALID_HASH).allowed, false);
});

test('Dirty Dozen #10-12: rules enforce immutable updates, verified admin email, and non-escalatable /admins collection', () => {
  const rules = fs.readFileSync('firestore.rules', 'utf8');
  assert.equal(rules.includes('allow update: if false;'), true);
  assert.equal(rules.includes('request.auth.token.email_verified == true'), true);
  assert.match(
    rules,
    /match \/admins\/\{adminUid\}[\s\S]*allow list: if false;[\s\S]*allow create: if false;[\s\S]*allow update: if false;[\s\S]*allow delete: if false;/
  );
});
