# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build (also runs type check + lint)
npm run lint     # ESLint only
npm run start    # Serve production build
```

## Architecture

**Stack:** Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Framer Motion

### Directory layout

```
app/                    # Next.js App Router pages
  layout.tsx            # Root layout: font injection, Navbar, Footer, metadata
  page.tsx              # Homepage — assembles all home/* sections in order
  about/                # About the practitioner
  services/qhht/        # QHHT deep-dive page
  services/regression/  # Past-life regression page
  testimonials/         # Full testimonials grid
  faq/                  # Accordion FAQ ("use client")
  contact/              # Contact + booking form ("use client")

components/
  layout/               # Navbar (sticky, scroll-aware, mobile overlay) · Footer
  home/                 # One file per homepage section (HeroSection, TrustBar, etc.)
  ui/                   # Primitives: Button, SectionLabel, AnimatedSection/Item, ParticleField

lib/
  animations.ts         # Framer Motion variants (fadeUpVariant, staggerContainer, etc.)
  testimonials.ts        # Testimonial data array
  services.ts           # Services data array

styles/globals.css      # CSS custom properties, scrollbar, selection, reduced-motion reset
tailwind.config.ts      # Extended theme: colors, fontFamily, keyframes, animations
```

### Design system

**Colors** (defined as both Tailwind tokens and CSS vars):
- `void` `#0A0A0F` — page background
- `obsidian` `#12111A` — card/section backgrounds
- `aureate` `#C9A96E` — primary gold accent
- `silk` `#F5EFE6` — primary text
- `mist` `#8C8499` — secondary/muted text
- `violet-dim` `#2E1F4A` — section tints
- `shimmer` `#E8D5A3` — hover/glow gold

**Fonts** (loaded via `next/font/google`, injected as CSS vars on `<html>`):
- `font-cormorant` → Cormorant Garamond — headings, always italic (`italic` class)
- `font-jost` → Jost — body copy, weight 300 (`font-light`) for paragraphs
- `font-cinzel` → Cinzel — section labels, small caps, heavy tracking

### Key patterns

**Scroll-reveal animations:** Wrap sections in `<AnimatedSection>` and individual items in `<AnimatedItem index={n}>`. Uses `useInView` + Framer Motion stagger. Server components that need scroll animation must be `"use client"`.

**Buttons:** Always use `<Button>` from `components/ui/Button.tsx`. Variants: `primary` (gold fill + shimmer sweep), `outline` (gold border), `ghost` (text link). Pass `href` for links, `onClick`/`type="submit"` for actions.

**Section structure:** Each section starts with `<SectionLabel>` (Cinzel, gold, `✦ LABEL ✦`), then an `<h2>` in Cormorant italic.

**Page pattern:** Inner pages follow: `pt-32 pb-24 px-6 lg:px-12 min-h-screen bg-void` wrapper, centered `max-w-4xl mx-auto`, `<SectionLabel>` → `<h1>` → content.

### Config notes

- `next.config.mjs` (not `.ts` — Next.js 14 doesn't support `.ts` config)
- Tailwind content paths cover `app/**`, `components/**`, `lib/**`
- All unescaped apostrophes in JSX must use `&apos;` — enforced by `react/no-unescaped-entities` ESLint rule
