# Sri Ranganatha Temple — Pomona, NY

Production website for **Sri Ranganatha Temple** (8 Ladentown Road, Pomona, NY 10970).
Next.js 15 (App Router, TypeScript, Tailwind v4) deployed to **Cloudflare Workers** through
[`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare).

| Concern | Service |
| --- | --- |
| Hosting | Cloudflare Workers (+ static assets) |
| Database | Supabase Postgres — bookings, volunteers, newsletter, donations |
| CMS | Sanity — events, announcement banner, schedules, gallery (mock fallback built in) |
| Media | Cloudflare R2 — `.webp` photos & short `.mp4`/`.webm` clips, $0 egress |
| Email | Resend — booking confirmations & 501(c)(3) donation receipts |
| Payments | Stripe Checkout (card / Apple Pay / Google Pay / ACH), PayPal + Venmo, Zelle |
| Video | `lite-youtube-embed` + server-cached YouTube Data API v3 |

> **Everything is optional for local development.** With no environment variables the site renders with
> sample content, forms run in "demo mode" (nothing stored), and unconfigured payment methods show a friendly notice.

---

## 1. Local setup

Requirements: Node.js ≥ 20.9, npm.

```bash
npm install
cp .env.example .env.local      # fill in only what you want to test
npm run dev                     # http://localhost:3000
```

Useful scripts:

| Command | What it does |
| --- | --- |
| `npm run dev` | Next.js dev server (with Cloudflare bindings emulated) |
| `npm run lint` / `npm run typecheck` / `npm run build` | The same checks CI runs |
| `npm run preview` | Build with OpenNext and run in the local **workerd** runtime (closest to production; use Linux/macOS/WSL — OpenNext is not supported natively on Windows) |
| `npm run deploy` | Build + deploy to Cloudflare |

For `npm run preview`, put secrets in a `.dev.vars` file (same `KEY=value` format as `.env.local`).

## 2. Set up services (one time)

### Supabase
1. Create a project at <https://supabase.com>.
2. SQL Editor → paste and run [`supabase/schema.sql`](supabase/schema.sql). Row Level Security is enabled with no public policies; only the Worker's service-role key can read/write.
3. Copy **Project URL** → `SUPABASE_URL` and **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (Settings → API). Never expose the service-role key to the browser.

### Resend
1. Create an API key → `RESEND_API_KEY`.
2. Verify your sending domain (e.g. `ranganatha.org`) and set `RESEND_FROM="Sri Ranganatha Temple <noreply@ranganatha.org>"`.
3. `OFFICE_EMAIL` defaults to `contactus@ranganatha.org`.

### Stripe
1. Copy the secret key → `STRIPE_SECRET_KEY`.
2. Dashboard → Settings → **Payment methods**: enable Cards, Apple Pay, Google Pay and **ACH Direct Debit**. Checkout shows whatever is enabled — no code change needed.
3. Developers → Webhooks → add endpoint `https://<your-domain>/api/webhooks/stripe` for events
   `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`.
   Copy the signing secret → `STRIPE_WEBHOOK_SECRET`.
4. Local testing: `stripe listen --forward-to localhost:3000/api/webhooks/stripe`.

### PayPal & Venmo
1. Create a REST app at <https://developer.paypal.com>. Set `NEXT_PUBLIC_PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, and `PAYPAL_ENV` (`sandbox` or `live`).
2. Venmo buttons appear automatically for eligible US buyers (the Venmo funding source is enabled in the code). Venmo must be enabled on your PayPal business account.
3. Payments are re-verified server-side (`/api/donations/paypal`) before a receipt is sent.

### Zelle
Set `NEXT_PUBLIC_ZELLE_EMAIL` / `NEXT_PUBLIC_ZELLE_PHONE`. The page shows a generated placeholder QR; upload the bank-issued QR to R2 and set `NEXT_PUBLIC_ZELLE_QR_URL` to use it instead. Zelle transfers can't be receipted automatically — the page tells donors to email the office.

### Sanity (optional)
1. `npm create sanity@latest` in a **separate** folder for the Studio.
2. In the Studio's `sanity.config.ts`: `import { schemaTypes } from "../path/to/ranganatha-web/sanity"` and use `schema: { types: schemaTypes }`.
3. Publish documents: **Announcement Banner**, **Event / Festival**, **Schedule Item** (daily / weekend / monthly), **Gallery Photo / Clip**, **Panchangam Override**.
4. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` (and `NEXT_PUBLIC_SANITY_DATASET`). For a private dataset also set `SANITY_API_TOKEN`.

Until a project ID is set, built-in **sample** content is shown (and flagged on the timings/calendar pages).

### Cloudflare R2 (media)
```bash
npx wrangler r2 bucket create ranganatha-media        # photos & clips
npx wrangler r2 bucket create ranganatha-next-cache   # Next.js incremental cache
```
- Upload compressed files, e.g. `npx wrangler r2 object put ranganatha-media/gallery/gopuram.webp --file ./gopuram.webp`
  (keep photos ≈ 1600 px wide `.webp`; clips ≤ 15 s as `.webm` + `.mp4`).
- Register each file as a **Gallery Photo / Clip** in Sanity using its R2 key (e.g. `gallery/gopuram.webp`).
- **Recommended:** bucket → Settings → *Custom domain* (e.g. `media.ranganatha.org`) and set `NEXT_PUBLIC_R2_PUBLIC_URL=https://media.ranganatha.org`.
  Media is then served by Cloudflare's CDN directly from R2 with no Worker invocations. Without it, media streams through `/api/media/*` via the `MEDIA_BUCKET` binding.
- Hero photo: upload e.g. `hero/temple.webp` and set `NEXT_PUBLIC_HERO_IMAGE_KEY=hero/temple.webp`. Until then the arch shows a placeholder illustration.

### YouTube
Create a YouTube Data API v3 key → `YOUTUBE_API_KEY`. The server uses ~3 quota units per refresh and caches for 10 minutes (Cloudflare Cache API). Live streams are detected from the latest uploads.

### Instagram
Set `NEXT_PUBLIC_INSTAGRAM_HANDLE=handle`. When blank, the Instagram icon is hidden — no dead links.

## 3. Deploy to Cloudflare Workers

### First deploy (manual)
```bash
npx wrangler login
# 1. Create buckets (see R2 above)
# 2. Edit wrangler.jsonc → "vars": NEXT_PUBLIC_SITE_URL etc. (and the worker "name" if you want a different one)
# 3. Secrets (one command each; you'll be prompted for the value):
npx wrangler secret put SUPABASE_URL
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put RESEND_FROM
npx wrangler secret put OFFICE_EMAIL
npx wrangler secret put STRIPE_SECRET_KEY
npx wrangler secret put STRIPE_WEBHOOK_SECRET
npx wrangler secret put PAYPAL_CLIENT_SECRET
npx wrangler secret put YOUTUBE_API_KEY
npx wrangler secret put SANITY_API_TOKEN      # only if the dataset is private
# 4. Build with NEXT_PUBLIC_* values exported in your shell, then deploy:
npm run deploy
```
> `wrangler secret put` requires the Worker to exist. If it doesn't yet, run `npm run deploy` once first, then add secrets.

`NEXT_PUBLIC_*` variables (site URL, PayPal client ID, Sanity project ID, R2 public URL …) are **inlined at build time**, so they must be
available wherever the build runs — your shell for manual deploys, GitHub *Variables* for CI.

### Custom domain
Cloudflare dashboard → Workers & Pages → *ranganatha-web* → Settings → Domains & Routes → add `ranganatha.org` (and `www`).
Then update `NEXT_PUBLIC_SITE_URL`, the Stripe webhook URL, and the Resend domain accordingly.

### Automatic deploys (GitHub Actions)
[`.github/workflows/ci.yml`](.github/workflows/ci.yml):
- **Pull requests:** `npm run lint` → `npx tsc --noEmit` → `npm run build`.
- **Push to `main`:** same checks, then `opennextjs-cloudflare build` + `deploy`.

Repository setup (Settings → Secrets and variables → Actions):

| Type | Name | Value |
| --- | --- | --- |
| Secret | `CLOUDFLARE_API_TOKEN` | API token with *Workers Scripts: Edit*, *Workers R2 Storage: Edit* (create from the "Edit Cloudflare Workers" template) |
| Secret | `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare account ID |
| Variables | `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_PAYPAL_CLIENT_ID`, `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_R2_PUBLIC_URL`, … | Same names as in `.env.example` |

Runtime secrets (Stripe, Supabase, Resend …) live on the Worker (`wrangler secret put`), not in GitHub.
Create a GitHub *Environment* named `production` (optionally with required reviewers) — the deploy job uses it.

## 4. Project map

```
src/app/                 Routes: / /timings /sevas /sevas/samigiri /calendar /donate /media /visit
src/app/api/             bookings · volunteers · newsletter · donations/{checkout,paypal}
                         webhooks/stripe · media/[...key] (R2) · calendar (.ics feed)
src/components/          UI (header, bars, forms, donate hub, gallery, checklist …)
src/lib/site.ts          Temple facts, social links, funds, nav — single source of truth
src/lib/hours.ts         Eastern-Time open/closed logic (+ US public holidays)
src/lib/panchangam.ts    Today's Panchangam (computed for Pomona; CMS override supported)
src/lib/cms/             Sanity GROQ client + mock fallback content
src/lib/visit.ts         Highway route overviews & parking text (edit to add exact exits)
src/lib/sevas.ts         Seva catalog        src/lib/samigiri.ts  Pooja item lists
sanity/index.ts          Schema definitions for the Studio
supabase/schema.sql      Database tables + RLS
wrangler.jsonc           Worker config (nodejs_compat, R2 bindings, vars)
```

## 5. Things the temple office should review

- **Pooja times, festival dates, seva list, samigiri lists, parking and highway text** are reasonable defaults / samples. Publish the real
  schedule in Sanity and edit `src/lib/{sevas,samigiri,visit}.ts` as needed.
- **Panchangam** is computed astronomically for sunrise in Pomona and can differ from printed almanacs near boundaries; use the
  *Panchangam Override* document for authoritative daily values.
- Set `NEXT_PUBLIC_TEMPLE_EIN` so receipts and the footer show the 501(c)(3) EIN.
- Add Cloudflare WAF rate-limiting (or Turnstile) on `/api/*` before heavy promotion; forms already include a honeypot and server-side validation.

## 6. Notes on the design system ("Temple Stone & Brass")

Limestone `#F9F6F0` background · white cards with `#E6DFD3` borders · Deep Temple Teak `#2A211C` text · Sacred Kumkum `#9B2226` CTAs ·
Antique Brass `#B8860B` accents · Tulasi Green `#2D6A4F` live status. Fonts: Cormorant Garamond (headings) and Plus Jakarta Sans (body) via `next/font/google`.
Tokens live in `src/app/globals.css` (`@theme`).
