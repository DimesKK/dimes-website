import type { Guide } from '../types'

/**
 * Editorial plan. No article is published yet, so every entry is marked
 * in-progress with `publishedAt: null` and `href: null`. No dates are invented
 * and no card links to an article that does not exist.
 */
export const guides: Guide[] = [
  {
    id: 'freelancing',
    title: 'Freelancing',
    summary: 'Scoping work, pricing it, and keeping client relationships on solid ground.',
    category: 'Freelancing',
    topics: ['Writing a scope that holds', 'Setting a day rate', 'Getting paid on time'],
    status: 'in-progress',
    publishedAt: null,
    href: null,
  },
  {
    id: 'small-business',
    title: 'Small Business',
    summary: 'The paperwork side of running something small: quotes, invoices, records.',
    category: 'Small Business',
    topics: ['Quotes and estimates', 'Simple bookkeeping', 'Recurring client work'],
    status: 'in-progress',
    publishedAt: null,
    href: null,
  },
  {
    id: 'productivity',
    title: 'Productivity',
    summary: 'Planning systems that survive a busy week rather than a quiet one.',
    category: 'Productivity',
    topics: ['Weekly planning', 'Task triage', 'Reviewing what worked'],
    status: 'in-progress',
    publishedAt: null,
    href: null,
  },
  {
    id: 'website-building',
    title: 'Website Building',
    summary: 'Choosing a domain, hosting and a builder without overpaying for it.',
    category: 'Website Building',
    topics: ['Domains and renewals', 'Hosting vs builders', 'Costs over three years'],
    status: 'in-progress',
    publishedAt: null,
    href: null,
  },
]
