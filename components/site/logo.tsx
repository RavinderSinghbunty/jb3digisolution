import Link from 'next/link'
import { cn } from '@/lib/utils'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn('size-8', className)}>
      <rect x="1" y="1" width="30" height="30" rx="7" className="fill-background stroke-primary/50" strokeWidth="1.5" />
      <path d="M10 9v10.5a3 3 0 0 1-3 3" className="stroke-foreground" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path
        d="M15 9h4.2a3 3 0 0 1 0 6H15m0 0h4.8a3.2 3.2 0 0 1 0 6.5H15V9"
        className="stroke-foreground"
        strokeWidth="2.2"
        fill="none"
        strokeLinejoin="round"
      />
      <circle cx="25.5" cy="9" r="2" className="fill-primary" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('group inline-flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring', className)}
      aria-label="JB3 Digi Solution — home"
    >
      <LogoMark />
      <span className="flex items-baseline gap-1.5 text-base font-semibold tracking-tight">
        JB3
        <span className="font-normal text-muted-foreground">Digi Solution</span>
      </span>
    </Link>
  )
}
