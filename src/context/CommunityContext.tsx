import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  INITIAL_CLASSES,
  INITIAL_EVENTS,
  INITIAL_FEEDBACK,
  INITIAL_GALLERY,
} from '../data/seedData';
import type {
  AppRoute,
  ClassEnrollment,
  CommunityEvent,
  ContactSubmission,
  CulturalClass,
  DonationPledge,
  EventRsvp,
  FeedbackEntry,
  GalleryItem,
  MemberAccount,
  MembershipPlanId,
} from '../types/community';

const STORAGE_KEY = 'newa_queensland_state_v1';

interface PersistedState {
  member: MemberAccount | null;
  rsvps: EventRsvp[];
  enrollments: ClassEnrollment[];
  donations: DonationPledge[];
  feedbacks: FeedbackEntry[];
  contacts: ContactSubmission[];
}

interface CommunityContextValue {
  route: AppRoute;
  navigate: (to: AppRoute, options?: { plan?: MembershipPlanId; giftAmount?: number; eventId?: string }) => void;
  selectedPlanForJoin: MembershipPlanId;
  setSelectedPlanForJoin: (plan: MembershipPlanId) => void;
  prefilledGiftAmount: number | null;
  setPrefilledGiftAmount: (amount: number | null) => void;
  activeEventModalId: string | null;
  setActiveEventModalId: (id: string | null) => void;
  events: CommunityEvent[];
  classes: CulturalClass[];
  gallery: GalleryItem[];
  member: MemberAccount | null;
  rsvps: EventRsvp[];
  enrollments: ClassEnrollment[];
  donations: DonationPledge[];
  feedbacks: FeedbackEntry[];
  contacts: ContactSubmission[];
  registerMember: (account: MemberAccount) => void;
  signInDemoMember: (email?: string) => void;
  signOutMember: () => void;
  updateMemberPlan: (planId: MembershipPlanId) => void;
  addEventRsvp: (rsvp: Omit<EventRsvp, 'id' | 'createdAt'>) => EventRsvp;
  addClassEnrollment: (enrollment: Omit<ClassEnrollment, 'id' | 'createdAt'>) => ClassEnrollment;
  addDonationPledge: (pledge: Omit<DonationPledge, 'id' | 'createdAt'>) => DonationPledge;
  addFeedback: (entry: Omit<FeedbackEntry, 'id' | 'createdAt'>) => FeedbackEntry;
  addContactSubmission: (msg: Omit<ContactSubmission, 'id' | 'createdAt'>) => ContactSubmission;
}

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/about',
  '/events',
  '/classes',
  '/gallery',
  '/membership',
  '/support',
  '/feedback',
  '/contact',
  '/sign-in',
  '/account',
  '/privacy',
  '/terms',
];

function parseRouteFromPath(pathname: string): AppRoute {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (VALID_ROUTES.includes(clean as AppRoute)) {
    return clean as AppRoute;
  }
  return '/';
}

function loadInitialPersistedState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        member: parsed.member ?? null,
        rsvps: Array.isArray(parsed.rsvps) ? parsed.rsvps : [],
        enrollments: Array.isArray(parsed.enrollments) ? parsed.enrollments : [],
        donations: Array.isArray(parsed.donations) ? parsed.donations : [],
        feedbacks:
          Array.isArray(parsed.feedbacks) && parsed.feedbacks.length > 0
            ? parsed.feedbacks
            : INITIAL_FEEDBACK,
        contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
      };
    }
  } catch {
    // Fallback to clean seed state if localStorage is unavailable
  }
  return {
    member: null,
    rsvps: [],
    enrollments: [],
    donations: [],
    feedbacks: INITIAL_FEEDBACK,
    contacts: [],
  };
}

const CommunityContext = createContext<CommunityContextValue | null>(null);

