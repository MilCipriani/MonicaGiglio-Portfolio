// Last step of `npm run build`. Renders every page, in every language, to static HTML in
// dist/, so crawlers that don't run JavaScript (most AI crawlers) read the full content,
// and writes the 404 page and the sitemap. It needs both builds first:
//   vite build                                         -> dist/ (the site, with index.html as template)
//   vite build --ssr src/entry-server.tsx --outDir dist-server   -> the render function for Node
// Output, as Cloudflare Pages serves it:
//   /              -> dist/index.html
//   /conoscimi     -> dist/conoscimi.html
//   /es/           -> dist/es/index.html
//   /es/conoceme   -> dist/es/conoceme.html
//   anything else  -> dist/404.html (with a 404 status)
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const serverDir = join(root, 'dist-server')

const { render, getHead, renderHead, PAGES, PATHS, SITE_URL, LANGUAGES, normalizePath } = await import(
  pathToFileURL(join(serverDir, 'entry-server.js')).href
)

const template = await readFile(join(dist, 'index.html'), 'utf8')

// Fails the build loudly if the template changed and a marker is gone, rather than
// shipping a page without content or head.
function replaceOnce(html, search, replacement) {
  if (!html.includes(search)) throw new Error(`prerender: "${search}" not found in dist/index.html`)
  return html.replace(search, () => replacement)
}

function buildPage({ url, language, page }) {
  let html = replaceOnce(template, '<html lang="it">', `<html lang="${language}">`)
  html = replaceOnce(html, '<title>Monica Giglio</title>', renderHead(getHead(language, page)))
  // data-path tells main.tsx this HTML belongs to this address, so it can hydrate it.
  // The 404 page has none: it is served for any address, so the browser renders it fresh.
  const pathAttribute = page ? ` data-path="${normalizePath(url)}"` : ''
  return replaceOnce(html, '<div id="root"></div>', `<div id="root"${pathAttribute}>${render(url)}</div>`)
}

// '/' -> index.html, '/es/' -> es/index.html, '/conoscimi' -> conoscimi.html
function fileFor(path) {
  return join(dist, path.endsWith('/') ? `${path}index.html` : `${path}.html`)
}

async function write(file, content) {
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, content)
}

for (const language of LANGUAGES) {
  for (const page of PAGES) {
    const url = PATHS[language][page]
    await write(fileFor(url), buildPage({ url, language, page }))
    console.log(`prerender: ${url}`)
  }
}

// Rendered at an address no route matches, so App shows the Italian NotFoundPage.
await write(join(dist, '404.html'), buildPage({ url: '/404', language: 'it', page: null }))
console.log('prerender: 404.html')

// Every page with its language alternates, the same pairs as the hreflang links in <head>.
const alternates = (page) =>
  [...LANGUAGES.map((code) => [code, PATHS[code][page]]), ['x-default', PATHS.it[page]]]
    .map(([hreflang, path]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${SITE_URL}${path}"/>`)
    .join('\n')

const urls = LANGUAGES.flatMap((language) =>
  PAGES.map((page) => `  <url>\n    <loc>${SITE_URL}${PATHS[language][page]}</loc>\n${alternates(page)}\n  </url>`),
)

await write(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`,
)
console.log('prerender: sitemap.xml')

// The server build was only needed to render: it is not part of the site.
await rm(serverDir, { recursive: true, force: true })
