import portrait from './assets/portrait560px.webp'
import { PATHS, SITE_URL, type Page } from './routes'
import translate from './translations/translate'
import { LANGUAGES, type Language, type TranslationKey } from './translations/types'

// The <head> of every page, described as data. One description, two writers: the build
// (scripts/prerender.js, through renderHead) puts it in the static HTML that crawlers read,
// and the browser (useDocumentHead) swaps it on client-side navigation.

export type HeadTag = {
  tag: 'meta' | 'link' | 'script'
  attrs: Record<string, string>
  text?: string // only for <script>
}

export type Head = {
  title: string
  tags: HeadTag[]
}

const LOCALES: Record<Language, string> = { it: 'it_IT', es: 'es_ES' }

// Same addresses as in Contacts.tsx and the In Lumine links.
const EMAIL = 'naturopatagiglio@gmail.com'
const PHONE = '+34677164112'
const SOCIAL_PROFILES = ['https://instagram.com/naturopata.monica.giglio', 'https://facebook.com/monica.giglio.7']
const IN_LUMINE_URL = 'https://inlumine.es/'

const absolute = (path: string) => `${SITE_URL}${path}`

// Link-preview picture (public/preview.jpg, 1200 × 630, one for both languages). Its file name
// never changes, so after replacing it, platforms may keep showing the old one for a while:
// the Facebook Sharing Debugger and LinkedIn Post Inspector can force a refresh.
const PREVIEW_IMAGE = absolute('/preview.jpg')

const meta = (attrs: Record<string, string>): HeadTag => ({ tag: 'meta', attrs })
const link = (attrs: Record<string, string>): HeadTag => ({ tag: 'link', attrs })

export function getHead(language: Language, page: Page | null): Head {
  const t = (key: TranslationKey) => translate(language, key)

  // No page at this address: a title for the visitor, and no indexing.
  if (!page) {
    return { title: t('seo.notFound.title'), tags: [meta({ name: 'robots', content: 'noindex' })] }
  }

  const title = t(`seo.${page}.title`)
  const description = t(`seo.${page}.description`)
  const url = absolute(PATHS[language][page])
  // The portrait stays the person's image in the structured data; link previews use their own picture.
  const image = absolute(portrait)

  return {
    title,
    tags: [
      meta({ name: 'description', content: description }),
      // The canonical address of this page, and the same page in every language. x-default
      // (for any other language) is the Italian one.
      link({ rel: 'canonical', href: url }),
      ...LANGUAGES.map((code) => link({ rel: 'alternate', hreflang: code, href: absolute(PATHS[code][page]) })),
      link({ rel: 'alternate', hreflang: 'x-default', href: absolute(PATHS.it[page]) }),
      // Link previews (WhatsApp, Facebook, LinkedIn, X...).
      meta({ property: 'og:type', content: page === 'history' ? 'profile' : 'website' }),
      meta({ property: 'og:site_name', content: 'Monica Giglio' }),
      meta({ property: 'og:title', content: title }),
      meta({ property: 'og:description', content: description }),
      meta({ property: 'og:url', content: url }),
      meta({ property: 'og:locale', content: LOCALES[language] }),
      ...LANGUAGES.filter((code) => code !== language).map((code) =>
        meta({ property: 'og:locale:alternate', content: LOCALES[code] }),
      ),
      meta({ property: 'og:image', content: PREVIEW_IMAGE }),
      meta({ property: 'og:image:width', content: '1200' }),
      meta({ property: 'og:image:height', content: '630' }),
      meta({ property: 'og:image:alt', content: t('seo.previewAlt') }),
      meta({ name: 'twitter:card', content: 'summary_large_image' }),
      {
        tag: 'script',
        attrs: { type: 'application/ld+json' },
        // "<" escaped so the text can never close the <script> early.
        text: JSON.stringify(structuredData(language, page, title, description, url, image)).replace(/</g, '\\u003c'),
      },
    ],
  }
}

// schema.org data (JSON-LD): who Monica is, for search engines and AI systems. Only the
// country in the address, by choice: she doesn't want her address public.
function structuredData(language: Language, page: Page, title: string, description: string, url: string, image: string) {
  const t = (key: TranslationKey) => translate(language, key)
  const websiteId = absolute('/#website')
  const personId = absolute('/#person')

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: 'Monica Giglio',
    url: absolute(PATHS[language].home),
    image,
    jobTitle: t('seo.jobTitle'),
    description: t('about.text'),
    email: `mailto:${EMAIL}`,
    telephone: PHONE,
    address: { '@type': 'PostalAddress', addressCountry: 'ES' },
    knowsLanguage: ['it', 'es'],
    knowsAbout: t('seo.knowsAbout').split(',').map((item) => item.trim()),
    worksFor: { '@type': 'Organization', name: 'In Lumine', url: IN_LUMINE_URL },
    sameAs: SOCIAL_PROFILES,
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: absolute('/'),
        name: 'Monica Giglio',
        inLanguage: LANGUAGES,
        publisher: { '@id': personId },
      },
      person,
      {
        '@type': page === 'history' ? 'ProfilePage' : 'WebPage',
        '@id': url,
        url,
        name: title,
        description,
        inLanguage: language,
        isPartOf: { '@id': websiteId },
        [page === 'history' ? 'mainEntity' : 'about']: { '@id': personId },
      },
    ],
  }
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// The head as HTML, for the build. Every tag carries data-head so the browser can find and
// replace them on navigation.
export function renderHead({ title, tags }: Head): string {
  const lines = tags.map(({ tag, attrs, text }) => {
    const attributes = Object.entries(attrs)
      .map(([name, value]) => ` ${name}="${escapeHtml(value)}"`)
      .join('')
    return tag === 'script' ? `<script${attributes} data-head>${text ?? ''}</script>` : `<${tag}${attributes} data-head>`
  })
  return [`<title>${escapeHtml(title)}</title>`, ...lines].join('\n    ')
}
