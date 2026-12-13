import type {
  CommitteeMember,
  CommunityEvent,
  CulturalClass,
  FeedbackEntry,
  GalleryItem,
  MembershipPlan,
} from '../types/community';

export const ASSETS = {
  logoPng: '/assets/newa-queensland-logo.png',
  logoPdf: '/assets/aistudio/newa-queensland-emblem-vector_22d31191.pdf',
  heroCelebration: '/src/assets/images/hero_newa_queensland_celebration_1796700901862.jpg',
  tasteAndTunes: '/src/assets/images/event_taste_and_tunes_1796700903117.jpg',
  dhimeBansuri: '/src/assets/images/class_dhime_bansuri_1796700902724.jpg',
  lakheyJatra: '/src/assets/images/gallery_lakhey_jatra_1796700903536.jpg',
  communityPavilion: '/src/assets/images/gallery_newa_dance_community_1796700904335.jpg',
};

export const INITIAL_EVENTS: CommunityEvent[] = [
  {
    id: 'evt-taste-tunes-qld',
    slug: 'taste-and-tunes',
    title: 'Taste & Tunes: Newa Queensland',
    status: 'upcoming',
    dateLabel: 'Saturday, 22 August 2026',
    timeLabel: '5:00 PM – 9:30 PM',
    venue: 'Brisbane Powerhouse Riverfront Terrace',
    suburb: 'New Farm, Brisbane',
    summary:
      'An evening of authentic Samay Baji, live Dhime and Bansuri ensembles, and contemporary Nepalese acoustic sets beside the Brisbane River.',
    description:
      'Our flagship mid-year cultural gathering brings together families, students, and friends across South East Queensland for traditional Newa cuisine and live instrumental performances. Guests are welcomed with a lit Sukunda oil lamp and served seasonal Samay Baji followed by guided Dhime rhythm showcases and community folk songs.',
    highlights: [
      'Traditional Samay Baji platter (vegetarian & non-vegetarian options)',
      'Live Dhime, Bhusyah, and Bansuri cultural ensemble',
      'Youth Nepal Bhasa storytelling & acoustic session',
      'Discounted member entry & priority family seating',
    ],
    image: ASSETS.tasteAndTunes,
    imageAlt:
      'Carved brass Sukunda oil lamp beside a platter of Samay Baji and acoustic Bansuri players at an evening Newa Queensland gathering',
    capacity: 220,
    rsvpCount: 146,
    featured: true,
    ticketInfo: '$25 Members · $35 General · Kids under 12 free',
  },
  {
    id: 'evt-indra-jatra-brisbane',
    slug: 'indra-jatra-yenya',
    title: 'Indra Jatra (Yenya Punhi) & Lakhey Showcase',
    status: 'upcoming',
    dateLabel: 'Saturday, 26 September 2026',
    timeLabel: '2:00 PM – 7:00 PM',
    venue: 'Reddacliff Place & Roma Street Amphitheatre',
    suburb: 'Brisbane City',
    summary:
      'Celebrating Yenya Punhi with ceremonial Lakhey mask dance, Pulukisi procession, and community cultural stalls in the heart of Brisbane.',
    description:
      'Indra Jatra is one of the grandest festivals of the Kathmandu Valley. Newa Queensland honours this heritage in Brisbane with a choreographed Lakhey dance accompanied by live Dhime percussion, traditional Kumari chariot tribute, and family-friendly craft tables.',
    highlights: [
      'Traditional Lakhey & Pulukisi cultural procession',
      'Community Dhime & Jhyali percussion circle',
      'Traditional Newa dessert & tea stall (Yomari & Lakhamari)',
    ],
    image: ASSETS.lakheyJatra,
    imageAlt:
      'Traditional Newari Lakhey mask dancer performing in vibrant crimson attire at a sunny Queensland civic plaza',
    capacity: 350,
    rsvpCount: 194,
    featured: false,
    ticketInfo: 'Free public plaza showcase · Evening feast $20',
  },
  {
    id: 'evt-mha-puja-2026',
    slug: 'mha-puja-nepal-sambat',
    title: 'Mha Puja & Nepal Sambat 1147 New Year',
    status: 'upcoming',
    dateLabel: 'Sunday, 8 November 2026',
    timeLabel: '4:30 PM – 9:00 PM',
    venue: 'Mt Gravatt Showgrounds Pavilion',
    suburb: 'Mt Gravatt, Brisbane',
    summary:
      'Annual Mandala self-purification ceremony, Sagun blessing, and celebratory Newa Bhoye banquet marking Nepal Sambat 1147.',
    description:
      'Gather with loved ones to welcome the Nepal Sambat Lunar New Year through our sacred Mha Puja Mandala ritual. Each family group receives guided Mandala preparation materials followed by a seated traditional Bhoye feast.',
    highlights: [
      'Guided Mha Puja Mandala setup for individuals & families',
      'Traditional Sagun ritual & Elders blessing',
      'Full 10-course Newa Bhoye dinner',
    ],
    image: ASSETS.communityPavilion,
    imageAlt:
      'Newa Queensland families gathered in traditional Haku Patasi and Daura Suruwal attire at a bright Queensland pavilion',
    capacity: 260,
    rsvpCount: 92,
    featured: false,
    ticketInfo: '$30 Members · $42 Non-members · Mandala kit included',
  },
  {
    id: 'evt-dhime-pikyagu',
    slug: 'dhime-pikyagu-jhyajho',
    title: 'Dhime Pikyagu Jhyajho Showcase',
    status: 'past',
    dateLabel: 'Saturday, 14 March 2026',
    timeLabel: '3:00 PM – 7:00 PM',
    venue: 'West End Community Centre',
    suburb: 'West End, Brisbane',
    summary:
      'Graduation and community debut for our first Queensland youth and adult Dhime percussion cohort.',
    description:
      'After sixteen weeks of weekend practice along the Brisbane River, 24 community percussionists presented classical Newa rhythms before elders, families, and local multicultural leaders.',
    highlights: [
      '24 graduating Dhime and Bhusyah performers',
      'Community afternoon tea & cultural Q&A',
    ],
    image: ASSETS.dhimeBansuri,
    imageAlt: 'Traditional wooden Newari Dhime drum and bamboo Bansuri flute on woven Nepali textile',
    rsvpCount: 165,
    ticketInfo: 'Completed · Archive gallery available',
  },
  {
    id: 'evt-nepal-festival-qld',
    slug: 'nepal-festival-queensland',
    title: 'Nepal Festival Queensland — Cultural Parade',
    status: 'past',
    dateLabel: 'Saturday, 15 November 2025',
    timeLabel: '10:00 AM – 6:00 PM',
    venue: 'King George Square',
    suburb: 'Brisbane CBD',
    summary:
      'Representing Newa heritage with a 40-member Lakhey, Dhime, and Haku Patasi cultural contingent in central Brisbane.',
    description:
      'Newa Queensland led the heritage procession through Brisbane CBD, showcasing traditional dress, live percussion, and a food pavilion celebrating Kathmandu Valley culinary traditions.',
    highlights: [
      '40+ costumed parade performers',
      'Live Lakhey & Dhimay stage presentation',
    ],
    image: ASSETS.heroCelebration,
    imageAlt: 'Newa Queensland performers in traditional Haku Patasi and Daura Suruwal along the Brisbane Riverfront',
    rsvpCount: 310,
    ticketInfo: 'Completed · Public civic showcase',
  },
  {
    id: 'evt-gai-jatra-2025',
    slug: 'gai-jatra-memorial',
    title: 'Gai Jatra Memorial Gathering',
    status: 'past',
    dateLabel: 'Saturday, 9 August 2025',
    timeLabel: '1:30 PM – 5:30 PM',
    venue: 'Sherwood Arboretum Pavilion',
    suburb: 'Sherwood, Brisbane',
    summary:
      'A gentle afternoon of remembrance, traditional music, and shared reflection honouring loved ones who have passed.',
    description:
      'Rooted in compassion and shared healing, our Queensland Gai Jatra gathering offered families a welcoming space to light butter lamps, share stories, and walk together beneath the fig trees of Sherwood Arboretum.',
    highlights: [
      'Memorial butter lamp lighting ceremony',
      'Traditional community hymn & flute accompaniment',
    ],
    image: ASSETS.communityPavilion,
    imageAlt: 'Community members smiling and supporting one another in a timber Queensland park pavilion',
    rsvpCount: 118,
    ticketInfo: 'Completed · Free memorial gathering',
  },
];

