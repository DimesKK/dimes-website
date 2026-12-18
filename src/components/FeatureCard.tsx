import type { ReactNode } from 'react'

interface FeatureCardProps {
  icon: ReactNode
  title: string
  body: string
}

export function FeatureCard({ icon, title, body }: FeatureCardProps) {
  return (
    <div className="group flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-lift">
      <span className="mb-6 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-canvas text-ink ring-1 ring-line transition-colors duration-300 group-hover:bg-ink group-hover:text-white group-hover:ring-ink">
        {icon}
      </span>
      <h3 className="text-[0.9375rem] font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
    </div>
  )
}
