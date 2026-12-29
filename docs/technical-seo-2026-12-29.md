# Technical SEO audit — 29 December 2026

Scope: the generated Lexraa website, all 4,022 canonical routes in 17 languages. The standalone 404 is excluded from the route audit, and checked by the existing regression tests. This release adds no routes, changes no existing canonical URLs, and leaves the preview indexing safeguard intact.

| Metric | Before | After |
| --- | ---: | ---: |
| Routes | 4,022 | 4,022 |
| Pages sharing identical titles | 33 | 0 |
| Pages sharing identical descriptions | 204 | 0 |
| Missing or invalid title, description, language, canonical, or H1 | 0 | 0 |
| Orphan routes | 0 | 0 |
| Maximum crawl depth from English home (HTML anchors only) | 3 | 3 |
| Sitemap URLs (excludes 17 search results routes) | 4,005 | 4,005 |
| Sitemap inventory errors | 0 | 0 |
| Pages with structured breadcrumbs | 0 | 4,005 |
| Generated route HTML, uncompressed | 60,038,523 bytes | 56,631,401 bytes |
| Sum of independently gzip-compressed HTML routes | 16,926,444 bytes | 15,036,387 bytes |
| Embedded UI payload on static pages (aggregate) | 5,223,160 bytes | 6,378 bytes |

Implementation:
- Dedicated metadata for dictionary, category, search and guide hubs and the idiom guide in every supported language. Category descriptions name published terms; idiom guide metadata accurately distinguishes it from the interactive quiz.
- Disambiguated identical category and tool titles across locales; clarified French guide and Portuguese IMY titles. A matching title across language variants is not necessarily an indexing problem, but here the revised titles provide meaningful edition/context signals.
- Removed the arbitrary 155-character truncation from metadata; full editorial descriptions now appear without cutting words. Search engines may select a different snippet.
- Each visible breadcrumb trail emits a matching JSON-LD BreadcrumbList. Links use the intended canonical host, positions are sequential, and the current page omits the optional final item URL. Home and 404 pages have no breadcrumb trail.
- Static pages retain the shared navigation script and an empty page-data object but no longer ship repeated tool UI copy. Interactive directories and tools retain their data. The HTML size figures are a local comparison, not measured network transfer, Lighthouse, Core Web Vitals or rankings.
- Audit can run after a build with `npm run audit:seo`; `npm test` enforces no duplicate metadata, valid breadcrumbs, sitemap membership, and maximum three-click crawl depth. Detailed results are in the paired JSON report.

References:
- [Google Search Central: meta descriptions and snippets](https://developers.google.com/search/docs/appearance/snippet)
- [Google Search Central: breadcrumb structured data](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb)
- [Google Search Central: crawling and indexing FAQ](https://developers.google.com/search/help/crawling-index-faq)

These improvements help describe and navigate pages, not guarantee ranking, AI citations, rich results, or indexing. Preview remains noindex; the canonical domain still needs owner-side launch validation. Localized metadata is editorial draft copy and may benefit from native-speaker review.
