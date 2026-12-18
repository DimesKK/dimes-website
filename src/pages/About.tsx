import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { Prose } from '../components/Prose'
import { principles, site } from '../data/site'

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="Digital resources. Practical solutions."
        description="DIMES makes spreadsheets, documents and guides for the administrative side of independent work."
      />

      <div className="shell pb-24">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Prose>
            <p>
              Most people who work for themselves lose time to the same handful of tasks: tracking
              what came in and what went out, keeping projects visible, and sending clients something
              that does not look improvised.
            </p>
            <p>
              DIMES exists to remove that friction. Each resource starts as a specific annoyance, gets
              built as a working file, and is only listed once it does the job properly. Files are
              deliberately plain: editable in the software you already have, with no subscription, no
              account and no dependency on this website.
            </p>
            <p>
              The range stays small on purpose. A smaller catalogue that is genuinely used is worth
              more than a large one nobody opens twice.
            </p>
          </Prose>

          <div className="space-y-4">
            <div className="rounded-3xl border border-line bg-white p-6">
              <h2 className="text-[0.9375rem] font-semibold text-ink">What DIMES does not do</h2>
              <ul className="mt-3 space-y-2.5 text-[0.8125rem] leading-relaxed text-muted">
                {[
                  'No customer accounts, no dashboards to log into',
                  'No subscriptions or recurring billing',
                  'No invented reviews, ratings or customer counts',
                  'No claim of partnerships that do not exist',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-line" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-navy p-6">
              <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-white/40">
                Tagline
              </p>
              <p className="mt-2 text-lg font-medium text-white">{site.tagline}</p>
            </div>
          </div>
        </div>

        <section className="mt-20 border-t border-line pt-14" aria-labelledby="principles-heading">
          <h2 id="principles-heading" className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            Principles
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {principles.map((principle, index) => (
              <div key={principle.title} className="rounded-3xl border border-line bg-white p-6">
                <span className="text-[0.625rem] font-semibold tabular-nums text-muted/50">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 text-[0.9375rem] font-semibold text-ink">{principle.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{principle.body}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
          <Link to="/shop" className="link-underline">
            Browse the store
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <Link to="/contact" className="link-underline">
            Contact DIMES
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  )
}
