export const MEMBERSHIP_TIERS = {
  PREMIUM: {
    id: 'premium',
    name: 'Premium',
    price: '₹1.5L',
    color: '#4A90E2',
    features: [
      'App Access',
      'Deal Room',
      '4 Introductions/month',
      '2 Expert Calls/month',
      'Board Meetings',
      'Verified Badge',
    ],
  },
  ROYAL: {
    id: 'royal',
    name: 'Royal',
    price: '₹4.5L',
    color: '#D4AF37',
    features: [
      'Everything in Premium',
      'Priority Visibility',
      'Unlimited Board Meetings',
      '8 Expert Calls/month',
      'Annual Private Dinner',
      'Elite Badge',
    ],
  },
  CHAIRMAN: {
    id: 'chairman',
    name: "Chairman's Circle",
    price: 'Invite Only',
    color: '#FFD700',
    features: [
      'Concierge Service',
      'Dedicated Relationship Manager',
      '1-on-1 Growth Strategy',
      'Priority Deals',
      'VIP Summit Access',
      'Chairman Badge',
    ],
  },
};

export const DEAL_TYPES = [
  { id: 'fundraising', label: 'Fundraising', icon: 'trending-up' },
  { id: 'equity', label: 'Equity Sale', icon: 'swap-horizontal' },
  { id: 'jv', label: 'Joint Venture', icon: 'people' },
  { id: 'franchise', label: 'Franchise Expansion', icon: 'business' },
  { id: 'distribution', label: 'Distributor Sourcing', icon: 'globe' },
  { id: 'procurement', label: 'Bulk Procurement', icon: 'cart' },
  { id: 'trade', label: 'International Trade', icon: 'airplane' },
];

export const MEETING_TYPES = [
  {
    id: 'roundtable',
    name: 'Roundtable',
    description: 'Intimate discussion with 10 select founders',
    capacity: 10,
    icon: 'people-circle',
  },
  {
    id: 'hotseat',
    name: 'Growth Hotseat',
    description: 'One founder presents, group solves',
    capacity: 15,
    icon: 'flame',
  },
  {
    id: 'investor',
    name: 'Investor Room',
    description: 'Pitch to real HNIs live',
    capacity: 20,
    icon: 'briefcase',
  },
];

export const EXPERT_CATEGORIES = [
  { id: 'ca', name: 'Chartered Accountants', icon: 'calculator' },
  { id: 'legal', name: 'Legal Advisors', icon: 'document-text' },
  { id: 'vc', name: 'VCs & Angels', icon: 'cash' },
  { id: 'trade', name: 'International Trade', icon: 'globe' },
  { id: 'branding', name: 'Branding Experts', icon: 'color-palette' },
  { id: 'tech', name: 'Tech Advisors', icon: 'laptop' },
];

