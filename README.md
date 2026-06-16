# Open Paws Donation Landing Page

A React + Tailwind CSS donation landing page for Open Paws Animal Shelter with a hero section, amount selection, monthly/one-time giving, and server-side Stripe Checkout integration.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create `.env` from `.env.example` and add your Stripe test secret key:

```bash
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
STRIPE_CURRENCY=usd
SITE_URL=http://localhost:3000
PORT=3000
```

3. Run the React dev server:

```bash
npm run dev
```

Open `http://localhost:5173`.

For local Stripe API testing while using Vite, run this in another terminal:

```bash
npm run api
```

To build and serve the production site from Express:

```bash
npm run build
npm start
```

Open `http://localhost:3000`.

Without `STRIPE_SECRET_KEY`, the page runs in demo mode and shows a configuration message when the donate button is submitted.
