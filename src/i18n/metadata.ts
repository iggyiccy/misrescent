import type { Metadata } from 'next'

import { htmlLang, localePath, locales, type Locale } from '@/i18n/config'

/** Canonical + hreflang links for one page, so each language is indexed separately. */
export function languageAlternates(
  lang: Locale,
  path: string,
): NonNullable<Metadata['alternates']> {
  return {
    canonical: localePath(lang, path),
    languages: Object.fromEntries(
      locales.map((locale) => [htmlLang[locale], localePath(locale, path)]),
    ),
  }
}
