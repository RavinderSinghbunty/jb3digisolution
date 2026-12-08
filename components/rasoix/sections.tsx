import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Globe, LayoutDashboard, Monitor } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { MediaImage } from '@/components/site/media-image'
import { Eyebrow, SectionHeading } from '@/components/site/section'
import { images } from '@/lib/media'
import { AdminMockup, OrderingMockup, PosMockup, SampleBadge } from '@/components/rasoix/mockups'
import { rasoix, rasoixBenefits, rasoixFlow, rasoixModules, rasoixPillars } from '@/lib/rasoix'
import { cn } from '@/lib/utils'

function ExternalCta({ label, variant = 'default' }: { label: string; variant?: 'default' | 'outline' }) {
  return (
    <a
      href={rasoix.url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants({ variant }), 'h-12 px-6 text-base')}
    >
      {label}
      <ArrowUpRight aria-hidden="true" />
      <span className="sr-only">(opens rasoix.app in a new tab)</span>
    </a>
  )
}

function ContactCta({ label }: { label: string }) {
  return (
    <Link href="/contact" className={cn(buttonVariants({ variant: 'outline' }), 'h-12 px-6 text-base')}>
      {label}
      <ArrowRight aria-hidden="true" />
    </Link>
  )
}

const hubNodes = [
  { icon: LayoutDashboard, label: 'Restaurant management', sub: 'RasoiX Admin' },
  { icon: Monitor, label: 'POS operations', sub: 'RasoiX POS' },
  { icon: Globe, label: 'Online ordering', sub: 'Ordering website' },
]

