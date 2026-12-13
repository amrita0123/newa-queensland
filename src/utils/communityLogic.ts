import type {
  CommunityEvent,
  EventStatus,
  GalleryItem,
  MembershipPlan,
  MembershipPlanId,
} from '../types/community';

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function isQueenslandEduEmail(email: string): boolean {
  const lower = email.trim().toLowerCase();
  return (
    validateEmail(lower) &&
    (lower.endsWith('.edu.au') || lower.endsWith('.edu') || lower.includes('.edu.au'))
  );
}

export function formatAudCurrency(amount: number): string {
  return `$${amount.toLocaleString('en-AU', {
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

export function filterEvents(
  events: CommunityEvent[],
  statusFilter: 'all' | EventStatus,
  searchQuery = ''
): CommunityEvent[] {
  const q = searchQuery.trim().toLowerCase();
  return events.filter((event) => {
    const matchesStatus = statusFilter === 'all' || event.status === statusFilter;
    if (!matchesStatus) return false;
    if (!q) return true;
    return (
      event.title.toLowerCase().includes(q) ||
      event.suburb.toLowerCase().includes(q) ||
      event.venue.toLowerCase().includes(q) ||
      event.summary.toLowerCase().includes(q)
    );
  });
}

export function filterGallery(
  items: GalleryItem[],
  category: 'All' | GalleryItem['category']
): GalleryItem[] {
  if (category === 'All') return items;
  return items.filter((item) => item.category === category);
}

export function getMembershipPlanById(
  plans: MembershipPlan[],
  planId: MembershipPlanId
): MembershipPlan | undefined {
  return plans.find((p) => p.id === planId);
}

export function validateMembershipApplication(input: {
  fullName: string;
  email: string;
  phone: string;
  suburb: string;
  planId: MembershipPlanId;
}): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!validateEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.phone.trim().replace(/\D/g, '').length < 8) {
    errors.phone = 'Please enter a valid Australian phone number.';
  }
  if (input.suburb.trim().length < 2) {
    errors.suburb = 'Please enter your Queensland suburb or city.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateRsvpForm(input: {
  fullName: string;
  email: string;
  guests: number;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }
  if (!validateEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!Number.isFinite(input.guests) || input.guests < 1 || input.guests > 10) {
    errors.guests = 'Guest count must be between 1 and 10.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateDonationAmount(amount: number): ValidationResult {
  const errors: Record<string, string> = {};
  if (!Number.isFinite(amount) || amount < 5) {
    errors.amount = 'Minimum gift amount is $5 AUD.';
  } else if (amount > 10000) {
    errors.amount = 'For gifts above $10,000 AUD, please contact our committee directly.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm(input: {
  name: string;
  email: string;
  message: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }
  if (!validateEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateFeedbackForm(input: {
  name: string;
  email: string;
  message: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.name.trim().length < 2) {
    errors.name = 'Please share your name.';
  }
  if (!validateEmail(input.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Please share at least a sentence about your experience.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateMemberId(fullName: string, timestamp = Date.now()): string {
  const initials = fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? 'N')
    .join('');
  const suffix = String(timestamp).slice(-4);
  return `NQLD-${initials || 'MQ'}-${suffix}`;
}
