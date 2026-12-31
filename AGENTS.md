# AGENTS.md

Guidance for coding agents working in this repository. `CLAUDE.md` only imports this file.

## Project

Personal portfolio site for Daniel Cordero (static home page plus a blog article, Memphis 80s/90s maximalist design on a dark warm background, bilingual ES/EN). Next.js 14 App Router + TypeScript + Tailwind CSS + Framer Motion + Lucide icons. Deployed on Vercel with no extra config.

## Commands

```bash
npm run dev      # dev server at http://localhost:3000
npm run build    # production build
npm run start    # serve the build
npm run lint     # next lint (next/core-web-vitals)
npm run typecheck # tsc --noEmit
npm run build && npm test # Playwright against the production build
npx playwright test -c pruebas-produccion # against https://corderofolio.vercel.app
```

Use npm only (`npm ci`). `package-lock.json` is the single lockfile; do not add `yarn.lock`.

## Architecture

The home page (`app/page.tsx`) composes section components in order: Navbar → Hero → Skills → Projects → Services → Blog → Contact → Footer. The only article lives at `app/blog/brokk-software-factory/page.tsx` (Navbar → Article → Footer, its own metadata, listed in `public/sitemap.xml`); outside `/`, Navbar and Footer links point to `/#section`. Sections are told apart by alternating opaque backgrounds (`bg`, `accent-orange`, `bg-soft`, `accent-pink`, `cream`, `ink`) joined by a `SectionCut`, whose `text-*` class must match the previous section's background. On orange, pink and cream, text placed directly on the background is `text-ink`; cards stay dark with light text.

**All content lives in `lib/content.ts`** — texts, skill groups, services, projects, contacts, and the `t` translation object. To change any copy, project, skill, or contact info, edit only that file; components are presentation-only and read from it. Every user-facing string is typed as `{ es: string; en: string }`.

**Language system:** `lib/language-context.tsx` provides a React context (`useLanguage()`) with the current `lang` ("es" | "en"), persisted to `localStorage` and auto-detected from the browser on first visit. `app/layout.tsx` wraps everything in `LanguageProvider`. Because language is client state, every section component is `"use client"` and renders strings as `t.section.key[lang]`.

**Icons:** content entries reference icons by string name (e.g. `icon: "layout"`); each component maps those names to Lucide components via a local `icons` object. Adding a new icon name in content requires adding it to the consuming component's map.

**Styling (Memphis system):**
- Theme tokens are in `tailwind.config.ts`: `ink` (warm black for borders/shadows/text-on-accent), `cream`/`cream-dim` (text), warm `bg`/`bg-soft`/`bg-card` plum backgrounds, and five clashing accents `accent-pink/yellow/teal/orange/purple`. Hard offset shadows via `shadow-hard(-sm/-lg)` (ink) and `shadow-hard-{accent}`. Fonts are CSS variables set in `app/layout.tsx`: `--font-sans` = Space Grotesk, `--font-display` = Archivo Black (single weight — never add `font-bold` to `font-display` elements), `--font-mono` = Space Mono.
- `app/globals.css` defines the shared utility classes: `container-app`, `section`, `section-title`, `section-eyebrow` (sticker-style; rotation + `!bg-accent-*` override at call site), `card-hard`, `btn-hard`, `btn-hard-outline`, `sticker`, `text-hard-shadow`, `text-outline`, `divider-zig` (color via `--zig-color`, only inside Services), `noise-overlay`, `card-tap`. Prefer these over re-inventing per section.
- Geometry convention: cards/frames/buttons are square (`rounded-none`), stack chips and dots are pills (`rounded-full`). Cards get small alternating rotations (`±rotate-1`) that straighten on hover.
- Per-item accent colors come from content data (`color`/`accent` hex fields) applied via inline `style` — typically `boxShadow: \`6px 6px 0 0 ${color}\`` and solid `backgroundColor` icon chips (no alpha suffixes).
- Decorative components live in `components/memphis/`: `Shapes.tsx` (SVG squiggles/crosses/donuts/etc.), `Confetti.tsx` (per-section scattered shapes, one `variant` per section), `SectionCut.tsx` (straight step/diagonal edge, no rounded shapes, on top of each section; shifts slightly with scroll, still under reduced motion).

**Animations:** scroll-reveal is centralized in `components/Reveal.tsx` (Framer Motion `whileInView`, respects `prefers-reduced-motion`). Wrap new section content in `<Reveal>` with a small `delay` stagger rather than writing new motion variants. Ambient motion (wiggle, spin-slow, float) is pure CSS from `tailwind.config.ts` and is frozen globally by the reduced-motion media query in `globals.css`.

## Conventions

- `pruebas-produccion/` runs against the live site after each deploy. Do not edit it as part of a ticket; keep section ids (`#home`, `#skills`, `#projects`, `#services`, `#blog`, `#contact`) stable, since it checks them.
- Path alias `@/*` maps to the repo root (e.g. `@/lib/content`).
- Site copy, commit messages, and README are written in Spanish; keep both `es` and `en` fields filled when adding content.
