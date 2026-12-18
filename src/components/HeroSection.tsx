import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { ButtonLink } from './Button'
import { Marquee } from './Marquee'
import { SpecimenBoard } from './SpecimenBoard'
import { formatMarquee } from '../data/resources'

export function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] flex-col pt-[76px]" aria-labelledby="hero-heading">
      <div className="shell flex flex-1 flex-col py-5 sm:py-7">
        <div className="flex flex-1 overflow-hidden rounded-[1.75rem] border border-line bg-white shadow-panel sm:rounded-[2.5rem]">
          <div className="grid w-full lg:grid-cols-[1.04fr_0.96fr]">
            {/* Copy */}
            <div className="flex min-w-0 flex-col justify-center px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 xl:px-16">
              <p className="eyebrow">Digital resources · Practical solutions</p>

              <h1
                id="hero-heading"
                className="mt-6 text-[clamp(2.5rem,7vw,4.25rem)] font-semibold leading-[0.98] tracking-tightest text-ink"
              >
                Work smarter.
                <br />
                Build better.
                <br />
                <span className="font-editorial font-normal italic tracking-normal text-[1.04em]">
                  Get organised.
                </span>
              </h1>

              <p className="mt-7 max-w-md text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                Practical spreadsheets, templates and guides designed to make everyday work
                easier.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink to="/shop" size="lg" icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}>
                  Explore the Store
                </ButtonLink>
                <ButtonLink
                  to="/free-resources"
                  variant="outline"
                  size="lg"
                  icon={<ArrowUpRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Discover Free Resources
                </ButtonLink>
              </div>

              <div className="mt-12 min-w-0 border-t border-line pt-5">
                <div className="mb-3 flex items-baseline justify-between gap-4">
                  <p className="text-[0.5625rem] font-semibold uppercase tracking-[0.16em] text-muted/70">
                    Formats
                  </p>
                  <p className="text-[0.625rem] text-muted/70">Planned formats labelled</p>
                </div>
                <Marquee
                  label="Product formats"
                  className="text-ink"
                  items={formatMarquee.map((format) => (
                    <span key={format.label} className="flex items-baseline gap-2">
                      <span className="text-[0.8125rem] font-semibold tracking-[0.14em] text-ink">
                        {format.label}
                      </span>
                      <span className="text-[0.5625rem] font-medium uppercase tracking-[0.1em] text-muted/70">
                        {format.note}
                      </span>
                    </span>
                  ))}
                />
              </div>
            </div>

            {/* Visual */}
            <div className="relative flex min-w-0 items-center justify-center overflow-hidden border-t border-line bg-[#FAFAFB] px-6 py-16 sm:px-10 lg:border-l lg:border-t-0 lg:px-12 lg:py-16">
              <div
                aria-hidden="true"
                className="grid-hairline pointer-events-none absolute inset-0 opacity-[0.55]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-accent/[0.06] blur-2xl"
              />
              <div className="relative w-full">
                <SpecimenBoard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
