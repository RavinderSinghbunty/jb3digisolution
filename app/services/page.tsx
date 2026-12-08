import type { Metadata } from 'next'
import { PageHero, CtaSection } from '@/components/site/section'
import { ServiceDetail } from '@/components/services/service-detail'
import { services } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'AI solutions and intelligent automation, custom software development, IT consulting, cloud modernization, software engineering and QA, and technology advisory.',
  alternates: { canonical: '/services' },
  openGraph: { url: '/services', title: 'Services | JB3 Digi Solution' },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Technology services that move your business forward"
        description="Six connected practices covering strategy, AI, engineering, cloud, and quality — so you can work with one partner from first idea to dependable production system."
      />

      <nav aria-label="Service sections" className="sticky top-16 z-40 border-b border-border bg-card/90 backdrop-blur-md">
        <ul className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-6 py-3">
          {services.map((s) => (
            <li key={s.slug} className="shrink-0">
              <a
                href={`#${s.slug}`}
                className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {s.title.split(' & ')[0]}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mx-auto max-w-6xl px-6">
        {services.map((service) => (
          <ServiceDetail key={service.slug} service={service} />
        ))}
      </div>

      <CtaSection
        title="Not sure which service fits?"
        description="Most challenges span more than one area. Describe what you are working on and we will suggest a sensible starting point."
      />
    </>
  )
}
