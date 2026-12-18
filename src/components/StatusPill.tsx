interface StatusPillProps {
  status: 'available' | 'coming-soon' | 'in-progress' | 'planned'
  tone?: 'light' | 'dark'
}

const labels: Record<StatusPillProps['status'], string> = {
  available: 'Available',
  'coming-soon': 'Coming soon',
  'in-progress': 'In progress',
  planned: 'Planned',
}

const lightTone: Record<StatusPillProps['status'], string> = {
  available: 'border-accent/20 bg-accent/10 text-accent',
  'coming-soon': 'border-line bg-canvas text-muted',
  'in-progress': 'border-line bg-canvas text-muted',
  planned: 'border-line bg-canvas text-muted',
}

const darkTone: Record<StatusPillProps['status'], string> = {
  available: 'border-white/20 bg-white/10 text-white',
  'coming-soon': 'border-white/15 bg-white/5 text-white/70',
  'in-progress': 'border-white/15 bg-white/5 text-white/70',
  planned: 'border-white/15 bg-white/5 text-white/70',
}

export function StatusPill({ status, tone = 'light' }: StatusPillProps) {
  const palette = tone === 'dark' ? darkTone : lightTone

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.1em] ${palette[status]}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'available' ? 'bg-current' : 'bg-current opacity-50'
        }`}
      />
      {labels[status]}
    </span>
  )
}
