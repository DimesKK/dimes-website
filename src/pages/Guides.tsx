import { PageHeader } from '../components/PageHeader'
import { ArticleCard } from '../components/ArticleCard'
import { guides } from '../data/guides'

export default function Guides() {
  return (
    <>
      <PageHeader
        eyebrow="Guides"
        title="Writing that earns its place."
        description="Four subject areas, each built from the questions that come up repeatedly in freelance and small business work. Articles are published when they are finished, with a real date."
      />

      <div className="shell pb-24">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {guides.map((guide) => (
            <ArticleCard key={guide.id} guide={guide} />
          ))}
        </div>

        <div className="mt-6 rounded-3xl border border-line bg-white p-7 sm:p-9">
          <h2 className="text-lg font-semibold tracking-tight text-ink">No placeholder articles</h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
            Every card above describes a guide that is being written. None of them link anywhere yet
            and none carry a publication date, because a date on an unwritten article is a promise
            the page cannot keep.
          </p>
        </div>
      </div>
    </>
  )
}
