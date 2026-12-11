import { useEffect, useMemo, type ReactNode } from 'react'
import { LanguageContext } from './LanguageContext'
import translate from './translate'
import type { Language, TranslationKey } from './types'
import { PATHS, type Page } from '../routes'

// The language comes from the URL (App reads it with languageFromPath), so there is no state
// here: changing language is a navigation to the other language's address.
export default function LanguageProvider({ language, children }: { language: Language; children: ReactNode }) {
  // Keeps <html lang> in step when the toggle navigates to the other language. The first
  // load already has the right value: the pre-rendered HTML sets it.
  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  const value = useMemo(
    () => ({
      language,
      t: (key: TranslationKey) => translate(language, key),
      path: (page: Page) => PATHS[language][page],
    }),
    [language],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
