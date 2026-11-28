import { type Metadata } from 'next'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import { isLocale, localePath, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { languageAlternates } from '@/i18n/metadata'
import { type ArticleWithSlug, getAllArticles } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'

type Params = { lang: string }

function resolveLang(lang: string): Locale {
  return isLocale(lang) ? lang : 'zh'
}

function Article({
  article,
  lang,
  cta,
}: {
  article: ArticleWithSlug
  lang: Locale
  cta: string
}) {
  return (
    <article className="md:grid md:grid-cols-4 md:items-baseline">
      <Card className="md:col-span-3">
        <Card.Title href={localePath(lang, `/articles/${article.slug}`)}>
          {article.title}
        </Card.Title>
        <Card.Eyebrow
          as="time"
          dateTime={article.date}
          className="md:hidden"
          decorate
        >
          {formatDate(article.date)}
        </Card.Eyebrow>
        <Card.Description>{article.description}</Card.Description>
        <Card.Cta>{cta}</Card.Cta>
      </Card>
      <Card.Eyebrow
        as="time"
        dateTime={article.date}
        className="mt-1 hidden md:block"
      >
        {formatDate(article.date)}
      </Card.Eyebrow>
    </article>
  )
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  let lang = resolveLang(params.lang)
  let t = getDictionary(lang)
  return {
    title: t.articles.metaTitle,
    description: t.articles.intro,
    alternates: languageAlternates(lang, '/articles'),
  }
}

export default async function ArticlesIndex({ params }: { params: Params }) {
  let lang = resolveLang(params.lang)
  let t = getDictionary(lang)
  let articles = await getAllArticles(lang)

  return (
    <SimpleLayout title={t.articles.title} intro={t.articles.intro}>
      <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
        <div className="flex max-w-3xl flex-col space-y-16">
          {articles.map((article) => (
            <Article
              key={article.slug}
              article={article}
              lang={lang}
              cta={t.articles.cta}
            />
          ))}
        </div>
      </div>
    </SimpleLayout>
  )
}
