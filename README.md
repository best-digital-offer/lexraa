# Lexraa

An original, responsive dictionary and language utility platform for internet slang, texting abbreviations, emoji meanings and everyday English. All generated content is static HTML; tools run entirely in the browser. No external runtime dependencies, backend accounts, or API keys.

## Development

```sh
npm run build
npm test
python -m http.server 8000 --directory dist
```

The source is organized into original dictionary content, localization files, guide and tool data, a static HTML generator, and assets.

## Production and indexing

`https://www.lexraa.com` is the canonical origin because the apex domain permanently redirects to www. Production builds now enable indexing automatically. Vercel Preview and Development builds remain noindex; local builds can use `LEXRAA_INDEXABLE=false` to reproduce the pre-launch safeguard. The Vercel-only host header remains noindex, as do search and 404 pages. Production robots.txt advertises the master sitemap at `https://www.lexraa.com/sitemap.xml` and all 17 language sitemaps are generated at build time. Verify the sitemap and canonical host in Google Search Console after deployment.

## Content scope

The 28 December SEO research release covers 230 English dictionary terms, at least 64 shared translated definitions and four original native-language entries in each of the other 16 supported languages (including 12 new translations and eight additional Indonesian entries), seventeen localized tools, a curated thesaurus (26 English entries, 18 meaning-and-usage translations per other language), and 63 English reading guides (including ten new figurative-language, workplace-writing and grammar guides; two new guides translated into each other language). Each non-English edition now contains 30 guides, including a locally focused chat-language guide linked to native vocabulary and searchable in the site. Local-language titles include relevant context, not duplicate keyword variants. Language alternates are included only for genuinely existing translated entries, not unresolved or English-only placeholders. Language switching on an untranslated entry goes to that edition's home. Add more translations to the existing source data after linguistic review.

The reverse dictionary searches curated definitions and synonyms using local lexical matching, not a generative AI model. Competitor research informs topic selection, rather than reproducing competitor text or datasets. See docs/seo-market-research-2026-12-28.md for the research evidence, implementation and follow-up plan.

Old URLs are restored when an original and relevant educational entry exists. Specific regional-language guides use the relevant historical root routes. Related entries are chosen by topic clusters and linked to relevant guides; sources are linked where available. Only clearly equivalent URL variants are redirected; removed URLs remain 404. The old website's articles and assets are not copied. Sensitive or ambiguous abbreviations are handled conservatively, with visible localized usage notices on terms marked for review. Mature language is explained as vocabulary; no graphic examples or adult media are included. Flagged terms are excluded from quizzes, the reverse dictionary and unrelated recommendations. Google Tag Manager (GTM-KLZT8RCT) is installed on all live HTML pages, including localized pages, and omitted from preview builds. The container must be configured separately for analytics or advertising, with appropriate consent controls as needed. The build creates ad-review.json and a lexraa-ad-policy meta tag (review-required or unreviewed). Before adding ads, use the manifest and metadata to exclude review-required inventory from automatic ad placements, and separately review all other pages. No status implies Google approval. The manifest covers dictionary categories, relevant guides and tools that can surface flagged terms.

## Learning tools

The new thesaurus teaches English vocabulary; synonyms, antonyms and example sentences remain English while the meanings and usage distinctions are localized on the 18 translated entries. Grammar practice teaches English with six original questions and localized feedback. The punctuation checker flags repeated horizontal spaces, unmatched supported brackets, and optional English punctuation spacing patterns. It does not offer comprehensive grammar correction, and intentional formatting may be flagged. Both tools run locally without network requests.

## Editorial notes

Before a public launch, review the new content for regional meanings, translations, and unclear expansions, and confirm the contact channel. The site does not claim prior ownership, reader counts, expert credentials or historical traffic.

## SEO research and historical recovery

See [research findings and decisions](docs/seo-research-2026-12-28.md) and [returned competitor and keyword data](docs/seo-research-2026-12-28.json). These estimates are retained for editorial planning; they do not represent verified website traffic.

The AI citation and GrammarThat follow-up adds 11 original dictionary entries, 48 translated definitions, seven English grammar guides and 32 localized guides. The 66 distinct SE Ranking citation paths are reconciled in [AI citation recovery and competitor research](docs/ai-citations-2026-12-28.md), with the [returned keyword gap sample and URL audit](docs/ai-citations-2026-12-28.json). The live build includes an optional llms.txt editorial directory; it is not an indexing guarantee.

The next-priority release adds eight English dictionary terms, 48 definition translations, nine original English lessons, 32 translated lessons, six thesaurus entries and 32 localized thesaurus glosses. See [priority research and decisions](docs/next-seo-priority-2026-12-28.md).

The regional release adds 32 original native-language entries, 60 localized definitions and a practical English invitation lesson in all 17 languages; all guides now appear in internal site search. See [regional keyword research and expansion](docs/regional-seo-2026-12-28.md) for the 96 exact-query checks, scope and limitations.

The language-learning release adds two English phrasal verbs, 64 translations of idioms and phrasal verbs, 64 localized thesaurus entries and two lessons in all 17 languages. Read [language-learning SEO research](docs/language-learning-seo-2026-12-28.md) for verified keyword estimates and implementation details.

