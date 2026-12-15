# Business information still required

Nothing on this list was invented for the website. Each item is either hidden until supplied or clearly marked as a placeholder or sample. Work through this list before launch.

## 1. Contact and identity (set as environment variables; see `.env.example`)

| Item | Variable | Where it appears |
| --- | --- | --- |
| WhatsApp number (international format) | `NEXT_PUBLIC_WHATSAPP_NUMBER` | Floating button, header, every WhatsApp CTA |
| Phone number | `NEXT_PUBLIC_CONTACT_PHONE` | Contact page, footer, structured data |
| Email address | `NEXT_PUBLIC_CONTACT_EMAIL` | Contact page, footer, privacy policy, structured data |
| Street address and postal code | `NEXT_PUBLIC_STREET_ADDRESS`, `NEXT_PUBLIC_POSTAL_CODE` | Contact page, footer, structured data (city is already "Jaipur, Rajasthan, India") |
| Business hours | `NEXT_PUBLIC_BUSINESS_HOURS` | Contact page |
| Google Maps embed URL and link | `NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL`, `NEXT_PUBLIC_GOOGLE_MAPS_LINK` | Contact page (click-to-load) |
| Instagram / Facebook URLs | `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_FACEBOOK_URL` | Footer, structured data `sameAs` |
| Domain | `NEXT_PUBLIC_SITE_URL` | Canonicals, sitemap, social cards |
| Registered business name (if different) | `NEXT_PUBLIC_LEGAL_ENTITY_NAME` | Privacy policy |
| Final logo artwork | replace `KhejriMark` in `src/components/brand/Logo.tsx`, plus `src/app/icon.svg`, `src/app/favicon.ico`, `public/brand/*` | Header, footer, favicon, structured data |

## 2. Enquiry delivery

- [ ] Create a Resend account, verify the sending domain, and set `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` and `ENQUIRY_TO_EMAIL`.
- [ ] Optional: CRM or automation webhook (`CRM_WEBHOOK_URL`, `CRM_WEBHOOK_SECRET`).
- [ ] Decide on a reply-time promise. None is shown at the moment; the confirmation says "as soon as we can".

## 3. Services and FAQ answers (provisional)

Confirm that Khejri Journeys actually provides each of these, then edit `src/data/services.ts` and `src/data/faqs.ts`:

- [ ] Private air-conditioned car with driver
- [ ] Airport **and** railway station transfers, including flight tracking
- [ ] Hotel booking (heritage, palace, boutique)
- [ ] English-speaking licensed guides; other languages on request
- [ ] Family and group travel; connecting rooms "where available"
- [ ] Domestic flights and trains arranged where useful
- [ ] Trip support on WhatsApp during the journey
- [ ] Special-interest tours (photography, textiles, architecture, birdwatching)
- [ ] Luxury train experiences (linked from the homepage tile; currently routed to the planner)

## 4. Sample packages (`src/data/packages.ts`)

All eight packages are flagged `isSample: true` and described on the site as sample itineraries.

- [ ] Review each route, day plan and overnight stop.
- [ ] Confirm the **typical inclusions and exclusions**, which are shared across packages via `standardInclusions` and `standardExclusions`.
- [ ] Confirm package-specific extras: desert camp night, safari permits, houseboat, and the Delhi–Varanasi flight.
- [ ] Decide which packages are `featured`; the homepage shows six.

## 5. Destination facts (`src/data/destinations.ts`)

Facts are general and well established, but please check:

- [ ] "Getting there" notes, especially Jaisalmer flight availability.
- [ ] Ranthambore season wording (park zones close in the monsoon) and permit advice.
- [ ] Taj Mahal Friday closure.
- [ ] Suggested durations.

## 6. About page (`src/app/about/page.tsx`)

- [ ] Optional: founder or team names, founding year, and the agency's real story. Only add verified facts.
- [ ] Any registrations or memberships (for example Ministry of Tourism approval, or state tourism or industry associations), but **only** if they are held and current.

## 7. Testimonials (`src/data/testimonials.ts`)

- [ ] Add genuine reviews only, with the traveller's permission, and set `verified: true`.
- [ ] Then set `NEXT_PUBLIC_SHOW_TESTIMONIALS=true`.

## 8. Legal pages: owner and legal review required

The pages exist as starter templates. Passages that need input are highlighted on the pages themselves and marked `<Review>` in the code.

**Privacy Policy** (`src/app/privacy-policy/page.tsx`)
- [ ] Registered name, address and registration numbers
- [ ] Legal basis wording (DPDP Act 2023 / GDPR), confirmed with advice
- [ ] Actual service providers (hosting, email, analytics)
- [ ] International transfer safeguards
- [ ] Data retention periods
- [ ] Grievance officer or privacy contact, if required

**Terms and Conditions** (`src/app/terms-and-conditions/page.tsx`)
- [ ] Booking confirmation process, deposit and balance, payment methods, currency, taxes
- [ ] Change fees
- [ ] Supplier responsibility and limitation of liability
- [ ] Force majeure
- [ ] Governing law and jurisdiction

**Cancellation and Refund Policy** (`src/app/cancellation-policy/page.tsx`)
- [ ] Cancellation charges by notice period. No percentages were invented.
- [ ] Wording for non-refundable supplier conditions
- [ ] Change fees
- [ ] What happens if the agency must change the trip
- [ ] Refund method, currency, timing and bank charges

**Cookie Policy** (`src/app/cookie-policy/page.tsx`)
- [ ] The tools actually enabled, with the cookie names and lifetimes they set

When everything is complete, set `NEXT_PUBLIC_LEGAL_APPROVED=true` and `NEXT_PUBLIC_LEGAL_LAST_UPDATED`.

## 9. Photography

- [ ] Replace the 81 placeholder images listed in `src/data/image-manifest.json` with licensed photographs. Each entry has a shot brief. Set `"placeholder": false` after each replacement.
- [ ] Use model releases for any identifiable people.
- [ ] Record credits where the licence requires them.

## 10. Analytics (optional)

- [ ] GA4 measurement ID, GTM container ID and/or Meta Pixel ID. The consent banner turns on automatically once any one is set.
