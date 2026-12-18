import { Link } from 'react-router-dom'
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  FileText,
  GraduationCap,
  Package,
  Palette,
  Table2,
  Timer,
  type LucideIcon,
} from 'lucide-react'
import type { Category, CategoryIconName } from '../types'

const icons: Record<CategoryIconName, LucideIcon> = {
  briefcase: Briefcase,
  building: Building2,
  timer: Timer,
  palette: Palette,
  graduation: GraduationCap,
  table: Table2,
  fileText: FileText,
  package: Package,
}

export function CategoryCard({ category }: { category: Category }) {
  const Icon = icons[category.icon]
  const isAvailable = category.status === 'available'

  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span
          className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ring-1 transition-colors duration-300 ${
            isAvailable
              ? 'bg-canvas text-ink ring-line group-hover:bg-ink group-hover:text-white group-hover:ring-ink'
              : 'bg-canvas text-muted/70 ring-line'
          }`}
        >
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        {isAvailable ? (
          <ArrowUpRight
            className="h-4 w-4 shrink-0 text-muted/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
            aria-hidden="true"
          />
        ) : (
          <span className="rounded-full border border-line bg-canvas px-2 py-1 text-[0.5625rem] font-semibold uppercase tracking-[0.1em] text-muted">
            Soon
          </span>
        )}
      </div>

      <h3 className="mt-6 text-[0.9375rem] font-semibold tracking-tight text-ink">
        {category.name}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{category.description}</p>
      <p className="mt-5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted/70">
        {isAvailable ? 'Browse category' : 'Coming soon'}
      </p>
    </>
  )

  if (!isAvailable) {
    return (
      <div className="flex h-full flex-col rounded-3xl border border-line bg-[#FBFBFC] p-6">
        {inner}
      </div>
    )
  }

  return (
    <Link
      to={category.href}
      className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-lift"
    >
      {inner}
    </Link>
  )
}
