# Adventures in Ecuador (AVE) — CIMA: Chimborazo

Single-page bilingual (ES/EN) landing page for the documentary series **CIMA: Chimborazo**, built for potential sponsors and brand partners.

## Stack

- React 18 + TypeScript (strict) + Vite 5
- Tailwind CSS 3

## Getting started

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check (tsc) + production build into dist/
npm run preview  # preview the production build
```

## Structure

- `src/data/content.ts` — all copy (Spanish + English), WhatsApp links, and social links.
- `src/context/LanguageContext.tsx` — language state (defaults to Spanish `es`).
- `src/components/` — UI sections and shared controls (Navbar, Hero, About, Brand Promise, Categories, Partnership Tiers, Team, Closing CTA, Footer, floating CTA, WhatsApp button, icons).

## Brand notes

- The brand name is localized — **"Aventuras en Ecuador"** (es) / **"Adventures in Ecuador"** (en) — while the acronym is always **AVE**.
- The `<title>` stays in English regardless of the selected language.
- The WhatsApp phone number lives only inside the `wa.me/...` hrefs in `src/data/content.ts`; it is never rendered as visible text.

## Placeholder assets (replace before launch)

- `public/images/ave-logo.png`
- `public/images/chimborazo-hero.jpg`
- `public/images/cima-poster-en.jpg` (English key art, portrait — used by the footer preview)
- `public/images/cima-poster.jpg`
- `public/media/el-peso-de-la-cima-poster.jpg` (soundtrack artwork, square)
- `public/media/cima-music.mp3` (generated silent placeholder)
- `public/media/cima-theme.mp4` (empty placeholder — drop in the real themed MP4)
- `public/media/cima-teaser.mp4` (empty placeholder — drop in the real teaser)

Regenerate placeholder images/music with:

```bash
powershell -ExecutionPolicy Bypass -File scripts/generate-placeholders.ps1
```