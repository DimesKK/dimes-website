import { PageHeader } from '../components/PageHeader'
import { Prose } from '../components/Prose'
import { AffiliateDisclosure } from '../components/AffiliateDisclosure'

export default function AffiliateDisclosurePage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Affiliate Disclosure"
        description="Whether DIMES earns commission on links, and how that affects what gets recommended."
      />

      <div className="shell pb-24">
        <div className="max-w-3xl space-y-8">
          <AffiliateDisclosure />

          <Prose>
            <h2>Current status</h2>
            <p>
              DIMES has no affiliate accounts and earns no commission from any link on this site. No
              provider pays for placement, wording or position anywhere in the Website Launch hub.
            </p>

            <h2>If that changes</h2>
            <p>
              Any future affiliate link will carry a visible label next to it, and this page will
              list the programme, the provider and the date the relationship started. Disclosure
              appears before the link, not buried in a footer.
            </p>

            <h2>How recommendations are decided</h2>
            <p>
              Comparisons are judged on pricing period, renewal price, limits, support, documented
              limitations and suitability for a stated use case. Commission is never an input, and a
              provider cannot pay to rank higher or to remove a limitation from a comparison.
            </p>

            <h2>DIMES products</h2>
            <p>
              Templates and guides made by DIMES are always labelled as DIMES products and are never
              presented as third-party recommendations.
            </p>
          </Prose>
        </div>
      </div>
    </>
  )
}
