# Andres Remedial — marketing site

Marketing website for Andres Jackson, an independent remedial massage therapist
working from The Chiro Collective in **Mornington, VIC** (Mornington Peninsula).
Built with **Next.js 16 (App Router) + Tailwind CSS v4**, designed for local SEO
and easy editing.

Live at <https://www.andresremedial.com.au>.

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Editing the site (no coding needed)

Everything the owner changes lives in **`lib/content.ts`**:

- Business & therapist name, credentials, tagline
- Phone, email, address, geo coordinates, ABN, socials
- Opening hours — `site.hours` is what visitors read, `machineHours` is the
  24-hour version Google reads. **Change both together.**
- Services (name, description, duration, price)
- About bio + credentials, health-fund rebate points, FAQs
- `awayNotice` — the leave banner; set the two dates and it takes itself down
- `contentUpdated` — bump the relevant date when you edit a page's copy, so
  `sitemap.xml` reports honest `lastModified` values

The address, hours, prices and FAQs also drive the structured data in
[`components/JsonLd.tsx`](components/JsonLd.tsx) automatically — they are read
from `content.ts`, never restated, so the two cannot disagree.

## Connecting online booking

The booking section shows a "call to book" card if no provider is configured.

1. Copy `.env.example` to `.env.local`.
2. Set `NEXT_PUBLIC_BOOKING_URL` to your booking embed URL (currently Acuity).
3. Restart `npm run dev`. The section now renders the live calendar.

Optionally set `NEXT_PUBLIC_MAP_QUERY` to fine-tune the contact map pin.

## Google Reviews

The reviews section shows **live Google reviews** when configured. When it
can't reach Google it shows a link to the Google listing — it deliberately does
**not** fall back to written testimonials, so the site can never display a
review that isn't real.

The same fetch feeds the `aggregateRating` in the structured data and the
rating badge in the hero, so the marked-up rating always matches what's on the
page. (Google treats a mismatch between the two as a violation.)

To go live:

1. In Google Cloud, create an API key and enable **Places API (New)**.
   Restrict it **by API**, and by IP if you need to — *not* by HTTP referrer:
   this call is server-to-server and sends no `Referer`, so a referrer
   restriction rejects every request.
2. Find your **Place ID** with Google's
   [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id).
3. Set `GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` in `.env.local` (and in
   your Vercel project's Environment Variables). Restart the dev server.

Notes:

- These are **server-only** secrets (no `NEXT_PUBLIC_` prefix) — the key never
  reaches the browser.
- Google's API returns **at most 5 reviews** and chooses which; this is a hard
  limit, not a bug.
- Reviews are fetched at most once a day (cached), keeping the site fast and
  API usage within Google's free monthly credit for a single business.

## Imagery and the social share card

- Photos live in `public/images/` and are rendered through `next/image`.
  Keep source files under ~2000px on the long edge; anything larger is wasted
  bytes the optimizer still has to read.
- The social share card is **generated**, not a static file:
  [`lib/og.tsx`](lib/og.tsx) draws it and the `opengraph-image.tsx` routes in
  `app/`, `app/about/` and `app/services/` each render a variant. Next wires up
  `og:image` and `twitter:image` automatically — do not add `images` to the
  `metadata` objects, it would override the generated card.
- `assets/fonts/` holds character-subset TTFs used only by that card. See
  [`assets/fonts/README.md`](assets/fonts/README.md) before changing card copy.

## SEO notes for future edits

- **Every page needs its own `alternates.canonical`.** There is deliberately no
  canonical on the root layout, because a layout-level canonical is inherited
  by any page that forgets to set one.
- **`openGraph` and `twitter` merge shallowly.** A page that sets `openGraph`
  replaces the layout's block entirely, so it must repeat `type`, `locale` and
  `siteName`. A page that sets `openGraph` but not `twitter` will serve the
  homepage's Twitter card. Copy the pattern in `app/about/page.tsx`.
- Anything wrapped in `<Reveal>` starts at `opacity: 0` and is shown by
  JavaScript. `globals.css` force-shows it under `prefers-reduced-motion` and
  `scripting: none` — keep those rules if you touch the reveal CSS.

## Design system

- **Palette:** deep green brand (`#719B7F` logo green), warm limestone, sage.
- **Type:** Spectral (display) + Hanken Grotesk (body), via `next/font`.
- **Signature:** topographic contour lines ([`components/Contours.tsx`](components/Contours.tsx))
  — the Peninsula's coastline and the body's layered fascia in one motif.
- Tokens live in [`app/globals.css`](app/globals.css) under `@theme`.

## Deploy

Pushes to `main` deploy automatically via Vercel. Set `NEXT_PUBLIC_BOOKING_URL`,
`GOOGLE_PLACES_API_KEY` and `GOOGLE_PLACE_ID` in the Vercel project's
Environment Variables.

`site.url` in `lib/content.ts` is the canonical origin (`https://www.andresremedial.com.au`);
the apex domain 308-redirects to it. Changing that value moves every canonical,
sitemap URL and structured-data URL on the site.
