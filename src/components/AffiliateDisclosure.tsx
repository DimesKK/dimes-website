import { Info } from 'lucide-react'
import { Link } from 'react-router-dom'

interface AffiliateDisclosureProps {
  tone?: 'light' | 'dark'
  className?: string
  children?: React.ReactNode
}

export function AffiliateDisclosure({ tone = 'light', className = '', children }: AffiliateDisclosureProps) {
  const isDark = tone === 'dark'

  return (
    <aside
      className={`flex gap-3 rounded-2xl border p-4 text-[0.8125rem] leading-relaxed ${
        isDark ? 'border-white/15 bg-white/5 text-white/70' : 'border-line bg-white text-muted'
      } ${className}`}
      aria-label="Affiliate disclosure"
    >
      <Info
        className={`mt-0.5 h-4 w-4 shrink-0 ${isDark ? 'text-white/50' : 'text-accent'}`}
        aria-hidden="true"
      />
      <p>
        {children ?? (
          <>
            DIMES has no affiliate relationships at present. Nothing on this page is paid for,
            sponsored or ranked by commission. If that changes, every affected link will be labelled
            and explained on the{' '}
            <Link
              to="/affiliate-disclosure"
              className={`font-semibold underline underline-offset-2 ${isDark ? 'text-white' : 'text-ink'}`}
            >
              Affiliate Disclosure
            </Link>{' '}
            page.
          </>
        )}
      </p>
    </aside>
  )
}
