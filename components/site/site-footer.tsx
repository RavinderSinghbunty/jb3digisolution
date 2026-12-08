import Link from 'next/link'
import { Logo } from '@/components/site/logo'
import { navLinks, services, siteConfig } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-12 lg:col-span-5">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            IT services and consulting for businesses ready to modernize — combining software engineering,
            technology strategy, and practical AI.
          </p>
          <address className="flex flex-col gap-1.5 text-sm not-italic text-muted-foreground">
            {siteConfig.contact.emails.map((email) => (
              <a key={email} href={`mailto:${email}`} className="w-fit text-foreground/80 hover:text-foreground">
                {email}
              </a>
            ))}
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s/g, '')}`}
              className="w-fit text-foreground/80 hover:text-foreground"
            >
              {siteConfig.contact.phone}
            </a>
            <span className="leading-relaxed">{siteConfig.contact.address.join(', ')}</span>
          </address>
        </div>

        <nav aria-label="Services" className="md:col-span-6 lg:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Services</h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className="text-sm text-foreground/80 hover:text-foreground">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products" className="md:col-span-3 lg:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Products</h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            <li>
              <Link href="/products/rasoix" className="text-sm text-foreground/80 hover:text-foreground">
                RasoiX
              </Link>
            </li>
            <li>
              <Link href="/products/rasoix" className="text-sm text-foreground/80 hover:text-foreground">
                RasoiX Product Overview
              </Link>
            </li>
          </ul>
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            RasoiX is developed and provided by JB3 Digi Solution.
          </p>
        </nav>

        <nav aria-label="Company" className="md:col-span-3 lg:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company</h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-foreground/80 hover:text-foreground">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono">jb3digisolution.com</p>
        </div>
      </div>
    </footer>
  )
}
