import type { Metadata } from 'next'
import { Mail, MapPin, Phone } from 'lucide-react'
import { PageHeroMedia } from '@/components/site/page-hero-media'
import { ContactForm } from '@/components/contact/contact-form'
import { images } from '@/lib/media'
import { siteConfig } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contact JB3 Digi Solution to discuss a software project, IT consulting, AI and automation, or a technology challenge your business is facing.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact', title: 'Contact | JB3 Digi Solution' },
}

const topics = [
  'A new software or AI project',
  'Modernizing existing applications',
  'Technology strategy and architecture',
  'An independent technical assessment',
]

export default function ContactPage() {
  const { emails, phone, address } = siteConfig.contact
  return (
    <>
      <PageHeroMedia
        eyebrow="Contact"
        title="Let's talk about what you're working on"
        description="Reach out to discuss a project, a consulting engagement, or a technology challenge. We'll listen first, then help you understand your options and practical next steps."
        imageSrc={images.contactHero}
        imageAlt="Communication and collaboration representing client conversations"
        imagePosition="left"
      />

      <section className="section-pad">
        <div className="container-wide grid gap-12 lg:grid-cols-12">
          <aside className="flex flex-col gap-10 lg:col-span-4">
            <div className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold tracking-tight">Good reasons to get in touch</h2>
              <ul className="flex flex-col gap-3">
                {topics.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="text-lg font-semibold tracking-tight">Direct contact</h2>
              <dl className="flex flex-col divide-y divide-border rounded-sm border border-border bg-card">
                <div className="flex items-start gap-4 p-5">
                  <Mail className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div className="flex min-w-0 flex-col gap-1">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</dt>
                    {emails.map((email) => (
                      <dd key={email} className="text-sm">
                        <a href={`mailto:${email}`} className="break-all hover:text-primary">
                          {email}
                        </a>
                      </dd>
                    ))}
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5">
                  <Phone className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone</dt>
                    <dd className="text-sm">
                      <a href={`tel:${phone.replace(/\s/g, '')}`} className="hover:text-primary">
                        {phone}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
                  <div className="flex flex-col gap-1">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Office</dt>
                    <dd className="text-sm leading-relaxed">
                      <address className="not-italic">
                        {address.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </address>
                    </dd>
                  </div>
                </div>
              </dl>
            </div>
          </aside>

          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  )
}