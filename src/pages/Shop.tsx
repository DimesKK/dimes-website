import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { ProductGrid } from '../components/ProductGrid'
import { StatusPill } from '../components/StatusPill'
import { products } from '../data/products'
import { getProductsByCategory, resolvedCategories } from '../lib/catalog'

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category')
  const categories = resolvedCategories()

  const visibleProducts = useMemo(
    () => (activeCategory ? getProductsByCategory(activeCategory) : products),
    [activeCategory],
  )

  const activeCategoryName = categories.find((category) => category.id === activeCategory)?.name

  return (
    <>
      <PageHeader
        eyebrow="Store"
        title="Every resource, with its contents listed."
        description="Spreadsheets, documents and bundles for freelance work and small business admin. Each listing states exactly which files are included."
      >
        <div className="flex flex-wrap items-center gap-2">
          <StatusPill status="available" />
          <span className="text-xs text-muted">
            {products.filter((product) => product.status === 'available').length} published
          </span>
          <span aria-hidden="true" className="mx-1 h-3 w-px bg-line" />
          <span className="text-xs text-muted">
            {products.filter((product) => product.status !== 'available').length} in development
          </span>
        </div>
      </PageHeader>

      <div className="shell pb-24">
        <div className="flex flex-wrap items-center gap-2 border-y border-line py-4">
          <button
            type="button"
            onClick={() => setSearchParams({})}
            aria-pressed={!activeCategory}
            className={`pill px-4 py-2 text-[0.8125rem] ${
              !activeCategory
                ? 'bg-ink text-white'
                : 'border border-line bg-white text-muted hover:text-ink'
            }`}
          >
            All products
          </button>
          {categories.map((category) => {
            const isActive = activeCategory === category.id
            const disabled = category.status === 'coming-soon'

            return (
              <button
                key={category.id}
                type="button"
                disabled={disabled}
                onClick={() => setSearchParams({ category: category.id })}
                aria-pressed={isActive}
                title={disabled ? `${category.name} has no products yet` : undefined}
                className={`pill px-4 py-2 text-[0.8125rem] ${
                  isActive
                    ? 'bg-ink text-white'
                    : disabled
                      ? 'cursor-not-allowed border border-line bg-white text-muted/45'
                      : 'border border-line bg-white text-muted hover:text-ink'
                }`}
              >
                {category.name}
                {disabled && <span className="text-[0.5625rem] uppercase tracking-[0.1em]">soon</span>}
              </button>
            )
          })}
        </div>

        {activeCategoryName && (
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted">
              Showing <span className="font-semibold text-ink">{activeCategoryName}</span>
            </p>
            <Link to="/shop" className="link-underline">
              Clear filter
            </Link>
          </div>
        )}

        <div className="mt-8">
          <ProductGrid
            products={visibleProducts}
            emptyMessage="No products are published in this category yet. It is listed as coming soon rather than filled with placeholders."
          />
        </div>

        <p className="mt-10 max-w-2xl text-xs leading-relaxed text-muted">
          A product only shows a price and a buy button once its files, listing and checkout are
          confirmed. Everything else is marked as coming soon.
        </p>
      </div>
    </>
  )
}
