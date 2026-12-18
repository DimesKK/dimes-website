import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="shell flex min-h-[70vh] flex-col justify-center pb-24 pt-[7.5rem]">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 max-w-xl text-[clamp(2rem,4.5vw,3rem)] font-semibold leading-[1.05] tracking-tightest text-ink">
        This page does not exist.
      </h1>
      <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted">
        The link may be out of date, or the product it pointed to has not been published yet.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/" className="pill pill-solid pill-md">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to homepage
        </Link>
        <Link to="/shop" className="pill pill-outline pill-md">
          Browse the store
        </Link>
      </div>
    </div>
  )
}
