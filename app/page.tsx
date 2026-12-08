import { Hero } from '@/components/home/hero'
import { TechCapabilities } from '@/components/home/tech-capabilities'
import { FeaturedServices } from '@/components/home/featured-services'
import { RasoixShowcase } from '@/components/home/rasoix-showcase'
import { HomeApproach } from '@/components/home/home-approach'
import { HomeAbout } from '@/components/home/home-about'
import { CtaSection } from '@/components/site/section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechCapabilities />
      <FeaturedServices />
      <RasoixShowcase />
      <HomeApproach />
      <HomeAbout />
      <CtaSection />
    </>
  )
}