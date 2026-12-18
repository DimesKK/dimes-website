import type { Product } from '../types'
import { ProductCard } from './ProductCard'

interface ProductGridProps {
  products: Product[]
  emptyMessage?: string
}

export function ProductGrid({ products, emptyMessage }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line bg-white/60 px-6 py-16 text-center">
        <p className="text-sm font-semibold text-ink">Nothing published here yet.</p>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
          {emptyMessage ??
            'This category has no products yet. New resources are added here as they are finished, not before.'}
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
