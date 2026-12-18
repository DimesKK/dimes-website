import { Link } from 'react-router-dom'
import { Logo } from './Logo'
import { footerColumns, site } from '../data/site'

export function Footer() {
  return (
    <footer className="border-t border-line bg-canvas">
      <div className="shell py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">{site.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Spreadsheets, documents and guides for freelance work, small business and the
              everyday admin in between.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="eyebrow mb-4">{column.title}</h2>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        to={link.href}
                        className="text-sm text-muted transition-colors duration-200 hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} DIMES. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Prices in USD. Product previews are of the actual files.
          </p>
        </div>
      </div>
    </footer>
  )
}
