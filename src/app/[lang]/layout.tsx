import { type Metadata } from 'next'
import { notFound } from 'next/navigation'
import Script from 'next/script'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { htmlLang, isLocale, locales, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

import '@/styles/tailwind.css'

type Params = { lang: string }

export function generateStaticParams(): Params[] {
  return locales.map((lang) => ({ lang }))
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  let lang: Locale = isLocale(params.lang) ? params.lang : 'zh'
  let t = getDictionary(lang)
  let siteUrl = process.env.NEXT_PUBLIC_SITE_URL

  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title: {
      template: t.metadata.titleTemplate,
      default: t.metadata.titleDefault,
    },
    description: t.metadata.description,
    alternates: {
      types: {
        'application/rss+xml': `${siteUrl}/feed.xml`,
      },
    },
  }
}

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Params
}) {
  if (!isLocale(params.lang)) notFound()
  let lang = params.lang

  return (
    <html
      lang={htmlLang[lang]}
      className="h-full antialiased"
      suppressHydrationWarning
    >
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-11TV528SRR"
        />
        <Script id="google-analytics">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-11TV528SRR');
          `}
        </Script>
      </head>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout lang={lang}>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
