# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Personal/portfolio website for Monica Giglio, built with React 19 + TypeScript + Vite 8 and styled with Tailwind CSS v4. It is at an early scaffold stage: most components are placeholders that render only their own name.

## Commands

- `npm run dev`: start the Vite dev server with HMR
- `npm run build`: type-check (`tsc -b`) and then build to `dist/`
- `npm run lint`: run ESLint on the whole project
- `npm run preview`: serve the production build locally

There is no test framework set up.

## Architecture

- **Entry:** `src/main.tsx` wraps `<App />` in `BrowserRouter`, which sits outside `StrictMode`. Routing uses the `react-router` package (v8), not `react-router-dom`, so import from `'react-router'`.
- **Routing:** `src/App.tsx` defines the routes, with `/` mapped to `pages/Homepage.tsx` and `/history` mapped to `pages/HistoryPage.tsx`. `Footer` is rendered outside `<Routes>`, so it shows on every page. `NavBar` is mounted above `<main>` and is fixed (24px from the top), so it overlaps the top of the page.
- **Links:** use `Link` from `'react-router'` only for navigation to another route (for example `/history`). Links that scroll to a section use plain `<a>` anchors, because react-router does not scroll to hash targets. Section ids are `services` and `contacts`. Within the same page use `href="#id"`; from the NavBar, which also shows on other routes, use `href="/#id"`. External links use `<a target="_blank" rel="noopener noreferrer">`.
- **Pages vs components:** each page in `src/pages/` assembles section components from `src/components/`. The homepage is made of Hero, About, Services, Resume and Contacts. The history page alternates `Timeline` entries with milestone blocks. Each component is a single default-exported function component.
- **Styling:** Tailwind v4 is loaded through the `@tailwindcss/vite` plugin and `@import "tailwindcss"` in `src/index.css`. There is no `tailwind.config.js`; all theme customization goes in CSS. `src/index.css` holds the global design system (see below) and `src/App.css` is reserved for component-specific styles. Both are imported in `src/main.tsx`, in that order.

## Design system

The global design system lives in `src/index.css`. The values come from the HomePage frame in Figma (desktop, 1440px only, no responsive breakpoints yet).

- **Units:** use `rem` for all dimensions, spacing, font sizes and radii. Use `px` only for borders and strokes. The root font size stays at 16px (100%).
- **Theme:** light theme only. There is no dark mode.
- **Font:** Montserrat, loaded from local TTFs in `src/assets/font/` through `@font-face` (weights 400, 500, 600). Do not add Google Fonts or other external font requests.
- **Line-height:** 1.4 everywhere (`--leading-base`).
- **Tokens:** defined in an `@theme static` block, so each one is both a CSS variable and a Tailwind utility (for example `bg-navy`, `text-heading`, `rounded-card`, `max-w-content`).
  - Colors: `--color-navy` (text, primary buttons, icons), `--color-gold` (all strokes and underlines), `--color-white`.
  - Type sizes: `--text-display` (3rem), `--text-feature` (2.5rem), `--text-heading` (2.25rem), `--text-subtitle` (1.5rem), `--text-body` (1rem), `--text-small` (0.875rem). Tailwind's default `--text-*` and `--leading-*` scales are reset on purpose, so `text-sm`, `text-2xl` and `leading-*` do not exist. Font weights use Tailwind's `font-normal`, `font-medium` and `font-semibold`.
  - Radii: `--radius-pill`, `--radius-card` (2.25rem), `--radius-media` (1.25rem).
  - Width: `--container-content` (52.5rem, 840px).
- **Non-utility tokens** (in `:root`): `--space-N` (N × 0.25rem, matching Tailwind's spacing scale, so `--space-4` equals `p-4`), `--section-gap` (16.5rem), `--control-height` (2.75rem), `--border-width` (3px), and the overlays `--overlay-hero` and `--overlay-card-start`.
- **Buttons and links:** `.button-primary` (pill button) takes a color modifier, `--blue` or `--white`. `.link-primary` (gold underlined text link) works the same way, with `--blue` or `--white` for the text color. Both live in `src/index.css`.
- **Base styles** sit in `@layer base`, so Tailwind utilities can override them. Global `h1` is display size at weight 600, and `h2` is heading size at weight 400.
- **Container:** use the `.site-container` class (840px, centered). It is deliberately not called `.container`, because Tailwind ships a `container` utility that would override it.
- **Where styles go:** components use the tokens through utilities or `var(--...)`, never hardcoded hex or px values. Component-specific CSS goes in `src/App.css`, ideally inside `@layer components`. Do not add animations, transitions or hover states until requested.
- **Known gaps:** no gutter or mobile values exist yet because Figma has no mobile frame. The Servizi background pattern overflows the section horizontally by design and is clipped with `clip-path` on `.services` to avoid horizontal scroll.

## TypeScript constraints

`tsconfig.app.json` enables `verbatimModuleSyntax`, which means type-only imports must use `import type`. It also enables `erasableSyntaxOnly`, which rules out `enum`, `namespace` and constructor parameter properties. Finally, `noUnusedLocals` and `noUnusedParameters` are on, so an unused variable or parameter fails `npm run build`.


## Working Rules

- Never modify files without my explicit approval.
- Before implementing changes, explain the proposed approach.
- List all files you intend to create or modify.
- Wait for my confirmation before proceeding.
- Never modify Figma.
- Preserve the existing project architecture and dependencies.