# DIMES — website

Digital resources. Practical solutions.

A static, editorial-commerce site for DIMES: spreadsheets, documents and guides for
freelance work and small business admin.

**Stack:** React 18 · TypeScript · Vite 5 · Tailwind CSS 3 · lucide-react · React Router 6.
No UI component library, no backend, no payment system, no customer database.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck  # tsc --noEmit
npm run build      # tsc -b && vite build -> dist/
npm run preview    # serve the production build
```

Node 18+ required.

---

## Project structure

```
public/
  fonts/            TT Norms Pro files (not bundled — see below)
  images/og.png     social preview image (1200×630)
  previews/         real product screenshots go here
  _redirects        Cloudflare Pages SPA fallback
  favicon.svg  robots.txt  sitemap.xml
src/
  components/       Navbar, HeroSection, Marquee, FeatureCard, CategoryCard,
                    ProductCard, ProductGrid, ProductPreview, ArticleCard,
                    AffiliateDisclosure, Footer, SpecimenBoard, Button, Logo,
                    SectionHeading, StatusPill, PageHeader, Prose, Layout
  pages/            Home, Shop, ProductDetails, FreeResources, WebsiteLaunch,
                    Guides, About, Contact, Privacy, Terms,
                    AffiliateDisclosurePage, NotFound
  data/             products.ts, categories.ts, guides.ts, resources.ts, site.ts
  lib/catalog.ts    purchase gating + catalogue selectors
  types.ts          shared TypeScript types
  index.css         design tokens, @font-face, marquee keyframes
```

---

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `canvas` | `#F5F5F5` | page background |
| `surface` | `#FFFFFF` | cards, panels |
| `ink` | `#151D32` | primary text, solid buttons |
| `muted` | `#626B7A` | secondary text |
| `accent` | `#4263A5` | links, active states, accents |
| `navy` | `#202A40` | dark feature panels |
| `line` | `#E3E5E8` | borders and hairlines |

Content width: `max-w-shell` = 88rem, centred, with responsive gutters (`.shell`).
Headings: weight 500–600, `tracking-tightest` (−0.045em).
The hero headline's third line uses Instrument Serif italic as the single editorial accent.

### Fonts

TT Norms Pro is **not bundled** (licensed files were not supplied). `index.css` already
declares both `@font-face` rules with `font-display: swap`, pointing at:

```
/fonts/tt-norms-pro-regular.woff2    (400)
/fonts/tt-norms-pro-semibold.woff2   (500–600)
```

Drop the licensed files into `public/fonts/` and TT Norms Pro takes over automatically.
Until then the stack falls back to Inter (Google Fonts), then the system sans stack.
When the fonts are added, also add `<link rel="preload">` tags back into `index.html`.

---

## Content rules enforced in code

These are not style preferences. The UI refuses to show anything it cannot back up.

1. **No price or buy button without a confirmed listing.** `src/lib/catalog.ts`
   (`isPurchasable`) requires `status === 'available'`, `priceConfirmed === true` **and** a
   non-empty `purchaseUrl`. The toolkit keeps its proposed $20 test price in
   `products.ts` but `priceConfirmed: false`, so the site shows *Coming soon* and no
   price, exactly as specified.
2. **No fake previews.** With `previews: []`, `ProductPreview` renders a clearly labelled
   *Preview pending* specimen (file name, format, purpose, wireframe). It never
   substitutes a laptop or device mockup. Add real screenshots to `public/previews/`
   and register them in `products.ts` to switch it on.
3. **No dead download buttons.** `FreeResources` only renders a download button when
   `status === 'available'` and `downloadUrl` is non-empty.
4. **Categories without products are marked coming soon.** `resolveCategory()` derives
   status from the catalogue, so the grid cannot claim an empty category is live.
5. **No invented dates, reviews, customers or partners.** Guides carry
   `publishedAt: null` and `href: null` until written; the About page states plainly that
   no reviews or customer counts are published; the audience marquee is labelled
   "not a customer or partner list".