function PlatformHub() {
  return (
    <figure className="relative flex flex-col items-center gap-0 rounded-xl border border-border bg-card p-6 shadow-lg shadow-foreground/5 sm:p-8">
      <figcaption className="sr-only">
        Diagram: RasoiX connects restaurant management, POS operations, and online ordering through a single platform.
      </figcaption>
      <div aria-hidden="true" className="bg-grid mask-fade absolute inset-0" />
      <div className="relative flex w-full flex-col items-stretch">
        <div className="mx-auto flex flex-col items-center gap-1 rounded-xl border border-primary/30 bg-card px-6 py-4 shadow-md shadow-primary/10">
          <span className="text-xl font-semibold tracking-tight">
            Rasoi<span className="text-primary">X</span>
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">One platform</span>
        </div>
        <div aria-hidden="true" className="mx-auto h-8 w-px bg-primary/50" />
        <div aria-hidden="true" className="mx-[16.66%] h-px bg-primary/50" />
        <ul className="grid grid-cols-3 gap-3">
          {hubNodes.map((n) => {
            const Icon = n.icon
            return (
              <li key={n.label} className="flex flex-col items-center">
                <span aria-hidden="true" className="h-6 w-px bg-primary/50" />
                <div className="flex w-full flex-col items-center gap-2 rounded-lg border border-border bg-surface p-3 text-center sm:p-4">
                  <Icon className="size-5 text-primary" aria-hidden="true" />
                  <span className="text-xs font-medium leading-snug sm:text-sm">{n.label}</span>
                  <span className="hidden text-[11px] text-muted-foreground sm:block">{n.sub}</span>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </figure>
  )
}

export function RasoixHero() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="container-wide grid lg:grid-cols-12 lg:min-h-[min(78vh,720px)]">
        <div className="flex flex-col justify-center gap-7 px-6 py-14 lg:col-span-5 lg:px-10 lg:py-16">
          <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-foreground">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>Products</li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-primary">
                RasoiX
              </li>
            </ol>
          </nav>
          <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl">
            One connected platform for modern restaurant operations.
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            RasoiX brings restaurant management, point-of-sale operations, and online ordering together to help
            restaurants manage their business and serve customers through digital channels.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ExternalCta label="Explore RasoiX" />
            <ContactCta label="Contact Our Team" />
          </div>
          <p className="text-sm text-muted-foreground">
            A product developed by <span className="text-foreground">JB3 Digi Solution</span>.
          </p>
        </div>
        <div className="flex flex-col gap-4 bg-muted/40 px-6 py-8 lg:col-span-7 lg:px-10 lg:py-10">
          <MediaImage
            src={images.rasoixHero}
            alt="Restaurant interior representing hospitality technology powered by RasoiX"
            className="min-h-[220px] rounded-sm"
            overlay="blue"
          />
          <SampleBadge />
          <AdminMockup />
          <div className="grid gap-3 sm:grid-cols-2">
            <PosMockup />
            <OrderingMockup />
          </div>
        </div>
      </div>
    </section>
  )
}

export function RasoixOverview() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <SectionHeading
          className="lg:col-span-5"
          eyebrow="Product overview"
          title="Restaurant technology that works as one system"
        />
        <div className="flex flex-col gap-8 lg:col-span-7">
          <p className="text-pretty leading-relaxed text-muted-foreground md:text-lg">
            RasoiX is a restaurant technology platform developed by JB3 Digi Solution. Rather than separate tools that
            need to be stitched together, it is designed so that administration, the counter, and digital channels
            share the same menu, order, and payment flow.
          </p>
          <ul className="flex flex-wrap gap-2">
            {rasoixPillars.map((p) => (
              <li key={p} className="rounded-full border border-border bg-surface px-4 py-2 text-sm">
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function RasoixModules() {
  return (
    <section aria-labelledby="modules-title" className="border-y border-border bg-surface px-6 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div id="modules-title">
          <SectionHeading
            eyebrow="Product capabilities"
            title="The parts of RasoiX"
            description="Each module serves a different part of the restaurant, and all of them are designed to work together."
          />
        </div>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rasoixModules.map((m, i) => {
            const Icon = m.icon
            return (
              <li
                key={m.name}
                className={cn(
                  'flex flex-col gap-5 rounded-xl border border-border bg-card p-7',
                  i < 2 && 'lg:col-span-1',
                  m.status && 'border-dashed',
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-11 items-center justify-center rounded-lg border border-primary/30 bg-surface text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  {m.status && (
                    <span className="rounded-full border border-border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {m.status}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="text-lg font-semibold tracking-tight">{m.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{m.summary}</p>
                </div>
                <ul className="mt-auto flex flex-col gap-2 border-t border-border pt-5">
                  {m.points.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function RasoixBenefits() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading eyebrow="For restaurants" title="How RasoiX helps restaurants operate" />
        <ul className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {rasoixBenefits.map((b) => (
            <li key={b.title} className="flex flex-col gap-2 bg-background p-7">
              <h3 className="font-semibold tracking-tight">{b.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{b.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function RasoixFlow() {
  return (
    <section className="border-y border-border bg-surface px-6 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <SectionHeading
          eyebrow="How the platform works"
          title="From the back office to the customer's order"
          description="Information set up once in administration flows through the counter and digital channels to payment and fulfilment."
        />
        <ol className="flex flex-col lg:flex-row lg:items-stretch">
          {rasoixFlow.map((step, i) => (
            <li key={step.title} className="flex flex-col lg:flex-1 lg:flex-row lg:items-center">
              <div className="flex flex-1 flex-col gap-2 rounded-xl border border-border bg-card p-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">Step {i + 1}</span>
                <h3 className="font-semibold leading-snug tracking-tight">{step.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{step.detail}</p>
              </div>
              {i < rasoixFlow.length - 1 && (
                <span aria-hidden="true" className="flex items-center justify-center py-2 lg:px-2 lg:py-0">
                  <span className="h-6 w-px bg-primary/50 lg:h-px lg:w-6" />
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function RasoixShowcaseGallery() {
  const shots = [
    { title: 'Restaurant administration', Mockup: AdminMockup },
    { title: 'POS ordering interface', Mockup: PosMockup },
    { title: 'Customer ordering website', Mockup: OrderingMockup },
  ]
  return (
    <section className="px-6 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Product showcase" title="A look at the RasoiX experience" />
          <SampleBadge />
        </div>
        <ul className="grid gap-8 lg:grid-cols-3">
          {shots.map(({ title, Mockup }) => (
            <li key={title}>
              <figure className="flex flex-col gap-4">
                <div aria-hidden="true">
                  <Mockup />
                </div>
                <figcaption className="text-sm font-medium">
                  {title}
                  <span className="block text-xs font-normal text-muted-foreground">
                    Illustrative mockup with generic sample data
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function RasoixCta() {
  return (
    <section className="px-6 pb-24">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-2xl bg-navy-section px-8 py-12 shadow-card md:px-12 md:py-14">
        <div aria-hidden="true" className="bg-grid-light absolute inset-0 opacity-50" />
        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-xl flex-col gap-4">
            <Eyebrow className="border-white/15 bg-white/10 text-cyan-accent">RasoiX by JB3 Digi Solution</Eyebrow>
            <h2 className="text-balance text-3xl font-semibold tracking-tight text-navy-foreground md:text-4xl">
              Ready to modernize your restaurant operations?
            </h2>
            <p className="text-pretty leading-relaxed text-navy-foreground/65">
              {"Discover how RasoiX can help connect your restaurant's operations, POS, and digital ordering experience."}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ExternalCta label="Explore RasoiX" />
            <ContactCta label="Talk to Our Team" />
          </div>
        </div>
      </div>
    </section>
  )
}
