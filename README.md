# CyberShop

A futuristic, "Cyber-Tech / Glassmorphism" e-commerce starter built with **Next.js 15**, **Tailwind CSS v4**, and **Stripe Checkout (Test Mode)**.

- Dark mode with neon cyan + electric green accents
- Glass cards with glowing borders, scanline overlays, and animated grid background
- Catalog backed by a local JSON file via a swappable `ProductRepository` interface
- Stripe Checkout via `/api/checkout`
- `/admin` panel to add and remove products
- Ready to deploy on Netlify with the official `@netlify/plugin-nextjs`

## Getting started

```bash
npm install
cp .env.example .env.local      # add your Stripe test keys
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable                              | Required | Where                          | Notes                                                                 |
| ------------------------------------- | -------- | ------------------------------ | --------------------------------------------------------------------- |
| `STRIPE_SECRET_KEY`                   | yes      | server                         | `sk_test_...` from https://dashboard.stripe.com/test/apikeys          |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`  | optional | client                         | Useful if you later add Stripe Elements                               |
| `NEXT_PUBLIC_SITE_URL`                | optional | server                         | Override for Stripe success/cancel URLs (Netlify auto-provides `URL`) |

## Project layout

```
src/
  app/
    page.tsx                # catalog
    admin/page.tsx          # /admin panel
    success/page.tsx        # Stripe success redirect
    cancel/page.tsx         # Stripe cancel redirect
    api/
      checkout/route.ts     # POST -> creates a Stripe Checkout session
      products/route.ts     # GET, POST products
      products/[id]/route.ts # DELETE / GET a single product
  components/
    ProductCard.tsx
  data/
    products.json           # seed catalog
  lib/
    products.ts             # ProductRepository + JSON-backed implementation
    stripe.ts               # lazy Stripe client
    site.ts                 # canonical URL resolver
    types.ts
```

## Swapping JSON for a database

Every consumer imports `productRepository` from `src/lib/products.ts`. To move
to a real database, implement the `ProductRepository` interface against your
DB of choice and export that instance instead:

```ts
class PostgresProductRepository implements ProductRepository { /* ... */ }
export const productRepository: ProductRepository = new PostgresProductRepository();
```

No other file needs to change.

## Deploying to Netlify

1. Push this repo to GitHub.
2. In Netlify, "Add new site → Import from Git" and pick the repo.
3. Build command: `npm run build` · Publish directory: `.next` (already set in `netlify.toml`).
4. Set environment variables in **Site settings → Environment variables**:
   - `STRIPE_SECRET_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
5. Deploy. The `@netlify/plugin-nextjs` plugin handles SSR and API routes.

> **Heads up:** the JSON-file persistence is read-only on Netlify's serverless
> functions, so admin mutations are kept in memory until the function instance
> recycles. Plug in a database (per the section above) for durable storage.
