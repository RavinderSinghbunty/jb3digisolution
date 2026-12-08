import {
  Cloud,
  Code,
  Compass,
  Map,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'

export const siteConfig = {
  name: 'JB3 Digi Solution',
  url: 'https://jb3digisolution.com',
  description:
    'JB3 Digi Solution is an IT services and consulting company delivering AI-powered business transformation, custom software development, and digital engineering.',
  contact: {
    emails: ['contact@digisolution.com', 'hellorasoix@gmail.com'],
    phone: '+91 87796 21204',
    address: ['Venecia, Casa Bella', 'Palava City, Dombivli East', 'Mumbai, Maharashtra, India'],
  },
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/products/rasoix', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export type Service = {
  slug: string
  title: string
  short: string
  description: string
  icon: LucideIcon
  capabilities: string[]
  benefits: string[]
}

export const services: Service[] = [
  {
    slug: 'ai-solutions',
    title: 'AI Solutions & Intelligent Automation',
    short: 'Apply AI where it measurably changes how work gets done.',
    description:
      'We identify the processes where artificial intelligence adds real value, then design and build solutions that fit into the way your teams already work — from intelligent assistants to automated document and workflow handling.',
    icon: Sparkles,
    capabilities: [
      'AI-powered business solutions',
      'Intelligent workflow automation',
      'AI integration into existing systems',
      'Business process optimization',
    ],
    benefits: [
      'Reduce repetitive manual work',
      'Faster, better-informed decisions',
      'AI that works with your current tools',
    ],
  },
  {
    slug: 'custom-software',
    title: 'Custom Software Development',
    short: 'Software built around your business, not the other way around.',
    description:
      'We design and engineer applications tailored to your operations — from customer-facing web platforms to internal enterprise tools and the APIs that connect them.',
    icon: Code,
    capabilities: [
      'Enterprise software applications',
      'Web application development',
      'API development and integration',
      'Modernization of existing applications',
    ],
    benefits: [
      'Tools that match real workflows',
      'Clean, maintainable codebases',
      'Systems that connect instead of compete',
    ],
  },
  {
    slug: 'it-consulting',
    title: 'IT Consulting & Digital Transformation',
    short: 'Clear strategy and architecture for meaningful change.',
    description:
      'We help leadership and technology teams decide what to modernize, in what order, and how — translating business goals into a practical technology strategy and target architecture.',
    icon: Compass,
    capabilities: [
      'Technology consulting',
      'Digital transformation strategy',
      'Solution architecture',
      'Technology modernization',
    ],
    benefits: [
      'Investment aligned with business priorities',
      'Lower risk in large change programs',
      'A shared, realistic plan',
    ],
  },
  {
    slug: 'cloud-modernization',
    title: 'Cloud & Application Modernization',
    short: 'Move legacy systems forward without disrupting the business.',
    description:
      'We build cloud-ready applications and modernize existing ones, planning migrations carefully so systems become easier to scale, operate, and evolve.',
    icon: Cloud,
    capabilities: [
      'Cloud-ready application development',
      'Application migration and modernization',
      'Cloud architecture and optimization',
    ],
    benefits: [
      'Infrastructure that scales with demand',
      'Better visibility into running costs',
      'Reduced dependence on aging platforms',
    ],
  },
  {
    slug: 'software-engineering-qa',
    title: 'Software Engineering & Quality Assurance',
    short: 'Engineering discipline from first commit to production.',
    description:
      'We deliver end-to-end engineering with quality built in — automated testing, structured QA, and a focus on performance and reliability throughout the lifecycle.',
    icon: ShieldCheck,
    capabilities: [
      'End-to-end software engineering',
      'Test automation',
      'Software quality assurance',
      'Performance and reliability improvement',
    ],
    benefits: [
      'Fewer defects reaching users',
      'Confident, repeatable releases',
      'Systems that hold up under load',
    ],
  },
  {
    slug: 'technology-advisory',
    title: 'Technology Advisory & Project Consulting',
    short: 'Independent guidance for decisions that matter.',
    description:
      'We assess your current technology, review architectures, and support project delivery — giving you an objective view and a roadmap you can act on.',
    icon: Map,
    capabilities: [
      'Technical assessments',
      'Technology roadmaps',
      'Architecture reviews',
      'Project delivery consulting',
    ],
    benefits: [
      'An objective view of your current state',
      'Prioritized, actionable roadmaps',
      'Delivery support when it counts',
    ],
  },
]
