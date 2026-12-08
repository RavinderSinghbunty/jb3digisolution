import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Eyebrow } from '@/components/site/section'
import { AdminMockup, OrderingMockup, PosMockup, SampleBadge } from '@/components/rasoix/mockups'
import { rasoix, rasoixHighlights } from '@/lib/rasoix'
import { cn } from '@/lib/utils'

export function RasoixShowcase() {
  return (
    <section aria-labelledby="rasoix-home-title" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-card">
          <div className="grid lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-6 border-b border-border bg-background p-8 md:p-10 lg:border-b-0 lg:border-r">
              <Eyebrow>Our product · RasoiX</Eyebrow>
              <h2 id="rasoix-home-title" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
                Technology built for the way restaurants operate.
              </h2>
              <p className="text-pretty leading-relaxed text-muted-foreground">
                Meet RasoiX, our integrated restaurant management and food ordering platform designed to bring restaurant
                operations, point-of-sale systems, and digital ordering together in one connected solution.
              </p>
              <ul className="grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {rasoixHighlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm leading-relaxed">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                    {h}
                  </li>
                ))}
              </ul>
              <div className="flex flex-col gap-3 pt-1 sm:flex-row">
                <Link href={rasoix.path} className={cn(buttonVariants(), 'h-11 px-5')}>
                  Explore RasoiX
                  <ArrowRight aria-hidden="true" />
                </Link>
                <a
                  href={rasoix.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ variant: 'outline' }), 'h-11 border-border bg-card px-5')}
                >
                  Visit RasoiX Website
                  <ArrowUpRight aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </div>

            <div className="relative bg-navy-section px-6 py-10 md:px-8 md:py-12">
              <div aria-hidden="true" className="bg-grid-light absolute inset-0 opacity-40" />
              <div className="relative flex flex-col gap-4" aria-hidden="true">
                <div className="absolute left-4 top-2 z-10 md:left-6">
                  <SampleBadge />
                </div>
                <AdminMockup className="w-full border-white/10 bg-card/95 shadow-lg shadow-black/20" />
                <div className="grid gap-4 sm:grid-cols-2">
                  <PosMockup className="w-full border-white/10 bg-card/95 shadow-lg shadow-black/20" />
                  <OrderingMockup className="w-full border-white/10 bg-card/95 shadow-lg shadow-black/20" />
                </div>
              </div>
              <p className="relative mt-6 text-center text-xs text-navy-foreground/50">
                Illustrative previews with sample data — not live customer metrics.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}