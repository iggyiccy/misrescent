import glob from 'fast-glob'

import { defaultLocale, type Locale } from '@/i18n/config'

interface Article {
  title: string
  description: string
  author: string
  date: string
}

export interface ArticleWithSlug extends Article {
  slug: string
}

interface ArticleModule {
  default: React.ComponentType
  article: Article
}

export interface LoadedArticle {
  article: ArticleWithSlug
  Content: React.ComponentType
  /** The language the body is actually written in (falls back to Chinese). */
  contentLang: Locale
}

const CONTENT_DIR = './src/content/articles'

export async function getArticleSlugs() {
  let files = await glob(`*/${defaultLocale}.mdx`, { cwd: CONTENT_DIR })
  return files.map((file) => file.replace(/\/[^/]+\.mdx$/, ''))
}

async function importArticle(
  slug: string,
  lang: Locale,
): Promise<ArticleModule | null> {
  try {
    return (await import(
      `../content/articles/${slug}/${lang}.mdx`
    )) as ArticleModule
  } catch {
    return null
  }
}

/**
 * Load one article in the requested language. An article that has not been
 * translated yet is served in the default language instead of disappearing.
 */
export async function loadArticle(
  slug: string,
  lang: Locale,
): Promise<LoadedArticle | null> {
  let contentLang: Locale = lang
  let mod = await importArticle(slug, lang)

  if (!mod && lang !== defaultLocale) {
    contentLang = defaultLocale
    mod = await importArticle(slug, defaultLocale)
  }

  if (!mod) return null

  return {
    article: { slug, ...mod.article },
    Content: mod.default,
    contentLang,
  }
}

export async function getAllArticles(lang: Locale = defaultLocale) {
  let slugs = await getArticleSlugs()
  let loaded = await Promise.all(slugs.map((slug) => loadArticle(slug, lang)))

  return loaded
    .flatMap((entry) => (entry ? [entry.article] : []))
    .sort((a, z) => +new Date(z.date) - +new Date(a.date))
}
