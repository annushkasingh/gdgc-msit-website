
import about1 from '../assets/images/community/about1.jpg';
import about5 from '../assets/images/community/about5.jpg';
import about6 from '../assets/images/community/about6.jpg';
import about7 from '../assets/images/community/about7.jpg';
import about8 from '../assets/images/community/about8.jpg';
import about9 from '../assets/images/community/about9.jpg';

import event1 from '../assets/images/event/event1.jpg';
import event2 from '../assets/images/event/event2.jpg';
import event3 from '../assets/images/event/event3.jpg';
import event4 from '../assets/images/event/event4.jpg';

import type {
  AboutStatItem,
  CollagePhotoSlot,
  CommunityEvent,
  CommunityMetric,
  CommunityProject,
  DomainArea,
  FaqItem,
  TeamMemberSlot,
  TestimonialPlaceholder,
} from '../types';

// Editable chapter statistics displayed at the top of the About section (PG2).
export const ABOUT_STATS: AboutStatItem[] = [
  {
    id: 'stat-members',
    value: '1000+',
    label: 'Community Members',
    accent: 'blue',
  },
  {
    id: 'stat-events',
    value: '20+',
    label: 'Events Conducted',
    accent: 'red',
  },
  {
    id: 'stat-team',
    value: '30+',
    label: 'Team Members',
    accent: 'green',
  },
];

// Editable asymmetric Bento-grid collage slots inside the About section (PG2).
// Replace any `imageUrl` with your own chapter photograph import or URL anytime.

export const COMMUNITY_COLLAGE_SLOTS: CollagePhotoSlot[] = [
  {
    id: 'collage-01',
    label: 'Life at GDGC',
    caption: 'Moments that bring our community together.',
    imageUrl: about1,
    gridClass: 'col-span-2 md:col-span-5 md:row-span-2',
    accent: 'blue',
  },
  {
    id: 'collage-02',
    label: 'Learning Together',
    caption: 'Sharing knowledge and growing together.',
    imageUrl: about5,
    gridClass: 'col-span-1 md:col-span-4 md:row-span-1',
    accent: 'red',
  },
  {
    id: 'collage-03',
    label: 'Our Community',
    caption: 'Different people, one shared passion.',
    imageUrl: about6,
    gridClass: 'col-span-1 md:col-span-3 md:row-span-1',
    accent: 'yellow',
  },
  {
    id: 'collage-04',
    label: 'Campus Moments',
    caption: 'Making memories beyond the classroom.',
    imageUrl: about7,
    gridClass: 'col-span-2 md:col-span-7 md:row-span-1',
    accent: 'green',
  },
  {
    id: 'collage-05',
    label: 'Together We Build',
    caption: 'A community driven by curiosity and creativity.',
    imageUrl: about8,
    gridClass: 'col-span-2 md:col-span-7 md:row-span-1',
    accent: 'blue',
  },
  {
    id: 'collage-06',
    label: 'The GDGC Experience',
    caption: 'People, ideas and unforgettable experiences.',
    imageUrl: about9,
    gridClass: 'col-span-2 md:col-span-5 md:row-span-1',
    accent: 'red',
  },
];


// Four editable placeholder events for the historical vertical timeline (PG3).
// Do not invent actual GDGC MSIT event names, dates, or descriptions.

