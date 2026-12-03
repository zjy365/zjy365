# CLAUDE.md

This file provides guidance for working in the `zjy365` portfolio repository (`https://zjy365.dev`).

## Development Commands

- `pnpm dev` - Start Next.js development server
- `pnpm build` - Build static export (`output: 'export'`) into `out/`
- `pnpm start` - Start Next.js production server (when not serving static `out/`)
- `pnpm lint` - Run ESLint (`eslint-config-next/core-web-vitals`)
- `pnpm exec tsc --noEmit` - Run TypeScript type check

## Project Architecture

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, and **CSS Modules** (Fold design system), statically exported for Cloudflare Pages. Legacy `/blog*` and `/zh/blog*` URLs redirect 301 to `/` via `public/_redirects`.

### Key Files & Structure

- `src/app/fonts.ts` - Self-hosted Google Fonts (`Instrument_Serif`, `Manrope`, `IBM_Plex_Mono`) exposed as CSS variables `--font-fold-serif`, `--font-fold-sans`, `--font-fold-mono`.
- `src/app/layout.tsx` - Root layout, metadata, OpenGraph/Twitter defaults (`public/og-image.png`), and analytics (`src/components/analytics.tsx`).
- `src/app/page.tsx` & `src/app/page.module.css` - Fold portfolio homepage and `Person` JSON-LD.
- `src/app/project-samples.tsx` - Client `FeaturedWork` component managing active project note, WAI-ARIA paper-sample tabs, pointer tilt, and Framer Motion `SignatureClip`.
- `src/data/resume.tsx` - Source of truth for identity (`zjy365`), contact links, and projects.
- `public/_redirects` - Cloudflare Pages 301 redirects for legacy blog routes.
- `PRODUCT.md` & `DESIGN.md` - Product boundaries and Fold design specification.
