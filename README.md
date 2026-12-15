# Khejri Journeys — website

A premium, photography-led travel agency website for **Khejri Journeys** (Jaipur, Rajasthan, India), built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Framer Motion, React Hook Form and Zod.

The goal of the site is to turn international visitors into **qualified enquiries** via WhatsApp and the enquiry forms. There is no cart, payment, login or booking engine.

> **Before launch, read [`BUSINESS-INFO.md`](./BUSINESS-INFO.md).** It lists every piece of business information that still has to be supplied or confirmed, including photography, contact details, legal terms and services.

---

## Quick start

```bash
# Node 20.9+ (Node 22 LTS recommended)
npm install
cp .env.example .env.local   # fill in what you have; empty values are safe
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | Generate route types, then `tsc --noEmit` |
| `npm run check` | Lint + typecheck + build |
| `npm run images:placeholders` | Regenerate development placeholder images (Python 3 + Pillow + numpy) |

### Development vs production behaviour

Missing configuration never produces broken links or false confirmations:

| Item | Development | Production |
| --- | --- | --- |
| WhatsApp number missing | Buttons shown with a dashed outline and "(not configured)" | Floating/header buttons hidden; inline buttons fall back to "Contact us" |
| Phone / email / address / hours missing | Amber "Dev:" notes explain what to set | Hidden |
| Email/CRM not configured | Enquiry validated and **logged to the server console**; the UI says clearly it was **not delivered** | API returns 503; the UI asks visitors to use WhatsApp/email instead |
| Testimonials | Empty-state preview with instructions | Hidden unless verified testimonials exist **and** `NEXT_PUBLIC_SHOW_TESTIMONIALS=true` |
| Legal pages | "Starter template" note; sections needing review highlighted | Same until `NEXT_PUBLIC_LEGAL_APPROVED=true` |

---

## Deploying to Vercel

1. Push this folder to a Git repository and import it in Vercel (framework: Next.js; no build settings need changing).
2. Add environment variables from `.env.example` under **Project → Settings → Environment Variables**. At minimum, for a useful launch:
   - `NEXT_PUBLIC_SITE_URL` (for example `https://www.khejrijourneys.com`)
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`
   - `RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL` (after verifying the sending domain in Resend)
3. Deploy. Preview deployments are automatically blocked in `robots.txt`.
4. After the first deploy, submit `https://YOUR-DOMAIN/sitemap.xml` in Google Search Console.

`NEXT_PUBLIC_*` variables are inlined at build time, so redeploy after changing them.

---

## Project structure

```
src/
  app/                      Routes (App Router)
    page.tsx                Home
    packages/               /packages and /packages/[slug]
    destinations/           /destinations and /destinations/[slug]
    experiences/ services/ about/ contact/ plan-your-trip/ faq/
    privacy-policy/ terms-and-conditions/ cancellation-policy/ cookie-policy/
    api/enquiry/route.ts    Enquiry endpoint (validation, spam checks, rate limit, delivery)
    not-found.tsx           Custom 404
    sitemap.ts robots.ts manifest.ts icon.svg favicon.ico
  components/
    layout/                 Header, MobileNav, Footer
    sections/               HeroBanner, CTABanner, FaqSection, PageIntro, TestimonialsSection
    cards/                  PackageCard, DestinationCard, ExperienceCard, ServiceCard
    packages/               PackageFilters, ImageGallery, ItineraryAccordion, StickyEnquiryBar
    forms/                  PackageEnquiryForm, ContactForm, TripPlanner (multi-step), fields
    whatsapp/               WhatsAppButton, FloatingWhatsApp, page context
    analytics/              ConsentProvider, ConsentBanner, AnalyticsScripts, TrackView
    ui/                     Button, SectionHeading, Accordion, Breadcrumbs, States (loading/empty), DevNote
  config/
    site.ts                 Name, URL, navigation, SEO keywords
    contact.ts              Contact + social details (from environment variables)
    legal.ts                Legal-page approval status
  data/                     ALL editable content
    packages.ts destinations.ts experiences.ts services.ts faqs.ts testimonials.ts
    image-manifest.json     Every image slot: path, size, alt text, photo brief
    images.ts countries.ts
  lib/
    validation/enquiry.ts   Zod schemas shared by client forms and the API
    server/                 sanitize, rate-limit, delivery (Resend + CRM webhook), email formatting
    whatsapp.ts analytics.ts seo.ts utils.ts
  types/travel.ts           Content types (CMS-ready shapes)
  fonts/                    Self-hosted Cormorant Garamond + Manrope (OFL)
scripts/generate-placeholders.py
public/images/…             Organised image directories
```