export const INITIAL_CLASSES: CulturalClass[] = [
  {
    id: 'cls-dhime',
    title: 'Dhime & Bhusyah Percussion',
    category: 'Music',
    schedule: 'Saturdays · 10:00 AM – 11:30 AM',
    location: 'Kelvin Grove Community Hall, Brisbane',
    instructor: 'Suman Rajbhandari & Kiran Shakya',
    level: 'Beginner & Intermediate (Ages 10+)',
    monthlyFee: 35,
    memberFee: 20,
    spotsRemaining: 7,
    status: 'open',
    description:
      'Hands-on instruction in traditional Kathmandu Valley Dhime rhythms, cymbal accompaniment (Bhusyah & Ta), and ensemble stage readiness for Queensland festivals.',
    image: ASSETS.dhimeBansuri,
    imageAlt: 'Newari wooden Dhime drum and bamboo flute on traditional cloth',
  },
  {
    id: 'cls-bansuri',
    title: 'Bansuri Bamboo Flute Workshop',
    category: 'Music',
    schedule: 'Sundays · 9:30 AM – 11:00 AM',
    location: 'Sunnybank Hills Cultural Studio',
    instructor: 'Nabin Shrestha',
    level: 'All skill levels · Flutes available on loan',
    monthlyFee: 30,
    memberFee: 18,
    spotsRemaining: 5,
    status: 'open',
    description:
      'Learn classical Newa seasonal melodies (Malashree, Silu, and Basanta) alongside breath control and scale mastery on the handcrafted bamboo Bansuri.',
    image: ASSETS.tasteAndTunes,
    imageAlt: 'Musician playing bamboo Bansuri beside a brass Sukunda oil lamp',
  },
  {
    id: 'cls-nepal-bhasa',
    title: 'Nepal Bhasa & Ranjana Script',
    category: 'Language',
    schedule: 'Sundays · 1:00 PM – 2:30 PM (Hybrid Zoom + West End)',
    location: 'West End Library Annex & Online',
    instructor: 'Dr. Pratima Tuladhar',
    level: 'Kids Heritage Group & Adult Learners',
    monthlyFee: 20,
    memberFee: 0,
    spotsRemaining: 12,
    status: 'open',
    description:
      'Conversational Nepal Bhasa for second-generation children and adult learners across Brisbane, Gold Coast, and regional Queensland, including introductory Ranjana calligraphy.',
    image: ASSETS.communityPavilion,
    imageAlt: 'Newa Queensland youth and families gathered together at a community workshop',
  },
  {
    id: 'cls-culinary',
    title: 'Yomari & Samay Baji Kitchen Lab',
    category: 'Culinary',
    schedule: 'First Saturday Monthly · 2:00 PM – 5:00 PM',
    location: 'Moorooka Community Kitchen, Brisbane',
    instructor: 'Rama Amatya & Committee Culinary Circle',
    level: 'Hands-on Workshop · Ingredients included',
    monthlyFee: 45,
    memberFee: 28,
    spotsRemaining: 0,
    status: 'waitlist',
    description:
      'Master rice-flour Yomari shaping, chaku-til filling, Choila spice balancing, and ceremonial Samay Baji plating.',
    image: ASSETS.tasteAndTunes,
    imageAlt: 'Samay Baji platter with beaten rice, spiced potatoes, and clay cups',
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Brisbane Riverfront Cultural Ensemble',
    category: 'Community',
    dateLabel: 'November 2025',
    location: 'South Bank & Story Bridge Precinct, Brisbane',
    caption:
      'Newa Queensland performers in Haku Patasi and Daura Suruwal with Dhime drums overlooking the Story Bridge.',
    image: ASSETS.heroCelebration,
    imageAlt:
      'Community members in traditional Newari dress holding Dhime drums beside the Brisbane River and Story Bridge',
    featured: true,
  },
  {
    id: 'gal-2',
    title: 'Lakhey Dance at Civic Plaza',
    category: 'Festivals',
    dateLabel: 'September 2025',
    location: 'Brisbane CBD',
    caption:
      'Our Lakhey performer captivating Queensland audiences during the annual Indra Jatra cultural presentation.',
    image: ASSETS.lakheyJatra,
    imageAlt: 'Lakhey mask dancer performing in red and gold robes before an applauding Queensland crowd',
    featured: true,
  },
  {
    id: 'gal-3',
    title: 'Sukunda & Samay Baji Feast',
    category: 'Food & Samay Baji',
    dateLabel: 'October 2025',
    location: 'New Farm, Brisbane',
    caption:
      'Ceremonial brass Sukunda lamp lit beside freshly prepared Samay Baji during our acoustic Taste & Tunes evening.',
    image: ASSETS.tasteAndTunes,
    imageAlt: 'Brass Sukunda oil lamp next to a platter of Newari Samay Baji and clay Aila cups',
    featured: true,
  },
  {
    id: 'gal-4',
    title: 'Sherwood Park Heritage Gathering',
    category: 'Community',
    dateLabel: 'August 2025',
    location: 'Sherwood Arboretum, Brisbane',
    caption:
      'Three generations of Queensland Newa families sharing stories and music beneath Queensland eucalyptus trees.',
    image: ASSETS.communityPavilion,
    imageAlt: 'Multi-generational Newa families smiling under a sunlit timber park pavilion',
  },
  {
    id: 'gal-5',
    title: 'Dhime & Bansuri Practice Studio',
    category: 'Music & Dance',
    dateLabel: 'March 2026',
    location: 'Kelvin Grove, Brisbane',
    caption:
      'Handcrafted wooden Dhime drum and bamboo Bansuri prepared for Saturday morning youth percussion sessions.',
    image: ASSETS.dhimeBansuri,
    imageAlt: 'Traditional Dhime drum and bamboo Bansuri resting on patterned crimson cloth',
  },
  {
    id: 'gal-6',
    title: 'Indra Jatra Procession Prep',
    category: 'Festivals',
    dateLabel: 'September 2025',
    location: 'South Brisbane',
    caption:
      'Performers tuning cymbals and adjusting traditional Dhaka topis before stepping out for the Brisbane cultural parade.',
    image: ASSETS.heroCelebration,
    imageAlt: 'Newa musicians and dancers smiling in traditional dress prior to procession',
  },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'individual',
    name: 'Individual',
    billingCycle: 'yearly',
    price: 40,
    unitLabel: 'per year · renews annually',
    audienceNote: 'For one adult member residing in Queensland.',
    benefits: [
      'Support Newa Queensland cultural & language programs',
      'Member discounts on festivals, feasts, and merchandise',
      'Reduced rates on Dhime, Bansuri, and culinary classes',
      'Voting rights at the Annual General Meeting',
      'Early RSVP access for Mha Puja & Taste & Tunes',
    ],
  },
  {
    id: 'family',
    name: 'Family',
    billingCycle: 'yearly',
    price: 80,
    unitLabel: 'per year · renews annually',
    audienceNote: 'One membership covering your entire household (partners & dependants under 18).',
    highlighted: true,
    benefits: [
      'Household-wide discounts on all festivals and workshops',
      'Complimentary Nepal Bhasa classes for children',
      'Priority family Mandala reservation for Mha Puja',
      'Member rates on merchandise & cultural publications',
      'Volunteer and committee participation pathways',
    ],
  },
  {
    id: 'student',
    name: 'Student',
    billingCycle: 'yearly',
    price: 25,
    unitLabel: 'per year · renews annually',
    audienceNote:
      'For full-time or part-time students in Queensland (.edu.au email unlocks automatically, or verify student ID at an event).',
    benefits: [
      'Automatic discount eligibility with any .edu.au address',
      'Student-rate entry to Taste & Tunes and cultural feasts',
      'Free access to Nepal Bhasa language workshops',
      'Mentorship & peer network across UQ, QUT, Griffith & regional campuses',
    ],
  },
  {
    id: 'lifetime-individual',
    name: 'Lifetime — Individual',
    billingCycle: 'lifetime',
    price: 200,
    unitLabel: 'once only · never renews',
    audienceNote: 'A single enduring contribution supporting Newa Queensland for life.',
    benefits: [
      'Permanent Individual membership with zero annual renewals',
      'Lifetime member pricing on all festivals, classes & merchandise',
      'Recognition in our Annual Heritage Roll (optional)',
      'Full AGM voting rights & priority festival seating',
    ],
  },
  {
    id: 'lifetime-family',
    name: 'Lifetime — Family',
    billingCycle: 'lifetime',
    price: 300,
    unitLabel: 'once only · never renews',
    audienceNote: 'Enduring household membership covering your immediate family across Queensland.',
    benefits: [
      'Permanent household membership with zero annual renewals',
      'Lifetime family discounts on Mha Puja, Taste & Tunes & classes',
      'Complimentary Nepal Bhasa & Dhime youth orientation',
      'Priority family hospitality at all Queensland celebrations',
    ],
  },
];

