import { MediaImage } from '@/components/site/media-image'
import { SectionHeading } from '@/components/site/section'
import { images } from '@/lib/media'

const steps = [
  {
    title: 'Understand the business challenge',
    body: 'We start with goals, constraints, and how work actually happens — not a predetermined tool or platform.',
  },
  {
    title: 'Design the right technology solution',
    body: 'Architecture, scope, and delivery increments shaped around outcomes your teams can adopt and operate.',
  },
  {
    title: 'Build, test, and deliver',
    body: 'Engineering with quality practices built in, transparent iterations, and clear communication throughout.',
  },
  {
    title: 'Continuously improve and support',
    body: 'Launch support, refinement, and evolution as your business and technology landscape changes.',
  },
]

export function HomeApproach() {
  return (
    <section className="section-pad bg-navy-section relative overflow-hidden" aria-labelledby="approach-title">
      <div aria-hidden="true" className="bg-grid-light absolute inset-0 opacity-40" />
      <div className="container-wide relative grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="relative min-h-[320px] overflow-hidden rounded-sm lg:min-h-[520px]">
          <MediaImage
            src={images.collaboration}
            alt="Cross-functional team collaborating on a technology initiative"
            className="absolute inset-0"
            overlay="blue"
          />
        </div>
        <div className="flex flex-col gap-10">
          <SectionHeading
            eyebrow="Our approach"
            title="From challenge to dependable systems"
            description="A practical partnership model that keeps consulting and engineering connected from discovery through production."
            className="[&_h2]:text-navy-foreground [&_p]:text-navy-foreground/70"
          />
          <ol className="flex flex-col gap-6 border-l border-white/15 pl-6">
            {steps.map((step, i) => (
              <li key={step.title} className="relative">
                <span className="absolute -left-[1.85rem] top-1 flex size-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <h3 id={i === 0 ? 'approach-title' : undefined} className="text-lg font-semibold text-navy-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-foreground/70 md:text-base">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}