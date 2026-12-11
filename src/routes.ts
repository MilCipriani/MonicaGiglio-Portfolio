import type { Language } from './translations/types'

export const SITE_URL = 'https://monicagiglio.es'

export type Page = 'home' | 'history'
export const PAGES: readonly Page[] = ['home', 'history']

// Every page in every language. Italian lives at the root (the priority language), Spanish
// under /es/. The Spanish home keeps its trailing slash because it is served from
// es/index.html (Cloudflare redirects /es to /es/); the other pages are served from
// name.html, so they have none. See scripts/prerender.js.
export const PATHS: Record<Language, Record<Page, string>> = {
  it: { home: '/', history: '/conoscimi' },
  es: { home: '/es/', history: '/es/conoceme' },
}

// '/es/' and '/es' are the same page: compare paths without the trailing slash.
export function normalizePath(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
}

// The URL decides the language: anything under /es is Spanish, everything else Italian.
export function languageFromPath(pathname: string): Language {
  return pathname === '/es' || pathname.startsWith('/es/') ? 'es' : 'it'
}

// The page at this address, or null when there is none (the 404 page).
export function pageFromPath(pathname: string): Page | null {
  const language = languageFromPath(pathname)
  const path = normalizePath(pathname)
  return PAGES.find((page) => normalizePath(PATHS[language][page]) === path) ?? null
}
