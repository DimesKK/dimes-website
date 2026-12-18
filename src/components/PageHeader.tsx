import type { ReactNode } from 'react'

interface PageHeaderProps {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  children?: ReactNode
}

export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <div className="shell pb-12 pt-[7.5rem] sm:pb-16 sm:pt-[9rem]">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-5 max-w-3xl text-[clamp(2.125rem,5vw,3.5rem)] font-semibold leading-[1.02] tracking-tightest text-ink">
        {title}
      </h1>
      {description && (
        <p className="mt-5 max-w-2xl text-[0.9375rem] leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      )}
      {children && <div className="mt-8">{children}</div>}
    </div>
  )
}
