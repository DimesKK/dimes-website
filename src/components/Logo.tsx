import { Link } from 'react-router-dom'

interface LogoMarkProps {
  className?: string
}

export function LogoMark({ className = 'h-9 w-9' }: LogoMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="9" className="fill-ink" />
      <rect x="9" y="8.6" width="14" height="3.2" rx="1.6" fill="#FFFFFF" />
      <rect x="9" y="14.4" width="11" height="3.2" rx="1.6" fill="#FFFFFF" />
      <rect x="9" y="20.2" width="7.5" height="3.2" rx="1.6" fill="#FFFFFF" />
      <circle cx="23" cy="21.8" r="1.9" className="fill-accent" />
    </svg>
  )
}

interface LogoProps {
  /** Renders a link to home when true (default) */
  asLink?: boolean
  className?: string
}

export function Logo({ asLink = true, className = '' }: LogoProps) {
  const content = (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="text-[1.0625rem] font-semibold tracking-[0.16em] text-ink">DIMES</span>
    </span>
  )

  if (!asLink) return content

  return (
    <Link
      to="/"
      aria-label="DIMES — go to homepage"
      className="rounded-xl transition-opacity duration-200 ease-smooth hover:opacity-80"
    >
      {content}
    </Link>
  )
}
