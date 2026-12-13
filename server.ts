import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import Stripe from 'stripe';
import { fileURLToPath } from 'url';
import { validateEmail } from './src/utils/communityLogic.ts';
import { resolveCheckoutSpec, resolveSafeOrigin } from './src/utils/paymentCatalog.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

function getStripeClient(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY?.trim();
  if (!key || key === 'MY_STRIPE_SECRET_KEY') {
    return null;
  }
  return new Stripe(key);
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);

  // Stripe webhook route MUST receive the raw unparsed request body for signature verification
  app.post('/api/payments/webhook', express.raw({ type: 'application/json' }), (req, res) => {
    const stripe = getStripeClient();
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
    if (!stripe || !webhookSecret) {
      res.status(503).json({ error: 'Stripe webhook is not configured.' });
      return;
    }

    const signature = req.headers['stripe-signature'];
    if (typeof signature !== 'string') {
      res.status(400).json({ error: 'Missing Stripe signature header.' });
      return;
    }

    try {
      const event = stripe.webhooks.constructEvent(req.body, signature, webhookSecret);
      // Verified event types can be processed here (checkout.session.completed, etc.)
      res.status(200).json({ received: true, type: event.type });
    } catch {
      res.status(400).json({ error: 'Invalid webhook signature.' });
    }
  });

  app.use(express.json({ limit: '64kb' }));

  app.get('/api/payments/status', (_req, res) => {
    const stripe = getStripeClient();
    res.json({
      configured: Boolean(stripe),
      methods: ['Card', 'Apple Pay', 'Google Pay'],
      currency: 'AUD',
    });
  });

  app.post('/api/payments/create-checkout-session', async (req, res) => {
    const stripe = getStripeClient();
    if (!stripe) {
      res.status(503).json({
        configured: false,
        error:
          'Online Stripe checkout is not active yet because STRIPE_SECRET_KEY is not configured in Secrets.',
      });
      return;
    }

    const body = req.body as {
      kind?: 'membership' | 'donation' | 'class';
      planId?: string;
      classId?: string;
      amountAud?: number;
      fund?: string;
      isMember?: boolean;
      customerEmail?: string;
      customerName?: string;
      returnPath?: string;
    };

    if (!body || (body.kind !== 'membership' && body.kind !== 'donation' && body.kind !== 'class')) {
      res.status(400).json({ error: 'Invalid payment type.' });
      return;
    }

    if (body.customerEmail && !validateEmail(body.customerEmail)) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    const specResult = resolveCheckoutSpec({
      kind: body.kind,
      planId: body.planId,
      classId: body.classId,
      amountAud: body.amountAud,
      fund: body.fund,
      isMember: Boolean(body.isMember),
    });

    if (!specResult.ok) {
      res.status(400).json({ error: specResult.error });
      return;
    }

    const allowedReturnPaths = new Set(['/membership', '/support', '/classes']);
    const safeReturnPath =
      body.returnPath && allowedReturnPaths.has(body.returnPath) ? body.returnPath : '/membership';

    const origin = resolveSafeOrigin(
      process.env.APP_URL,
      req.get('x-forwarded-host') || req.get('host'),
      req.get('x-forwarded-proto') || req.protocol
    );

    const { spec } = specResult;

    try {
      const session = await stripe.checkout.sessions.create({
        mode: spec.mode,
        customer_email: body.customerEmail?.trim() || undefined,
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: 'aud',
              unit_amount: spec.unitAmountCents,
              product_data: {
                name: spec.title,
                description: spec.description,
              },
              ...(spec.mode === 'subscription' && spec.interval
                ? { recurring: { interval: spec.interval } }
                : {}),
            },
          },
        ],
        metadata: {
          kind: body.kind,
          planId: body.planId || '',
          classId: body.classId || '',
          fund: body.fund || '',
          customerName: (body.customerName || '').slice(0, 80),
        },
        success_url: `${origin}${safeReturnPath}?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}${safeReturnPath}?checkout=cancelled`,
      });

      res.json({
        configured: true,
        sessionId: session.id,
        url: session.url,
      });
    } catch {
      res.status(502).json({
        error: 'Unable to start Stripe Checkout right now. Please verify your Stripe configuration.',
      });
    }
  });

  app.get('/api/payments/session/:sessionId', async (req, res) => {
    const stripe = getStripeClient();
    if (!stripe) {
      res.status(503).json({ configured: false, error: 'Stripe is not configured.' });
      return;
    }

    const sessionId = req.params.sessionId;
    if (!/^cs_[a-zA-Z0-9_]+$/.test(sessionId)) {
      res.status(400).json({ error: 'Invalid Stripe session ID format.' });
      return;
    }

    try {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      res.json({
        id: session.id,
        paymentStatus: session.payment_status,
        amountTotalCents: session.amount_total,
        currency: session.currency,
        customerEmail: session.customer_details?.email || session.customer_email,
        metadata: session.metadata,
      });
    } catch {
      res.status(404).json({ error: 'Checkout session not found.' });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexPath = path.join(distDir, 'index.html');
      if (fs.existsSync(indexPath)) {
        res.sendFile(indexPath);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Newa Queensland server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
