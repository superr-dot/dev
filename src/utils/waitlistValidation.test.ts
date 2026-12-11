import test from 'node:test';
import assert from 'node:assert/strict';
import {
  hashEmail,
  normalizeEmail,
  validateWaitlistForm,
  WAITLIST_CONSTRAINTS,
} from './waitlistValidation';

test('normalizeEmail trims whitespace and lowercases email', () => {
  assert.equal(normalizeEmail('  Maya.Lin@Berkeley.EDU  '), 'maya.lin@berkeley.edu');
});

test('validateWaitlistForm accepts valid input with optional curiosity omitted', () => {
  const result = validateWaitlistForm({
    name: '  Jordan Patel ',
    email: 'Jordan.Patel@umich.edu ',
    university: ' University of Michigan ',
    curiosity: '',
  });
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
  assert.equal(result.sanitized.name, 'Jordan Patel');
  assert.equal(result.sanitized.email, 'jordan.patel@umich.edu');
  assert.equal(result.sanitized.university, 'University of Michigan');
  assert.equal(result.sanitized.curiosity, '');
});

test('validateWaitlistForm flags all missing required fields with clear messages', () => {
  const result = validateWaitlistForm({
    name: '   ',
    email: '',
    university: '',
    curiosity: '',
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.name);
  assert.ok(result.errors.email);
  assert.ok(result.errors.university);
  assert.equal(result.errors.curiosity, undefined);
});

test('validateWaitlistForm rejects malformed email addresses', () => {
  const badEmails = ['alex', 'alex@', 'alex@university', 'alex@university.c', 'alex smith@mit.edu'];
  for (const email of badEmails) {
    const result = validateWaitlistForm({
      name: 'Alex Rivera',
      email,
      university: 'MIT',
      curiosity: 'Robotics',
    });
    assert.equal(result.isValid, false, `Expected "${email}" to be rejected`);
    assert.ok(result.errors.email);
  }
});

test('validateWaitlistForm enforces maximum curiosity length', () => {
  const result = validateWaitlistForm({
    name: 'Sam Kim',
    email: 'sam@stanford.edu',
    university: 'Stanford University',
    curiosity: 'a'.repeat(WAITLIST_CONSTRAINTS.curiosity.maxLength + 1),
  });
  assert.equal(result.isValid, false);
  assert.ok(result.errors.curiosity);
});

test('hashEmail produces deterministic 64-character lowercase SHA-256 hex digest', async () => {
  const h1 = await hashEmail('Maya.Lin@Berkeley.EDU');
  const h2 = await hashEmail('  maya.lin@berkeley.edu ');
  const h3 = await hashEmail('different@berkeley.edu');

  assert.equal(h1, h2);
  assert.notEqual(h1, h3);
  assert.equal(h1.length, 64);
  assert.match(h1, /^[a-f0-9]{64}$/);
});
