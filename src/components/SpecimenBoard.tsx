import { FileSpreadsheet, FileText } from 'lucide-react'

/**
 * Hero composition.
 *
 * These are labelled layout specimens, not product photography. Real screenshots
 * of the completed XLSX / DOCX / PDF files replace them once supplied
 * (see public/previews/README.txt and ProductPreview).
 */

const columnLabels = ['Client', 'Project', 'Invoice', 'Status']

const rows = [
  { widths: [78, 62, 54], status: 'solid' },
  { widths: [66, 84, 40], status: 'muted' },
  { widths: [88, 48, 68], status: 'solid' },
  { widths: [58, 72, 46], status: 'muted' },
  { widths: [72, 56, 60], status: 'muted' },
]

export function SpecimenBoard() {
  return (
    <div
      className="relative mx-auto w-full max-w-[34rem] lg:max-w-none"
      role="img"
      aria-label="Layout specimen of the DIMES Freelancer Business Toolkit: a spreadsheet tracker with client, project, invoice and status columns, alongside a document template. Real file previews are pending."
    >
      {/* Main spreadsheet specimen */}
      <div className="relative overflow-hidden rounded-2xl border border-line bg-white shadow-lift">
        <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div className="flex items-center gap-1.5">
            <span className="rounded-lg bg-ink px-2.5 py-1.5 text-[0.6875rem] font-semibold text-white">
              Finance Tracker
            </span>
            <span className="hidden rounded-lg px-2.5 py-1.5 text-[0.6875rem] font-medium text-muted sm:block">
              Project Tracker
            </span>
            <span className="hidden rounded-lg px-2.5 py-1.5 text-[0.6875rem] font-medium text-muted md:block">
              Weekly Planner
            </span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-line px-2 py-1 text-[0.625rem] font-semibold tracking-[0.08em] text-muted">
            <FileSpreadsheet className="h-3 w-3 text-accent" aria-hidden="true" />
            XLSX
          </span>
        </div>

        <div className="p-4 sm:p-5">
          {/* Column header row */}
          <div className="mb-2 grid grid-cols-[1.1rem_repeat(4,minmax(0,1fr))] items-center gap-x-3 pb-2">
            <span aria-hidden="true" />
            {columnLabels.map((label) => (
              <span
                key={label}
                className="text-[0.5625rem] font-semibold uppercase tracking-[0.12em] text-muted/70"
              >
                {label}
              </span>
            ))}
          </div>

          <div className="space-y-2">
            {rows.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid grid-cols-[1.1rem_repeat(4,minmax(0,1fr))] items-center gap-x-3 rounded-md py-1"
              >
                <span className="text-[0.5625rem] font-medium tabular-nums text-muted/40">
                  {rowIndex + 2}
                </span>
                {row.widths.map((width, cellIndex) => (
                  <span
                    key={cellIndex}
                    className="block h-1.5 rounded-full bg-line"
                    style={{ width: `${width}%` }}
                  />
                ))}
                <span
                  className={`h-3.5 w-full max-w-[3.5rem] rounded-full ${
                    row.status === 'solid' ? 'bg-accent/15' : 'bg-canvas ring-1 ring-line'
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Summary strip: labels only, no invented figures */}
          <div className="mt-5 grid grid-cols-3 gap-3 border-t border-line pt-4">
            {['Income', 'Expenses', 'Net'].map((label, index) => (
              <div key={label}>
                <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.12em] text-muted/70">
                  {label}
                </p>
                <span
                  className={`mt-2 block h-2 rounded-full ${
                    index === 2 ? 'bg-ink/80' : 'bg-line'
                  }`}
                  style={{ width: ['72%', '54%', '64%'][index] }}
                />
              </div>
            ))}
          </div>
        </div>

        <span className="absolute right-3 top-[3.25rem] inline-flex items-center gap-1 rounded-full bg-canvas px-2 py-0.5 text-[0.5625rem] font-semibold uppercase tracking-[0.1em] text-muted/80 ring-1 ring-line">
          Preview pending
        </span>
      </div>

      {/* Document specimen, overlapping */}
      <div className="absolute -bottom-8 -left-2 w-[13.5rem] rotate-[-2deg] rounded-xl border border-line bg-white p-4 shadow-lift sm:-left-6 sm:w-[15rem]">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[0.6875rem] font-semibold text-ink">Client Proposal</span>
          <span className="inline-flex items-center gap-1 rounded border border-line px-1.5 py-0.5 text-[0.5rem] font-semibold tracking-[0.08em] text-muted">
            <FileText className="h-2.5 w-2.5 text-accent" aria-hidden="true" />
            DOCX
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          <span className="block h-2 w-2/3 rounded-full bg-ink/20" />
          <span className="block h-1.5 w-full rounded-full bg-line" />
          <span className="block h-1.5 w-11/12 rounded-full bg-line" />
          <span className="block h-1.5 w-4/5 rounded-full bg-line" />
        </div>
        <div className="mt-3 flex gap-2 border-t border-line pt-2.5">
          <span className="h-4 w-12 rounded bg-canvas ring-1 ring-line" />
          <span className="h-4 w-8 rounded bg-canvas ring-1 ring-line" />
        </div>
      </div>

      {/* Floating format chip */}
      <div className="absolute -right-1 top-1/2 hidden -translate-y-1/2 items-center gap-2 rounded-xl border border-line bg-white px-3 py-2 shadow-lift sm:flex">
        <FileText className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
        <span className="text-[0.6875rem] font-semibold text-ink">Getting Started</span>
        <span className="rounded bg-canvas px-1.5 py-0.5 text-[0.5rem] font-semibold tracking-[0.08em] text-muted">
          PDF
        </span>
      </div>
    </div>
  )
}
