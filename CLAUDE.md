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
- **Routing:** `src/App.tsx` defines the routes, with `/` mapped to `pages/Homepage.tsx` and `/history` mapped to `pages/HistoryPage.tsx`. `Footer` is rendered outside `<Routes>`, so it shows on every page. `NavBar` exists but isn't mounted yet.
- **Pages vs components:** each page in `src/pages/` assembles section components from `src/components/`. The homepage is made of Hero, About, Services, Resume and Contacts. The history page alternates `Timeline` entries with milestone blocks. Each component is a single default-exported function component.
- **Styling:** Tailwind v4 is loaded through the `@tailwindcss/vite` plugin and `@import "tailwindcss"` in `src/index.css`. There is no `tailwind.config.js`; any theme customization goes in CSS. `index.css` also defines CSS custom properties (`--text`, `--bg`, `--accent`, etc.) with a `prefers-color-scheme: dark` override, left over from the Vite template. `App.css` is empty.

## TypeScript constraints

`tsconfig.app.json` enables `verbatimModuleSyntax`, which means type-only imports must use `import type`. It also enables `erasableSyntaxOnly`, which rules out `enum`, `namespace` and constructor parameter properties. Finally, `noUnusedLocals` and `noUnusedParameters` are on, so an unused variable or parameter fails `npm run build`.


## Working Rules

- Never modify files without my explicit approval.
- Before implementing changes, explain the proposed approach.
- List all files you intend to create or modify.
- Wait for my confirmation before proceeding.
- Never modify Figma.
- Preserve the existing project architecture and dependencies.