import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight, Check, ShoppingBag } from 'lucide-react'
import { Button } from '../components/Button'
import { ProductPreview } from '../components/ProductPreview'
import { StatusPill } from '../components/StatusPill'
import { Prose } from '../components/Prose'
import { formatPrice, getProductBySlug, isPurchasable, statusLabel } from '../lib/catalog'
import NotFound from './NotFound'

export default function ProductDetails() {
  const { slug } = useParams<{ slug: string }>()
  const product = slug ? getProductBySlug(slug) : undefined

  if (!product) return <NotFound />

  const price = formatPrice(product)
  const purchasable = isPurchasable(product)

  return (
    <div className="shell pb-24 pt-[7.5rem] sm:pt-[9rem]">
      <Link
        to="/shop"
        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All products
      </Link>

      <div className="mt-8 grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        {/* Left: media */}
        <div>
          <ProductPreview product={product} variant="detail" />
        </div>

        {/* Right: purchase panel */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex flex-wrap items-center gap-2">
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

          <h1 className="mt-5 text-[clamp(1.875rem,4vw,2.75rem)] font-semibold leading-[1.04] tracking-tightest text-ink">
            {product.name}
          </h1>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-muted">{product.description}</p>

          <div className="mt-8 rounded-3xl border border-line bg-white p-6">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted/70">
                  Price
                </p>
                <p className="mt-1.5 text-2xl font-semibold tracking-tight text-ink">
                  {price ?? <span className="text-base font-medium text-muted">{statusLabel(product)}</span>}
                </p>
              </div>
              <p className="text-right text-[0.6875rem] leading-relaxed text-muted">
                One-time purchase
                <br />
                USD
              </p>
            </div>

            <div className="mt-6">
              {purchasable ? (
                <a
                  href={product.purchaseUrl}
                  className="pill pill-solid pill-lg w-full"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  Buy the toolkit
                </a>
              ) : (
                <>
                  <Button
                    variant="solid"
                    size="lg"
                    className="w-full cursor-not-allowed opacity-45"
                    disabled
                    aria-describedby="purchase-status"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Coming soon
                  </Button>
                  <p id="purchase-status" className="mt-3 text-xs leading-relaxed text-muted">
                    Checkout opens once the files and the listing are confirmed. No price is shown
                    before then.
                  </p>
                </>
              )}
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-line pt-5">
              {product.deliveryNotes.map((note) => (
                <li key={note} className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-muted">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted">
            <Link to="/contact" className="link-underline">
              Ask a question
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
            <Link to="/terms" className="link-underline">
              Licence terms
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Contents + overview */}
      <div className="mt-20 grid gap-12 border-t border-line pt-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <section aria-labelledby="contents-heading">
          <h2 id="contents-heading" className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            What is inside
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Seven files. Each one does a single job and can be edited without breaking anything else.
          </p>

          <ul className="mt-8 divide-y divide-line border-t border-line">
            {product.contents.map((file, index) => (
              <li key={file.name} className="flex gap-4 py-4">
                <span className="mt-0.5 text-[0.625rem] font-semibold tabular-nums text-muted/50">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-[0.9375rem] font-semibold text-ink">{file.name}</h3>
                    <span className="text-[0.5625rem] font-semibold tracking-[0.08em] text-muted">
                      {file.format}
                    </span>
                  </div>
                  <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted">{file.purpose}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="overview-heading">
          <h2 id="overview-heading" className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            About the toolkit
          </h2>
          <Prose className="mt-4">
            {product.overview.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Prose>

          <div className="mt-8 rounded-2xl border border-line bg-white p-5">
            <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted/70">
              Launch status
            </p>
            <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
              The files are being finished and previewed. Pricing is set at launch and published on
              this page. Until then there is no checkout link and no purchase button.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
