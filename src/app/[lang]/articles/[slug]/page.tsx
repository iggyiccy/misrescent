import { type Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ArticleLayout } from '@/components/ArticleLayout'
import { isLocale, type Locale } from '@/i18n/config'
import { languageAlternates } from '@/i18n/metadata'
import { getArticleSlugs, loadArticle } from '@/lib/articles'

type Params = { lang: string; slug: string }

export async function generateStaticParams(): Promise<Pick<Params, 'slug'>[]> {
  let slugs = await getArticleSlugs()
  return slugs.map((slug) => ({ slug }))
}

function resolveLang(lang: string): Locale {
  return isLocale(lang) ? lang : 'zh'
}

export async function generateMetadata({
  params,
}: {
  params: Params
}): Promise<Metadata> {
  let lang = resolveLang(params.lang)
  let loaded = await loadArticle(params.slug, lang)
  if (!loaded) return {}

  return {
    title: loaded.article.title,
    description: loaded.article.description,
    alternates: languageAlternates(lang, `/articles/${params.slug}`),
  }
}

export default async function ArticlePage({ params }: { params: Params }) {
  let lang = resolveLang(params.lang)
  let loaded = await loadArticle(params.slug, lang)
  if (!loaded) notFound()

  let { article, Content, contentLang } = loaded

  return (
    <ArticleLayout article={article} lang={lang} contentLang={contentLang}>
      <Content />
    </ArticleLayout>
  )
}
