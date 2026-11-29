# James Lawn & Garden website

Astro site in the "Night Shift" style, with one page per suburb and a working 4-step booking form.

## Run it

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # production build
```

Needs Node 22+.

## Pages

| URL | File |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/book` | `src/pages/book.astro`: 4-step booking form |
| `/lawn-mowing-<suburb>` | `src/pages/lawn-mowing-[suburb].astro`: one page per suburb, auto-generated |
| `/api/book` | `src/pages/api/book.ts` (runs on the server): emails bookings and quote requests |
| `/sitemap-index.xml` | generated on build |

## Editing content

Almost everything is in **`src/data/site.ts`**:

- `business`: phone, email, ABN (**replace the placeholders**)
- `plans`: set `price` to a number (e.g. `45`) to show "$45 /visit", or leave `null` to show "Quote"
- `suburbs`: add a suburb and its page is created on the next build
- `reviews`: add **real** reviews only; the section hides while the list is empty
- `faqs`, `services`

Also update `SITE_URL` in `astro.config.mjs` to the real domain.

Images live in `src/assets/` and are converted to responsive WebP automatically. Swap in James's real
before/after photos with the same file names (`before.jpg`, `after.jpg`) when he has them.

## Booking emails (Resend)

1. Create a free account at resend.com and get an API key.
2. Copy `.env.example` to `.env` and fill in `RESEND_API_KEY` and `BOOKINGS_TO_EMAIL`.
3. To send from your own domain, verify it in Resend and set `BOOKINGS_FROM_EMAIL`.

With no key set, the form still works in dev: submissions are logged to the terminal.

Spam protection is a hidden honeypot field. If spam gets through, add Cloudflare Turnstile.

## Deploy (Railway)

The site runs as a small Node server (`@astrojs/node`, standalone mode). `railway.json` already tells Railway how to build and start it.

1. Push to GitHub, then in Railway choose New Project, then Deploy from GitHub repo.
2. In the service's **Variables**, add:
   - `HOST` = `0.0.0.0`
   - `RESEND_API_KEY`, `BOOKINGS_TO_EMAIL`, `BOOKINGS_FROM_EMAIL` (see `.env.example`)
   - Railway sets `PORT` for you. Don't add it.
3. Go to Settings, then Networking, then Generate Domain to test it, then add the custom domain and set the DNS records Railway shows.

To test the production build locally:

```bash
npm run build
HOST=0.0.0.0 PORT=8080 npm start   # http://localhost:8080
```

Optional: put Cloudflare (free) in front of the domain for CDN caching and faster image loads.

## Before launch checklist

- [ ] Real phone, email, ABN in `site.ts`
- [ ] Real domain in `astro.config.mjs`
- [ ] Prices set (or leave "Quote")
- [ ] Replace AI before/after photos with real jobs
- [ ] Remove the "whole street saves" banner (`StreetBanner.astro`) unless you offer a street discount
- [ ] Date picker in `/book` shows the next 12 Mon–Sat days; hook up to real availability later (or link to Jobber/ServiceM8)
- [ ] Set up a Google Business Profile and link it to the site