---

## Editing content

All content lives in `src/data/`. UI components never hold copy.

- **Packages**: edit `src/data/packages.ts`. Each package has its itinerary, inclusions, exclusions, FAQs, images and categories. Adding an object creates a new page at `/packages/<slug>` automatically, and it appears in filters, the sitemap and structured data. No prices are shown anywhere, by design.
- **Destinations**: `src/data/destinations.ts` (adding one creates `/destinations/<slug>`).
- **Experiences / services / FAQs**: their respective files.
- **Navigation**: `src/config/site.ts`.
- **Colours and typography**: the `@theme` block in `src/app/globals.css`.

### Photography

Every image is registered in `src/data/image-manifest.json` with its path, intrinsic size, alt text and a **photo brief** describing the shot to source.

The files in `public/images/` are currently **generated development placeholders**: stylised illustrations in the brand palette, each labelled "PLACEHOLDER" in the corner. To replace one:

1. Source a properly licensed photograph that matches the brief (same subject, similar aspect ratio, at least the listed width).
2. Save it as a JPEG at the same path, overwriting the placeholder.
3. In the manifest, update `alt` if needed, add `"credit"` if your licence requires it, and set `"placeholder": false`. The generator never overwrites entries marked this way.

`next/image` handles responsive sizes, AVIF/WebP and lazy-loading. Hero images are preloaded, and every image sits in a fixed-ratio box, so there is no layout shift.

### Moving to a headless CMS later

The `types/travel.ts` shapes match what Sanity, Strapi or Contentful would return. To migrate, replace the arrays and getter functions in `src/data/*.ts` (`getPackage`, `getPackagesForDestination` and so on) with async CMS queries wrapped in `"use cache"`. Page components already call these helpers and need no other changes. For remote images, add the CMS host to `images.remotePatterns` in `next.config.ts`.

### Multilingual readiness

All copy is centralised in `src/data` and `src/config`, and routes have no hard-coded language assumptions. `siteConfig.languages` is the single place to declare languages. When translations are needed, add an `app/[lang]/` segment with `generateStaticParams` over those languages and localise the data files. Nothing is translated yet.

---

## Enquiries (backend)

`POST /api/enquiry` accepts three enquiry types (`package`, `trip-planner`, `contact`) validated by the same Zod schemas the forms use.

- **Validation**: server-side Zod; international phone numbers in `+<country code>` format; India-only numbers are not required.
- **Sanitisation**: Unicode normalisation; control, zero-width and bidirectional characters removed; HTML-escaped in emails.
- **Spam prevention**: hidden honeypot field plus minimum completion time (2.5 s). No CAPTCHA friction for real travellers.
- **Rate limiting**: 5 enquiries per IP per 10 minutes, held in memory per server instance. For a global limit on Vercel, swap `checkRateLimit` in `src/lib/server/rate-limit.ts` for Upstash Redis (`@upstash/ratelimit`); the call site stays the same.
- **Delivery**: email through Resend's REST API and/or a CRM webhook. A success message is shown **only** when at least one channel confirms delivery. Each enquiry gets a reference such as `KJ-1A2B3C4D`.
- **CRM integration point**: `CRM_WEBHOOK_URL` receives `{ source, reference, receivedAt, enquiry }`, which works with HubSpot, Zoho, Make, Zapier, n8n and similar. To add a native integration, extend `deliverEnquiry()` in `src/lib/server/delivery.ts`.
- **Secrets** (`RESEND_API_KEY`, `CRM_WEBHOOK_SECRET`) are server-only and never sent to the browser.

