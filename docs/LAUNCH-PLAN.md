# Launch plan, rollback, costs and accounts

Nothing on the live site, DNS, Hospitable or billing has been changed. Every step below that touches those needs the owner's approval first.

## 1. Integrations preserved

| Integration | How it's preserved |
| --- | --- |
| Hospitable (central PMS) | Unchanged. The site embeds Hospitable's official booking widget; no separate calendar or reservation database |
| Airbnb and Vrbo sync | Unchanged, managed in Hospitable. Direct bookings block dates on both, as today |
| Live availability, dynamic and seasonal pricing | Read live by the widget from Hospitable |
| Cleaning fee, service fee, taxes | Calculated and shown by Hospitable at checkout |
| Payment processing, guest verification, booking approval (request to book) | Hospitable checkout on booking.hospitable.com, unchanged |
| Guest messaging, automated messages, cleaning schedules | Unchanged, in Hospitable. The website sends nothing to guests |
| Cancellation policy and house rules | Shown by Hospitable at checkout; website wording matches the current Hospitable rules |
| Google Vacation Rentals | The new Hospitable loader code passes Google itinerary parameters, which Hospitable requires for listings on Google |
| Analytics | The current site's only tracker is Fathom, added by Hospitable's builder. GA4 / Meta Pixel / Google Ads are ready and off until IDs are added |

## 2. Hospitable connection steps (owner, about 10 minutes)

The preview uses the same widget IDs as the current site, which already works on any website. For launch, Hospitable recommends a self-hosted widget code:

1. Hospitable > **Direct Bookings > Website** > add a site and choose **Self-hosted**.
2. Tick Nash East Townhaus and make sure the property URL is `https://nasheasttownhaus.com/book/`.
3. Click **Copy widget code**. It contains `data-site-uuid="..."` and `data-property-id="..."`.
4. Put those two values in Pages CMS > Website basics > Hospitable booking widget, and save.
5. Test in a private browser window: select dates, check the price, open checkout. Don't submit a real request.

Requirements (from Hospitable's help center): Direct Basic or Direct Premium (the property already uses Direct Premium), HTTPS, and a payout method. No upgrade should be needed.

## 3. Launch steps

1. **Preview:** Cloudflare Pages builds this repository to a `*.pages.dev` address. Review on iPhone and desktop.
2. **Widget:** do section 2 and test on the preview address.
3. **Inquiry form:** create a free key at web3forms.com with the owner's email; paste it in Pages CMS > Website basics > Contact > Inquiry form key. Send a test message.
4. **Approval:** owner approves the preview.
5. **Domain cutover (approval needed):**
   - In Cloudflare Pages > Custom domains, add `nasheasttownhaus.com` and `www.nasheasttownhaus.com`. Cloudflare shows the exact DNS records.
   - At the domain registrar, replace the records that point to Hospitable with Cloudflare's records (or move the domain's nameservers to Cloudflare, which is free).
   - In Hospitable, leave the old Direct website in place but unlinked from the domain, so it can be restored.
6. **After launch:** verify `https://nasheasttownhaus.com` loads with HTTPS, test the booking flow up to checkout, submit `sitemap-index.xml` in Google Search Console.

## 4. Rollback (under 15 minutes, plus DNS time)

- Put the registrar's DNS records back to the values Hospitable gave for its Direct website (write these down before step 5), and reconnect the domain in Hospitable > Direct Bookings > Website.
- Bookings are never affected either way: they always live in Hospitable.
- Content mistakes: every edit is a commit in GitHub, and Cloudflare Pages keeps every deployment. "Rollback" on any earlier deployment in Cloudflare restores it instantly.

## 5. Recurring costs

| Item | Cost |
| --- | --- |
| Hosting (Cloudflare Pages free plan: unlimited bandwidth, 500 builds a month) | $0 |
| Code and edit history (GitHub private repository) | $0 |
| Content editor (Pages CMS) | $0 |
| Contact form (Web3Forms free, 250 messages a month) | $0 |
| Analytics (GA4, Search Console) | $0 |
| Domain renewal | Unchanged, paid to the current registrar |
| Hospitable subscription with Direct | Unchanged. Whether a lower Direct tier is enough once the website is self-hosted is worth asking Hospitable, but nothing here assumes a saving |
| **New recurring cost** | **$0** |

## 6. SEO and analytics summary

- Unique title and description on every page; canonical URLs; Open Graph and Twitter cards with a 1200x630 photo.
- Structured data: `VacationRental` on the homepage (no ratings until real reviews are added), `FAQPage` on the FAQ.
- `sitemap-index.xml`, `robots.txt`, and redirects for common old paths in `public/_redirects`.
- Descriptive alt text on all 64 photos; AVIF/WebP at several sizes; lazy loading below the fold.
- Approximate location only (ZIP 37216, rounded coordinates); the exact address is never published.
- Lighthouse (mobile, local build): Performance 93–100, Accessibility 100, Best practices 96–100, SEO 100.
- Events sent to GA4/Meta after consent: `check_availability` (clicks, with position), `booking_search` (dates chosen), `booking_widget_view`, `gallery_open`, `contact_submit`. Clicks are never counted as reservations.
- Confirmed reservations: recorded in Hospitable, which runs the checkout. Ask Hospitable whether its Direct checkout can send a GA4 or Google Ads conversion; GA4 cross-domain linking to booking.hospitable.com is already set.
- Consent: analytics and ads tags only load after the visitor taps Accept; Google Consent Mode defaults to denied.

## 7. Needs account authorization

1. **Cloudflare account** (owner's email) connected to the GitHub repository, for the preview and hosting.
2. **Hospitable self-hosted widget code** (section 2).
3. **Domain registrar access** for the cutover (who is the registrar?).
4. **Web3Forms key** with the owner's email.
5. **Pages CMS** invite for the owner.
6. **Airbnb and Vrbo listing links** and real reviews to quote, plus bed sizes per bedroom.
7. Optional: GA4 property, Search Console, Meta Pixel, Google Ads IDs, in the owner's Google/Meta accounts.
