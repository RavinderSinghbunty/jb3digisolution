import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MediaImage } from '@/components/site/media-image'
import { Eyebrow } from '@/components/site/section'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function PageHeroMedia({
  eyebrow,
  title,
  description,
  imageSrc,
  imageAlt,
  ctaHref,
  ctaLabel,
  imagePosition = 'right',
}: {
  eyebrow: string
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  ctaHref?: string
  ctaLabel?: string
  imagePosition?: 'left' | 'right'
}) {
  const copy = (
    <div className="flex flex-col justify-center gap-6 px-6 py-14 md:px-10 md:py-20 lg:px-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="text-balance text-4xl font-semibold leading-[1.06] tracking-tight md:text-5xl lg:max-w-xl">{title}</h1>
      <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">{description}</p>
      {ctaHref && ctaLabel && (
        <div>
          <Link href={ctaHref} className={cn(buttonVariants(), 'h-11 px-5')}>
            {ctaLabel}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  )

  const visual = (
    <MediaImage
      src={imageSrc}
      alt={imageAlt}
      className="min-h-[280px] lg:min-h-[420px]"
      sizes="(min-width: 1024px) 55vw, 100vw"
      overlay="blue"
    />
  )

  return (
    <section className="border-b border-border bg-surface">
      <div
        className={cn(
          'mx-auto grid max-w-[1400px] lg:grid-cols-2',
          imagePosition === 'left' && 'lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1',
        )}
      >
        {copy}
        {visual}
      </div>
    </section>
  )
}