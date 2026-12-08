import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { MediaImage } from '@/components/site/media-image'
import { buttonVariants } from '@/components/ui/button'
import { images } from '@/lib/media'
import { cn } from '@/lib/utils'

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        'inline-flex w-fit items-center gap-2 rounded-full border border-primary/15 bg-accent px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-foreground',
        className,
      )}
    >
      {children}
    </p>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
  as: Tag = 'h2',
  titleId,
}: {
  eyebrow?: string
  title: string
  description?: string
  className?: string
  as?: 'h1' | 'h2'
  titleId?: string
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag
        id={titleId}
        className={cn(
          'text-balance font-semibold tracking-tight text-foreground',
          Tag === 'h1' ? 'text-4xl leading-tight md:text-5xl' : 'text-3xl leading-tight md:text-[2.25rem]',
        )}
      >
        {title}
      </Tag>
      {description && <p className="text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">{description}</p>}
    </div>
  )
}

export function PageHero({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <section className="bg-hero relative overflow-hidden border-b border-border">
      <div aria-hidden="true" className="bg-grid mask-fade absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-24">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} className="max-w-3xl" />
      </div>
    </section>
  )
}

export function CtaSection({
  title = "Have a technology challenge you'd like to talk through?",
  description = 'Tell us where you are today and where you want to be. We will help you understand your options and the practical next steps.',
}: {
  title?: string
  description?: string
}) {
  return (
    <section className="section-pad">
      <div className="container-wide relative overflow-hidden rounded-sm">
        <MediaImage
          src={images.contactHero}
          alt="Professional workspace representing project collaboration"
          className="min-h-[360px]"
          overlay="navy"
        />
        <div className="absolute inset-0 flex flex-col justify-end gap-8 p-8 md:flex-row md:items-end md:justify-between md:p-12 lg:p-14">
          <div className="flex max-w-xl flex-col gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-accent">Contact</p>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
            <p className="text-pretty leading-relaxed text-navy-foreground/80">{description}</p>
          </div>
          <Link href="/contact" className={cn(buttonVariants(), 'h-12 shrink-0 px-6 text-base shadow-md')}>
            {"Let's Talk About Your Project"}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}