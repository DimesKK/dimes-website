import type { ReactNode } from 'react'

export function Prose({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`space-y-5 text-[0.9375rem] leading-relaxed text-muted [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-2 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-ink [&_h3]:text-[0.9375rem] [&_h3]:font-semibold [&_h3]:text-ink [&_li]:pl-1 [&_strong]:font-semibold [&_strong]:text-ink [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 ${className}`}
    >
      {children}
    </div>
  )
}

export function DraftNotice({ children }: { children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-accent/25 bg-accent/[0.06] p-4 text-[0.8125rem] leading-relaxed text-ink/80">
      <p className="font-semibold text-ink">Draft for review</p>
      <p className="mt-1">{children}</p>
    </div>
  )
}
