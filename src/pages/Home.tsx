import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Clock,
  FileSignature,
  LayoutGrid,
} from 'lucide-react'
import { HeroSection } from '../components/HeroSection'
import { Marquee } from '../components/Marquee'
import { SectionHeading } from '../components/SectionHeading'
import { FeatureCard } from '../components/FeatureCard'
import { CategoryCard } from '../components/CategoryCard'
import { ProductPreview } from '../components/ProductPreview'
import { ArticleCard } from '../components/ArticleCard'
import { StatusPill } from '../components/StatusPill'
import { AffiliateDisclosure } from '../components/AffiliateDisclosure'
import { ButtonLink } from '../components/Button'
import { resolvedCategories } from '../lib/catalog'
import { featuredProduct } from '../data/products'
import { audienceMarquee, freeResources, launchTopics } from '../data/resources'
import { guides } from '../data/guides'
import { principles } from '../data/site'

const features = [
  {
    icon: <LayoutGrid className="h-5 w-5" aria-hidden="true" />,
    title: 'Organise your work',
    body: 'Practical spreadsheets for projects, finances and planning.',
  },
  {
    icon: <FileSignature className="h-5 w-5" aria-hidden="true" />,
    title: 'Work professionally',
    body: 'Useful documents, proposals, invoices and client templates.',
  },
  {
    icon: <Clock className="h-5 w-5" aria-hidden="true" />,
    title: 'Save time',
    body: 'Reusable resources and product bundles.',
  },
  {
    icon: <BookOpen className="h-5 w-5" aria-hidden="true" />,
    title: 'Learn and build',
    body: 'Free resources and practical educational guides.',
  },
]

