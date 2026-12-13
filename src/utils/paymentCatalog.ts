import type { MembershipPlanId } from '../types/community';

export interface CheckoutItemSpec {
  title: string;
  description: string;
  unitAmountCents: number;
  mode: 'payment' | 'subscription';
  interval?: 'year' | 'month';
}

export const MEMBERSHIP_CATALOG: Record<MembershipPlanId, CheckoutItemSpec> = {
  individual: {
    title: 'Newa Queensland — Individual Membership',
    description: 'Annual membership for one adult residing in Queensland.',
    unitAmountCents: 4000,
    mode: 'subscription',
    interval: 'year',
  },
  family: {
    title: 'Newa Queensland — Family Membership',
    description: 'Annual household membership covering partners and dependants under 18.',
    unitAmountCents: 8000,
    mode: 'subscription',
    interval: 'year',
  },
  student: {
    title: 'Newa Queensland — Student Membership',
    description: 'Annual student membership for Queensland tertiary and school students.',
    unitAmountCents: 2500,
    mode: 'subscription',
    interval: 'year',
  },
  'lifetime-individual': {
    title: 'Newa Queensland — Lifetime Individual Membership',
    description: 'One-time contribution for permanent individual membership.',
    unitAmountCents: 20000,
    mode: 'payment',
  },
  'lifetime-family': {
    title: 'Newa Queensland — Lifetime Family Membership',
    description: 'One-time contribution for permanent household membership.',
    unitAmountCents: 30000,
    mode: 'payment',
  },
};

export interface ClassCatalogEntry {
  title: string;
  memberAmountCents: number;
  generalAmountCents: number;
}

export const CLASS_CATALOG: Record<string, ClassCatalogEntry> = {
  'cls-dhime': {
    title: 'Dhime & Bhusyah Percussion (Monthly)',
    memberAmountCents: 2000,
    generalAmountCents: 3500,
  },
  'cls-bansuri': {
    title: 'Bansuri Bamboo Flute Workshop (Monthly)',
    memberAmountCents: 1800,
    generalAmountCents: 3000,
  },
  'cls-nepal-bhasa': {
    title: 'Nepal Bhasa & Ranjana Script (Monthly)',
    memberAmountCents: 0,
    generalAmountCents: 2000,
  },
  'cls-culinary': {
    title: 'Yomari & Samay Baji Kitchen Lab',
    memberAmountCents: 2800,
    generalAmountCents: 4500,
  },
};

export function resolveCheckoutSpec(input: {
  kind: 'membership' | 'donation' | 'class';
  planId?: string;
  classId?: string;
  amountAud?: number;
  fund?: string;
  isMember?: boolean;
}): { ok: true; spec: CheckoutItemSpec } | { ok: false; error: string } {
  if (input.kind === 'membership') {
    const planKey = input.planId as MembershipPlanId | undefined;
    if (!planKey || !Object.prototype.hasOwnProperty.call(MEMBERSHIP_CATALOG, planKey)) {
      return { ok: false, error: 'Invalid membership tier selected.' };
    }
    return { ok: true, spec: MEMBERSHIP_CATALOG[planKey] };
  }

  if (input.kind === 'class') {
    if (!input.classId || !Object.prototype.hasOwnProperty.call(CLASS_CATALOG, input.classId)) {
      return { ok: false, error: 'Invalid class selected.' };
    }
    const cls = CLASS_CATALOG[input.classId];
    const unitAmountCents = input.isMember ? cls.memberAmountCents : cls.generalAmountCents;
    if (unitAmountCents <= 0) {
      return { ok: false, error: 'This class is free for active members — no payment is required.' };
    }
    return {
      ok: true,
      spec: {
        title: cls.title,
        description: input.isMember ? 'Member subsidised monthly rate' : 'General monthly rate',
        unitAmountCents,
        mode: 'payment',
      },
    };
  }

  // Donation
  const rawAud = Number(input.amountAud);
  if (!Number.isFinite(rawAud) || rawAud < 5 || rawAud > 10000) {
    return { ok: false, error: 'Gift amount must be between $5 and $10,000 AUD.' };
  }
  const cents = Math.round(rawAud * 100);
  const safeFund = (input.fund || 'General Community Fund').slice(0, 80);
  return {
    ok: true,
    spec: {
      title: `Newa Queensland Gift — ${safeFund}`,
      description: 'One-off voluntary contribution supporting Newa Queensland Inc.',
      unitAmountCents: cents,
      mode: 'payment',
    },
  };
}

export function resolveSafeOrigin(
  appUrlEnv: string | undefined,
  hostHeader: string | undefined,
  protoHeader: string | undefined
): string {
  if (appUrlEnv && appUrlEnv !== 'MY_APP_URL') {
    try {
      const parsed = new URL(appUrlEnv);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        return parsed.origin;
      }
    } catch {
      // Fall through to host header check
    }
  }

  const firstProto = (protoHeader || '').split(',')[0].trim().toLowerCase();
  const safeProto = firstProto === 'https' ? 'https' : 'http';
  const firstHost = (hostHeader || '').split(',')[0].trim();
  if (!/^[a-zA-Z0-9.-]+(:\d{1,5})?$/.test(firstHost)) {
    return 'http://localhost:3000';
  }
  return `${safeProto}://${firstHost}`;
}
