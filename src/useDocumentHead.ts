import { useEffect } from 'react'
import type { Page } from './routes'
import { getHead } from './seo'
import type { Language } from './translations/types'

// Keeps <head> in step with the page in the browser. Crawlers read the static HTML written by
// the build; this covers navigation inside the app (and the dev server, which has no pre-render).
// The tags it writes are the ones marked data-head; it never touches the rest of <head>.
export default function useDocumentHead(language: Language, page: Page | null) {
  useEffect(() => {
    const { title, tags } = getHead(language, page)
    document.title = title
    document.head.querySelectorAll('[data-head]').forEach((element) => element.remove())
    for (const { tag, attrs, text } of tags) {
      const element = document.createElement(tag)
      for (const [name, value] of Object.entries(attrs)) element.setAttribute(name, value)
      if (text) element.textContent = text
      element.setAttribute('data-head', '')
      document.head.append(element)
    }
  }, [language, page])
}
