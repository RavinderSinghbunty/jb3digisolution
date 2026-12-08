import { Bot, Cloud, Code2, Layers } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const capabilities: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Bot,
    title: 'AI & Intelligent Automation',
    description: 'Practical AI, agents, and workflow automation connected to how your teams operate.',
  },
  {
    icon: Code2,
    title: 'Custom Software Engineering',
    description: 'Applications, APIs, and integrations engineered for clarity, quality, and longevity.',
  },
  {
    icon: Cloud,
    title: 'Cloud & Digital Transformation',
    description: 'Modern architectures and staged modernization that move systems forward safely.',
  },
  {
    icon: Layers,
    title: 'Enterprise Technology Consulting',
    description: 'Strategy, architecture, and delivery guidance aligned with business priorities.',
  },
]

export function TechCapabilities() {
  return (
    <section aria-labelledby="capabilities-heading" className="bg-navy-section relative overflow-hidden py-14 md:py-16">
      <div aria-hidden="true" className="bg-grid-light absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-10 flex flex-col gap-3 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-xl flex-col gap-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-accent">Core capabilities</p>
            <h2 id="capabilities-heading" className="text-balance text-2xl font-semibold tracking-tight text-navy-foreground md:text-3xl">
              Technology built for momentum
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-navy-foreground/70 md:text-base">
            From intelligent automation to cloud-ready engineering — one partner across the stack.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {capabilities.map((cap) => {
            const Icon = cap.icon
            return (
              <li
                key={cap.title}
                className="group flex flex-col gap-4 rounded-xl border border-white/[0.14] bg-[#111a33] p-5 shadow-[0_8px_24px_rgb(0_0_0/0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-accent/40 hover:bg-[#131f3d] hover:shadow-[0_12px_28px_rgb(6_182_212/0.12)] md:p-6"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-primary/35 to-cyan-accent/20 text-white shadow-inner shadow-white/5">
                  <Icon className="size-5 text-cyan-accent" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-base font-semibold leading-snug tracking-tight text-navy-foreground">{cap.title}</h3>
                  <p className="text-sm leading-relaxed text-navy-foreground/70">{cap.description}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}