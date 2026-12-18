import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Guide } from '../types'
import { StatusPill } from './StatusPill'

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

export function ArticleCard({ guide }: { guide: Guide }) {
  const isPublished = guide.status === 'published' && guide.href !== null

  const body = (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-accent">
          {guide.category}
        </span>
        {isPublished ? (
          guide.publishedAt && (
            <time dateTime={guide.publishedAt} className="text-[0.6875rem] text-muted">
              {formatDate(guide.publishedAt)}
            </time>
          )
        ) : (
          <StatusPill status="in-progress" />
        )}
      </div>

      <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">{guide.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{guide.summary}</p>

      <ul className="mt-5 space-y-1.5">
        {guide.topics.map((topic) => (
          <li key={topic} className="flex items-start gap-2 text-[0.8125rem] text-muted">
            <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-line" />
            {topic}
          </li>
        ))}
      </ul>

      <p className="mt-auto flex items-center gap-1.5 pt-6 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted/70">
        {isPublished ? 'Read the guide' : 'In progress'}
        {isPublished && <ArrowUpRight className="h-3 w-3" aria-hidden="true" />}
      </p>
    </>
  )

  if (isPublished) {
    return (
      <Link
        to={guide.href as string}
        className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-lift"
      >
        {body}
      </Link>
    )
  }

  return (
    <article className="flex h-full flex-col rounded-3xl border border-line bg-white p-6">
      {body}
    </article>
  )
}
