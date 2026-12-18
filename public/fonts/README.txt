TT Norms Pro is not bundled with this project.

To enable it, drop the licensed webfont files here:
  tt-norms-pro-regular.woff2   (weight 400)
  tt-norms-pro-semibold.woff2  (weight 600)

index.css already declares both @font-face rules with font-display: swap.
While the files are absent the browser silently falls back to Inter, then the
system sans-serif stack, so nothing breaks.
