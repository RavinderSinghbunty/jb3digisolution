import { SectionHeading } from '@/components/site/section'

const steps = [
  {
    title: 'Discover',
    body: 'We learn your goals, constraints, and current systems, and agree on what success should look like.',
  },
  {
    title: 'Design',
    body: 'We shape the solution and architecture, define scope, and plan delivery in manageable increments.',
  },
  {
    title: 'Build',
    body: 'We engineer in short, transparent iterations with testing and quality assurance built in from the start.',
  },
  {
    title: 'Evolve',
    body: 'We support launch, monitor performance, and help your solution grow alongside your business.',
  },
]

export function Engagement() {
  return (
    <section className="border-t border-border bg-surface px-6 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading
          eyebrow="Consulting & engineering approach"
          title="One team from strategy to production"
          description="Consulting and engineering work best together. The people who help define your solution stay involved in building and improving it."
        />
        <ol className="grid gap-6 md:grid-cols-4 md:gap-5">
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="relative flex flex-col gap-3 rounded-xl border border-border bg-background p-6 pt-7 shadow-sm"
            >
              <span
                aria-hidden="true"
                className="absolute left-6 top-0 flex size-8 -translate-y-1/2 items-center justify-center rounded-full border border-primary/25 bg-card text-xs font-bold text-primary shadow-sm"
              >
                {i + 1}
              </span>
              <h3 className="text-xl font-semibold tracking-tight">{step.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}