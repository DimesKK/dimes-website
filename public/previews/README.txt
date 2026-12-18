Product preview screenshots go here.

Add real screenshots of the completed files (PNG or WebP, ~1600px wide, 3:2),
then register them in src/data/products.ts:

  previews: [
    { src: '/previews/toolkit-finance-tracker.png',
      alt: 'Finance Tracker spreadsheet with monthly income and expense columns' },
  ]

Until previews exist the ProductPreview component renders a clearly labelled
"preview pending" specimen instead of a fake mockup.