export default function Home() {
  const categories = resolvedCategories()
  const checklist = freeResources[0]

  return (
    <>
      <HeroSection />

      {/* Meet DIMES */}
      <section className="shell py-20 sm:py-24 lg:py-28" aria-labelledby="meet-heading">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div>
            <p className="eyebrow">Introduction</p>
            <h2
              id="meet-heading"
              className="mt-4 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.04] tracking-tightest text-ink"
            >
              Meet DIMES.
            </h2>
            <div className="mt-7">
              <ButtonLink
                to="/shop"
                variant="outline"
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Discover our resources
              </ButtonLink>
            </div>
          </div>
          <div className="lg:pt-14">
            <p className="text-lg leading-relaxed text-ink/80 sm:text-xl sm:leading-relaxed">
              From managing freelance projects to organising business finances, DIMES creates
              practical digital tools that help people work with greater clarity and confidence.
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      {/* Designed for */}
      <section className="border-y border-line bg-white py-12 sm:py-14" aria-labelledby="designed-for-heading">
        <div className="shell">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2 id="designed-for-heading" className="eyebrow">
              Designed for
            </h2>
            <p className="text-[0.6875rem] text-muted/80">
              Written for these groups. Not a customer or partner list.
            </p>
          </div>
        </div>
        <div className="mt-7 text-ink">
          <Marquee
            label="Audiences and product formats"
            duration={30}
            items={audienceMarquee.map((item) => (
              <span
                key={item}
                className="whitespace-nowrap text-[1.375rem] font-medium tracking-tight text-ink/85 sm:text-[1.75rem]"
              >
                {item}
              </span>
            ))}
          />
        </div>
      </section>

      {/* Categories */}
      <section className="shell py-20 sm:py-24 lg:py-28" aria-labelledby="categories-heading">
        <SectionHeading
          eyebrow="Catalogue"
          title={<span id="categories-heading">Organised by the work you do.</span>}
          description="Eight categories covering freelance admin, business paperwork, planning and learning. Categories without products yet are marked as coming soon."
          action={
            <Link to="/shop" className="link-underline">
              View the full catalogue
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Featured product */}
      {featuredProduct && (
        <section className="shell pb-20 sm:pb-24 lg:pb-28" aria-labelledby="featured-heading">
          <div className="overflow-hidden rounded-[2rem] border border-line bg-white shadow-card sm:rounded-[2.5rem]">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="px-6 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
                <div className="flex flex-wrap items-center gap-3">
                  <p className="eyebrow">Featured</p>
                  <StatusPill status="coming-soon" />
                </div>

                <h2
                  id="featured-heading"
                  className="mt-5 text-[clamp(1.75rem,3.4vw,2.625rem)] font-semibold leading-[1.06] tracking-tightest text-ink"
                >
                  {featuredProduct.name}
                </h2>
                <p className="mt-4 max-w-lg text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                  {featuredProduct.description} Seven files that cover money, projects and the
                  client paperwork in between.
                </p>

                <div className="mt-9">
                  <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted/70">
                    What is inside
                  </p>
                  <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {featuredProduct.contents.map((file) => (
                      <li
                        key={file.name}
                        className="flex items-baseline justify-between gap-3 border-b border-line pb-2.5"
                      >
                        <span className="text-[0.8125rem] font-medium text-ink">{file.name}</span>
                        <span className="shrink-0 text-[0.5625rem] font-semibold tracking-[0.08em] text-muted">
                          {file.format}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <ButtonLink
                    to={`/shop/${featuredProduct.slug}`}
                    icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                  >
                    View the toolkit
                  </ButtonLink>
                  <p className="text-xs leading-relaxed text-muted sm:max-w-[14rem]">
                    Price and checkout open once the files and listing are confirmed.
                  </p>
                </div>
              </div>

              <div className="relative border-t border-line bg-[#FAFAFB] px-6 py-12 sm:px-10 lg:border-l lg:border-t-0">
                <div
                  aria-hidden="true"
                  className="grid-hairline pointer-events-none absolute inset-0 opacity-50"
                />
                <div className="relative">
                  <ProductPreview product={featuredProduct} variant="detail" />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Free resources */}
      <section className="border-y border-line bg-white py-20 sm:py-24" aria-labelledby="free-heading">
        <div className="shell">
          <SectionHeading
            eyebrow="Free resources"
            title={<span id="free-heading">Start with something useful.</span>}
            description="Checklists, samples and templates that cost nothing. Published here when the file is finished, never before."
            action={
              <Link to="/free-resources" className="link-underline">
                All free resources
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />

          {checklist && (
            <div className="mt-12 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
              <article className="flex flex-col justify-between rounded-3xl border border-line bg-canvas p-7 sm:p-9">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusPill status="in-progress" />
                    <span className="text-[0.5625rem] font-semibold tracking-[0.1em] text-muted">
                      {checklist.format}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {checklist.name}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                    {checklist.description}
                  </p>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
                  <span className="text-xs text-muted">
                    Download opens when the file is published.
                  </span>
                  <Link to="/free-resources" className="link-underline">
                    See what is planned
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>

              <div className="rounded-3xl border border-line bg-canvas p-7 sm:p-9">
                <p className="eyebrow">Why free</p>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  Free resources exist to be genuinely useful on their own. No email wall, no
                  upsell gate, and no download button until there is a real file behind it.
                </p>
                <ul className="mt-6 space-y-2.5 text-[0.8125rem] text-muted">
                  {[
                    'Real files, not signup forms',
                    'No account required',
                    'Same practical standard as paid products',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Website Launch hub */}
      <section className="shell py-20 sm:py-24 lg:py-28" aria-labelledby="launch-heading">
        <SectionHeading
          eyebrow="Website Launch"
          title={<span id="launch-heading">Build your online presence.</span>}
          description="Plain guidance on domains, hosting, builders and running costs. Useful whether or not you ever buy anything from DIMES."
          action={
            <Link to="/website-launch" className="link-underline">
              Open the hub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          }
        />

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {launchTopics.map((topic) => (
            <Link
              key={topic.id}
              to={`/website-launch#${topic.id}`}
              className="group flex flex-col rounded-2xl border border-line bg-white p-5 transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-lift"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-[0.9375rem] font-semibold tracking-tight text-ink">
                  {topic.title}
                </h3>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted/40 transition-colors group-hover:text-ink"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">{topic.summary}</p>
            </Link>
          ))}
        </div>

        <AffiliateDisclosure className="mt-5" />
      </section>

      {/* Guides */}
      <section className="border-t border-line bg-white py-20 sm:py-24" aria-labelledby="guides-heading">
        <div className="shell">
          <SectionHeading
            eyebrow="Guides"
            title={<span id="guides-heading">Editorial, in progress.</span>}
            description="Four subject areas are being written. Nothing is dated or linked until the article exists."
            action={
              <Link to="/guides" className="link-underline">
                All guides
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            }
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {guides.map((guide) => (
              <ArticleCard key={guide.id} guide={guide} />
            ))}
          </div>
        </div>
      </section>

      {/* Why DIMES */}
      <section className="shell py-20 sm:py-24 lg:py-28" aria-labelledby="why-heading">
        <div className="overflow-hidden rounded-[2rem] bg-navy px-6 py-14 sm:rounded-[2.5rem] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="eyebrow text-white/50">Why DIMES</p>
              <h2
                id="why-heading"
                className="mt-4 text-[clamp(1.875rem,3.6vw,2.75rem)] font-semibold leading-[1.06] tracking-tightest text-white"
              >
                Useful tools.
                <br />
                Clear purpose.
              </h2>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
                Five principles that decide what gets built and what gets cut. No reviews, customer
                counts or sales figures are published, because none are invented here.
              </p>
            </div>

            <ol className="divide-y divide-white/10 border-t border-white/10">
              {principles.map((principle, index) => (
                <li key={principle.title} className="flex gap-5 py-5 first:pt-0 last:pb-0">
                  <span className="mt-0.5 text-[0.625rem] font-semibold tabular-nums text-white/35">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-[0.9375rem] font-semibold text-white">{principle.title}</h3>
                    <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-white/55">
                      {principle.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </>
  )
}
