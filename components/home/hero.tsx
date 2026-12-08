import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { Eyebrow } from '@/components/site/section'
import { HeroVisual } from '@/components/home/hero-visual'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section className="bg-hero relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="bg-grid mask-fade absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 py-14 md:gap-12 md:py-20 lg:grid-cols-[minmax(0,1fr)_minmax(300px,520px)] lg:gap-14 lg:py-20">
        <div className="flex min-w-0 flex-col gap-6 lg:gap-7">
          <div className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-700">
            <Eyebrow>AI • SOFTWARE • DIGITAL TRANSFORMATION</Eyebrow>
          </div>
          <h1 className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 text-balance text-4xl font-semibold leading-[1.08] tracking-tight motion-safe:duration-700 motion-safe:[animation-delay:80ms] motion-safe:[animation-fill-mode:both] sm:text-5xl lg:text-[3.25rem]">
            Build Smarter.{' '}
            <span className="gradient-text">Innovate Faster.</span>
            <br />
            Grow with AI.
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-700 motion-safe:[animation-delay:160ms] motion-safe:[animation-fill-mode:both]">
            JB3 Digi Solution helps businesses modernize, innovate, and scale through intelligent software engineering,
            AI-powered solutions, and strategic technology consulting.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-700 motion-safe:[animation-delay:240ms] motion-safe:[animation-fill-mode:both]">
            <Link href="/contact" className={cn(buttonVariants(), 'h-12 px-6 text-base shadow-sm')}>
              {"Let's Talk About Your Project"}
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/services" className={cn(buttonVariants({ variant: 'outline' }), 'h-12 border-border bg-card px-6 text-base')}>
              Explore Our Services
            </Link>
          </div>
        </div>

        <div className="w-full min-w-0 max-w-[520px] justify-self-center lg:max-w-none lg:justify-self-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}