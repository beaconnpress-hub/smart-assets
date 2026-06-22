export interface AssetListing {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: 'Automotive' | 'Real Estate';
  location: string;
  price: string;
  type: string;
  image: string;
  tags: string[];
  featured: boolean;
  cta: string;
  body: string[];
  highlights: string[];
}

export interface ContentStory {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: string;
  author: string;
  readTime: string;
  image: string;
  body: string[];
  highlights: string[];
}

export const assetListings: AssetListing[] = [
  {
    id: 'aurora-sedan-01',
    slug: 'aurora-sedan-01',
    title: '2025 Aurora S-Class',
    summary: 'A luxury hybrid sedan with concierge delivery and premium ownership support.',
    category: 'Automotive',
    location: 'Abuja, Nigeria',
    price: '$48,000',
    type: 'Premium listing',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80',
    tags: ['Luxury', 'Hybrid', 'VIP'],
    featured: true,
    cta: 'Book a private viewing',
    body: [
      'The Aurora S-Class is designed for buyers who want comfort, status, and efficient long-distance travel in one package.',
      'This listing includes full-service handover, a digital service history, and optional financing support for qualified buyers.'
    ],
    highlights: ['Hybrid powertrain', 'Concierge delivery', 'One-owner service history']
  },
  {
    id: 'sunset-villa-02',
    slug: 'sunset-villa-02',
    title: 'Sunset Hills Villa',
    summary: 'A modern villa with rooftop terrace views, smart security, and private parking.',
    category: 'Real Estate',
    location: 'Lagos, Nigeria',
    price: '$360,000',
    type: 'Signature home',
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80',
    tags: ['Waterfront', 'Smart Home', 'Spacious'],
    featured: true,
    cta: 'Request a private tour',
    body: [
      'Sunset Hills Villa blends architectural calm with luxury touches, making it ideal for high-visibility buyers and long-term residents.',
      'The home includes dedicated guest space, a landscaped garden, and flexible lounge areas for both family and business use.'
    ],
    highlights: ['Rooftop terrace', 'Smart security', 'Private parking']
  },
  {
    id: 'urban-crossover-03',
    slug: 'urban-crossover-03',
    title: 'Metro Cruiser Crossover',
    summary: 'A versatile crossover built for daily commutes, weekend escapes, and executive travel.',
    category: 'Automotive',
    location: 'Port Harcourt, Nigeria',
    price: '$29,500',
    type: 'City-ready',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80',
    tags: ['SUV', 'Fuel efficient', 'Executive'],
    featured: false,
    cta: 'Arrange a test drive',
    body: [
      'The Metro Cruiser Crossover brings a practical, elevated experience to buyers who want a premium drive without overcomplicating the ownership process.',
      'It is designed with refined interiors, quick urban handling, and flexible cargo space for modern family life.'
    ],
    highlights: ['Adaptive cruise', 'Premium interior', 'Flexible cargo']
  },
  {
    id: 'skyline-terrace-04',
    slug: 'skyline-terrace-04',
    title: 'Skyline Terrace Penthouse',
    summary: 'A penthouse with skyline views, a private gym, and hospitality-grade finishes.',
    category: 'Real Estate',
    location: 'Abuja, Nigeria',
    price: '$520,000',
    type: 'Executive penthouse',
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
    tags: ['Penthouse', 'Luxury', 'View'],
    featured: false,
    cta: 'Schedule an exclusive visit',
    body: [
      'The Skyline Terrace Penthouse is positioned for lifestyle buyers who want a polished, high-rise residence with easy access to business and leisure.',
      'The home combines an open floorplan, luxury materials, and dedicated wellness spaces for a refined urban living experience.'
    ],
    highlights: ['Skyline views', 'Private gym', 'Luxury finishes']
  }
];

export const contentStories: ContentStory[] = [
  {
    id: 'story-market-brief',
    slug: 'story-market-brief',
    title: 'Why premium buyers are backing hybrid-first assets',
    summary: 'A market brief on how buyer confidence is shifting toward premium, efficient assets with clear value stories.',
    category: 'Market Brief',
    author: 'Ay&apos;Smart Editorial',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=900&q=80',
    body: [
      'Buyers are moving faster when an asset combines premium aesthetics with operational clarity and future-ready design.',
      'The strongest listings now pair strong visuals with service support, transparent value, and a story that feels easy to trust.'
    ],
    highlights: ['Buyer confidence', 'Premium positioning', 'Clear storytelling']
  },
  {
    id: 'story-launch-playbook',
    slug: 'story-launch-playbook',
    title: 'The launch playbook behind high-intent property campaigns',
    summary: 'A behind-the-scenes look at how polished campaigns create urgency for premium listings.',
    category: 'Strategy',
    author: 'Ayo Okafor',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=900&q=80',
    body: [
      'Successful launches share a rhythm: strong positioning, concise messaging, and a clear next step for the buyer.',
      'That is why Ay&apos;Smart Viral-Hub is built as both a marketplace and a storytelling surface that can support high-intent campaigns.'
    ],
    highlights: ['Positioning', 'Urgency', 'Conversion']
  },
  {
    id: 'story-community',
    slug: 'story-community',
    title: 'How connected ecosystems create better buyer experiences',
    summary: 'The role of editorial publishing, asset discovery, and strategic partnerships in modern launches.',
    category: 'Community',
    author: 'Beacon Press Hub',
    readTime: '3 min read',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
    body: [
      'Modern buyers often engage with a brand across multiple touchpoints before they commit to a conversation.',
      'This project is designed to support that journey by linking deep content experiences with tangible asset discovery.'
    ],
    highlights: ['Cross-channel', 'Trust building', 'Brand momentum']
  }
];