export const MEMBERSHIP_FAQS = [
  {
    question: 'Where does my membership fee go?',
    answer:
      '100% of membership fees go directly toward venue hire, traditional instrument maintenance (Dhime, Bhusyah, Bansuri), festival grants, youth Nepal Bhasa classes, and community welfare initiatives across Queensland.',
  },
  {
    question: 'How do I qualify for the Student rate?',
    answer:
      'Enter an active Australian student email ending in .edu.au (such as @uq.edu.au, @connect.qut.edu.au, or @griffithuni.edu.au) during registration and student verification applies automatically. If you use a personal email, simply show your current student ID to a committee volunteer at your next event.',
  },
  {
    question: 'Who is covered under a Family membership?',
    answer:
      'A Family membership covers two adults and dependent children living in the same household. The primary registrant manages the online portal account and can RSVP for the full household.',
  },
  {
    question: 'How do renewals and lifetime memberships work?',
    answer:
      'Yearly memberships run on a 12-month cycle and can be renewed or cancelled from your Member Portal at any time. Lifetime memberships require a single one-off contribution and never expire.',
  },
  {
    question: 'Do listed prices include GST?',
    answer:
      'Yes. Newa Queensland Inc. is a community not-for-profit association; the membership amounts displayed are the exact totals with no hidden surcharges.',
  },
  {
    question: 'How is my personal privacy protected?',
    answer:
      'We only collect member information needed for association administration, festival RSVPs, and community updates. We never sell or share your details with third parties, and you may request deletion at any time.',
  },
];

