'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'

import { switchLocalePath, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'

export function LanguageSwitcher({
  lang,
  variant = 'pill',
  className,
}: {
  lang: Locale
  variant?: 'pill' | 'link'
  className?: string
}) {
  let pathname = usePathname() ?? '/'
  let target: Locale = lang === 'en' ? 'zh' : 'en'
  let href = switchLocalePath(pathname, target)
  let t = getDictionary(lang).languageSwitcher

  if (variant === 'link') {
    return (
      <Link
        href={href}
        lang={target === 'zh' ? 'zh-Hant' : 'en'}
        className={clsx(
          className,
          'transition hover:text-teal-500 dark:hover:text-teal-400',
        )}
      >
        {t.footerLabel}
      </Link>
    )
  }

  return (
    <Link
      href={href}
      lang={target === 'zh' ? 'zh-Hant' : 'en'}
      aria-label={t.aria}
      className={clsx(
        className,
        'group flex items-center rounded-full bg-white/90 px-3 py-2 text-sm font-medium text-zinc-800 shadow-lg shadow-zinc-800/5 ring-1 ring-zinc-900/5 backdrop-blur transition hover:text-teal-500 dark:bg-zinc-800/90 dark:text-zinc-200 dark:ring-white/10 dark:hover:text-teal-400 dark:hover:ring-white/20',
      )}
    >
      {t.label}
    </Link>
  )
}
