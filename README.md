# Luminae

A pixel-faithful recreation of the **Luminae** luxury wellness landing page — modern spirituality meets premium SaaS polish.

Built as a high-fidelity clone of the original Framer site, reproducing layout, typography, color, spacing, shadows, and every animation from the reference screenshots.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** for the design system
- **Framer Motion** for entrance reveals, carousels, and transitions
- **next/font** — Playfair Display (serif display), Inter (body), Poppins (brand wordmark)

## Sections

Navbar · Hero (electric-blue glow + infinite floating gallery) · Our Impact (gradient stat cards) · Our Philosophy · Programs (sticky scroll) · How It Works (auto-advancing carousel) · Stories · AI Wellness Coach (phone mockup + rotating notifications) · Free E-book (rotating image ring) · FAQ accordion · CTA · Footer (giant gradient wordmark).

## Signature animations

- Infinite right-to-left floating gallery with per-card tilt, vertical float, hover pause/zoom
- Pulsing electric-blue glow ring (4s loop) with twinkling light particles
- Slow-rotating circular e-book image ring (counter-rotated tiles stay upright)
- Staggered fade/slide-up reveals on scroll (respects `prefers-reduced-motion`)
- Auto-advancing step carousel and rotating AI notification stack

## Develop

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # production build
pnpm start    # serve production build
```

## Assets

Original imagery, the glow ring, and icons were recovered from the source site and live in `public/assets/`. The glow ring background was processed to a transparent-alpha PNG so it composites cleanly over the hero gradient.