The comparison expansion adds eight original grammar and word-choice lessons in all 17 editions (136 new routes), with original sentence examples and accessible answer disclosures. Categories and local search aliases support learning navigation. See [comparison SEO research](docs/comparison-seo-2026-12-28.md) for all metrics and validation details.

The everyday English conversation expansion adds four bilingual-style practice lessons for all 17 language editions (68 new routes): daily-use sentences, meeting someone new, asking for directions, and ordering food. Every lesson has six English lines, local meanings and instructions, a sample-answer disclosure, further-learning references, and contextual guide links. See [conversation SEO research](docs/conversation-seo-2026-12-28.md).

The word-choice and expression expansion enriches six thesaurus topics in all 17 editions (64 new localized word pages and 38 improved existing pages), and adds three practical expression guides in each edition (51 new routes). Original examples distinguish meaning, register and context, with localized glosses, references and sample answers. See [word-choice and expression research](docs/word-expression-seo-2026-12-28.md).

The interactive practice release retains the six-question general grammar tool and adds four five-question topic quizzes in all 17 languages (68 new URLs; 14 tools total). Questions are intentionally English with localized answer explanations. Learners can retry missed questions, restart, or read a static answer review without JavaScript. See [practice keyword research](docs/practice-seo-2026-12-28.md).

The English vocabulary and register release adds three original lessons (common collocations, make vs do, and formal vs informal wording) in all 17 editions: 51 new URLs, 306 bilingual example blocks, and 102 practice prompts with model answers. It connects the lessons to the existing writing guides, quizzes, and thesaurus. See [word usage keyword research](docs/usage-seo-2026-12-28.md).

### Learning games and classroom tools

The three game URLs in each locale are `/tools/picker-wheel/`, `/tools/grammar-fireworks/`, and `/tools/english-idioms-quiz/`, with a companion `/guides/english-idioms-with-meanings/` guide. The picker wheel supports weighted entries, presets, automatic removal, sorting, duration, color themes, mystery mode, a central spin button and results history in a single tab. The grammar game uses five suggested levels, 8-question rounds, feedback and retry of missed answers; no actual ages are collected. English examples stay English, while instructions, meaning choices and feedback are localized. Game JS/CSS are content-versioned and loaded only where needed. Reduced motion is honored. See `docs/games-idioms-seo-2026-12-28.md` for demand data and scope.

### Historical AI visibility and free evidence tracking

The [December 29 follow-up](docs/ai-citation-followup-2026-12-29.md) verifies 67 historical citation paths, restores two independently attested definitions, adds 19 canonical routes and two separately verified public-search redirects. Run `npm run build && npm run audit:citations` for the local inventory reconciliation. See the report for the free Google/Bing owner-data and limited third-party reporting workflow, evidence JSON format, and launch protections. Do not count search-result URLs or provider mentions as citations.

The [technical SEO audit](docs/technical-seo-2026-12-29.md) checks all 4,022 generated routes for distinct metadata, crawl depth, sitemap inventory, structured breadcrumbs and embedded payload size. Run `npm run build && npm run audit:seo` to see the latest local measurements; the SEO assertions also run with `npm test`.

The [content quality and contextual linking audit](docs/content-quality-2026-12-29.md) adds editorial examples to 20 short English definitions, contextual article links for 60 distinct historical citation destinations and related entries, and reciprocal reading-guide links. Run `npm run build && npm run audit:content` to validate the current generated dictionary and guide content.

The [dictionary authority audit](docs/dictionary-authority-2026-12-29.md) researches the former 91 unsourced English entries, adds scoped references to 83 of them and explicitly retains uncertainty for eight. Run `npm run build && npm run audit:authority` for the local evidence-placement audit.

## AdSense readiness (pre-submission)

The live site has original language lessons and searchable FAQs on all 17 homepages (30 English questions and six locally written questions in each other language), plus task-specific editorial instructions on ten core English tools. Answers are rendered in static HTML and search filtering is local to the browser.

About, Contact, Privacy, Editorial policy, Terms, Cookies and Advertising disclosure are linked from every HTML page. These documents disclose the AdSense connection tag without claiming that Google has approved the site or that ads are being served. English-only policy pages are marked in localized footers.

Run `npm run audit:adsense` after the production build for a technical check of trust links, FAQ behavior, privacy choices and the ad-review manifest. The manifest marks sensitive/mixed inventory for manual exclusion or review and marks search, error and policy pages for exclusion. The production build omits the supplied AdSense tag on all inventory URLs and publishes the authorized seller record from the root ads.txt file. Preview builds omit both. Keep Auto ads off until policy and consent review, configure actual URL exclusions in the ad platform, and configure a Google-certified consent management platform where required before monetization. Review translations, sensitive entries and low-content tools before serving ads; no automated audit can guarantee approval.

Official guidance: https://support.google.com/adsense/answer/7299563, https://support.google.com/publisherpolicies/answer/10502938, https://support.google.com/adsense/answer/1348695, https://support.google.com/adsense/answer/13554116.
