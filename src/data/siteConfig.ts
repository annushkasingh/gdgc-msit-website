import communityMeetupImg from '../assets/images/community/about11.jpg';

// Central configurable site links and contact details for GDGC MSIT.
// Replace placeholder URLs with verified chapter handles as needed.

export interface SocialLinkItem {
  id: 'facebook' | 'instagram' | 'x' | 'linkedin';
  label: string;
  handle: string;
  url: string;
  isConfigured: boolean;
}

export const SITE_CONFIG = {
  chapterName: 'GDGC MSIT',
  fullTitle: 'Google Developer Groups on Campus — MSIT Kolkata',
  institutionName: 'Meghnad Saha Institute of Technology',
  locationLabel: 'Kolkata, West Bengal, India',
  referenceCommunityUrl: 'https://gdg.community.dev/',
  contactEmail: 'contact@gdgcmsit.placeholder.org',
  isContactEmailPlaceholder: true,
  // Editable community photograph displayed below About statistics (replace with official MSIT photo anytime)
  aboutBannerPhotoUrl: communityMeetupImg,
  // Official GDGC MSIT graphic referenced in About -> GDGC MSIT
  aboutGdgcMsitGraphicUrl: 'https://gdgcmsit.netlify.app/image/Frame%206.png',
};

// Clearly marked placeholder URLs — replace with official GDGC MSIT Kolkata social URLs.
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'GDGC MSIT Official Facebook (Placeholder URL)',
    url: 'https://www.facebook.com/GDSCMSITKol',
    isConfigured: false,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: 'GDGC MSIT Official Instagram (Placeholder URL)',
    url: 'https://www.instagram.com/gdgc_msit/',
    isConfigured: false,
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    handle: 'GDGC MSIT Official X (Placeholder URL)',
    url: 'https://x.com/gdg_msit',
    isConfigured: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'GDGC MSIT Official LinkedIn (Placeholder URL)',
    url: 'https://www.linkedin.com/company/google-developer-group-on-campus-msit/posts/?feedView=all',
    isConfigured: false,
  },
];
