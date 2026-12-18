import type { Category } from '../types'

/**
 * Category grid. `status` is not decorative: a coming-soon category has no
 * products behind it yet and its card says so instead of linking to an empty page.
 */
export const categories: Category[] = [
  {
    id: 'freelancer-tools',
    name: 'Freelancer Tools',
    description: 'Trackers and client documents for independent work.',
    icon: 'briefcase',
    status: 'available',
    href: '/shop?category=freelancer-tools',
  },
  {
    id: 'business-templates',
    name: 'Business Templates',
    description: 'Proposals, invoices and onboarding paperwork.',
    icon: 'building',
    status: 'available',
    href: '/shop?category=business-templates',
  },
  {
    id: 'productivity',
    name: 'Productivity',
    description: 'Planners and routines for a clearer week.',
    icon: 'timer',
    status: 'coming-soon',
    href: '/shop?category=productivity',
  },
  {
    id: 'creator-resources',
    name: 'Creator Resources',
    description: 'Structures for publishing and client work.',
    icon: 'palette',
    status: 'coming-soon',
    href: '/shop?category=creator-resources',
  },
  {
    id: 'education',
    name: 'Education',
    description: 'Plain-language guides and learning material.',
    icon: 'graduation',
    status: 'coming-soon',
    href: '/shop?category=education',
  },
  {
    id: 'spreadsheets',
    name: 'Spreadsheets',
    description: 'XLSX files for money, projects and planning.',
    icon: 'table',
    status: 'available',
    href: '/shop?category=spreadsheets',
  },
  {
    id: 'document-templates',
    name: 'Document Templates',
    description: 'DOCX files for client-facing paperwork.',
    icon: 'fileText',
    status: 'available',
    href: '/shop?category=document-templates',
  },
  {
    id: 'bundles',
    name: 'Bundles',
    description: 'Complete sets at one price.',
    icon: 'package',
    status: 'available',
    href: '/shop?category=bundles',
  },
]

export const getCategory = (id: string): Category | undefined =>
  categories.find((category) => category.id === id)
