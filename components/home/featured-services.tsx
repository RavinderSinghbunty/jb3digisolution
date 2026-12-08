import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { MediaImage } from '@/components/site/media-image'
import { SectionHeading } from '@/components/site/section'
import { buttonVariants } from '@/components/ui/button'
import { images } from '@/lib/media'
import { cn } from '@/lib/utils'

const featured = [
  {
    slug: 'ai-solutions',
    title: 'AI Solutions & Intelligent Automation',
    description:
      'We identify where AI measurably changes how work gets done, then design assistants, automation, and integrations grounded in your processes and data.',
    image: images.aiAutomation,
    alt: 'AI and intelligent automation technology environment',
    layout: 'feature' as const,
  },
  {
    slug: 'custom-software',
    title: 'Custom Software Development',
    description:
      'Enterprise applications, customer platforms, and APIs tailored to your workflows — engineered for maintainability and long-term evolution.',
    image: images.softwareEngineering,
    alt: 'Software engineering on a laptop in a modern workspace',
    layout: 'split' as const,
  },
  {
    slug: 'cloud-modernization',
    title: 'Cloud & Digital Transformation',
    description:
      'Cloud-ready builds and careful modernization paths that improve scalability and operability without disrupting day-to-day business.',
    image: images.cloudDigital,
    alt: 'Global digital network representing cloud transformation',
    layout: 'compact' as const,
  },
  {
    slug: 'it-consulting',
    title: 'Technology Consulting',
    description:
      'Independent assessments, architecture, and roadmaps that connect technology choices to business priorities and delivery reality.',
    image: images.consulting,
    alt: 'Consulting session with technology professionals',
    layout: 'split-reverse' as const,
  },
  {
    slug: 'software-engineering-qa',
    title: 'Quality Engineering & Software Testing',
    description:
      'Structured QA, test automation, and reliability practices embedded from first commit through production releases.',
    image: images.qualityEngineering,
    alt: 'Engineer testing and validating software systems',
    layout: 'compact' as const,
  },
]

export function FeaturedServices() {
  return (
    <section className="section-pad bg-surface" aria-label="Featured services">
      <div className="container-wide flex flex-col gap-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="What we do"
            title="Services designed for modern, AI-ready businesses"
            description="Image-led showcases of how we help teams modernize software, apply AI responsibly, and deliver dependable systems."
            className="max-w-2xl"
          />
          <Link href="/services" className={cn(buttonVariants({ variant: 'outline' }), 'shrink-0')}>
            View all services
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="flex flex-col gap-10 md:gap-14">
          {featured.map((service) => {
            if (service.layout === 'feature') {
              return <FeatureBlock key={service.slug} service={service} />
            }
            if (service.layout === 'split' || service.layout === 'split-reverse') {
              return <SplitBlock key={service.slug} service={service} reverse={service.layout === 'split-reverse'} />
            }
            return <CompactBlock key={service.slug} service={service} />
          })}
        </div>
      </div>
    </section>
  )
}

type ServiceBlock = (typeof featured)[number]

function ServiceLink({ slug, className }: { slug: string; className?: string }) {
  return (
    <Link
      href={`/services#${slug}`}
      className={cn('inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4', className)}
    >
      Learn more
      <ArrowUpRight className="size-4" aria-hidden="true" />
    </Link>
  )
}

function FeatureBlock({ service }: { service: ServiceBlock }) {
  return (
    <article className="overflow-hidden rounded-sm bg-navy">
      <div className="grid lg:grid-cols-12">
        <div className="relative lg:col-span-7 lg:min-h-[420px]">
          <MediaImage src={service.image} alt={service.alt} className="min-h-[280px] lg:min-h-full" overlay="blue" />
        </div>
        <div className="flex flex-col justify-center gap-5 p-8 md:p-12 lg:col-span-5">
          <h3 className="text-2xl font-semibold tracking-tight text-navy-foreground md:text-3xl">{service.title}</h3>
          <p className="text-pretty leading-relaxed text-navy-foreground/75">{service.description}</p>
          <ServiceLink slug={service.slug} className="text-cyan-accent" />
        </div>
      </div>
    </article>
  )
}

function SplitBlock({ service, reverse }: { service: ServiceBlock; reverse?: boolean }) {
  return (
    <article className={cn('grid items-center gap-8 lg:grid-cols-2 lg:gap-12', reverse && 'lg:[&>*:first-child]:order-2')}>
      <MediaImage src={service.image} alt={service.alt} className="min-h-[280px] rounded-sm" overlay="none" />
      <div className="flex flex-col gap-4">
        <h3 className="text-2xl font-semibold tracking-tight">{service.title}</h3>
        <p className="text-pretty leading-relaxed text-muted-foreground">{service.description}</p>
        <ServiceLink slug={service.slug} />
      </div>
    </article>
  )
}

function CompactBlock({ service }: { service: ServiceBlock }) {
  return (
    <article className="relative overflow-hidden rounded-sm">
      <MediaImage src={service.image} alt={service.alt} className="min-h-[300px]" overlay="navy" />
      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-10">
        <h3 className="max-w-xl text-2xl font-semibold tracking-tight text-white">{service.title}</h3>
        <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-navy-foreground/80 md:text-base">{service.description}</p>
        <ServiceLink slug={service.slug} className="mt-5 text-cyan-accent" />
      </div>
    </article>
  )
}