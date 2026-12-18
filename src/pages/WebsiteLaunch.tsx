import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { AffiliateDisclosure } from '../components/AffiliateDisclosure'
import { StatusPill } from '../components/StatusPill'
import { launchTopics } from '../data/resources'

export default function WebsiteLaunch() {
  return (
    <>
      <PageHeader
        eyebrow="Website Launch"
        title="Build your online presence."
        description="What actually matters when you put a site online: renewals, limits, storage, support and the costs that appear in year two. No rankings, no sponsored placement."
      >
        <nav aria-label="Sections" className="flex flex-wrap gap-2">
          {launchTopics.map((topic) => (
            <a
              key={topic.id}
              href={`#${topic.id}`}
              className="pill border border-line bg-white px-4 py-2 text-[0.8125rem] text-muted hover:text-ink"
            >
              {topic.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="shell pb-24">
        <AffiliateDisclosure />

        <div className="mt-5 rounded-3xl border border-line bg-white p-7 sm:p-9">
          <h2 className="text-lg font-semibold tracking-tight text-ink">How comparisons are made</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
            Every provider comparison on this site is judged on the same set of criteria. Commission
            is not one of them, and no provider can pay for placement or for a better position.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              'Pricing period, and the renewal price after it',
              'Storage and bandwidth limits at the priced plan',
              'Support channels and stated response times',
              'Documented limitations and lock-in',
              'Suitability for the specific use case',
              'Evidence date for every figure quoted',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-muted">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 space-y-4">
          {launchTopics.map((topic, index) => (
            <section
              key={topic.id}
              id={topic.id}
              className="scroll-mt-28 rounded-3xl border border-line bg-white p-7 sm:p-9"
            >
              <div className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-[0.625rem] font-semibold tabular-nums text-muted/50">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <StatusPill status={topic.status === 'available' ? 'available' : 'in-progress'} />
                  </div>
                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {topic.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
                    {topic.summary}
                  </p>
                  <p className="mt-5 text-xs leading-relaxed text-muted/80">
                    Detailed article in progress. The checklist below is the working version.
                  </p>
                </div>

                <div className="rounded-2xl bg-canvas p-6">
                  <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted/70">
                    What to compare
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {topic.compare.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-muted"
                      >
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          ))}
        </div>

        <div className="mt-6 rounded-3xl bg-navy p-7 sm:p-9">
          <h2 className="text-lg font-semibold tracking-tight text-white">
            DIMES products stay separate
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/60">
            Templates and guides made by DIMES are always labelled as DIMES products. Third-party
            services mentioned in this hub are never presented as partners, and no provider is
            described as recommended unless the reasoning is published alongside it.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <Link to="/shop" className="link-underline text-white/80 hover:text-white">
              DIMES products
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link to="/affiliate-disclosure" className="link-underline text-white/80 hover:text-white">
              Affiliate disclosure
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}
