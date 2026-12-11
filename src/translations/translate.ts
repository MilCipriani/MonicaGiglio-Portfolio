import it from './it'
import es from './es'
import type { Language, TranslationKey, Translations } from './types'

const dictionaries: Record<Language, Translations> = { it, es }

// 'nav.services' -> dictionary.nav.services. A missing path returns the key, which makes the gap
// visible. Plain function (not a hook) so code outside React, like the SEO head, can use it too.
export default function translate(language: Language, key: TranslationKey): string {
  let node: unknown = dictionaries[language]
  for (const part of key.split('.')) {
    node = (node as Record<string, unknown> | undefined)?.[part]
  }
  return typeof node === 'string' ? node : key
}
