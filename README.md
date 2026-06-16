# Ava Rose — Premium UGC Creator Portfolio

An award-quality, highly-animated portfolio for a UGC content creator. Built to feel like a mix of luxury beauty branding, TikTok creator culture, and modern SaaS landing pages.

## Tech stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** — custom pink / lavender / peach design system
- **Framer Motion** — reveals, stagger, carousel, magnetic buttons
- **GSAP + ScrollTrigger** — pinned horizontal video showcase
- **Lenis** — buttery smooth scrolling (synced to GSAP ticker)

## Sections

1. **Hero** — floating portrait, stagger text reveal, animated counters, moving gradient mesh, floating shapes
2. **Trusted Brands** — dual infinite marquees, glass cards, fade edges, hover-pause
3. **Featured Showcase** — GSAP pinned section, videos scroll horizontally while the page is pinned, progress bar, then releases to normal scroll
4. **Services** — staggered animated cards with gradient hover wash
5. **Results & Testimonials** — animated metric counters + auto-playing testimonial carousel
6. **About** — split layout with scroll parallax + creative-process grid
7. **Contact CTA** — animated gradient, floating blobs, glassmorphism, magnetic buttons
8. **Footer** — animated social icons, premium layout

Plus: branded intro curtain, top scroll-progress bar, mouse-following gradient, and full `prefers-reduced-motion` support.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production
```

## Customizing

- **Copy & content:** `lib/data.ts` (name, stats, brands, videos, services, metrics, testimonials, socials).
- **Colors / animations:** `tailwind.config.ts`.
- **Real images:** drop files in `/public` and pass `src` to `<Portrait src="/creator.jpg" />` in `Hero.tsx` / `About.tsx`. Without a `src` it renders a styled gradient placeholder.
- **Real videos:** swap the gradient poster in `Showcase.tsx` `VideoCard` for a `<video>`/`<Image>` element.

## Performance & accessibility

- Animations are GPU-accelerated (transform/opacity) with `will-change` hints.
- The mouse gradient writes directly to the DOM via rAF (no React re-renders).
- Lenis, GSAP pinning, and the mouse gradient are all disabled under `prefers-reduced-motion` / touch where appropriate.
