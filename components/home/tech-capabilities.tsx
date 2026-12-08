import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { MediaImage } from '@/components/site/media-image'
import { SectionHeading } from '@/components/site/section'
import { images } from '@/lib/media'

const items = [
  {
    title: 'AI & Intelligent Automation',
    description: 'Practical AI, agents, and workflow automation connected to how your teams operate.',
    image: images.aiAutomation,
    alt: 'Robotic arm and digital automation in a technology workspace',
    slug: 'ai-solutions',
    className: 'lg:col-span-7 lg:row-span-2 min-h-[320px]',
  },
  {
    title: 'Custom Software Engineering',
    description: 'Applications, APIs, and integrations engineered for clarity and longevity.',
    image: images.softwareEngineering,
    alt: 'Developer workstation with software code on screen',
    slug: 'custom-software',
    className: 'lg:col-span-5 min-h-[240px]',
  },
  {
    title: 'Cloud & Digital Transformation',
    description: 'Modern architectures and staged modernization that move systems forward safely.',
    image: images.cloudDigital,
    alt: 'Earth from space representing cloud infrastructure and digital connectivity',
    slug: 'cloud-modernization',
    className: 'lg:col-span-5 min-h-[240px]',
  },
  {
    title: 'Enterprise Technology Consulting',
    description: 'Strategy, architecture, and delivery guidance aligned with business priorities.',
    image: images.consulting,
    alt: 'Technology leaders discussing strategy in a modern office',
    slug: 'it-consulting',
    className: 'lg:col-span-7 min-h-[260px]',
  },
]

export function TechCapabilities() {
  return (
    <section className="section-pad bg-background" aria-labelledby="capabilities-heading">
      <div className="container-wide flex flex-col gap-12 md:gap-14">
        <SectionHeading
          eyebrow="Core capabilities"
          title="Technology depth across the modern stack"
          description="Intelligent automation, engineering, cloud, and consulting — composed as one connected practice, not disconnected offerings."
          className="max-w-3xl"
        />
        <ul id="capabilities-heading" className="grid gap-4 lg:grid-cols-12 lg:auto-rows-[minmax(0,1fr)]">
          {items.map((item) => (
            <li key={item.title} className={item.className}>
              <Link
                href={`/services#${item.slug}`}
                className="group relative flex h-full flex-col justify-end overflow-hidden rounded-sm bg-navy"
              >
                <MediaImage src={item.image} alt={item.alt} className="absolute inset-0" overlay="navy" />
                <div className="relative z-10 flex flex-col gap-3 p-6 md:p-8">
                  <ArrowUpRight
                    className="size-5 self-end text-cyan-accent opacity-0 transition-opacity group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <h3 className="text-xl font-semibold tracking-tight text-white md:text-2xl">{item.title}</h3>
                  <p className="max-w-lg text-sm leading-relaxed text-navy-foreground/75 md:text-base">{item.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}