export function CommunityProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? parseRouteFromPath(window.location.pathname) : '/'
  );
  const [selectedPlanForJoin, setSelectedPlanForJoin] = useState<MembershipPlanId>('family');
  const [prefilledGiftAmount, setPrefilledGiftAmount] = useState<number | null>(null);
  const [activeEventModalId, setActiveEventModalId] = useState<string | null>(null);

  const [persisted, setPersisted] = useState<PersistedState>(loadInitialPersistedState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors
    }
  }, [persisted]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRouteFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (
    to: AppRoute,
    options?: { plan?: MembershipPlanId; giftAmount?: number; eventId?: string }
  ) => {
    if (options?.plan) {
      setSelectedPlanForJoin(options.plan);
    }
    if (typeof options?.giftAmount === 'number') {
      setPrefilledGiftAmount(options.giftAmount);
    }
    if (options?.eventId) {
      setActiveEventModalId(options.eventId);
    } else {
      setActiveEventModalId(null);
    }
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
    }
    setRoute(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const events: CommunityEvent[] = INITIAL_EVENTS.map((ev) => {
    const userRsvpsForEvent = persisted.rsvps
      .filter((r) => r.eventId === ev.id)
      .reduce((acc, r) => acc + r.guests, 0);
    return {
      ...ev,
      rsvpCount: ev.rsvpCount + userRsvpsForEvent,
    };
  });

  const classes: CulturalClass[] = INITIAL_CLASSES.map((cls) => {
    const enrolledCount = persisted.enrollments.filter((e) => e.classId === cls.id).length;
    return {
      ...cls,
      spotsRemaining: Math.max(0, cls.spotsRemaining - enrolledCount),
    };
  });

  const registerMember = (account: MemberAccount) => {
    setPersisted((prev) => ({
      ...prev,
      member: account,
    }));
  };

  const signInDemoMember = (email = 'asha.shrestha@uq.edu.au') => {
    const demoAccount: MemberAccount = {
      memberId: 'NQLD-AS-2026',
      fullName: 'Asha Shrestha',
      email,
      phone: '0418 765 432',
      suburb: 'St Lucia, Brisbane',
      planId: email.toLowerCase().includes('.edu') ? 'student' : 'family',
      joinedAt: '2026-02-14',
      isStudentVerified: email.toLowerCase().includes('.edu'),
      householdMembers: email.toLowerCase().includes('.edu') ? undefined : 'Ramesh Shrestha, Aarav Shrestha',
    };
    setPersisted((prev) => ({
      ...prev,
      member: demoAccount,
    }));
  };

  const signOutMember = () => {
    setPersisted((prev) => ({
      ...prev,
      member: null,
    }));
    navigate('/');
  };

  const updateMemberPlan = (planId: MembershipPlanId) => {
    setPersisted((prev) => {
      if (!prev.member) return prev;
      return {
        ...prev,
        member: {
          ...prev.member,
          planId,
        },
      };
    });
  };

  const addEventRsvp = (rsvp: Omit<EventRsvp, 'id' | 'createdAt'>): EventRsvp => {
    const newEntry: EventRsvp = {
      ...rsvp,
      id: `rsvp-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setPersisted((prev) => ({
      ...prev,
      rsvps: [newEntry, ...prev.rsvps],
    }));
    return newEntry;
  };

  const addClassEnrollment = (
    enrollment: Omit<ClassEnrollment, 'id' | 'createdAt'>
  ): ClassEnrollment => {
    const newEntry: ClassEnrollment = {
      ...enrollment,
      id: `cls-enr-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setPersisted((prev) => ({
      ...prev,
      enrollments: [newEntry, ...prev.enrollments],
    }));
    return newEntry;
  };

  const addDonationPledge = (pledge: Omit<DonationPledge, 'id' | 'createdAt'>): DonationPledge => {
    const newEntry: DonationPledge = {
      ...pledge,
      id: `gift-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setPersisted((prev) => ({
      ...prev,
      donations: [newEntry, ...prev.donations],
    }));
    return newEntry;
  };

  const addFeedback = (entry: Omit<FeedbackEntry, 'id' | 'createdAt'>): FeedbackEntry => {
    const newEntry: FeedbackEntry = {
      ...entry,
      id: `fb-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setPersisted((prev) => ({
      ...prev,
      feedbacks: [newEntry, ...prev.feedbacks],
    }));
    return newEntry;
  };

  const addContactSubmission = (
    msg: Omit<ContactSubmission, 'id' | 'createdAt'>
  ): ContactSubmission => {
    const newEntry: ContactSubmission = {
      ...msg,
      id: `msg-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setPersisted((prev) => ({
      ...prev,
      contacts: [newEntry, ...prev.contacts],
    }));
    return newEntry;
  };

  return (
    <CommunityContext.Provider
      value={{
        route,
        navigate,
        selectedPlanForJoin,
        setSelectedPlanForJoin,
        prefilledGiftAmount,
        setPrefilledGiftAmount,
        activeEventModalId,
        setActiveEventModalId,
        events,
        classes,
        gallery: INITIAL_GALLERY,
        member: persisted.member,
        rsvps: persisted.rsvps,
        enrollments: persisted.enrollments,
        donations: persisted.donations,
        feedbacks: persisted.feedbacks,
        contacts: persisted.contacts,
        registerMember,
        signInDemoMember,
        signOutMember,
        updateMemberPlan,
        addEventRsvp,
        addClassEnrollment,
        addDonationPledge,
        addFeedback,
        addContactSubmission,
      }}
    >
      {children}
    </CommunityContext.Provider>
  );
}

export function useCommunity(): CommunityContextValue {
  const ctx = useContext(CommunityContext);
  if (!ctx) {
    throw new Error('useCommunity must be used within CommunityProvider');
  }
  return ctx;
}