6. **Affiliate disclosure is truthful.** There are no affiliate relationships, and the
   disclosure component says so. No provider is ranked or recommended anywhere.

---

## Adding a product

Edit `src/data/products.ts`:

```ts
{
  id: 'dimes-xxx-001',
  slug: 'my-product',
  name: 'My Product',
  categoryIds: ['spreadsheets'],
  description: 'One line.',
  overview: ['Paragraph one.', 'Paragraph two.'],
  price: 12,
  currency: 'USD',
  priceConfirmed: true,          // only after the listing is confirmed
  formats: ['XLSX'],
  featured: false,
  status: 'available',           // 'coming-soon' | 'draft' until then
  contents: [{ name: 'File', format: 'XLSX', purpose: 'What it does.' }],
  previews: [{ src: '/previews/my-product.png', alt: 'Real screenshot of the file' }],
  purchaseUrl: 'https://checkout.example/...',  // hosted checkout only
  deliveryNotes: ['One download.'],
}
```

Product pages, cards, category filters and the sitemap all read from this file.

---

## Commerce

Deliberately not built: no cart, no accounts, no database, no custom payment code.
When a listing is confirmed, use a hosted checkout provider (Lemon Squeezy, Gumroad,
Paddle, Stripe Payment Links) and paste its URL into `purchaseUrl`. Delivery, tax and
receipts stay with the provider. Nothing else in the site needs to change.

---

## Deployment — GitHub + Cloudflare Pages

**Option A — dashboard (recommended)**

1. `git init && git add . && git commit -m "DIMES website"`
2. Push to a GitHub repository.
3. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
4. Build command `npm run build`, output directory `dist`, Node 20.
5. `public/_redirects` (`/* /index.html 200`) is already included, so client-side routes
   resolve on refresh. `dist/_redirects` is generated automatically.

**Option B — GitHub Actions**

`.github/workflows/deploy.yml` type-checks, builds and publishes with
`wrangler pages deploy`. Add repository secrets `CLOUDFLARE_API_TOKEN` and
`CLOUDFLARE_ACCOUNT_ID`, and change `--project-name=dimes` if your Pages project
is named differently.

**Before going live:** replace `https://dimes.example` in `index.html`, `robots.txt`,
`sitemap.xml` and `src/data/site.ts` with the real domain.

---

## Accessibility and performance

- Semantic landmarks, one `h1` per page, skip link, `aria-expanded` mobile menu,
  Escape to close, `aria-pressed` filters, `aria-label` on icon-only controls.
- Visible focus ring on every interactive element (`:focus-visible`, accent ring).
- Marquees pause on hover and focus; `prefers-reduced-motion: reduce` removes the
  animation entirely and makes the row scrollable instead.
- Below-the-fold images lazy-load; the only images shipped today are the OG card.
- JS bundle ~74 kB gzipped, CSS ~7 kB gzipped.

---

## Verified in this build

- `tsc -b` clean, `vite build` clean (1608 modules).
- All 12 routes render without console or page errors, at 1440 / 820 / 390 px.
- No horizontal overflow at any of those widths.
- Mobile menu opens, closes on navigation, Escape works.
- Shop filter updates the URL and the grid; coming-soon categories are disabled.
- Product page shows *Coming soon* with a disabled button, no price, no checkout link.
- Free Resources shows no download link; launch hub anchors resolve.
- Reduced motion removes marquee animation.

## Not verified / still open

- **Real product screenshots** — none supplied. Previews are labelled specimens.
- **TT Norms Pro files** — not supplied; fallback fonts in use.
- **Price and checkout** — no confirmed listing or hosted checkout URL, so no price is
  displayed and no purchase is possible.
- **Contact address, refund/support terms, final licence wording** — not published;
  Contact, Terms and Privacy state this openly and are marked as drafts for review.
- **Affiliate relationships** — none exist; disclosure says so.
- **Guides** — none written; all four marked in progress.
- **Domain, analytics, cookie consent** — not configured; legal pages describe the
  current (analytics-free) build honestly.
