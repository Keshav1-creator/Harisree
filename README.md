# Harisree Jeevan's Music Academy

Website for Harisree Jeevan's Music Academy, Kozhikode. React 19 + Vite, deployed to Cloudflare (static assets with SPA fallback, see `wrangler.jsonc`).

## Scripts

```bash
npm install
npm run dev       # local dev server
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Structure

```
public/
  icons/                 PWA and touch icons (manifest.json points here)
  images/                logo and logo mark (PNG + WebP)
  images/photos/         photos, each as 480w and 800w in WebP with a JPEG fallback
src/
  main.jsx               entry
  index.css              design tokens (colour, type, spacing, radius, motion) and shared
                         primitives: .wrap .section .btn .tlink .card .tile .pill .frame
  app/                   router setup; pages other than Home are lazy-loaded
  components/
    layout/              SiteLayout, Navbar, Footer, ScrollToTop
    ui/                  small building blocks: Button, Icon, Photo, BrandMark, SectionHead
    sections/            page sections reused across pages: PageHero, CourseKeys, SwaraKeys (not used for now),
                         CourseFamilies, TeacherCard, VoiceQuote, EventCard, JoinCTA
  pages/<Page>/          one folder per route: <Page>.jsx + <Page>.module.css
  data/                  all site content: contact details, courses, faculty, events,
                         admission steps, shop catalogue
  hooks/                 useReveal (GSAP scroll reveal), usePageMeta (title + description)
  lib/                   gsap setup, swara audio, date helpers, image helpers
```

### Conventions

- **Content lives in `src/data/`.** Change a phone number, course or event there and every page updates.
- **Styling**: global tokens and primitives in `src/index.css`; everything else in CSS Modules next to the component.
- **Images**: use `<Photo name="violin" />` for local photos. It serves WebP with a JPEG fallback, sized with `srcset`, and lazy-loads unless `priority` is set. To add a photo, put `name-480` and `name-800` (`.webp` and `.jpg`) in `public/images/photos/` and add its size to `DIMENSIONS` in `src/components/ui/Photo.jsx`.
- **Motion**: add `data-reveal` to an element, or `data-stagger` to a parent, inside a page that calls `useReveal`. GSAP does nothing when the visitor prefers reduced motion. Hover effects use the CSS `translate` and `scale` properties so they never conflict with GSAP transforms.
- **Breakpoints**: 1080px (tablet, navigation collapses to the menu) and 640px (phone). Some components add 360px and 480px tweaks.

## Before going live

- `src/data/events.js`: the year of each event was assumed (2026). Confirm.
- `src/data/products.js`: star ratings and review counts are hidden until verified (`RATINGS_VERIFIED`). Confirm prices, the "Free delivery, ships in 2–4 days" line, and replace hotlinked or stand-in product photos.
- Replace the Unsplash stock photos in `public/images/photos/` with the academy's own photos, and add teacher portraits.
- Visible copy uses the live site's wording. Exceptions: "Past event" labels on event cards, the Courses/Teachers/Centres figure labels, and the "Kozhikode" locality in the MusicSchool schema in `index.html` (confirm or remove).