export const INITIAL_EVENTS_DATA: CommunityEvent[] = [
  {
    id: 'timeline-event-04',
    title: 'Cloudverse26',
    category: 'Hackathons',
    dateLabel: '1st Nov, 2026',
    status: 'past',
    description: 'A hands-on cloud workshop to explore cloud computing, learn cloud-native technologies and discover how to build and deploy modern applications.',
    location: 'MSIT Campus, Kolkata',
    imageUrl: event4,
    isPlaceholderAsset: false,
    verifiedSourceNote: '',
    orderIndex: 1,
  },
  {
    id: 'timeline-event-03',
    title: 'Learn with Communities',
    category: 'Technical Sessions',
    dateLabel: '31st Oct, 2026',
    status: 'upcoming',
    description: 'With Learn with Communities by GDG on Campus MSIT , you can explore Google Cloud, earn skill badges, build your profile, and unlock exclusive goodies along the way!',
    location: 'MSIT Campus, Kolkata',
    imageUrl: event3,
    isPlaceholderAsset: false,
    verifiedSourceNote: '',
    orderIndex: 2,
  },
  {
    id: 'timeline-event-02',
    title: 'Winter Solstice Hackathon',
    category: 'Hackathons',
    dateLabel: '30th Jan, 2026',
    status: 'open',
    description: 'We are excited to kick off 2026 with a special winter collaboration GDGC MSIT has joined forces with Hackerspace - Coding Community of MSIT, CYBER SOCIETY, and NeXgen - Data Science and AIML Community to bring you the Winter Solstice Hackathon.',
    location: 'MSIT Campus, Kolkata',
    imageUrl: event2,
    isPlaceholderAsset: false,
    verifiedSourceNote: '',
    orderIndex: 3,
  },
  {
    id: 'timeline-event-01',
    title: 'Global GenAI Hackathon',
    category: 'Workshops',
    dateLabel: '27th Dec, 2025',
    status: 'upcoming',
    description: 'Join us at the Meghnad Saha Institute of Technology (MSIT) campus for a 12-hour building marathon organized by ML Kolkata in collaboration with Weights & Biases and Google for Developers.',
    location: 'MSIT Campus, Kolkata',
    imageUrl: event1,
    isPlaceholderAsset: false,
    verifiedSourceNote: '',
    orderIndex: 4,
  },
];


// Exact 4 FAQs requested for PG4 Accordion (one expanded at a time).
export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is GDGC?',
    answer:
      'GDGC stands for Google Developer Group on Campus. It is a university-based community group for students who are interested in Google developer technologies. GDGCs are powered by Google Developers and are intended to help students learn and grow as developers.',
  },
  {
    id: 'faq-2',
    question: 'What does GDGC do?',
    answer:
      'GDGC helps solve the problems faced by people in everyday lives through the aid of technology. We make innovative software solutions to these issues and also help in upskilling the developer community in colleges through sessions and workshops.',
  },
  {
    id: 'faq-3',
    question: 'Who can be a member of GDGC MSIT?',
    answer:
      'GDGC members are usually second-year and third-year students of the college. The second years comprise the junior team, and third-year members comprise the core team of GDGC.',
  },
  {
    id: 'faq-4',
    question: 'What are the perks of being in GDGC?',
    answer:
      'As a GDGC member, you join a prestigious global developer community, work on projects that address real-world issues, and continuously enhance your skills with the support of a motivated peer group.',
  },
];

// Placeholder team cards for the separate Teams page (/teams), organized across Core Team and Junior Team.
// Replace names, roles, imageUrl, and profileUrl with actual MSIT Kolkata members later.

