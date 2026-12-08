import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { MediaImage } from '@/components/site/media-image'
import { AdminMockup, OrderingMockup, PosMockup, SampleBadge } from '@/components/rasoix/mockups'
import { buttonVariants } from '@/components/ui/button'
import { images } from '@/lib/media'
import { rasoix, rasoixHighlights } from '@/lib/rasoix'
import { cn } from '@/lib/utils'

export function RasoixShowcase() {
  return (
    <section className="relative overflow-hidden bg-surface" aria-labelledby="rasoix-home-title">
      <MediaImage
        src={images.restaurantTech}
        alt="Restaurant dining environment representing hospitality technology"
        className="absolute inset-0 min-h-full"
        overlay="navy"
      />
      <div className="container-wide relative section-pad">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div className="flex flex-col gap-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-accent">Our product · RasoiX</p>
            <h2 id="rasoix-home-title" className="text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Restaurant technology built by JB3 Digi Solution
            </h2>
            <p className="text-pretty leading-relaxed text-navy-foreground/80">
              RasoiX connects a Blazor-based Admin portal, a Windows WPF POS application, and a React public ordering
              website — with order management workflows, offline POS operations where supported, and payment integrations
              for delivery and pickup.
            </p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {rasoixHighlights.slice(0, 6).map((h) => (
                <li key={h} className="text-sm leading-relaxed text-navy-foreground/75">
                  · {h}
                </li>
              ))}
            </ul>
            <RasoixCtas />
          </div>

          <div className="flex flex-col gap-3">
            <SampleBadge />
            <AdminMockup className="shadow-lg" />
            <div className="grid gap-3 sm:grid-cols-2">
              <PosMockup />
              <OrderingMockup />
            </div>
            <p className="text-center text-xs text-navy-foreground/55">Illustrative interface previews with sample data</p>
          </div>
        </div>
      </div>
    </section>
  )
}

function RasoixCtas() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <Link href={rasoix.path} className={cn(buttonVariants(), 'h-11 px-5')}>
        Explore RasoiX
        <ArrowRight aria-hidden="true" />
      </Link>
      <a
        href={rasoix.url}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(buttonVariants({ variant: 'outline' }), 'h-11 border-white/25 bg-white/10 px-5 text-white hover:bg-white/15')}
      >
        Visit RasoiX Website
        <ArrowUpRight aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  )
}