# Performance log

Homepage, Lighthouse 12, mobile preset (simulated slow 4G, 4× CPU), 5 runs each, medians.
Served locally with gzip and a 10-minute cache to match GitHub Pages. The baseline points
the font at two separate local origins to reproduce the Google Fonts CSS → font-file chain,
which the test machine cannot reach directly.

| Change | Before → After | Verdict | Why |
|---|---|---|---|
| Self-host Inter Tight (one latin variable woff2, preloaded) instead of Google Fonts | FCP 1.82s → 0.75s, LCP 2.27s → 1.80s, score 97 → 100 | kept | Removes a render-blocking cross-origin stylesheet and two extra connections. Run-to-run spread was about ±20ms. |
| 112px avatar (4 KB) instead of the 525px portrait (53 KB), and no image preload | LCP 1.80s → 1.65s, page 339 KB → 290 KB | kept | The preload competed with the font and CSS on the critical path for an image shown at 52px. |
| 800px versions of project screenshots with `srcset`/`sizes`, `decoding="async"` | LCP 1.65s → 1.58s, page 290 KB → 156 KB | kept | Phones download images about half the size; laptops still get the full-size files. |

Not changed: CLS was 0 and Total Blocking Time 0ms throughout. "Enable text compression" and
"long cache lifetime" warnings only appear on a plain local server; GitHub Pages already gzips
and caches.

## Budget

Keep the homepage at Lighthouse mobile performance ≥ 95, LCP ≤ 2.0s, CLS ≤ 0.05, and initial
page weight ≤ 200 KB. Any new image needs `width`, `height`, `loading="lazy"` (if below the
fold), and an 800px `srcset` variant when wider than 820px.
