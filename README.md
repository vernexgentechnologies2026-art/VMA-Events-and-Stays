# VMA Events & Stays

Premium hospitality website for **VMA Events & Stays** — a wedding hall, a private farmhouse and an ECR villa in Tamil Nadu.

> Extraordinary Spaces. Unforgettable Moments.

## Tech stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- React Router (routing, code-split pages)
- Framer Motion (animations, reduced-motion aware)
- React Hook Form + Zod (enquiry form validation)
- Lucide React (icons)

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check and build for production
npm run preview  # preview the production build
```

> The scripts call `node` directly rather than `.bin` shims, so they work even though the project folder name contains `&` on Windows.

## Deployment (Cloudflare Workers)

The site is served as static assets by Cloudflare Workers (`wrangler.jsonc`).

```bash
npm run cf:login   # once per machine
npm run deploy     # build and publish
```

`VITE_*` variables are read at build time, so set them in `.env` on the machine that runs the deploy.

## Pages

| Route | Page |
| --- | --- |
| `/` | Home |
| `/about` | About |
| `/properties/hall` | VMA Hall |
| `/properties/farmhouse` | VMA Farmhouse |
| `/properties/ecr-villa` | VMA ECR Villa |
| `/gallery` | Gallery (category filters + lightbox) |
| `/contact` | Contact & enquiry form |
| `/privacy`, `/terms` | Privacy Policy, Terms & Conditions |
| `*` | 404 |

## Project structure

```
src/
  config/       site.ts (brand, contact details), images.ts (photo library)
  data/         properties.ts, gallery.ts, testimonials.ts
  components/
    layout/     Navbar, MobileMenu, Footer
    ui/         Button, PropertyCard, Gallery/Lightbox, EnquiryForm, WhatsAppButton, ...
  pages/        One file per route (property pages share PropertyPage.tsx)
  services/     enquiry.ts (submission abstraction)
  hooks/        useSeo.ts
  lib/          whatsapp.ts
  styles/       globals.css (design tokens)
```

## Updating content

Everything the client is likely to change lives in a few files:

- **Contact details, social links, map** — `src/config/site.ts` (phone and WhatsApp are set here once and used everywhere).
- **Photographs** — `src/config/images.ts`. Current images are temporary Unsplash placeholders; replace them with the client's own photography.
- **Property copy, amenities, capacities, policies, FAQs** — `src/data/properties.ts`. Unconfirmed facts are marked "To be confirmed" and must be filled in before launch.
- **Testimonials** — `src/data/testimonials.ts` (currently clearly marked placeholders).

## Enquiry form

No backend is connected, so pressing send opens WhatsApp with the enquiry filled in. The visitor still has to send the message there.

To connect a backend (Supabase function, email service, booking API), set an endpoint and the form will POST the enquiry as JSON:

```bash
# .env
VITE_ENQUIRY_ENDPOINT=https://your-endpoint.example.com/enquiries
```

See `src/services/enquiry.ts`. Do not commit secrets; `.env` files are git-ignored.

## Design system

| Token | Value |
| --- | --- |
| Forest Green | `#123B2A` |
| Deep Emerald | `#08291F` |
| Champagne Gold | `#C5A572` |
| Rich Gold | `#D8B36A` |
| Warm Ivory | `#F8F5EF` |
| Cream | `#EFE6D8` |
| Charcoal | `#252525` |

Typography: Playfair Display (headings) and Inter (body).

## Before launch checklist

- [ ] Replace placeholder photography
- [ ] Confirm property details (capacity, amenities, timings, policies)
- [ ] Set real email, location, social links and map embed in `src/config/site.ts`
- [ ] Replace placeholder testimonials
- [ ] Have the client approve the Privacy Policy and Terms (`src/pages/Legal.tsx`)
- [ ] Connect the enquiry endpoint
- [ ] Set the real domain in `src/config/site.ts`, `index.html`, and `public/sitemap.xml` / `robots.txt`
