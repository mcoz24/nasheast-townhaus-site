# Nash East Townhaus website

Direct-booking website for Nash East Townhaus, a 4-bedroom, 3.5-bath townhouse with a rooftop deck in East Nashville (sleeps 10).

- **Live site today:** https://nasheasttownhaus.com (Hospitable Direct website builder, unchanged by this project)
- **This repository:** the redesigned site, built to replace it after approval
- **Owner guide (iPhone):** [docs/OWNER-GUIDE.md](docs/OWNER-GUIDE.md)
- **Launch, rollback, costs and accounts:** [docs/LAUNCH-PLAN.md](docs/LAUNCH-PLAN.md)
- **Project status and decisions:** [docs/PROJECT-NOTES.md](docs/PROJECT-NOTES.md)

## How it works

| Piece | What it does | Cost |
| --- | --- | --- |
| Astro 5 (static site) | Builds fast, plain HTML pages with optimized AVIF/WebP photos | Free |
| Hospitable booking widget | Live availability, pricing, fees, taxes, checkout, payment, guest verification. Reservations stay in Hospitable and sync to Airbnb and Vrbo | Existing Hospitable plan |
| Pages CMS | Phone-friendly editor for text, photos, FAQ, amenities and reviews. Edits are saved to this repository | Free |
| Cloudflare Pages | Hosting with HTTPS; rebuilds automatically after every edit | Free |
| Web3Forms | Delivers contact-form messages to the owner's inbox | Free (250 messages a month) |
| GA4, Meta Pixel, Google Ads | Optional, off until IDs are added; only load after the visitor accepts cookies | Free |

There is **no booking database** here. The site never stores reservations, availability, guest data or payment details. Everything booking-related happens inside Hospitable's official widget and checkout.

## Editing content

All words and photo choices live in `src/data/*.json`. Photos live in `src/assets/photos/`. The owner edits these through Pages CMS (configured in `.pages.yml`); developers can edit the files directly.

| File | Controls |
| --- | --- |
| `site.json` | Headline, intro, facts, check-in times, booking widget IDs, contact links, analytics IDs |
| `spaces.json` | Room-by-room text and photos, sleeping arrangements |
| `gallery.json` | Gallery photo order, room filter and description |
| `amenities.json` | Amenity list |
| `faq.json` | Questions and answers |
| `reviews.json` | Real guest reviews (the Reviews page and homepage section appear only when there are reviews) |
| `explore.json` | Neighborhood guide, map points and itineraries |

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

Node 22. The first build optimizes every photo (a few minutes); later builds reuse the cache.

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Environment variable: `NODE_VERSION=22`
- Security headers and redirects: `public/_headers`, `public/_redirects`

## Booking widget

`src/components/BookingWidget.astro` loads Hospitable's official loader (`cdn.hsptb.com/direct-booking-widget/widget-loader.prod.js`) with `data-site-uuid` and `data-property-id` from `site.json`. The homepage date picker links to `/book/?checkin=YYYY-MM-DD&checkout=YYYY-MM-DD&adults=N`; the loader forwards those values (and UTM/gclid parameters) to the widget so dates arrive pre-filled.
