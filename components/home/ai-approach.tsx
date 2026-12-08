import { Database, Gauge, ScanSearch, Workflow } from 'lucide-react'
import { SectionHeading } from '@/components/site/section'

const principles = [
  {
    icon: ScanSearch,
    title: 'Start with the use case',
    body: 'We identify specific, high-value problems before choosing any model or tool — so AI is applied where it makes a real difference.',
  },
  {
    icon: Database,
    title: 'Ground AI in your data',
    body: 'Solutions are connected to your own systems and knowledge, with clear boundaries on access, privacy, and security.',
  },
  {
    icon: Workflow,
    title: 'Fit into existing workflows',
    body: 'Automation is designed around how your teams already work, with people kept in the loop for decisions that need judgment.',
  },
  {
    icon: Gauge,
    title: 'Measure and improve',
    body: 'We define what success looks like up front, monitor quality in production, and refine solutions as needs evolve.',
  },
]

export function AiApproach() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-14">
        <SectionHeading
          eyebrow="AI & intelligent automation"
          title="Practical AI, engineered for real business work"
          description="AI is most valuable when it is reliable, understandable, and part of everyday operations. Our approach keeps it grounded."
        />
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((p, i) => {
            const Icon = p.icon
            return (
              <li
                key={p.title}
                className="relative flex flex-col gap-4 overflow-hidden rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-card"
              >
                <div
                  aria-hidden="true"
                  className="absolute -right-6 -top-6 size-20 rounded-full bg-soft-blue opacity-80"
                />
                <span className="relative inline-flex size-10 items-center justify-center rounded-lg border border-primary/15 bg-soft-blue text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="relative font-mono text-[10px] font-semibold uppercase tracking-widest text-primary/80">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="relative font-semibold tracking-tight">{p.title}</h3>
                <p className="relative text-sm leading-relaxed text-muted-foreground">{p.body}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}