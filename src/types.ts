export type ProductStatus = 'available' | 'coming-soon' | 'draft'

export type ProductFormat = 'XLSX' | 'DOCX' | 'PDF' | 'CANVA' | 'NOTION'

export type CategoryStatus = 'available' | 'coming-soon'

export interface ProductFile {
  /** File name as it will appear in the download */
  name: string
  format: ProductFormat
  /** One line on what the file actually does. No marketing claims. */
  purpose: string
}

export interface ProductPreviewImage {
  src: string
  alt: string
  caption?: string
}

export interface Product {
  id: string
  slug: string
  name: string
  categoryIds: string[]
  /** Short description used on cards */
  description: string
  /** Longer, factual description used on the detail page */
  overview: string[]
  price: number | null
  currency: 'USD'
  /**
   * Price is only rendered once it is confirmed against a live listing.
   * A proposed or test price stays hidden while this is false.
   */
  priceConfirmed: boolean
  formats: ProductFormat[]
  featured: boolean
  status: ProductStatus
  contents: ProductFile[]
  /** Real screenshots of the completed files. Empty = preview pending. */
  previews: ProductPreviewImage[]
  /** Hosted checkout URL. Empty string = no purchase possible. */
  purchaseUrl: string
  /** What the buyer receives and any known limitation */
  deliveryNotes: string[]
}

export interface Category {
  id: string
  name: string
  description: string
  /** lucide-react icon name, resolved in CategoryCard */
  icon: CategoryIconName
  status: CategoryStatus
  href: string
}

export type CategoryIconName =
  | 'briefcase'
  | 'building'
  | 'timer'
  | 'palette'
  | 'graduation'
  | 'table'
  | 'fileText'
  | 'package'

export interface Guide {
  id: string
  title: string
  summary: string
  category: string
  topics: string[]
  status: 'published' | 'in-progress'
  /** ISO date, or null when the article is not published */
  publishedAt: string | null
  href: string | null
}

export interface FreeResource {
  id: string
  name: string
  description: string
  format: ProductFormat
  status: 'available' | 'in-progress'
  /** Empty until a real file exists. No button is rendered without one. */
  downloadUrl: string
  notes: string[]
}

export interface LaunchTopic {
  id: string
  title: string
  summary: string
  /** Practical things to compare, not provider rankings */
  compare: string[]
  status: 'available' | 'in-progress'
  href: string | null
}
