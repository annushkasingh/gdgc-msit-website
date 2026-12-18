import type { AcademicYear, ContactTopic, MemberProfile } from '../types';

export const ACADEMIC_YEARS: AcademicYear[] = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
  'Alumni / Postgraduate',
];

export const DEPARTMENTS: string[] = [
  'Computer Science & Engineering (CSE)',
  'Information Technology (IT)',
  'Electronics & Communication Engineering (ECE)',
  'Electrical & Electronics Engineering (EEE)',
  'Artificial Intelligence & Data Science',
  'Other / Interdepartmental',
];

export const LEARNING_INTERESTS: string[] = [
  'AI & Machine Learning',
  'Web Development',
  'Cloud & Google Technologies',
  'App Development',
  'UI/UX & Product Design',
  'Open Source & Tooling',
];

export const CONTACT_TOPICS: ContactTopic[] = [
  'General Inquiry',
  'Speaking / Mentorship',
  'Sponsorship & Collaboration',
  'Workshop Proposal',
  'Membership Support',
];

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

export function validatePasswordStrength(password: string): {
  valid: boolean;
  message?: string;
} {
  if (password.length < 8) {
    return { valid: false, message: 'Password must be at least 8 characters long.' };
  }
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
    return {
      valid: false,
      message: 'Include at least one uppercase letter, one lowercase letter, and one number.',
    };
  }
  return { valid: true };
}

export function parseCommaSeparatedTags(raw: string, maxItems: number, maxLen = 40): string[] {
  const parts = raw
    .split(',')
    .map((item) => item.trim().slice(0, maxLen))
    .filter((item) => item.length > 0);
  const unique = Array.from(new Set(parts));
  return unique.slice(0, maxItems);
}

export function validateRegistrationInput(input: {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  department: string;
  academicYear: string;
  reasonForJoining: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  const trimmedName = input.fullName.trim();
  if (trimmedName.length < 2 || trimmedName.length > 100) {
    errors.fullName = 'Please enter your full name (2 to 100 characters).';
  }

  if (!isValidEmail(input.email) || input.email.trim().length > 140) {
    errors.email = 'Please enter a valid email address.';
  }

  const pwdCheck = validatePasswordStrength(input.password);
  if (!pwdCheck.valid && pwdCheck.message) {
    errors.password = pwdCheck.message;
  }

  if (input.password !== input.confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!input.department.trim() || input.department.trim().length < 2) {
    errors.department = 'Please select or enter your department or course.';
  }

  if (!ACADEMIC_YEARS.includes(input.academicYear as AcademicYear)) {
    errors.academicYear = 'Please select your current academic year.';
  }

  if (input.reasonForJoining.trim().length > 600) {
    errors.reasonForJoining = 'Reason for joining must be 600 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateProfileUpdateInput(input: {
  fullName: string;
  department: string;
  academicYear: string;
  reasonForJoining: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.fullName.trim().length < 2 || input.fullName.trim().length > 100) {
    errors.fullName = 'Full name must be between 2 and 100 characters.';
  }

  if (input.department.trim().length < 2 || input.department.trim().length > 80) {
    errors.department = 'Please provide a valid department (2 to 80 characters).';
  }

  if (!ACADEMIC_YEARS.includes(input.academicYear as AcademicYear)) {
    errors.academicYear = 'Please choose a valid academic year.';
  }

  if (input.reasonForJoining.trim().length > 600) {
    errors.reasonForJoining = 'Bio / motivation must be 600 characters or fewer.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactInput(input: {
  senderName: string;
  senderEmail: string;
  topic: string;
  message: string;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.senderName.trim().length < 2 || input.senderName.trim().length > 100) {
    errors.senderName = 'Please enter your name (2 to 100 characters).';
  }

  if (!isValidEmail(input.senderEmail) || input.senderEmail.trim().length > 140) {
    errors.senderEmail = 'Please enter a valid email address.';
  }

  if (!CONTACT_TOPICS.includes(input.topic as ContactTopic)) {
    errors.topic = 'Please choose an inquiry topic.';
  }

  const trimmedMessage = input.message.trim();
  if (trimmedMessage.length < 10 || trimmedMessage.length > 1500) {
    errors.message = 'Message must be between 10 and 1500 characters.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function sanitizeMemberPayload(input: {
  fullName: string;
  department: string;
  academicYear: AcademicYear;
  interests: string[];
  skills: string[];
  reasonForJoining: string;
}) {
  return {
    fullName: input.fullName.trim().slice(0, 100),
    department: input.department.trim().slice(0, 80),
    academicYear: input.academicYear,
    interests: input.interests
      .map((v) => v.trim().slice(0, 60))
      .filter(Boolean)
      .slice(0, 12),
    skills: input.skills
      .map((v) => v.trim().slice(0, 60))
      .filter(Boolean)
      .slice(0, 15),
    reasonForJoining: input.reasonForJoining.trim().slice(0, 600),
  };
}

export interface MemberFilterCriteria {
  searchQuery: string;
  academicYear: string;
  department: string;
  status: string;
}

export function filterMembers(
  members: MemberProfile[],
  criteria: MemberFilterCriteria
): MemberProfile[] {
  const q = criteria.searchQuery.trim().toLowerCase();

  return members.filter((m) => {
    if (criteria.academicYear !== 'all' && m.academicYear !== criteria.academicYear) {
      return false;
    }
    if (criteria.department !== 'all' && m.department !== criteria.department) {
      return false;
    }
    if (criteria.status !== 'all' && m.membershipStatus !== criteria.status) {
      return false;
    }
    if (q.length > 0) {
      const haystack = `${m.fullName} ${m.email} ${m.department} ${m.skills.join(' ')}`.toLowerCase();
      if (!haystack.includes(q)) {
        return false;
      }
    }
    return true;
  });
}

export function paginateItems<T>(
  items: T[],
  page: number,
  pageSize: number
): {
  slice: T[];
  totalPages: number;
  currentPage: number;
} {
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * pageSize;
  return {
    slice: items.slice(start, start + pageSize),
    totalPages,
    currentPage,
  };
}
