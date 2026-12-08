/** Local image assets (Unsplash). See public/images/ATTRIBUTION.md */
export const images = {
  heroMain: '/images/hero-main.jpg',
  aiAutomation: '/images/ai-automation.jpg',
  softwareEngineering: '/images/software-engineering.jpg',
  cloudDigital: '/images/cloud-digital.jpg',
  consulting: '/images/consulting.jpg',
  dataAnalytics: '/images/data-analytics.jpg',
  collaboration: '/images/collaboration.jpg',
  technologyTeam: '/images/technology-team.jpg',
  restaurantTech: '/images/restaurant-tech.jpg',
  qualityEngineering: '/images/quality-engineering.jpg',
  servicesHero: '/images/services-hero.jpg',
  aboutHero: '/images/about-hero.jpg',
  contactHero: '/images/contact-hero.jpg',
  rasoixHero: '/images/rasoix-hero.jpg',
} as const

export type ImageKey = keyof typeof images

export const serviceImages: Record<string, string> = {
  'ai-solutions': images.aiAutomation,
  'custom-software': images.softwareEngineering,
  'it-consulting': images.consulting,
  'cloud-modernization': images.cloudDigital,
  'software-engineering-qa': images.qualityEngineering,
  'technology-advisory': images.dataAnalytics,
}