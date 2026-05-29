# Billflow

**Production-shaped SaaS slice** — session auth, usage limits, Stripe-style checkout, and webhook logging.

Invoice generation SaaS demo that shows how to ship billing flows without a real Stripe account.

## Run locally

```bash
npm install
npm run dev
```

1. Sign in at `/login`
2. Generate invoices on the dashboard (100/mo on Free)
3. Hit the limit → upgrade via `/checkout`
4. Inspect webhooks: `GET /api/webhooks/stripe`

## Architecture

```mermaid
flowchart TB
  Login --> Session[HTTP-only cookie]
  Session --> Dashboard
  Dashboard --> Usage[Usage meter]
  Checkout --> Webhook[Stripe webhook sim]
  Webhook --> Upgrade[Plan upgrade]
```

## Deploy

Works on Vercel out of the box. Set `NEXT_PUBLIC_BASE_URL` to your production URL.

## License

MIT
