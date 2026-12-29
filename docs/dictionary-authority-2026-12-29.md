# Dictionary authority and accuracy audit — 29 December 2026

The prior release had 252 English dictionary entries, 161 with external references and 91 without. All 91 missing-reference entries were researched individually through public search, followed by targeted queries and source checks. The new evidence inventory is in `content/authority-evidence.mjs`, which retains source URLs, their precise labels, a supported/limited/unresolved classification, and original clarification text where useful.

| Local content measure | Prior release | Current release |
| --- | ---: | ---: |
| English dictionary entries | 252 | 252 |
| English entries with external references | 161 | 244 |
| English entries without external references | 91 | 8 |
| English reference coverage | 63.9% | 96.8% |
| Previously unsourced entries reviewed | 0 | 91 |
| Previously unsourced entries with added sources | 0 | 83 |
| New source placements on English entries | 0 | 103 |
| Existing localized entry pages receiving scoped source links | 0 | 294 |
| Existing localized source placements | 0 | 374 |
| Existing localized pages receiving an explicit limited-scope note | 0 | 32 |
| English entries receiving original context/evidence notes | 0 | 50 |
| Ambiguous English definitions revised | 0 | 6 |

A linked reference is a claim-specific editorial resource, not an independent review of the entire page. Of the 91 reviewed entries, 67 have directly relevant support for their principal documented sense, 16 have limited evidence (a reported usage or only a particular context), and 8 remain unresolved. Do not represent 83 sources added as 83 universally verified slang meanings.

Examples of sources and how their scope is handled:
- Oxford University Press [Rizz](https://corp.oup.com/news/rizz-crowned-oxford-word-of-the-year-2023/), Cambridge Dictionary [no cap](https://dictionary.cambridge.org/dictionary/english/no-cap), Collins [on the same page](https://www.collinsdictionary.com/dictionary/english/on-the-same-page), and many other individual headword entries.
- The British Columbia government [texting abbreviation glossary](https://www2.gov.bc.ca/assets/gov/erase/documents/texting_and_social_media_slang_abbreviation_dictionary.pdf#page=6) documents NM; the academic journal [Cinergie](https://cinergie.unibo.it/article/view/7382) studies YTP as a remix genre; [Monash University](https://lens.monash.edu/why-some-slang-expressions-omit-major-grammatical-components/) discusses the expression sending me.
- [TikTok support](https://support.tiktok.com/en/using-tiktok/exploring-videos/how-tiktok-recommends-content?traffic_source=Direct) explains its recommendations and [National University of Singapore](https://cde.nus.edu.sg/esp/projects/) documents FYP as Final Year Project. The two senses are distinguished, and no discoverability guarantee is made for hashtags.
- [NIST](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.365-2024.pdf) establishes the SI unit symbols cm and km, not informal chat meanings. A government programme source for STSU and the official Beşiktaş J.K. club site for BJK document separate, non-chat uses; they do not establish an insulting shorthand expansion.
- Informal glossaries and media explainers are labeled explicitly when they are the available evidence, and usage-frequency claims are avoided.

The six revised English-only definitions are WYFF, WYT, SYAU, DIH, STSU, and BJK. Eight entries remain without a dependable external reference for their specific slang meaning: DIH, FWN, HYW, LMSS, SYAU, SYM, WYFF, WYT. The generated pages explicitly acknowledge that uncertainty; no unrelated links are added just to increase reference coverage. Review-sensitive terms preserve their existing classifications. References on already-existing translated pages document the labeled underlying sense, not accuracy of the translation. Limited-evidence pages in other editions have a brief localized scope statement. No native-speaker or human linguistic review was claimed.

## Verification

Run `npm run build && npm run audit:authority`. The local audit checks the exact evidence inventory, scoped source links on existing English and translated routes, evidence notes, definition revisions, and unresolved inventory against rendered HTML. `npm test` runs the authority audit along with prior route, citation, canonical, hreflang, learning-tool, content and SEO regressions.

No new routes, canonical paths, redirects, ads, DNS, paid SEO subscriptions, or indexing settings were changed. Existing 4,022 routes and 17 language editions remain. No current AI citation or ranking increase is established.
