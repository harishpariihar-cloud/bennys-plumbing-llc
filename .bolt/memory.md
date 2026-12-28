# Project memory

## Product intent & audience

- Multi-page local-SEO website for Benny's Plumbing LLC, an Arizona plumbing company (Vite + React, JSX, Tailwind, lucide-react; `@/` path alias per global instructions).
- Conversion model is strictly phone-call based: every CTA is a Call Now button using `tel:+16237450912`; no contact/quote/appointment/email forms, no chat widgets, no online booking.
- Target audience: Arizona homeowners and businesses searching plumbing-related queries (residential, commercial, emergency, drain cleaning, water heater, leak detection, pipe repair, sewer line).
- Core SEO architecture: service pages, main service-area pages, and individual service-location pages at `/{service-name}-{service-area-name}` (no nested URLs, no doorway/thin pages, only verified service+city combos).

## Brand personality & voice

- Professional, trustworthy, customer-focused plumbing trade voice; natural, original copy — never keyword-stuffed, never generic "Learn More" links.
- City-page intros must be original with real local geographic context; never template-swap city names.

## Visual design & UX direction

- Premium plumbing branding: water-drop / pipe-inspired iconography, professional blue and aqua palette, premium logo typography, custom branded favicon (favicon.ico, 32×32 PNG, 192×192 PNG, Apple touch icon) — never the default framework favicon.
- Responsive header: logo, Home, About Us, Services dropdown, Service Areas dropdown, Contact, Call Now.
- Footer: business name, verified category, phone, verified address, Google Maps listing link, verified service + location links, About, Contact, Privacy Policy, Terms, copyright.
- Mobile sticky Call Now button; accessible navigation; fast Core Web Vitals on mobile and desktop.

## Decisions, constraints & rationale

- Verification-first workflow: no founding dates, owner/employee names, years of experience, licenses, certifications, insurance details, awards, testimonials, invented addresses, hours, ratings/review counts, service locations, or emergency-service guarantees. Publish the supplied 5.0 / 2-review rating only if confirmed on the correct Google Business Profile.
- Every page: unique SEO title, unique meta description, correct canonical, one H1, proper H2/H3 hierarchy, descriptive alt text, Open Graph, valid sitemap.xml, robots.txt, 301 redirects for changed URLs, crawlable HTML, custom 404, no accidental noindex.
- JSON-LD required: LocalBusiness (plumber type), Plumber, Organization, Service, BreadcrumbList, WebSite — verified facts only.
- Internal linking per page type (homepage → services/areas/about/contact; service pages → related services + area pages; location pages → services in that city, main location pages, related locations, contact) with descriptive anchors like "Drain Cleaning in [City]".
- Before implementation: inspect bennysplumbingllc.com, review pages/sitemap/branding/existing URLs, preserve valuable URLs, configure 301s; never claim inspection if the site is unreachable.
- Build blocked pending verified facts: primary city, address, actual services, served cities, rating confirmation, hours, emergency/commercial offering. Supplied phone and official website URL are the only confirmed data so far.

## Open questions & assumptions

- Official website was unreachable at build time; assume its content must be re-attempted or supplied by user before claiming a review.
- No verified record found yet for the business at the given phone number; similarly named businesses (Ben's Plumbing DC, Benny's Plumbing IN, Benjamin's Plumbing Services Safford AZ, Benny's Plumbing and Rooter CA) must not be confused with this client.
- Awaiting user confirmation of: base city, address, service list, service-area cities, rating/review authenticity, hours, emergency + commercial offering.
- Contact page requires verified Google Maps listing link and responsive embed only if the correct listing is confirmed; no forms of any kind to be built.