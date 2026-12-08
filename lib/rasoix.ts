import {
  CreditCard,
  Globe,
  LayoutDashboard,
  Monitor,
  QrCode,
  type LucideIcon,
} from 'lucide-react'

export const rasoix = {
  name: 'RasoiX',
  url: 'https://rasoix.app',
  path: '/products/rasoix',
}

export const rasoixHighlights = [
  'Restaurant administration and management',
  'Point-of-sale system for restaurant operations',
  "Online ordering through a restaurant's own website",
  'Dine-in, takeaway, and delivery ordering',
  'Menu, pricing, and discount management',
  'Order management and operational workflows',
  'Online payment integration',
]

export const rasoixPillars = [
  'Restaurant administration',
  'Point-of-sale operations',
  'Digital ordering',
  'Order management',
  'Payment processing integrations',
]

export type RasoixModule = {
  name: string
  icon: LucideIcon
  status?: 'Planned'
  summary: string
  points: string[]
}

export const rasoixModules: RasoixModule[] = [
  {
    name: 'RasoiX Admin',
    icon: LayoutDashboard,
    summary:
      'A restaurant administration platform for managing menus, pricing, discounts, restaurant operations, shifts, tills, and terminals.',
    points: ['Menus, pricing, and discounts', 'Shifts, tills, and terminals', 'Restaurant operations settings'],
  },
  {
    name: 'RasoiX POS',
    icon: Monitor,
    summary:
      'A Windows-based point-of-sale application designed for restaurant staff to manage orders and operational workflows.',
    points: [
      'Offline-capable architecture for supported POS operations',
      'Cash payments recorded locally',
      'Order data synchronized when connectivity returns',
    ],
  },
  {
    name: 'Online Ordering',
    icon: Globe,
    summary:
      'A customer-facing online ordering website that lets restaurants present their menus and accept digital orders.',
    points: ['Delivery and pickup ordering', 'Menu browsing', 'Online checkout'],
  },
  {
    name: 'Dine-In Digital Ordering',
    icon: QrCode,
    status: 'Planned',
    summary:
      'A product direction that would let guests access a digital ordering experience while dining in the restaurant, such as QR-based table ordering.',
    points: ['QR-based table ordering (planned)', 'Connected to the same menu and order flow'],
  },
  {
    name: 'Payment Integrations',
    icon: CreditCard,
    summary:
      'Payment integrations that connect online orders with payment processing — already operating with restaurant clients in the UK.',
    points: [
      'Live in the UK with Stripe payment processing',
      'Integration with Indian payment gateway providers',
    ],
  },
]

export const rasoixBenefits = [
  {
    title: 'A connected workflow',
    body: 'Bring restaurant administration and POS operations into one connected workflow instead of separate systems.',
  },
  {
    title: 'Your own ordering channel',
    body: "Accept digital orders through the restaurant's own online ordering website.",
  },
  {
    title: 'Central menu control',
    body: 'Manage menu information, pricing, and discounts from one place.',
  },
  {
    title: 'Flexible service models',
    body: 'Support dine-in, takeaway, and delivery as part of the same operation.',
  },
  {
    title: 'Resilient at the counter',
    body: 'Continue supported POS operations during internet interruptions, with data syncing once connectivity returns.',
  },
  {
    title: 'Payments built in',
    body: 'Connect payment processing directly with online ordering.',
  },
]

export const rasoixFlow = [
  { title: 'Restaurant Administration', detail: 'Menus, pricing, discounts, shifts, tills' },
  { title: 'POS & Order Management', detail: 'Staff workflows and order handling' },
  { title: 'Customer Ordering Channels', detail: 'Online ordering, pickup, delivery' },
  { title: 'Payment Processing & Order Fulfilment', detail: 'Checkout and completed orders' },
]
