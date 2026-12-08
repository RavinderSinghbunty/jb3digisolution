import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MediaImage } from '@/components/site/media-image'
import { buttonVariants } from '@/components/ui/button'
import { images } from '@/lib/media'
import { cn } from '@/lib/utils'

export function HomeAbout() {
  return (
    <section className="section-pad bg-background" aria-labelledby="about-home-title">
      <div className="container-wide grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">About JB3 Digi Solution</p>
          <h2 id="about-home-title" className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Engineering, consulting, and products — built for real business work
          </h2>
          <p className="text-pretty text-lg leading-relaxed text-muted-foreground">
            JB3 Digi Solution is an IT services and technology consulting company helping organizations modernize software,
            apply AI responsibly, and deliver dependable digital systems. We combine hands-on engineering with strategic
            guidance — and we build our own restaurant technology platform, RasoiX.
          </p>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Whether you need intelligent automation, custom applications, cloud modernization, or an independent technology
            perspective, we work as a partner focused on clarity, quality, and long-term maintainability.
          </p>
          <Link href="/about" className={cn(buttonVariants({ variant: 'outline' }), 'w-fit')}>
            About our company
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
        <MediaImage
          src={images.technologyTeam}
          alt="Technology professionals collaborating in a modern workspace"
          className="min-h-[360px] rounded-sm"
        />
      </div>
    </section>
  )
}