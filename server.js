import 'dotenv/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import Stripe from 'stripe';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 3000);
const siteUrl = process.env.SITE_URL || `http://localhost:${port}`;
const currency = (process.env.STRIPE_CURRENCY || 'usd').toLowerCase();
const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const stripe = stripeSecretKey ? new Stripe(stripeSecretKey) : null;
const isProd = process.env.NODE_ENV === 'production';

app.use(express.json());
app.use((error, req, res, next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ error: 'Request body must be valid JSON.' });
  }

  next(error);
});

app.post('/api/create-checkout-session', async (req, res) => {
  if (!stripe) {
    console.warn('Checkout is not configured. STRIPE_SECRET_KEY is missing from environment.');
    return res.status(501).json({
      error: 'Online checkout is currently unavailable. Please try again later.'
    });
  }

  const amount = Number(req.body?.amount);
  const frequency = req.body?.frequency === 'monthly' ? 'monthly' : 'once';
  const donorEmail = String(req.body?.email || '').trim();
  const dedication = String(req.body?.dedication || '').trim().slice(0, 180);

  if (!Number.isFinite(amount) || amount < 1 || amount > 100000) {
    return res.status(400).json({ error: 'Choose a donation amount between $1 and $100,000.' });
  }

  const unitAmount = Math.round(amount * 100);
  const isMonthly = frequency === 'monthly';

  const protocol = req.headers['x-forwarded-proto'] || req.protocol;
  const host = req.headers.host;
  const currentSiteUrl = process.env.SITE_URL || `${protocol}://${host}`;

  try {
    const session = await stripe.checkout.sessions.create({
      mode: isMonthly ? 'subscription' : 'payment',
      payment_method_types: ['card'],
      customer_email: donorEmail || undefined,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency,
            unit_amount: unitAmount,
            recurring: isMonthly ? { interval: 'month' } : undefined,
            product_data: {
              name: isMonthly ? 'Monthly donation to Open Paws Animal Shelter' : 'One-time donation to Open Paws Animal Shelter',
              description: dedication || 'Direct support for shelter meals, veterinary care, bedding, and adoption support.',
              images: ['https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1200&q=80']
            }
          }
        }
      ],
      metadata: {
        frequency,
        dedication
      },
      allow_promotion_codes: true,
      billing_address_collection: 'auto',
      success_url: `${currentSiteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${currentSiteUrl}/cancel`
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Secure checkout could not be started. Please try again.' });
  }
});

app.get('/api/checkout-session/:sessionId', async (req, res) => {
  if (!stripe) {
    return res.status(501).json({ error: 'Checkout is not configured.' });
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.sessionId);
    res.json({
      amount: session.amount_total / 100,
      email: session.customer_details?.email || session.customer_email,
      frequency: session.metadata?.frequency || (session.mode === 'subscription' ? 'monthly' : 'once'),
      dedication: session.metadata?.dedication || ''
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not retrieve session details.' });
  }
});

if (!isProd) {
  const { createServer } = await import('vite');
  const vite = await createServer({
    server: { middlewareMode: true },
    appType: 'spa'
  });
  app.use(vite.middlewares);
} else if (!process.env.VERCEL) {
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Donation page running at http://localhost:${port}`);
  });
}

export default app;
