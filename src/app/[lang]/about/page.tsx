import { type Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import { isLocale, type Locale } from '@/i18n/config'
import { getDictionary } from '@/i18n/dictionaries'
import { languageAlternates } from '@/i18n/metadata'
import org1 from '@/images/org/org1.webp'
import org2 from '@/images/org/org2.webp'
import org3 from '@/images/org/org3.webp'
import org4 from '@/images/org/org4.webp'
import org5 from '@/images/org/org5.webp'
import org6 from '@/images/org/org6.webp'

type Params = { lang: string }

function resolveLang(lang: string): Locale {
  return isLocale(lang) ? lang : 'zh'
}

function SocialLink({
  className,
  href,
  children,
  icon: Icon,
}: {
  className?: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <li className={clsx(className, 'flex')}>
      <Link
        href={href}
        className="group flex text-sm font-medium text-zinc-800 transition hover:text-teal-500 dark:text-zinc-200 dark:hover:text-teal-500"
      >
        <Icon className="h-6 w-6 flex-none fill-zinc-500 transition group-hover:fill-teal-500" />
        <span className="ml-4">{children}</span>
      </Link>
    </li>
  )
}

function MailIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M6 5a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H6Zm.245 2.187a.75.75 0 0 0-.99 1.126l6.25 5.5a.75.75 0 0 0 .99 0l6.25-5.5a.75.75 0 0 0-.99-1.126L12 12.251 6.245 7.187Z"
      />
    </svg>
  )
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  let lang = resolveLang(params.lang)
  let t = getDictionary(lang)
  return {
    title: t.about.metaTitle,
    description: t.about.metaDescription,
    alternates: languageAlternates(lang, '/about'),
  }
}

export default function About({ params }: { params: Params }) {
  let lang = resolveLang(params.lang)
  let t = getDictionary(lang).about

  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <Image
              src="https://images.unsplash.com/photo-1502987846294-e7ec70f4b393?q=80&w=2873&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              width={2873}
              height={1915}
              alt=""
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            {t.title}
          </h1>
          <div className="mt-6 space-y-7 text-base text-zinc-600 dark:text-zinc-400">
            <p>{t.greeting}</p>
            <p>{t.verse}</p>
            <p>{t.commission}</p>
            <p className="font-bold">{t.aimsHeading}</p>
            <ul>
              {t.aims.map((aim) => (
                <li key={aim}>{aim}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="lg:pl-20">
          <ul role="list">
            <SocialLink
              href={`mailto:${t.email}`}
              icon={MailIcon}
              className="mt-8 border-t border-zinc-100 pt-8 dark:border-zinc-700/40"
            >
              {t.email}
            </SocialLink>
          </ul>
        </div>
      </div>
      <div className="flex flex-col items-center pt-16">
        <h1 className="text-center text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
          {t.backgroundTitle}
        </h1>
        <div className="mt-6 max-w-2xl space-y-8 px-2 text-base text-zinc-600 dark:text-zinc-400">
          {t.background.map((block, blockIndex) => (
            <div key={blockIndex} className="space-y-2">
              {block.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          ))}
        </div>
        <h1 className="mt-8 text-center text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
          {t.statementTitle}
        </h1>
        <div className="mt-6 max-w-2xl space-y-7 px-2 text-base text-zinc-600 dark:text-zinc-400">
          <ul
            style={{ listStyleType: 'decimal' }}
            className="space-y-2 text-left"
          >
            {t.statement.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <h1 className="py-16 text-center text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
          {t.partnersTitle}
        </h1>
        <div className="flex max-w-28 justify-center pb-4 sm:max-w-lg sm:flex-row">
          <Image src={org1} alt="org1" />
          <Image src={org2} alt="org2" />
        </div>
        <div className="flex max-w-48 justify-center pb-4 sm:max-w-lg sm:flex-row">
          <Image src={org3} alt="org3" />
        </div>
        <div className="flex max-w-52 justify-center pb-4 sm:max-w-lg sm:flex-row">
          <Image src={org4} alt="org4" />
        </div>
        <div className="flex max-w-28 justify-center pb-4 sm:max-w-lg sm:flex-row">
          <Image src={org5} alt="org5" />
          <Image src={org6} alt="org6" />
        </div>
      </div>
    </Container>
  )
}
