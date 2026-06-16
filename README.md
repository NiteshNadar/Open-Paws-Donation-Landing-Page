# 🐾 Open Paws — Donation Landing Page

A polished, accessible donation landing page for **Open Paws Animal Shelter** — built with React and vanilla CSS, with server-side Stripe Checkout integration.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-Checkout-635BFF?logo=stripe&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

## Features

- 🖼️ **Hero section** — full-bleed animal photography with animated entrance
- 💰 **Amount selection** — $15 / $35 / $75 / $150 presets + custom input
- 🔄 **One-time & Monthly** — frequency toggle for recurring donations
- 💳 **Stripe Checkout** — secure server-side session creation
- 📱 **Fully responsive** — optimised for mobile, tablet, and desktop
- ♿ **Accessible** — skip links, ARIA labels, keyboard navigation, 44px touch targets
- 🎨 **Micro-animations** — entrance reveals, selection pops, reduced-motion support
- 🧾 **Receipt page** — shows donation details after successful payment

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vanilla CSS, Lucide Icons |
| Build | Vite 8 |
| Backend | Express 5, Stripe SDK |
| Fonts | Bricolage Grotesque, Atkinson Hyperlegible |

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and add your Stripe test secret key:

```bash
cp .env.example .env
```

```env
STRIPE_SECRET_KEY=sk_test_your_secret_key_here
STRIPE_CURRENCY=usd
SITE_URL=http://localhost:3000
PORT=3000
```

### 3. Development

Run the unified development server (which runs both the Vite frontend with Hot Module Replacement and the Express API on a single port):

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Production

Build and start the server:

```bash
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000)

> **Note:** Without `STRIPE_SECRET_KEY`, the page runs in demo mode and shows a friendly message when the donate button is clicked.

### 5. Deploy to Vercel

This project is configured to run out-of-the-box on Vercel as a frontend SPA + Express backend serverless app:

1. Install the Vercel CLI:
   ```bash
   npm install -g vercel
   ```
2. Run the deployment command:
   ```bash
   vercel --prod
   ```
3. Add your `STRIPE_SECRET_KEY` and other credentials in the Vercel Dashboard under **Project Settings > Environment Variables**.


## Project Structure

```
├── index.html          # Entry HTML
├── src/
│   ├── main.jsx        # React app (App + ResultPage components)
│   └── styles.css      # All styling (vanilla CSS)
├── public/
│   └── favicon.svg     # Paw print favicon
├── server.js           # Express server + Stripe API routes
├── vite.config.js      # Vite configuration
├── .env.example        # Environment template
├── DESIGN.md           # Design system documentation
└── PRODUCT.md          # Product brief
```

## License

This project was built for the [Open Paws Animal Shelter](https://guilds.work) quest.
