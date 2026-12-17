import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import Terminal from '@/components/cv/Terminal'

const BASE_URL = 'https://jeromedelodder.com'

const META = {
  fr: {
    title: 'CV interactif — Jérôme Delodder, Forward Deployed AI Engineer',
    description:
      'Explorez mon parcours et mes projets en ligne de commande : whoami, projects, experience, contact. Visite guidée incluse.',
  },
  en: {
    title: 'Interactive CV — Jérôme Delodder, Forward Deployed AI Engineer',
    description:
      'Explore my career and projects from a command line: whoami, projects, experience, contact. Guided tour included.',
  },
} as const

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const m = META[locale === 'en' ? 'en' : 'fr']
  return {
    metadataBase: new URL(BASE_URL),
    title: m.title,
    description: m.description,
    alternates: {
      canonical: `${BASE_URL}/${locale}/cv`,
      languages: {
        fr: `${BASE_URL}/fr/cv`,
        en: `${BASE_URL}/en/cv`,
        'x-default': `${BASE_URL}/fr/cv`,
      },
    },
    robots: { index: true, follow: true },
  }
}

export default async function CvPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return <Terminal initialLocale={locale === 'en' ? 'en' : 'fr'} />
}
