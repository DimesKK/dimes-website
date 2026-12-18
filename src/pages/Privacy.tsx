import { PageHeader } from '../components/PageHeader'
import { Prose, DraftNotice } from '../components/Prose'

export default function Privacy() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy"
        description="What this website collects, and what it deliberately does not."
      />

      <div className="shell pb-24">
        <div className="max-w-3xl space-y-8">
          <DraftNotice>
            This is a working draft written to match how the site is actually built. It must be
            reviewed against the hosting, analytics and payment providers in use before launch, and
            checked against the law that applies to you.
          </DraftNotice>

          <Prose>
            <h2>What this site collects</h2>
            <p>
              The site is static. There are no accounts, no login and no customer database. Browsing
              the catalogue does not require submitting any personal information.
            </p>

            <h2>Analytics</h2>
            <p>
              No analytics provider is configured in this build. If analytics is added later, this
              page will name the provider, state what is measured and explain how to opt out before
              it goes live.
            </p>

            <h2>Fonts and third-party requests</h2>
            <p>
              The fallback typefaces are loaded from Google Fonts, which means a request is made to
              Google&apos;s servers when a page loads. Self-hosting the font files removes that
              request entirely, and is the preferred setup once the brand typeface is licensed.
            </p>

            <h2>Purchases</h2>
            <p>
              Payments, when they open, will be handled by a hosted checkout provider. Card details
              are never entered on this site or stored by DIMES. The provider used will be named on
              the product page and in this document before the first sale.
            </p>

            <h2>Your rights</h2>
            <p>
              Because no personal data is stored by this site in its current form, there is nothing
              to request, correct or delete. Once purchases open, a contact route for data requests
              will be published on the Contact page.
            </p>
          </Prose>
        </div>
      </div>
    </>
  )
}
