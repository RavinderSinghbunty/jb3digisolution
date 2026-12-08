import type { Metadata } from 'next'
import { Blocks, Handshake, Lightbulb, Scale, Target } from 'lucide-react'
import { MediaImage } from '@/components/site/media-image'
import { PageHeroMedia } from '@/components/site/page-hero-media'
import { CtaSection, SectionHeading } from '@/components/site/section'
import { images } from '@/lib/media'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'JB3 Digi Solution is a modern technology services and consulting company combining software engineering, consulting, and AI to build practical, scalable solutions.',
  alternates: { canonical: '/about' },
  openGraph: { url: '/about', title: 'About Us | JB3 Digi Solution' },
}

const pillars = [
  {
    title: 'Software engineering',
    body: 'Hands-on capability to design, build, test, and maintain applications and integrations.',
  },
  {
    title: 'Technology consulting',
    body: 'Strategic perspective to connect technology decisions with business goals and constraints.',
  },
  {
    title: 'Artificial intelligence',
    body: 'Applied AI and automation that improves how work gets done, grounded in your data and processes.',
  },
]

const values = [
  {
    icon: Target,
    title: 'Problem first',
    body: 'We begin with the business problem, not a preferred technology. The right solution is the one that solves it well.',
  },
  {
    icon: Blocks,
    title: 'Practical and maintainable',
    body: 'We build solutions that scale sensibly and that your teams can understand, operate, and extend.',
  },
  {
    icon: Handshake,
    title: 'Collaborative by default',
    body: 'We work alongside your people, share context openly, and make decisions together.',
  },
  {
    icon: Scale,
    title: 'Honest guidance',
    body: 'We give clear, objective advice — including when the simpler option is the better one.',
  },
  {
    icon: Lightbulb,
    title: 'Forward-thinking',
    body: 'We keep pace with modern engineering and AI so your technology is ready for what comes next.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHeroMedia
        eyebrow="About us"
        title="A modern technology partner for businesses that want to move forward"
        description="JB3 Digi Solution is an IT services and consulting company. We help organizations make better technology decisions and turn them into practical, dependable solutions — with a strong focus on AI-driven innovation."
        imageSrc={images.aboutHero}
        imageAlt="Team strategy session in a technology-focused environment"
      />

      <section className="section-pad">
        <div className="container-wide grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading eyebrow="Our approach" title="Solving business problems through technology" className="max-w-lg" />
          <div className="flex flex-col gap-6 text-pretty leading-relaxed text-muted-foreground md:text-lg">
            <p>
              Technology should make a business simpler to run, faster to respond, and better positioned to grow. Too
              often it does the opposite — systems become complex, disconnected, and difficult to change.
            </p>
            <p>
              We take a grounded approach. We start by understanding how your organization works and where it is
              constrained, then recommend and build solutions that address those constraints directly. Where AI can
              help, we apply it carefully and measurably. Where a simpler solution is better, we say so.
            </p>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden">
        <MediaImage
          src={images.collaboration}
          alt="Cross-functional collaboration on technology delivery"
          className="min-h-[360px]"
          overlay="navy"
        />
        <div className="absolute inset-0 flex items-center">
          <div className="container-wide px-6 py-16">
            <p className="max-w-2xl text-2xl font-semibold leading-snug tracking-tight text-white md:text-3xl">
              Engineering, consulting, and product development — composed for outcomes that last beyond launch day.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-navy-section section-pad relative overflow-hidden">
        <div aria-hidden="true" className="bg-grid-light absolute inset-0 opacity-40" />
        <div className="container-wide relative flex flex-col gap-12">
          <SectionHeading
            className="[&_h2]:text-navy-foreground [&_p]:text-navy-foreground/65"
            eyebrow="What we bring together"
            title="Engineering, consulting, and AI — in one team"
            description="Each discipline is valuable on its own. Combined, they let us move from a business question to a working solution without hand-offs getting in the way."
          />
          <ul className="grid gap-4 md:grid-cols-3">
            {pillars.map((p) => (
              <li key={p.title} className="flex flex-col gap-3 border border-white/10 bg-white/[0.05] p-8">
                <span aria-hidden="true" className="h-px w-10 bg-gradient-to-r from-primary to-cyan-accent" />
                <h3 className="text-lg font-semibold tracking-tight text-navy-foreground">{p.title}</h3>
                <p className="text-sm leading-relaxed text-navy-foreground/60">{p.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide grid gap-12 lg:grid-cols-12">
          <MediaImage
            src={images.technologyTeam}
            alt="Technology professionals working together"
            className="min-h-[320px] rounded-sm lg:col-span-5"
          />
          <div className="flex flex-col gap-8 lg:col-span-7">
            <SectionHeading eyebrow="How we work" title="Principles that guide every engagement" />
            <ul className="grid gap-5 sm:grid-cols-2">
              {values.map((v) => {
                const Icon = v.icon
                return (
                  <li key={v.title} className="flex flex-col gap-3 border-l-2 border-primary/30 pl-4">
                    <Icon className="size-5 text-primary" aria-hidden="true" />
                    <h3 className="font-semibold tracking-tight">{v.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">{v.body}</p>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </section>

      <CtaSection
        title="Let's make better technology decisions together"
        description="Whether you are planning a transformation, exploring AI, or need engineering support, we would be glad to hear about it."
      />
    </>
  )
}