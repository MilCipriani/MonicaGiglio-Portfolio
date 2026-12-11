# Monica Giglio

Portfolio website of Monica Giglio, Soul Coach and Naturopath, live at [monicagiglio.es](https://monicagiglio.es). The site is in Italian (at the root) and Spanish (under `/es/`), with a Homepage and a History page in each language.

## Stack

- React 19 and TypeScript
- Vite 8
- Tailwind CSS v4 (configured in CSS, no config file)
- react-router v8
- Pre-rendered at build time: every page is written as static HTML, then hydrated by React
- Hosted on Cloudflare Pages

## Commands

- `npm run dev`: development server
- `npm run build`: type-check, build and pre-render into `dist/`
- `npm run preview`: serve the build locally
- `npm run lint`: ESLint

## Structure

- `src/pages/`: the pages; `src/components/`: their sections
- `src/translations/`: Italian and Spanish copy
- `src/routes.ts`: addresses of every page in each language
- `src/seo.ts`: titles, meta tags and structured data
- `scripts/prerender.js`: writes the static HTML, the 404 page and the sitemap
- `public/`: files served as they are (`robots.txt`, `llms.txt`, the CV, icons)