export const INITIAL_TEAM_DATA: TeamMemberSlot[] = [
  // ORGANISERS
  {
    id: 'organiser-01',
    name: 'Raunak Das',
    role: 'Organiser',
    tier: 'Organisers',
    domain: 'Leadership',
    bio: '',
    imageUrl: '',
    profileUrl: '',
    isPlaceholder: false,
    orderIndex: 1,
  },
  {
    id: 'organiser-02',
    name: 'Anushka Pain',
    role: 'Organiser',
    tier: 'Organisers',
    domain: 'Leadership',
    bio: '',
    imageUrl: '',
    profileUrl: '',
    isPlaceholder: false,
    orderIndex: 2,
  },
  {
    id: 'organiser-03',
    name: 'Saikat Kumar Sardar',
    role: 'Organiser',
    tier: 'Organisers',
    domain: 'Leadership',
    bio: '',
    imageUrl: '',
    profileUrl: '',
    isPlaceholder: false,
    orderIndex: 3,
  },

  // AI / ML
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `aiml-${i + 1}`,
    name: `Member 0${i + 1}`,
    role: 'AI/ML',
    tier: 'Domain' as const,
    domain: 'AI/ML',
    bio: '',
    imageUrl: '',
    profileUrl: '',
    isPlaceholder: true,
    orderIndex: 4 + i,
  })),

  // UI / UX
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `uiux-${i + 1}`,
    name: `Member 0${i + 1}`,
    role: 'UI/UX',
    tier: 'Domain' as const,
    domain: 'UI/UX',
    bio: '',
    imageUrl: '',
    profileUrl: '',
    isPlaceholder: true,
    orderIndex: 8 + i,
  })),

  // CLOUD
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `cloud-${i + 1}`,
    name: `Member 0${i + 1}`,
    role: 'Cloud',
    tier: 'Domain' as const,
    domain: 'Cloud',
    bio: '',
    imageUrl: '',
    profileUrl: '',
    isPlaceholder: true,
    orderIndex: 12 + i,
  })),

  // WEB & APP
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `webapp-${i + 1}`,
    name: `Member 0${i + 1}`,
    role: 'Web & App',
    tier: 'Domain' as const,
    domain: 'Web & App',
    bio: '',
    imageUrl: '',
    profileUrl: '',
    isPlaceholder: true,
    orderIndex: 16 + i,
  })),

  // MANAGEMENT
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `management-${i + 1}`,
    name: `Member 0${i + 1}`,
    role: 'Management',
    tier: 'Domain' as const,
    domain: 'Management',
    bio: '',
    imageUrl: '',
    profileUrl: '',
    isPlaceholder: true,
    orderIndex: 20 + i,
  })),

  // CREATIVE MEDIA & PR
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `creative-${i + 1}`,
    name: `Member 0${i + 1}`,
    role: 'Creative Media & PR',
    tier: 'Domain' as const,
    domain: 'Creative Media & PR',
    bio: '',
    imageUrl: '',
    profileUrl: '',
    isPlaceholder: true,
    orderIndex: 24 + i,
  })),

  // COMPETITIVE PROGRAMMING
  ...Array.from({ length: 4 }, (_, i) => ({
    id: `cp-${i + 1}`,
    name: `Member 0${i + 1}`,
    role: 'Competitive Programming',
    tier: 'Domain' as const,
    domain: 'Competitive Programming',
    bio: '',
    imageUrl: '',
    profileUrl: '',
    isPlaceholder: true,
    orderIndex: 28 + i,
  })),
];

// Editable metrics synced with the Admin Console CMS.
export const INITIAL_METRICS_DATA: CommunityMetric[] = [
  {
    id: 'metric-members',
    label: 'Community Members',
    value: '1000+',
    unit: 'Members',
    note: 'Chapter community members at MSIT Kolkata.',
    isPlaceholder: false,
    accentColor: 'blue',
    orderIndex: 1,
  },
  {
    id: 'metric-events',
    label: 'Events Conducted',
    value: '20+',
    unit: 'Events',
    note: 'Sessions, study jams, workshops, and meetups.',
    isPlaceholder: false,
    accentColor: 'red',
    orderIndex: 2,
  },
  {
    id: 'metric-team',
    label: 'Team Members',
    value: '30+',
    unit: 'Organizers',
    note: 'Core and junior student team organizers.',
    isPlaceholder: false,
    accentColor: 'green',
    orderIndex: 3,
  },
];

// Preserved exports for CMS seed / secondary compatibility
export const DOMAINS_DATA: DomainArea[] = [];

export const INITIAL_PROJECTS_DATA: CommunityProject[] = [
  {
    id: 'project-slot-01',
    title: 'Community Project Slot 01 (Editable Placeholder)',
    description:
      'Reserved showcase slot for a verified GDGC MSIT Kolkata student build. Update from the Admin Dashboard or src/data/communityData.ts.',
    domain: 'Web & Google Cloud',
    tags: ['React', 'Firebase'],
    githubUrl: '',
    demoUrl: '',
    isPlaceholder: true,
    featured: true,
    orderIndex: 1,
  },
];

export const TESTIMONIALS_DATA: TestimonialPlaceholder[] = [];
