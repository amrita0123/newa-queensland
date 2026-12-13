import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterEvents,
  filterGallery,
  formatAudCurrency,
  generateMemberId,
  isQueenslandEduEmail,
  validateContactForm,
  validateDonationAmount,
  validateEmail,
  validateFeedbackForm,
  validateMembershipApplication,
  validateRsvpForm,
} from './communityLogic';
import type { CommunityEvent, GalleryItem } from '../types/community';

const sampleEvents: CommunityEvent[] = [
  {
    id: '1',
    slug: 'taste-and-tunes',
    title: 'Taste & Tunes: Newa Queensland',
    status: 'upcoming',
    dateLabel: '18 July 2026',
    timeLabel: '5:30 PM – 9:30 PM',
    venue: 'South Bank Cultural Pavilion',
    suburb: 'South Brisbane',
    summary: 'An evening of Newari Samay Baji and live Dhime & Bansuri melodies.',
    description: 'Full description',
    highlights: ['Live Dhime'],
    image: '/assets/images/test.jpg',
    imageAlt: 'Test',
    rsvpCount: 42,
    ticketInfo: '$25 members / $35 non-members',
  },
  {
    id: '2',
    slug: 'gai-jatra',
    title: 'Gai Jatra Memorial Gathering',
    status: 'past',
    dateLabel: '22 August 2025',
    timeLabel: '2:00 PM – 6:00 PM',
    venue: 'New Farm Community Hall',
    suburb: 'New Farm',
    summary: 'Remembering loved ones with procession and community warmth.',
    description: 'Full description',
    highlights: ['Procession'],
    image: '/assets/images/test2.jpg',
    imageAlt: 'Test 2',
    rsvpCount: 88,
    ticketInfo: 'Free community event',
  },
];

const sampleGallery: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Lakhey Dance',
    category: 'Festivals',
    dateLabel: 'Sept 2025',
    location: 'King George Square, Brisbane',
    caption: 'Lakhey performance.',
    image: '/a.jpg',
    imageAlt: 'Lakhey',
  },
  {
    id: 'g2',
    title: 'Samay Baji',
    category: 'Food & Samay Baji',
    dateLabel: 'Nov 2025',
    location: 'West End, Brisbane',
    caption: 'Traditional feast.',
    image: '/b.jpg',
    imageAlt: 'Food',
  },
];

test('validateEmail accepts standard emails and rejects invalid ones', () => {
  assert.equal(validateEmail('member@newaqueensland.org.au'), true);
  assert.equal(validateEmail('student@uq.edu.au'), true);
  assert.equal(validateEmail('invalid-email'), false);
  assert.equal(validateEmail(''), false);
});

test('isQueenslandEduEmail detects Australian student emails accurately', () => {
  assert.equal(isQueenslandEduEmail('anita.shrestha@uq.edu.au'), true);
  assert.equal(isQueenslandEduEmail('rohan@qut.edu.au'), true);
  assert.equal(isQueenslandEduEmail('user@gmail.com'), false);
});

test('formatAudCurrency formats whole and fractional amounts cleanly', () => {
  assert.equal(formatAudCurrency(40), '$40');
  assert.equal(formatAudCurrency(300), '$300');
  assert.equal(formatAudCurrency(25.5), '$25.50');
});

test('filterEvents filters by status and search text', () => {
  assert.equal(filterEvents(sampleEvents, 'all').length, 2);
  assert.equal(filterEvents(sampleEvents, 'upcoming').length, 1);
  assert.equal(filterEvents(sampleEvents, 'past').length, 1);
  assert.equal(filterEvents(sampleEvents, 'all', 'South Brisbane').length, 1);
  assert.equal(filterEvents(sampleEvents, 'upcoming', 'New Farm').length, 0);
});

test('filterGallery returns matching category items', () => {
  assert.equal(filterGallery(sampleGallery, 'All').length, 2);
  assert.equal(filterGallery(sampleGallery, 'Festivals').length, 1);
  assert.equal(filterGallery(sampleGallery, 'Music & Dance').length, 0);
});

test('validateMembershipApplication flags missing required fields', () => {
  const bad = validateMembershipApplication({
    fullName: 'A',
    email: 'bad',
    phone: '123',
    suburb: '',
    planId: 'individual',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.suburb);

  const good = validateMembershipApplication({
    fullName: 'Prakash Maharjan',
    email: 'prakash@uq.edu.au',
    phone: '0412 345 678',
    suburb: 'St Lucia',
    planId: 'student',
  });
  assert.equal(good.valid, true);
});

test('validateRsvpForm validates guest count bounds and email', () => {
  assert.equal(validateRsvpForm({ fullName: 'Sita Tuladhar', email: 'sita@example.com', guests: 2 }).valid, true);
  assert.equal(validateRsvpForm({ fullName: 'Sita Tuladhar', email: 'sita@example.com', guests: 12 }).valid, false);
  assert.equal(validateRsvpForm({ fullName: 'S', email: 'sita@example.com', guests: 1 }).valid, false);
});

test('validateDonationAmount enforces $5 minimum and $10,000 maximum', () => {
  assert.equal(validateDonationAmount(25).valid, true);
  assert.equal(validateDonationAmount(4).valid, false);
  assert.equal(validateDonationAmount(15000).valid, false);
});

test('validateContactForm and validateFeedbackForm enforce message length', () => {
  assert.equal(
    validateContactForm({ name: 'Bikram', email: 'bikram@example.com', message: 'Too short' }).valid,
    false
  );
  assert.equal(
    validateContactForm({
      name: 'Bikram',
      email: 'bikram@example.com',
      message: 'Looking forward to volunteering at Indra Jatra in Brisbane.',
    }).valid,
    true
  );
  assert.equal(
    validateFeedbackForm({
      name: 'Maya',
      email: 'maya@example.com',
      message: 'Loved the Samay Baji and Dhime ensemble at South Bank!',
    }).valid,
    true
  );
});

test('generateMemberId produces deterministic NQLD prefix', () => {
  const id = generateMemberId('Sujata Shrestha', 1796700904335);
  assert.equal(id, 'NQLD-SS-4335');
});
