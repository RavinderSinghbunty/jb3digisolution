import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MediaImage } from '@/components/site/media-image'
import { Eyebrow } from '@/components/site/section'
import { buttonVariants } from '@/components/ui/button'
import { images } from '@/lib/media'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div className="container-wide grid items-center lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:min-h-[min(86vh,800px)]">
        <div className="relative z-10 flex flex-col justify-center gap-7 px-6 py-14 md:py-20 lg:px-10 lg:py-16 xl:px-12">
          <Eyebrow>AI • SOFTWARE • DIGITAL TRANSFORMATION</Eyebrow>
          <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.35rem]">
            Build Smarter. <span className="gradient-text">Innovate Faster.</span>
            <br />
            Grow with AI.
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            JB3 Digi Solution helps businesses modernize, innovate, and scale through intelligent software engineering,
            AI-powered solutions, and strategic technology consulting.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className={cn(buttonVariants(), 'h-12 px-6 text-base')}>
              {"Let's Talk About Your Project"}
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link href="/services" className={cn(buttonVariants({ variant: 'outline' }), 'h-12 border-border bg-card px-6 text-base')}>
              Explore Our Services
            </Link>
          </div>
        </div>

        <div className="relative min-h-[360px] sm:min-h-[420px] lg:min-h-[min(86vh,800px)]">
          <div className="absolute inset-0 overflow-hidden lg:left-0 lg:rounded-l-[1.75rem] lg:shadow-[inset_1px_0_0_rgb(255_255_255/0.15)]">
            <MediaImage
              src={images.heroMain}
              alt="Abstract intelligent network with luminous nodes and light trails representing AI, cloud systems, and modern software engineering"
              priority
              className="absolute inset-0"
              sizes="(min-width: 1024px) 58vw, 100vw"
              imageClassName="object-cover object-[58%_center]"
              overlay="none"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-surface from-0% via-surface/75 via-[12%] to-transparent to-[38%] lg:via-[8%] lg:to-[32%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(125deg,rgb(11_18_36/0.55)_0%,rgb(37_99_235/0.22)_45%,rgb(6_182_212/0.12)_100%)] mix-blend-multiply"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-navy/35 via-transparent to-surface/10 lg:from-navy/45"
            />
          </div>
          <HeroKicker />
        </div>
      </div>
    </section>
  )
}

function HeroKicker() {
  return (
    <div className="pointer-events-none absolute bottom-6 right-6 hidden w-[min(100%,220px)] rounded-md border border-white/20 bg-navy/85 p-3 shadow-lg shadow-navy/25 backdrop-blur-md md:block lg:bottom-10 lg:right-10">
      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cyan-accent">Enterprise stack</p>
      <p className="mt-1.5 text-xs leading-relaxed text-navy-foreground/85">
        Software engineering, intelligent automation, and cloud-ready delivery.
      </p>
    </div>
  )
}