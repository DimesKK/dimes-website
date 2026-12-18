import type { FreeResource, LaunchTopic } from '../types'

/**
 * Free resources. `downloadUrl` stays empty until a real file is published, and
 * the UI renders no download button while it is empty.
 */
export const freeResources: FreeResource[] = [
  {
    id: 'website-launch-checklist',
    name: 'Website Launch Checklist',
    description:
      'The order of operations for putting a site live: domain, hosting, DNS, content, redirects, analytics and the checks people forget on launch day.',
    format: 'PDF',
    status: 'in-progress',
    downloadUrl: '',
    notes: [
      'Being finalised. No download link is shown until the file is ready.',
      'Free, no email required once published.',
    ],
  },
]

/**
 * Website Launch hub. Each card carries genuinely useful guidance rather than a
 * list of provider recommendations. No affiliate relationships exist, so none
 * are implied.
 */
export const launchTopics: LaunchTopic[] = [
  {
    id: 'domains',
    title: 'Domains',
    summary:
      'A domain is a subscription, not a purchase. The first-year price is a promotion; the renewal price is the real cost.',
    compare: [
      'Renewal price, not the first-year offer',
      'Whether WHOIS privacy is included or extra',
      'Transfer policy and any lock-in period',
    ],
    status: 'available',
    href: '/website-launch#domains',
  },
  {
    id: 'web-hosting',
    title: 'Web Hosting',
    summary:
      'Shared hosting, a static host or a managed platform solve different problems. Match the host to how the site is built.',
    compare: [
      'Storage and monthly bandwidth limits',
      'What happens when traffic spikes',
      'Backups and who restores them',
      'Support hours and response times',
    ],
    status: 'available',
    href: '/website-launch#web-hosting',
  },
  {
    id: 'website-builders',
    title: 'Website Builders',
    summary:
      'Builders trade control for speed. The question is whether the trade is worth it for the site you actually need.',
    compare: [
      'Monthly cost at the plan you need, not the entry plan',
      'Whether you can export your content',
      'Custom domain on the plan you are pricing',
      'Ecommerce and form limits',
    ],
    status: 'available',
    href: '/website-launch#website-builders',
  },
  {
    id: 'wordpress',
    title: 'WordPress',
    summary:
      'WordPress is free software; running it is not. Hosting, themes, plugins and maintenance are the real line items.',
    compare: [
      'Managed versus self-managed hosting',
      'Plugin costs per year',
      'Who handles updates and security',
      'Page speed on shared hosting',
    ],
    status: 'available',
    href: '/website-launch#wordpress',
  },
  {
    id: 'website-costs',
    title: 'Website Costs',
    summary:
      'Add up three years, not one. Domain renewals, hosting renewals and plugin subscriptions all move after year one.',
    compare: [
      'Year-one promotional pricing versus renewal pricing',
      'Transaction or booking fees',
      'Paid plugins and their renewal terms',
      'Your own time to maintain it',
    ],
    status: 'available',
    href: '/website-launch#website-costs',
  },
  {
    id: 'security-maintenance',
    title: 'Security and Maintenance',
    summary:
      'Most site failures are boring: expired certificates, missed renewals, unpatched plugins and no backup.',
    compare: [
      'Automatic SSL and renewal reminders',
      'Backup frequency and restore process',
      'Update policy for plugins and themes',
      'Two-factor authentication on accounts',
    ],
    status: 'available',
    href: '/website-launch#security-maintenance',
  },
]

/** Format marquee. Every entry states whether a format exists in a product yet. */
export const formatMarquee: { label: string; note: string }[] = [
  { label: 'XLSX', note: 'In toolkit' },
  { label: 'DOCX', note: 'In toolkit' },
  { label: 'PDF', note: 'In toolkit' },
  { label: 'CANVA', note: 'Planned' },
  { label: 'NOTION', note: 'Planned' },
]

/** Audience marquee. Descriptive only: these are not customers or partners. */
export const audienceMarquee: string[] = [
  'Freelancers',
  'Small businesses',
  'Creators',
  'Students',
  'Professionals',
  'XLSX',
  'DOCX',
  'PDF',
  'Canva',
  'Notion',
]
