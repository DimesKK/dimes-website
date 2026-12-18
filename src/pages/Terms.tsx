import { PageHeader } from '../components/PageHeader'
import { Prose, DraftNotice } from '../components/Prose'

export default function Terms() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms"
        description="How DIMES products may be used, and what is promised when you buy one."
      />

      <div className="shell pb-24">
        <div className="max-w-3xl space-y-8">
          <DraftNotice>
            Working draft. The licence, refund and support terms below describe the intended model
            and must be finalised before the first paid listing goes live.
          </DraftNotice>

          <Prose>
            <h2>Licence</h2>
            <p>
              A purchase grants one person the right to use the files for their own work and for
              client work they deliver. Files may be edited freely. They may not be resold,
              redistributed, sublicensed or offered as part of another template product.
            </p>

            <h2>What you receive</h2>
            <p>
              The files listed on the product page, in the formats stated. Contents are listed before
              purchase and are not changed after the fact for existing buyers.
            </p>

            <h2>Pricing</h2>
            <p>
              Prices are shown in US dollars. No price is displayed on a listing until it is
              confirmed, and a product without a confirmed price cannot be purchased.
            </p>

            <h2>Refunds and support</h2>
            <p>
              Refund and support terms will be published with the first live listing. Nothing is
              promised on this page that the checkout does not honour.
            </p>

            <h2>Free resources</h2>
            <p>
              Free downloads are provided under the same licence as paid products unless stated
              otherwise on the download page.
            </p>

            <h2>Liability</h2>
            <p>
              Templates are provided as practical starting points. They are not legal, tax or
              financial advice, and figures or formulas should be checked against your own
              circumstances.
            </p>
          </Prose>
        </div>
      </div>
    </>
  )
}
