import { createContext } from 'react'
import type { Page } from '../routes'
import type { Language, TranslationKey } from './types'

export type LanguageContextValue = {
  language: Language
  t: (key: TranslationKey) => string
  // The address of a page in the current language: path('history') -> '/conoscimi' or '/es/conoceme'.
  path: (page: Page) => string
}

// null outside the provider: useLanguage() turns that into a clear error.
export const LanguageContext = createContext<LanguageContextValue | null>(null)