export const INITIAL_FEEDBACK: FeedbackEntry[] = [
  {
    id: 'fb-1',
    name: 'Anjali Prajapati',
    roleOrSuburb: 'Paddington, Brisbane',
    eventAttended: 'Nepal Festival Queensland',
    message:
      'Hearing the Dhime echo across King George Square made our whole family feel connected to Kathmandu while building lifelong friendships here in Brisbane.',
    sharePublicly: true,
    createdAt: '2025-11-20',
  },
  {
    id: 'fb-2',
    name: 'Rohan Manandhar',
    roleOrSuburb: 'UQ Student · St Lucia',
    eventAttended: 'Dhime Pikyagu Jhyajho Showcase',
    message:
      'Joining the Saturday Dhime class helped me settle into Queensland as a postgraduate student. The warmth and hospitality from the elders is unmatched.',
    sharePublicly: true,
    createdAt: '2026-03-19',
  },
  {
    id: 'fb-3',
    name: 'Sunita & Dipesh Joshi',
    roleOrSuburb: 'Springfield Lakes',
    eventAttended: 'Gai Jatra Memorial Gathering',
    message:
      'Our children are learning Nepal Bhasa words and looking forward to Mha Puja every year. Thank you to the volunteers who keep these traditions alive.',
    sharePublicly: true,
    createdAt: '2025-08-14',
  },
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    name: 'Bikash Shrestha',
    role: 'President',
    region: 'Brisbane South',
    bio: 'Coordinates civic partnerships across Brisbane City Council, multicultural grants, and annual cultural festivals.',
  },
  {
    name: 'Sarita Tuladhar',
    role: 'Vice President & Cultural Lead',
    region: 'West End',
    bio: 'Leads Mha Puja ceremonial curation, traditional Newa Bhoye hospitality, and women’s heritage circles.',
  },
  {
    name: 'Nabin Rajbhandari',
    role: 'Secretary',
    region: 'North Lakes',
    bio: 'Oversees incorporated association governance, member communications, and Gold Coast / Sunshine Coast outreach.',
  },
  {
    name: 'Anupama Maharjan',
    role: 'Treasurer & Membership Coordinator',
    region: 'Sunnybank',
    bio: 'Manages transparent festival budgeting, student outreach, and community sponsorship stewardship.',
  },
];
