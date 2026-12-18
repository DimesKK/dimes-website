export const site = {
  name: 'DIMES',
  tagline: 'Digital resources. Practical solutions.',
  description: 'Practical spreadsheets, templates and guides designed to make everyday work easier.',
  /** Placeholder until the production domain is confirmed */
  url: 'https://dimes.example',
  /**
   * Set once a real, monitored inbox exists. While empty, the Contact page
   * shows a clear "not published yet" state instead of an invented address.
   */
  contactEmail: '',
} as const

export const navLinks = [
  { label: 'Shop', href: '/shop' },
  { label: 'Website Launch', href: '/website-launch' },
  { label: 'Guides', href: '/guides' },
  { label: 'Free Resources', href: '/free-resources' },
  { label: 'About', href: '/about' },
] as const

export const footerColumns = [
  {
    title: 'Store',
    links: [
      { label: 'Shop', href: '/shop' },
      { label: 'Freelancer Business Toolkit', href: '/shop/freelancer-business-toolkit' },
      { label: 'Free Resources', href: '/free-resources' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'Website Launch', href: '/website-launch' },
      { label: 'Guides', href: '/guides' },
      { label: 'About', href: '/about' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Contact', href: '/contact' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
      { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
    ],
  },
] as const

export const principles = [
  {
    title: 'Practical over complicated',
    body: 'A file should be usable the moment it opens. No setup ritual, no manual to read first.',
  },
  {
    title: 'Useful over decorative',
    body: 'Every column and every section earns its place. Anything that only looks good gets removed.',
  },
  {
    title: 'Clear pricing and contents',
    body: 'What you get is listed before you buy, in the same words the files use.',
  },
  {
    title: 'Real previews of products',
    body: 'Screenshots of the actual files, not renders of what they might look like.',
  },
  {
    title: 'Resources that solve identifiable problems',
    body: 'Each product starts from a specific task that is currently annoying someone.',
  },
] as const
