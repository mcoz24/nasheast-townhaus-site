# Project notes

Living document for anyone continuing this work. Update after significant changes.

## Status (2026-12-12)

- Redesigned site built and tested locally; all pages complete.
- Not yet hosted publicly. Live site untouched.
- Waiting on owner accounts: see LAUNCH-PLAN.md section 7.

## Design decisions

- **Palette** (from the brief, checked against the photos: white walls, black window frames, oak floors, charcoal and cognac leather): ivory `#F7F5F0`, linen `#E8E2D8`, charcoal `#242321`, taupe `#A89B8B`, espresso `#493B32` (buttons), brass `#B29A72` (focus rings, hairlines only; too low-contrast for text).
- **Type:** Bodoni Moda (variable, optical sizes) for headings, Jost for text. Self-hosted, no Google Fonts requests. Jost's geometric Bauhaus roots nod to "Haus".
- **Wordmark:** NASHEAST in spaced Jost capitals + *Townhaus* in Bodoni italic, echoing the existing logo's caps + script pairing.
- **Signature surfaces (from the house itself):** charcoal board-and-batten texture on dark bands, headers, menu and footer (the front of the townhouse is board-and-batten); a brass line drawing of the townhouse front (`Facade.astro`: gable, stacked window pairs, stone base, lap-sided wing with garage); a thin inset "window casing" frame on key photos.
- **Copy tone:** plain and specific, no slogans (owner feedback 2026-12-12: "Make Nashville yours" felt cheesy). The hero headline is simply the name.
- **Motion:** hero crossfade with slow zoom, one fade-up reveal style, rooftop parallax, tab and lightbox transitions. All off under reduced motion.
- **Hero:** the main living room with fireplace; rotates to rooftop, bedroom and second living room.
- Exterior photos with hand-drawn circles (Hospitable #41, #43) and the old logo image (#62) are left out of the gallery.

## Facts used (verified from the live site and Hospitable checkout on 2026-12-12)

10 guests, 4 bedrooms, 6 beds, 3.5 baths, check-in after 3 PM, checkout by 11 AM, no pets, no smoking, no parties or events, request-to-book, free parking on premises, amenities as in `amenities.json`. Rooftop details (turf, cornhole, Adirondack chairs, sectional, fire table), bunk room and soaking tub come from the listing photos. 13 minutes to Broadway is from the owner's brief.

Not yet known, so not stated: bed sizes per room, which rooms are on which level, guest reviews, cancellation policy wording, public email/phone.

## Known issues / next improvements

- Reviews section is hidden until real reviews are added.
- Contact form needs a Web3Forms key before it sends.
- Neighborhood places should be re-checked every few months (marked "Last reviewed").
- Next: add bed sizes, real reviews, and a seasonal "Events in Nashville" guide for SEO.
