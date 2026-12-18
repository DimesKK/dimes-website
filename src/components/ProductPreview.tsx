import { FileSpreadsheet, FileText, FileType2, ImageOff } from 'lucide-react'
import type { Product, ProductFile, ProductFormat } from '../types'

const formatIcon: Record<ProductFormat, typeof FileText> = {
  XLSX: FileSpreadsheet,
  DOCX: FileText,
  PDF: FileType2,
  CANVA: FileText,
  NOTION: FileText,
}

const wireframe: Record<ProductFormat, number[]> = {
  XLSX: [88, 72, 94, 64, 80],
  DOCX: [64, 100, 92, 84, 56],
  PDF: [58, 96, 88, 70, 44],
  CANVA: [70, 90, 60, 78, 52],
  NOTION: [76, 86, 68, 92, 60],
}

function PendingTile({ file, compact = false }: { file: ProductFile; compact?: boolean }) {
  const Icon = formatIcon[file.format]

  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white">
      <div className="flex items-center justify-between gap-2 border-b border-line px-3.5 py-2.5">
        <figcaption className="truncate text-[0.6875rem] font-semibold text-ink">
          {file.name}
        </figcaption>
        <span className="inline-flex shrink-0 items-center gap-1 rounded border border-line px-1.5 py-0.5 text-[0.5rem] font-semibold tracking-[0.08em] text-muted">
          <Icon className="h-2.5 w-2.5 text-accent" aria-hidden="true" />
          {file.format}
        </span>
      </div>

      <div className={`flex-1 bg-[#FBFBFC] p-3.5 ${compact ? 'min-h-[5.5rem]' : 'min-h-[8.5rem]'}`}>
        <div className="space-y-1.5" aria-hidden="true">
          <span className="block h-2 w-1/2 rounded-full bg-ink/15" />
          {wireframe[file.format].slice(0, compact ? 3 : 5).map((width, index) => (
            <span
              key={index}
              className="block h-1.5 rounded-full bg-line"
              style={{ width: `${width}%` }}
            />
          ))}
        </div>
        {!compact && <p className="mt-3 text-[0.6875rem] leading-relaxed text-muted">{file.purpose}</p>}
      </div>

      <p className="flex items-center gap-1.5 border-t border-line px-3.5 py-2 text-[0.5625rem] font-semibold uppercase tracking-[0.1em] text-muted/80">
        <ImageOff className="h-3 w-3" aria-hidden="true" />
        Preview pending
      </p>
    </figure>
  )
}

interface ProductPreviewProps {
  product: Product
  variant?: 'card' | 'detail'
  className?: string
}

/**
 * Real screenshots when they exist. Until then an explicitly labelled specimen
 * is shown: no generic laptop or device mockups stand in for the files.
 */
export function ProductPreview({ product, variant = 'detail', className = '' }: ProductPreviewProps) {
  const hasPreviews = product.previews.length > 0
  const files = product.contents.slice(0, variant === 'card' ? 1 : 3)

  if (hasPreviews) {
    return (
      <div
        className={`grid gap-4 ${variant === 'detail' ? 'sm:grid-cols-2' : ''} ${className}`}
      >
        {product.previews.map((preview) => (
          <figure
            key={preview.src}
            className="overflow-hidden rounded-2xl border border-line bg-white"
          >
            <img
              src={preview.src}
              alt={preview.alt}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
            {preview.caption && (
              <figcaption className="border-t border-line px-3.5 py-2 text-[0.6875rem] text-muted">
                {preview.caption}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    )
  }

  if (variant === 'card') {
    return (
      <div className={className}>
        <PendingTile file={files[0]} compact />
      </div>
    )
  }

  return (
    <div className={className}>
      <div className="grid gap-4 sm:grid-cols-2">
        {files.map((file) => (
          <PendingTile key={file.name} file={file} />
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">
        Screenshots of the completed files replace these specimens before the listing opens. No
        rendered mockups are used in their place.
      </p>
    </div>
  )
}
