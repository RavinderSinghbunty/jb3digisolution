import { Check } from 'lucide-react'
import { MediaImage } from '@/components/site/media-image'
import { serviceImages } from '@/lib/media'
import type { Service } from '@/lib/site'

const imageAlts: Record<string, string> = {
  'ai-solutions': 'AI and intelligent automation in a technology environment',
  'custom-software': 'Software engineering workspace',
  'it-consulting': 'Technology consulting discussion',
  'cloud-modernization': 'Cloud and digital infrastructure visualization',
  'software-engineering-qa': 'Quality engineering and validation environment',
  'technology-advisory': 'Data analytics and technology assessment',
}

export function ServiceDetail({ service, index }: { service: Service; index: number }) {
  const Icon = service.icon
  const image = serviceImages[service.slug]
  const reverse = index % 2 === 1

  return (
    <section
      id={service.slug}
      aria-labelledby={`${service.slug}-title`}
      className="scroll-mt-32 border-b border-border py-16 last:border-b-0 md:py-20"
    >
      <div className={`grid items-center gap-10 lg:grid-cols-12 lg:gap-12 ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
        <div className="flex flex-col gap-5 lg:col-span-5">
          <span className="inline-flex size-12 w-fit items-center justify-center rounded-lg border border-primary/20 bg-accent text-primary">
            <Icon className="size-6" aria-hidden="true" />
          </span>
          <h2 id={`${service.slug}-title`} className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
            {service.title}
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">{service.description}</p>
        </div>

        {image && (
          <MediaImage
            src={image}
            alt={imageAlts[service.slug] ?? service.title}
            className="min-h-[260px] rounded-sm lg:col-span-7 lg:min-h-[320px]"
          />
        )}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-4 rounded-sm border border-border bg-card p-6">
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
        <div className="flex flex-col gap-4 rounded-sm border border-border bg-muted/40 p-6">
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