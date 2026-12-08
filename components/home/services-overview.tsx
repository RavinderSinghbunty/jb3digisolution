import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/site/section'
import { services } from '@/lib/site'
import { cn } from '@/lib/utils'

export function ServicesOverview() {
  const [featured, ...rest] = services

  return (
    <section className="px-6 py-24" aria-labelledby="services-heading">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div id="services-heading" className="min-w-0 flex-1">
            <SectionHeading
              eyebrow="What we do"
              title="Core services for modern, AI-ready businesses"
              description="From strategy through engineering and quality, we cover the full path from a technology idea to a dependable system in production."
            />
          </div>
          <Link
            href="/services"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline underline-offset-4"
          >
            View all services
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-col gap-4">
          {featured && <FeaturedServiceCard service={featured} />}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {rest.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturedServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon
  return (
    <div>
      <Link
        href={`/services#${service.slug}`}
        className="group relative flex flex-col gap-6 overflow-hidden rounded-2xl border border-border bg-card p-8 shadow-card transition-all hover:border-primary/30 hover:shadow-card-hover lg:flex-row lg:items-center lg:justify-between lg:gap-12 lg:p-10"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-soft-blue via-transparent to-accent/40 opacity-80"
        />
        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6 lg:flex-1 lg:max-w-[62%]">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-card text-primary shadow-sm">
            <Icon className="size-7" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-xl font-semibold tracking-tight text-balance md:text-2xl">{service.title}</h3>
            <p className="text-base leading-relaxed text-muted-foreground">{service.short}</p>
          </div>
        </div>
        <ArrowUpRight
          className="relative size-5 shrink-0 self-start text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary sm:self-center lg:ml-4"
          aria-hidden="true"
        />
      </Link>
    </div>
  )
}

function ServiceCard({ service }: { service: (typeof services)[number] }) {
  const Icon = service.icon
  return (
    <Link
      href={`/services#${service.slug}`}
      className={cn(
        'group flex h-full flex-col gap-5 rounded-xl border border-border bg-card p-6 shadow-sm transition-all',
        'hover:border-primary/25 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      )}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex size-10 items-center justify-center rounded-lg border border-border bg-soft-blue text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <ArrowUpRight
          className="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden="true"
        />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-base font-semibold tracking-tight text-balance">{service.title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{service.short}</p>
      </div>
    </Link>
  )
}