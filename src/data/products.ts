import type { Product } from '../types'

/**
 * Central product catalogue.
 *
 * Rules enforced by the UI (see src/lib/catalog.ts):
 * - `status: 'available'` alone is not enough to buy: `purchaseUrl` must be a
 *   real hosted checkout link and `priceConfirmed` must be true.
 * - `previews: []` renders a labelled "preview pending" specimen. No generic
 *   device mockups are ever substituted for real file screenshots.
 * - A `coming-soon` product never shows a price or an active buy button.
 */
export const products: Product[] = [
  {
    id: 'dimes-fbt-001',
    slug: 'freelancer-business-toolkit',
    name: 'Freelancer Business Toolkit',
    categoryIds: ['freelancer-tools', 'business-templates', 'spreadsheets', 'document-templates', 'bundles'],
    description: 'Practical templates for managing freelance work.',
    overview: [
      'A working set of spreadsheets and documents for the parts of freelancing that are easy to let slip: tracking money in and out, keeping projects visible, and sending clients something that looks considered.',
      'Every file is built to be used as-is. Change the categories, delete the rows you do not need, and keep using it.',
    ],
    price: 20,
    currency: 'USD',
    priceConfirmed: false,
    formats: ['XLSX', 'DOCX', 'PDF'],
    featured: true,
    status: 'coming-soon',
    contents: [
      { name: 'Finance Tracker', format: 'XLSX', purpose: 'Income, expenses and what is left per month.' },
      { name: 'Project Tracker', format: 'XLSX', purpose: 'Projects, stages, deadlines and status in one view.' },
      { name: 'Client Proposal', format: 'DOCX', purpose: 'A short, editable proposal structure with scope and terms.' },
      { name: 'Invoice Template', format: 'DOCX', purpose: 'A clean invoice with payment terms and reference fields.' },
      { name: 'Client Onboarding Form', format: 'DOCX', purpose: 'Collect the details you need before work starts.' },
      { name: 'Weekly Planner', format: 'XLSX', purpose: 'Plan the week against active projects and open tasks.' },
      { name: 'Getting Started', format: 'PDF', purpose: 'How the files fit together and how to adapt them.' },
    ],
    previews: [],
    purchaseUrl: '',
    deliveryNotes: [
      'One download containing all seven files.',
      'Editable in Excel, Word and any PDF reader. No account or subscription.',
      'Preview screenshots of each file will be published before the listing opens.',
    ],
  },
]

export const featuredProduct = products.find((product) => product.featured) ?? null