## WhatsApp

- The number is set in one place, `NEXT_PUBLIC_WHATSAPP_NUMBER`, and read through `src/config/contact.ts`.
- Links use the official `https://wa.me/<number>?text=<encoded message>` format and open in a new tab.
- Messages depend on context (`src/lib/whatsapp.ts`): package, destination, experience, service or general. The floating button picks up the current page's context; on package pages it sends, for example, *"Hello Khejri Journeys, I am interested in the Royal Rajasthan Journey package…"*.
- There are no automatic pop-ups.

## Analytics and consent

- GA4, GTM and Meta Pixel are optional. Set the IDs in the environment; malformed or placeholder IDs are ignored.
- **Nothing loads before consent.** The consent banner only appears once at least one tracking ID is configured. Visitors can choose accept all, essential only, or customise, and can reopen their choice from "Cookie settings" in the footer.
- Google Consent Mode v2 signals are sent alongside GA4.
- Tracked events (in `src/lib/analytics.ts`): `whatsapp_click`, `package_view`, `request_quote_click`, `enquiry_form_started`, `enquiry_form_submitted`, `plan_trip_started`, `phone_click`, `email_click`. Meta receives the standard `Lead`, `Contact` and `ViewContent` events where they apply.
- The Google Map on the contact page is click-to-load.

## SEO

- Every page has a unique title, description, canonical URL, Open Graph and Twitter card. Package and destination pages generate theirs from data.
- `sitemap.xml` (including images) and `robots.txt` are generated; preview deployments are noindexed.
- Structured data: `TravelAgency` + `Organization` (verified fields only; phone, email, address and social profiles appear only once configured), `WebSite`, `BreadcrumbList` on every inner page, `TouristTrip` for packages, `TouristDestination` for destinations, and `FAQPage`.
- Semantic landmarks, one `h1` per page, ordered headings, and breadcrumbs.

## Accessibility and performance

- Skip link; keyboard-operable navigation, dropdowns, mobile menu (with focus trap and Escape), accordions (WAI-ARIA pattern), gallery lightbox (native `<dialog>`) and multi-step form (focus moves to each step heading).
- Visible focus rings, labelled form controls, `aria-invalid` and `aria-describedby` on errors, and live regions for status.
- `prefers-reduced-motion` is respected by Framer Motion and all CSS animations.
- Fonts are self-hosted with `next/font/local` (no third-party request, swap display). Only the Framer Motion `domAnimation` feature set is loaded.

### Measured results (local production build, Lighthouse 13, simulated throttling)

| Page | Mobile perf. | Desktop perf. | Accessibility | Best practices | SEO | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| `/` | 95 | 100 | 100 | 100 | 100 | 0 |
| `/packages/royal-rajasthan-journey` | 90 | 100 | 100 | 100 | 100 | 0 |
| `/destinations/jaipur` | 96 | — | 100 | 100 | 100 | 0 |
| `/contact` | 97 | — | 100 | 100 | 100 | 0 |
| `/plan-your-trip` | 97 | 100 | 100 | 100 | 100 | 0 |

These were measured on `localhost` with placeholder images. Real photography and a CDN will change the numbers, so re-test after launch with PageSpeed Insights. The package page's mobile score is mostly limited by form JavaScript (React Hook Form + Zod); lazy-loading the enquiry card would be the next optimisation if needed.

## Testing performed

- `npm run lint`, `npm run typecheck` and `npm run build` all pass with no warnings.
- Link crawl of every internal link: 65 pages, 0 broken.
- Screenshots at 390 px, 834 px and 1440 px across 13 pages: no horizontal overflow and no console errors.
- End-to-end browser tests with Playwright: multi-step planner (validation, date order, international phone format, prefill, review, delivered confirmation), package enquiry, URL-driven filters, empty state, and mobile navigation.
- API tests: valid enquiry delivered to a mock CRM webhook (with bearer secret), invalid fields (422), honeypot and too-fast submissions (400), rate limit (429), wrong content type (415), production with no channel configured (503), and development mode (logged, not delivered).
