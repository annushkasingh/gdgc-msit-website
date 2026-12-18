export type ThemeMode = 'light' | 'dark';

export type AcademicYear =
  | '1st Year'
  | '2nd Year'
  | '3rd Year'
  | '4th Year'
  | 'Alumni / Postgraduate';

export type MembershipStatus = 'pending' | 'active' | 'alumni';

export type EventCategory =
  | 'Workshops'
  | 'Study Jams'
  | 'Technical Sessions'
  | 'Hackathons'
  | 'Speaker Sessions'
  | 'Community Meetups';

export type EventStatus = 'upcoming' | 'past' | 'open';

export type TeamTier =
  | 'Organisers'
  | 'Domain'
  | 'Core Team'
  | 'Faculty & Mentors';

export type GoogleAccent = 'blue' | 'red' | 'yellow' | 'green';

export type ContactTopic =
  | 'General Inquiry'
  | 'Speaking / Mentorship'
  | 'Sponsorship & Collaboration'
  | 'Workshop Proposal'
  | 'Membership Support';

export type ContactStatus = 'new' | 'reviewed' | 'resolved';

export interface MemberProfile {
  uid: string;
  fullName: string;
  email: string;
  department: string;
  academicYear: AcademicYear;
  interests: string[];
  skills: string[];
  reasonForJoining: string;
  membershipStatus: MembershipStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AdminRecord {
  uid: string;
  email: string;
  role: 'admin' | 'super_admin';
  createdAt?: unknown;
}

export interface CommunityEvent {
  id: string;
  title: string;
  category: EventCategory;
  dateLabel: string;
  status: EventStatus;
  description: string;
  location: string;
  registrationUrl?: string;
  imageUrl?: string;
  isPlaceholderAsset: boolean;
  verifiedSourceNote?: string;
  orderIndex: number;
}

export interface CommunityProject {
  id: string;
  title: string;
  description: string;
  domain: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  isPlaceholder: boolean;
  featured: boolean;
  orderIndex: number;
}

export interface TeamMemberSlot {
  id: string;
  name: string;
  role: string;
  tier: TeamTier;
  domain: string;
  bio: string;
  imageUrl?: string;
  profileUrl?: string;
  isPlaceholder: boolean;
  orderIndex: number;
}

export interface AboutStatItem {
  id: string;
  value: string;
  label: string;
  accent: GoogleAccent;
}

export interface CollagePhotoSlot {
  id: string;
  label: string;
  caption: string;
  imageUrl?: string;
  gridClass: string;
  accent: GoogleAccent;
}

export interface CommunityMetric {
  id: string;
  label: string;
  value: string;
  unit: string;
  note: string;
  isPlaceholder: boolean;
  accentColor: GoogleAccent;
  orderIndex: number;
}

export interface ContactMessageRecord {
  id: string;
  senderName: string;
  senderEmail: string;
  topic: ContactTopic;
  message: string;
  status: ContactStatus;
  createdAt?: unknown;
}

export interface DomainArea {
  id: string;
  number: string;
  title: string;
  summary: string;
  focusAreas: string[];
  accent: GoogleAccent;
  iconKey: 'brain' | 'globe' | 'cloud' | 'smartphone' | 'layers' | 'git-branch';
  spanWide?: boolean;
}

export interface TestimonialPlaceholder {
  id: string;
  quote: string;
  attribution: string;
  context: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
