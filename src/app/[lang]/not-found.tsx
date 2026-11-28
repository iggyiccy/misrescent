import { headers } from 'next/headers'

import { Button } from '@/components/Button'
import { Container } from '@/components/Container'
import { defaultLocale, isLocale, localePath, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

// not-found.tsx receives no params, so the locale is read from the URL the
// middleware forwarded.
function currentLocale(): Locale {
  let segment = headers().get('x-locale') ?? ''
  return isLocale(segment) ? segment : defaultLocale
}

export default function NotFound() {
  let lang = currentLocale()
  let t = getDictionary(lang)

  return (
    <Container className="flex h-full items-center pt-16 sm:pt-32">
      <div className="flex flex-col items-center">
        <p className="text-base font-semibold text-zinc-400 dark:text-zinc-500">
          404
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
          {t.notFound.title}
        </h1>
        <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">
          {t.notFound.body}
        </p>
        <Button
          href={localePath(lang, '/')}
          variant="secondary"
          className="mt-4"
        >
          {t.notFound.back}
        </Button>
      </div>
    </Container>
  )
}
