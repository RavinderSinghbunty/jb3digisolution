import { SectionHeading } from '@/components/site/section'

const challenges = [
  {
    problem: 'Legacy systems are slowing the business down',
    response:
      'We assess what to keep, what to modernize, and what to replace — then migrate in stages so operations keep running.',
  },
  {
    problem: 'Teams lose hours to manual, repetitive work',
    response:
      'We map the workflow, identify where automation and AI genuinely help, and build tools your people actually want to use.',
  },
  {
    problem: 'Data and systems live in disconnected silos',
    response:
      'We design APIs and integrations that let your applications share information reliably and securely.',
  },
  {
    problem: 'It is unclear which technology investments to make',
    response:
      'We provide independent assessments and roadmaps that connect technology choices directly to business priorities.',
  },
]

export function Challenges() {
  return (
    <section className="border-y border-border bg-muted/50 px-6 py-24">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
        <SectionHeading
          className="lg:col-span-5"
          eyebrow="How we help"
          title="Turning technology challenges into a clear way forward"
          description="Every engagement starts with understanding the problem in business terms. Technology is the means — better outcomes for your organization are the goal."
        />
        <dl className="flex flex-col lg:col-span-7">
          {challenges.map((c) => (
            <div
              key={c.problem}
              className="grid gap-3 border-t border-border py-7 first:border-t-0 first:pt-0 md:grid-cols-2 md:gap-8"
            >
              <dt className="flex gap-3 font-medium leading-snug text-foreground">
                <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-gradient-to-br from-primary to-cyan-accent" />
                {c.problem}
              </dt>
              <dd className="text-sm leading-relaxed text-muted-foreground md:pl-0">{c.response}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}