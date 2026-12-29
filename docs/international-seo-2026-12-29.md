# International SEO — 29 December 2026

## Scope

Fill actual language gaps in established, source-backed English entries rather than creating keyword-only variants. Preserve all existing URLs, canonical host, redirects, launch flags and historical citation coverage. Six practical chat abbreviations — NGL, BTW, IRL, LMK, OFC and OTW — previously had only three non-English translations between them (NGL Filipino; BTW Hindi and Indonesian). There are now six real reference entries in every one of the 17 language editions, adding 93 pages. Each new page contains an independently localized definition, interpretation of the existing original English example, context/usage note and existing entry-level sources. Dutch BTW is disambiguated from the tax abbreviation. The localized copy is editorially authored, not independently reviewed by native speakers.

## Research

We ran 16 public local-language phrasing checks and one official Google documentation check; see the companion JSON for exact queries and retrieved pages. They are qualitative search-intent checks, not country-specific SERP rank/volume or AI citation metrics. Many results were English; the research does not establish a traffic forecast or prove local demand. Examples of useful results include Cambridge NGL, Oxford IRL, Collins LMK, CHIP's German BTW explainer, Turkish BTW dictionary results, and Russian LMK explainers. Existing reference evidence on the English entries remains visible on the corresponding localized pages. No paid AI toolkit required.

Google's localized version guidance: https://developers.google.com/search/docs/specialty/international/localized-versions

## Implementation and checks

- Local-language natural query wrappers and compact CJK variants, plus transliterated Hindi. More specific wrappers are processed first, with a per-query cache to avoid repeated extraction for each result.
- Actual rendered definition titles included as lookup aliases, preserving existing citation and learning aliases.
- Missing translation choices explicitly display the destination language's home label instead of implying that the current article was translated. Only real equivalents enter hreflang groups; native-only pages remain independent.
- Persistent audit checks exact top result and extracted term for a fixed matrix of 121 locale query forms, all 102 six-term destinations, source sections and title aliases, the language picker, reciprocal language groups, x-default, self references, existence of all canonical targets and exact HTML/XML sitemap alternate parity. The cases are an editorial regression set, not a statistical sample.

| Metric | Before | After |
|---|---:|---:|
| Generated routes | 4022 | 4115 |
| Sitemap URLs (excluding search) | 4005 | 4098 |
| Dictionary entries across editions | 1871 | 1964 |
| Localized dictionary entries excluding English | 1619 | 1712 |
| First intended lookup result | 115/121 | 121/121 |
| Correctly extracted search term | 12/121 | 121/121 |

No existing translation was overwritten. The 17 search pages remain excluded from sitemaps; preview remains noindex. All numbers describe generated outputs/automated tests, not Google's index or AI search citations. Test in both preview and indexable build modes before deployment.
