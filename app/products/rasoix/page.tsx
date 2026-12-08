import type { Metadata } from 'next'
import {
  RasoixBenefits,
  RasoixCta,
  RasoixFlow,
  RasoixHero,
  RasoixModules,
  RasoixOverview,
  RasoixShowcaseGallery,
} from '@/components/rasoix/sections'

const title = 'RasoiX Restaurant Management & Online Ordering | JB3 Digi Solution'
const description =
  'Discover RasoiX, a restaurant management platform from JB3 Digi Solution combining restaurant administration, POS operations, online ordering, and payment integrations.'

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/products/rasoix' },
  openGraph: {
    url: '/products/rasoix',
    title: 'RasoiX — Restaurant Management & Ordering Platform',
    description,
  },
  twitter: { title: 'RasoiX — Restaurant Management & Ordering Platform', description },
}

export default function RasoixPage() {
  return (
    <>
      <RasoixHero />
      <RasoixOverview />
      <RasoixModules />
      <RasoixBenefits />
      <RasoixFlow />
      <RasoixShowcaseGallery />
      <RasoixCta />
    </>
  )
}
