import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'

// Build-time entry (vite build --ssr), used only by scripts/prerender.js: renders a page to
// HTML in Node, with the same tree as main.tsx so the browser can hydrate it.
export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <StrictMode>
        <App />
      </StrictMode>
    </StaticRouter>,
  )
}

// What the script needs to know about pages, languages and the head.
export { getHead, renderHead } from './seo'
export { PAGES, PATHS, SITE_URL, normalizePath } from './routes'
export { LANGUAGES } from './translations/types'
