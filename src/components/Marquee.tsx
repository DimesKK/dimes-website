import type { ReactNode } from 'react'

interface MarqueeProps {
  /** Rendered twice; the second copy is hidden from assistive tech */
  items: ReactNode[]
  label: string
  className?: string
  /** Seconds for one full loop */
  duration?: number
}

export function Marquee({ items, label, className = '', duration = 30 }: MarqueeProps) {
  const track = (
    <div className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <div key={index} className="flex items-center">
          <span className="px-5 sm:px-7">{item}</span>
          <span aria-hidden="true" className="h-1 w-1 shrink-0 rounded-full bg-current opacity-25" />
        </div>
      ))}
    </div>
  )

  return (
    <div className={`marquee mask-fade-x w-full min-w-0 ${className}`} role="group" aria-label={label}>
      <div className="marquee-track" style={{ animationDuration: `${duration}s` }}>
        {track}
        <div aria-hidden="true" className="flex shrink-0 items-center">
          {items.map((item, index) => (
            <div key={index} className="flex items-center">
              <span className="px-5 sm:px-7">{item}</span>
              <span className="h-1 w-1 shrink-0 rounded-full bg-current opacity-25" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
