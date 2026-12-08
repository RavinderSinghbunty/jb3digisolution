import { Hero } from '@/components/home/hero'
import { TechCapabilities } from '@/components/home/tech-capabilities'
import { ServicesOverview } from '@/components/home/services-overview'
import { Challenges } from '@/components/home/challenges'
import { RasoixShowcase } from '@/components/home/rasoix-showcase'
import { AiApproach } from '@/components/home/ai-approach'
import { Engagement } from '@/components/home/engagement'
import { CtaSection } from '@/components/site/section'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TechCapabilities />
      <ServicesOverview />
      <RasoixShowcase />
      <Challenges />
      <AiApproach />
      <Engagement />
      <CtaSection />
    </>
  )
}
