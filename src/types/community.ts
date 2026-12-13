export type AppRoute =
  | '/'
  | '/about'
  | '/events'
  | '/classes'
  | '/gallery'
  | '/membership'
  | '/support'
  | '/feedback'
  | '/contact'
  | '/sign-in'
  | '/account'
  | '/privacy'
  | '/terms';

export type EventStatus = 'upcoming' | 'past';

export interface CommunityEvent {
  id: string;
  slug: string;
  title: string;
  status: EventStatus;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  suburb: string;
  summary: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  capacity?: number;
  rsvpCount: number;
  featured?: boolean;
  ticketInfo: string;
}

export interface CulturalClass {
  id: string;
  title: string;
  category: 'Music' | 'Language' | 'Dance & Heritage' | 'Culinary';
  schedule: string;
  location: string;
  instructor: string;
  level: string;
  monthlyFee: number;
  memberFee: number;
  spotsRemaining: number;
  status: 'open' | 'waitlist';
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Festivals' | 'Music & Dance' | 'Food & Samay Baji' | 'Community';
  dateLabel: string;
  location: string;
  caption: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export type MembershipPlanId =
  | 'individual'
  | 'family'
  | 'student'
  | 'lifetime-individual'
  | 'lifetime-family';

export interface MembershipPlan {
  id: MembershipPlanId;
  name: string;
  billingCycle: 'yearly' | 'lifetime';
  price: number;
  unitLabel: string;
  audienceNote: string;
  highlighted?: boolean;
  benefits: string[];
}

export interface MemberAccount {
  memberId: string;
  fullName: string;
  email: string;
  phone: string;
  suburb: string;
  planId: MembershipPlanId;
  joinedAt: string;
  isStudentVerified: boolean;
  householdMembers?: string;
}

export interface EventRsvp {
  id: string;
  eventId: string;
  eventTitle: string;
  fullName: string;
  email: string;
  guests: number;
  dietaryNotes?: string;
  createdAt: string;
}

export interface ClassEnrollment {
  id: string;
  classId: string;
  classTitle: string;
  fullName: string;
  email: string;
  experienceLevel: string;
  createdAt: string;
}

export interface DonationPledge {
  id: string;
  amount: number;
  fund: string;
  donorName: string;
  donorEmail: string;
  note?: string;
  createdAt: string;
}

export interface FeedbackEntry {
  id: string;
  name: string;
  email?: string;
  eventAttended: string;
  message: string;
  sharePublicly: boolean;
  createdAt: string;
  roleOrSuburb?: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

export interface CommitteeMember {
  name: string;
  role: string;
  region: string;
  bio: string;
}
