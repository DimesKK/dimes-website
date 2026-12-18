import { Mail } from 'lucide-react'
import { PageHeader } from '../components/PageHeader'
import { site } from '../data/site'

const topics = [
  {
    title: 'Product questions',
    body: 'Ask what a file contains before buying. Contents are listed on every product page, and anything unclear can be answered directly.',
  },
  {
    title: 'Support after purchase',
    body: 'Broken file, wrong format, or something that will not open: that gets fixed first.',
  },
  {
    title: 'Suggestions',
    body: 'Which task keeps costing you time? Suggestions decide what gets built next.',
  },
]

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to DIMES."
        description="Questions about a product, a file that will not open, or an idea for something that should exist."
      />

      <div className="shell pb-24">
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <div className="rounded-3xl border border-line bg-white p-7 sm:p-9">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-canvas text-ink ring-1 ring-line">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-lg font-semibold tracking-tight text-ink">Email</h2>

            {site.contactEmail ? (
              <a href={`mailto:${site.contactEmail}`} className="link-underline mt-3">
                {site.contactEmail}
              </a>
            ) : (
              <>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  A monitored support address is being set up and is not published yet. Rather than
                  list an address nobody reads, this page will show it here once it is live.
                </p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-dashed border-line px-4 py-2 text-xs font-medium text-muted">
                  Address not published yet
                </p>
              </>
            )}
          </div>

          <div className="rounded-3xl border border-line bg-white p-7 sm:p-9">
            <h2 className="text-lg font-semibold tracking-tight text-ink">What to expect</h2>
            <ul className="mt-4 space-y-4">
              {topics.map((topic) => (
                <li key={topic.title}>
                  <h3 className="text-[0.8125rem] font-semibold text-ink">{topic.title}</h3>
                  <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted">{topic.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 rounded-3xl bg-navy p-7 sm:p-9">
          <h2 className="text-lg font-semibold tracking-tight text-white">Before you buy</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/60">
            Every product page lists the exact files included and the formats they come in. Licence
            terms, refund policy and support details will be published with the first live listing,
            before any checkout opens.
          </p>
        </div>
      </div>
    </>
  )
}
