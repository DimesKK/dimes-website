import { products } from '../data/products'
import { categories } from '../data/categories'
import type { Category, Product } from '../types'

/**
 * A product can only be bought when the listing is live, the checkout URL is
 * real, and the price has been confirmed. Anything else stays "Coming soon".
 */
export const isPurchasable = (product: Product): boolean =>
  product.status === 'available' &&
  product.priceConfirmed &&
  product.purchaseUrl.trim().length > 0

export const formatPrice = (product: Product): string | null => {
  if (!product.priceConfirmed || product.price === null) return null
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: product.currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(product.price)
}

export const statusLabel = (product: Product): string => {
  if (isPurchasable(product)) return 'Available'
  if (product.status === 'draft') return 'In development'
  return 'Coming soon'
}

export const getProductBySlug = (slug: string): Product | undefined =>
  products.find((product) => product.slug === slug)

export const getFeaturedProducts = (): Product[] => products.filter((product) => product.featured)

export const getProductsByCategory = (categoryId: string): Product[] =>
  products.filter((product) => product.categoryIds.includes(categoryId))

/** Categories with nothing behind them are shown as coming soon, never as empty links. */
export const resolveCategory = (category: Category): Category => ({
  ...category,
  status: getProductsByCategory(category.id).length > 0 ? 'available' : 'coming-soon',
})

export const resolvedCategories = (): Category[] => categories.map(resolveCategory)

export const allFormats = (): string[] =>
  Array.from(new Set(products.flatMap((product) => product.formats)))
