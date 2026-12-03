# Shapes Calculator

Smart calculators for everyday shapes, sizes and servings. The first calculator is a fully working **Pizza Calculator** for party planning.

**Stack:** Next.js 16 (App Router, Cache Components) · TypeScript (strict) · Tailwind CSS v4 · shadcn/ui · Lucide · React Hook Form + Zod · MongoDB (Mongoose) · Vitest.

## Setup (npm only)

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
```

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint |
| `npm test` | Vitest unit tests |
| `npm run typecheck` | `tsc --noEmit` |

shadcn/ui is already configured (`components.json`). Add a component with `npx shadcn@latest add <component>`.

## Environment variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical origin, e.g. `https://www.yourdomain.com`. Used for canonical URLs, the sitemap, Open Graph and JSON-LD. Set it **before** building. |
| `MONGODB_URI` | MongoDB connection string (server only). Used by the contact form and the homepage guide list. |
| `NEXT_PUBLIC_ADSENSE_CLIENT_ID` | Optional AdSense publisher ID (`ca-pub-…`). Empty = no ad script and no ad slots. |

The calculator and every page work **without a database**. If `MONGODB_URI` is missing or MongoDB is unreachable, the contact form shows a friendly error and the homepage shows the "Guides are on the way" empty state.

## Database

- `lib/db.ts`: cached, server-only Mongoose connection (one connection reused across requests and dev hot reloads).
- `models/contact-submission.ts`: `name`, `email`, `subject`, `message`, `createdAt`. Every valid contact form submission is saved here after Zod validation and spam checks (honeypot, minimum time-to-submit, in-memory per-IP rate limit).
- `models/guide.ts`: `title`, `slug`, `description`, `content`, `author`, `publishedAt`, `updatedAt`, `published`. Prepared for future articles. The homepage "Latest guides" section lists documents with `published: true`, newest first.

The rate limiter is in-memory per server instance, so on serverless hosting it is a light deterrent only.

## Branding

Everything lives in `config/site.ts`: name, wordmark, tagline, description, contact email, colours and AdSense slot IDs. Colours are exposed as CSS variables and mapped to the shadcn tokens in `app/globals.css`. The logo is `components/brand/logo.tsx` (mark: `components/brand/logo-mark.tsx`).

## Adding a calculator

1. Create `lib/calculators/<name>/` with `config.ts`, `schema.ts`, `calculate.ts` (pure, with tests) and `content.ts`.
2. Build the UI in `components/calculator/<name>-calculator.tsx` from `CalculatorShell`, `NumberField`, `SizeCardGroup`, `ResultCard` and `AssumptionNote`.
3. Register it in `config/calculators.ts` (footer + sitemap) and add `app/<route>/page.tsx` using `PageHeader`, `buildMetadata` and `webApplicationJsonLd`.

## Deploying to Vercel

1. Import the repository at vercel.com/new (install `npm install`, build `npm run build`).
2. Add the three environment variables (Production and Preview). Set `NEXT_PUBLIC_SITE_URL` to your final domain.
3. In MongoDB Atlas, allow connections from Vercel (Network Access) and use a database user with read/write access.
4. Add your domain under **Settings → Domains**. Redeploy after changing any `NEXT_PUBLIC_*` variable (they are inlined at build time).

## Pre-launch checklist

**Content & brand**
- [ ] Set `contactEmail` in `config/site.ts`
- [ ] Have the Privacy Policy, Terms and Disclaimer reviewed and adapted to your services and applicable laws (`content/legal/`)

**Technical SEO**
- [ ] `NEXT_PUBLIC_SITE_URL` set; canonicals, `/sitemap.xml` and `/robots.txt` use it
- [ ] Submit the sitemap in Google Search Console
- [ ] Validate JSON-LD with the Rich Results Test and validator.schema.org
- [ ] Run Lighthouse / PageSpeed Insights on the **deployed** site

**Functionality**
- [ ] Test the calculator on real phones and tablets
- [ ] Send a test contact message and confirm it appears in MongoDB
- [ ] Confirm the 404 page returns status 404

**AdSense readiness** (approval is never guaranteed)
- [ ] Original content, clear navigation, About/Contact/legal pages live on your own domain
- [ ] Add the client ID and `public/ads.txt`; use a Google-certified consent platform for EEA/UK visitors
- [ ] Set ad unit IDs in `siteConfig.ads.slots`; keep ads away from the calculator
