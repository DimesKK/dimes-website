import { Download, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { StatusPill } from '../components/StatusPill'
import { AffiliateDisclosure } from '../components/AffiliateDisclosure'
import { freeResources } from '../data/resources'

export default function FreeResources() {
  return (
    <>
      <PageHeader
        eyebrow="Free resources"
        title="Start with something useful."
        description="Checklists, samples and templates that cost nothing. A download button appears only when the file exists and can actually be opened."
      />

      <div className="shell pb-24">
        <div className="grid gap-4">
          {freeResources.map((resource) => {
            const isAvailable = resource.status === 'available' && resource.downloadUrl !== ''

            return (
              <article
                key={resource.id}
                className="grid gap-8 rounded-3xl border border-line bg-white p-7 sm:p-10 lg:grid-cols-[1.5fr_1fr] lg:gap-14"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusPill status={isAvailable ? 'available' : 'in-progress'} />
                    <span className="text-[0.5625rem] font-semibold tracking-[0.1em] text-muted">
                      {resource.format}
                    </span>
                  </div>

                  <h2 className="mt-5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                    {resource.name}
                  </h2>
                  <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                    {resource.description}
                  </p>

                  <div className="mt-7">
                    {isAvailable ? (
                      <a
                        href={resource.downloadUrl}
                        className="pill pill-solid pill-md"
                        download
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download {resource.format}
                      </a>
                    ) : (
                      <div className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-5 py-3 text-sm font-medium text-muted">
                        <Download className="h-4 w-4" aria-hidden="true" />
                        Download not available yet
                      </div>
                    )}
                  </div>
                </div>

                <div className="rounded-2xl bg-canvas p-6">
                  <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.14em] text-muted/70">
                    Status
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {resource.notes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5 text-[0.8125rem] leading-relaxed text-muted">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {note}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl border border-line bg-white p-7">
            <h2 className="text-[0.9375rem] font-semibold text-ink">How free resources work</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              No email capture, no account, no marketing sequence. If a file is not finished, the
              page says so instead of collecting your address for later.
            </p>
          </div>
          <div className="rounded-3xl border border-line bg-white p-7">
            <h2 className="text-[0.9375rem] font-semibold text-ink">Need something specific?</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Tell us which task keeps costing you time. Suggestions shape what gets built next.
            </p>
            <Link to="/contact" className="link-underline mt-4">
              Send a suggestion
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <AffiliateDisclosure className="mt-6" />
      </div>
    </>
  )
}
