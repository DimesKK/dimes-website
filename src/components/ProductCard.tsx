import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { Product } from '../types'
import { formatPrice, isPurchasable, statusLabel } from '../lib/catalog'
import { ProductPreview } from './ProductPreview'
import { StatusPill } from './StatusPill'

export function ProductCard({ product }: { product: Product }) {
  const price = formatPrice(product)
  const purchasable = isPurchasable(product)

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-lift">
      <div className="border-b border-line bg-[#FAFAFB] p-4">
        <ProductPreview product={product} variant="card" />
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <StatusPill status={purchasable ? 'available' : 'coming-soon'} />
          {product.formats.map((format) => (
            <span
              key={format}
              className="rounded border border-line px-1.5 py-0.5 text-[0.5625rem] font-semibold tracking-[0.08em] text-muted"
            >
              {format}
            </span>
          ))}
        </div>

        <h3 className="text-base font-semibold tracking-tight text-ink">
          <Link to={`/shop/${product.slug}`} className="hover:text-accent">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{product.description}</p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <div>
            <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.12em] text-muted/70">
              Price
            </p>
            <p className="mt-1 text-sm font-semibold text-ink">
              {price ?? <span className="text-muted">{statusLabel(product)}</span>}
            </p>
          </div>
          <Link
            to={`/shop/${product.slug}`}
            className="link-underline"
            aria-label={`View ${product.name}`}
          >
            View product
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  )
}
