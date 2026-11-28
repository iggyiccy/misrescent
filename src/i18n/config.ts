export const locales = ['zh', 'en'] as const
export type Locale = (typeof locales)[number]

/** Chinese keeps the unprefixed URLs the site has always had; English lives under /en. */
export const defaultLocale: Locale = 'zh'

export const htmlLang: Record<Locale, string> = {
  zh: 'zh-Hant',
  en: 'en',
}

export function isLocale(value: string | undefined): value is Locale {
  return (locales as readonly string[]).includes(value ?? '')
}

/** Build a site path for a locale, e.g. localePath('en', '/about') → '/en/about'. */
export function localePath(lang: Locale, path: string) {
  if (lang === defaultLocale) return path
  if (path === '/') return `/${lang}`
  if (path.startsWith('/#')) return `/${lang}${path.slice(1)}`
  return `/${lang}${path}`
}

/** Remove a leading locale segment from a browser pathname. */
export function stripLocalePrefix(pathname: string) {
  for (const lang of locales) {
    if (pathname === `/${lang}`) return '/'
    if (pathname.startsWith(`/${lang}/`)) return pathname.slice(lang.length + 1)
  }
  return pathname
}

/** The same page in another locale. */
export function switchLocalePath(pathname: string, target: Locale) {
  return localePath(target, stripLocalePrefix(pathname))
}
