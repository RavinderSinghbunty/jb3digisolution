import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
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
}: {
  eyebrow?: string
  title: string
  description?: string
  className?: string
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={cn('flex max-w-2xl flex-col gap-4', className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag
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
    <section className="px-6 py-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-navy-section px-8 py-12 shadow-card md:px-12 md:py-14">
        <div aria-hidden="true" className="bg-grid-light absolute inset-0 opacity-50" />
        <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-xl flex-col gap-4">
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-navy-foreground md:text-4xl">{title}</h2>
            <p className="text-pretty leading-relaxed text-navy-foreground/65">{description}</p>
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