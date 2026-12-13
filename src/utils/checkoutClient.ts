export interface PaymentStatusResponse {
  configured: boolean;
  methods: string[];
  currency: string;
}

export interface CreateCheckoutResponse {
  configured: boolean;
  sessionId?: string;
  url?: string;
  error?: string;
}

export interface VerifiedSessionResponse {
  id: string;
  paymentStatus: string;
  amountTotalCents: number | null;
  currency: string | null;
  customerEmail: string | null;
  metadata?: Record<string, string>;
}

export async function fetchPaymentStatus(): Promise<PaymentStatusResponse> {
  try {
    const res = await fetch('/api/payments/status');
    if (!res.ok) {
      return { configured: false, methods: ['Card', 'Apple Pay', 'Google Pay'], currency: 'AUD' };
    }
    return (await res.json()) as PaymentStatusResponse;
  } catch {
    return { configured: false, methods: ['Card', 'Apple Pay', 'Google Pay'], currency: 'AUD' };
  }
}

export async function startStripeCheckout(payload: {
  kind: 'membership' | 'donation' | 'class';
  planId?: string;
  classId?: string;
  amountAud?: number;
  fund?: string;
  isMember?: boolean;
  customerEmail?: string;
  customerName?: string;
  returnPath: '/membership' | '/support' | '/classes';
}): Promise<CreateCheckoutResponse> {
  const res = await fetch('/api/payments/create-checkout-session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = (await res.json()) as CreateCheckoutResponse;
  if (!res.ok) {
    return {
      configured: data.configured ?? false,
      error: data.error || 'Unable to initiate Stripe Checkout.',
    };
  }
  return data;
}

export async function verifyStripeSession(sessionId: string): Promise<VerifiedSessionResponse | null> {
  try {
    const res = await fetch(`/api/payments/session/${encodeURIComponent(sessionId)}`);
    if (!res.ok) return null;
    return (await res.json()) as VerifiedSessionResponse;
  } catch {
    return null;
  }
}
