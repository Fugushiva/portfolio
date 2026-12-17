import { setRequestLocale } from 'next-intl/server'
import SiteShell from '@/components/SiteShell'

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  setRequestLocale(locale)

  return <SiteShell />
}
