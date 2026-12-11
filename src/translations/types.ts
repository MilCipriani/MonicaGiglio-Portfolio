import type it from './it'

export type Language = 'it' | 'es'

export const LANGUAGES: readonly Language[] = ['it', 'es']

// Same shape as it.ts, with every string widened to `string`.
type Widen<T> = T extends string ? string : { [K in keyof T]: Widen<T[K]> }
export type Translations = Widen<typeof it>

// Every dotted path that ends in a string: 'nav.services', 'timeline.roots.title', ...
type Paths<T> = {
  [K in keyof T & string]: T[K] extends string ? K : `${K}.${Paths<T[K]>}`
}[keyof T & string]
export type TranslationKey = Paths<Translations>
