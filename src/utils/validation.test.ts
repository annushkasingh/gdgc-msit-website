import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterMembers,
  paginateItems,
  parseCommaSeparatedTags,
  sanitizeMemberPayload,
  validateContactInput,
  validatePasswordStrength,
  validateRegistrationInput,
} from './validation';
import type { MemberProfile } from '../types';

test('validatePasswordStrength enforces length and character classes', () => {
  assert.equal(validatePasswordStrength('short1A').valid, false);
  assert.equal(validatePasswordStrength('lowercaseonly1').valid, false);
  assert.equal(validatePasswordStrength('NoNumbersHere').valid, false);
  assert.equal(validatePasswordStrength('ValidPass1').valid, true);
});

test('validateRegistrationInput rejects mismatched passwords and missing fields', () => {
  const bad = validateRegistrationInput({
    fullName: 'A',
    email: 'invalid-email',
    password: 'ValidPass1',
    confirmPassword: 'DifferentPass1',
    department: '',
    academicYear: 'Invalid Year',
    reasonForJoining: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.confirmPassword);
  assert.ok(bad.errors.department);
  assert.ok(bad.errors.academicYear);

  const good = validateRegistrationInput({
    fullName: 'Aarav Sharma',
    email: 'aarav@example.com',
    password: 'ValidPass1',
    confirmPassword: 'ValidPass1',
    department: 'Computer Science & Engineering (CSE)',
    academicYear: '2nd Year',
    reasonForJoining: 'To collaborate on open source and cloud study jams.',
  });
  assert.equal(good.valid, true);
});

test('parseCommaSeparatedTags deduplicates and respects maxItems', () => {
  const tags = parseCommaSeparatedTags('React, TypeScript, react, Firebase, Cloud, Go, Flutter', 4);
  assert.deepEqual(tags, ['React', 'TypeScript', 'react', 'Firebase']);
});

test('sanitizeMemberPayload enforces blueprint string and array bounds', () => {
  const sanitized = sanitizeMemberPayload({
    fullName: '  Diya Verma  ',
    department: 'IT',
    academicYear: '3rd Year',
    interests: Array.from({ length: 20 }, (_, i) => `Interest ${i}`),
    skills: Array.from({ length: 20 }, (_, i) => `Skill ${i}`),
    reasonForJoining: 'x'.repeat(700),
  });
  assert.equal(sanitized.fullName, 'Diya Verma');
  assert.equal(sanitized.interests.length, 12);
  assert.equal(sanitized.skills.length, 15);
  assert.equal(sanitized.reasonForJoining.length, 600);
});

test('validateContactInput validates sender email and message length', () => {
  const invalid = validateContactInput({
    senderName: 'Riya',
    senderEmail: 'bad',
    topic: 'General Inquiry',
    message: 'Too short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.senderEmail);
  assert.ok(invalid.errors.message);

  const valid = validateContactInput({
    senderName: 'Riya',
    senderEmail: 'riya@example.com',
    topic: 'Workshop Proposal',
    message: 'We would love to collaborate on an upcoming cloud workshop at MSIT.',
  });
  assert.equal(valid.valid, true);
});

test('filterMembers and paginateItems filter accurately across criteria', () => {
  const sample: MemberProfile[] = [
    {
      uid: 'u1',
      fullName: 'Kabir Mehta',
      email: 'kabir@example.com',
      department: 'Computer Science & Engineering (CSE)',
      academicYear: '3rd Year',
      interests: ['AI & Machine Learning'],
      skills: ['Python', 'TensorFlow'],
      reasonForJoining: 'Learn ML',
      membershipStatus: 'active',
    },
    {
      uid: 'u2',
      fullName: 'Ananya Gupta',
      email: 'ananya@example.com',
      department: 'Information Technology (IT)',
      academicYear: '2nd Year',
      interests: ['Web Development'],
      skills: ['React', 'TypeScript'],
      reasonForJoining: 'Build web apps',
      membershipStatus: 'pending',
    },
  ];

  const byYear = filterMembers(sample, {
    searchQuery: '',
    academicYear: '2nd Year',
    department: 'all',
    status: 'all',
  });
  assert.equal(byYear.length, 1);
  assert.equal(byYear[0].uid, 'u2');

  const bySearch = filterMembers(sample, {
    searchQuery: 'tensorflow',
    academicYear: 'all',
    department: 'all',
    status: 'all',
  });
  assert.equal(bySearch.length, 1);
  assert.equal(bySearch[0].uid, 'u1');

  const paged = paginateItems(sample, 2, 1);
  assert.equal(paged.totalPages, 2);
  assert.equal(paged.currentPage, 2);
  assert.equal(paged.slice[0].uid, 'u2');
});
