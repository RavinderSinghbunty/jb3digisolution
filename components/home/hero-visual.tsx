import { cn } from '@/lib/utils'

const connections = [
  { label: 'Custom software', detail: 'Apps · APIs · integrations' },
  { label: 'Cloud delivery', detail: 'Deploy · scale · observe' },
]

function HubSvg() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 480 360"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-line" x1="0" y1="0" x2="480" y2="360" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563EB" stopOpacity="0.55" />
          <stop offset="1" stopColor="#06B6D4" stopOpacity="0.4" />
        </linearGradient>
        <radialGradient
          id="hero-glow"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(240 168) rotate(90) scale(120)"
        >
          <stop stopColor="#3B82F6" stopOpacity="0.28" />
          <stop offset="1" stopColor="#3B82F6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="240" cy="168" r="118" fill="url(#hero-glow)" />
      <path
        d="M240 92 L108 152 M240 92 L372 152 M108 152 L240 252 M372 152 L240 252"
        stroke="url(#hero-line)"
        strokeWidth="1.25"
        strokeDasharray="5 7"
      />
      <circle cx="240" cy="92" r="5" fill="#06B6D4" />
      <circle cx="108" cy="152" r="4" fill="#2563EB" fillOpacity="0.85" />
      <circle cx="372" cy="152" r="4" fill="#2563EB" fillOpacity="0.85" />
      <circle cx="240" cy="252" r="4.5" fill="#06B6D4" fillOpacity="0.9" />
    </svg>
  )
}

function CorePanel() {
  return (
    <div className="relative z-10 mx-auto w-[min(100%,220px)] rounded-xl border border-primary/25 bg-card p-4 shadow-card">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold tracking-tight text-foreground">AI orchestration</span>
        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">Live</span>
      </div>
      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between text-[10px] text-muted-foreground">
          <span>Workflow sync</span>
          <span className="font-mono text-primary">98%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-primary to-cyan-accent" />
        </div>
      </div>
      <p className="mt-3 font-mono text-[10px] leading-relaxed text-muted-foreground">orchestrate · validate · deploy</p>
    </div>
  )
}

export function HeroVisual({ className }: { className?: string }) {
  return (
    <div
      className={cn('relative w-full', className)}
      role="img"
      aria-label="Illustration of AI workflow orchestration connected to software engineering and cloud delivery"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-3 rounded-[1.75rem] bg-[radial-gradient(ellipse_at_50%_40%,rgb(37_99_235/0.14),transparent_68%)]"
      />
      <div className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-soft-blue via-card to-accent/60 shadow-card">
        <div className="relative aspect-[5/4] w-full min-h-[280px] max-h-[400px]">
          <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-40" />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgb(59_130_246/0.12),transparent_50%)]"
          />
          <HubSvg />
          <div className="absolute inset-x-0 top-[16%] flex justify-center px-4">
            <CorePanel />
          </div>
          <ul className="absolute inset-x-4 bottom-4 flex flex-col gap-2 sm:inset-x-5">
            {connections.map((item, i) => (
              <li
                key={item.label}
                className="flex items-center justify-between gap-3 rounded-lg border border-border/80 bg-card/95 px-3 py-2.5 shadow-sm backdrop-blur-sm sm:px-4"
              >
                <span className="flex items-center gap-2 text-xs font-medium sm:text-sm">
                  <span
                    aria-hidden="true"
                    className={cn('size-1.5 rounded-full', i === 0 ? 'bg-primary' : 'bg-cyan-accent')}
                  />
                  {item.label}
                </span>
                <span className="hidden text-[10px] text-muted-foreground sm:inline">{item.detail}</span>
              </li>
            ))}
          </ul>
          <div
            aria-hidden="true"
            className="absolute right-5 top-5 size-10 rounded-lg border border-cyan-accent/25 bg-cyan-accent/10"
          />
        </div>
      </div>
    </div>
  )
}