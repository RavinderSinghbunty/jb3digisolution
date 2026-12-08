import { Check } from 'lucide-react'
import type { Service } from '@/lib/site'

export function ServiceDetail({ service }: { service: Service }) {
  const Icon = service.icon
  return (
    <section
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className="grid scroll-mt-32 gap-10 border-b border-border py-20 last:border-b-0 lg:grid-cols-12"
    >
      <div className="flex flex-col gap-5 lg:col-span-5">
        <span className="inline-flex size-12 items-center justify-center rounded-xl border border-primary/20 bg-soft-blue text-primary shadow-sm">
          <Icon className="size-6" aria-hidden="true" />
        </span>
        <h2 id={`${service.slug}-title`} className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
          {service.title}
        </h2>
        <p className="text-pretty leading-relaxed text-muted-foreground">{service.description}</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">What we deliver</h3>
          <ul className="flex flex-col gap-3">
            {service.capabilities.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm leading-relaxed">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Business benefits</h3>
          <ul className="flex flex-col gap-3">
            {service.benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 text-sm leading-relaxed">
                <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                {b}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
