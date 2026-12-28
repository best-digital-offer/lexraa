# Lexraa SEO research — 28 December 2026

## Data sources and limits

- Mangools trial/free welcome API credits: related keywords, localized query metrics, historical domain ranking report. Reviewed 1,000 returned US ranking rows, 139 reported URLs: 102 existing, 5 redirect destinations, 32 gaps before this implementation. The report estimated 2,351 US ranked keywords but returned a 1,000-row sample. Indonesia seed produced 265 suggestions, 160 returned. 
- SE Ranking: worldwide organic overview, competitor discovery in 20 regional databases, 69 directed keyword-gap queries (65 discovered country/domain pairs with missing keywords, plus 4 benchmark pair queries), 144 keyword metrics across 17 regional databases, 159 top-page rows from US/CA/IN, and 12 backlink-target rows. 68 competitor rows, 54 distinct domains initially discovered. Three pairs had no reported missing keywords. All other pairs were compared, even incidental competitors; 582 returned gap rows / 540 country-keyword combinations. 83 of the 144 measured seed rows had data. All returned comparison results are retained in the JSON report. Responses contained 0–10 rows per gap request despite requesting more; this is a bounded, filtered trial sample, not the complete keyword universe.
- Gap settings: competitor ranks, Lexraa absent, volume >=100, difficulty <=40, sorted by search volume. A reported ranking gap is not necessarily a missing page; the new site can have an existing relevant page even if a historical database does not rank it. Check intent, existing content, exact old permalink, factual support and editorial policy before creating a page.
- Different services estimate keyword volumes and difficulty independently. Example: Mexico "que significa pov" (Mangools 12,800 / cached KD 17 versus SE Ranking 10,800 / KD 96); Brazil "o que significa pov" (Mangools 16,200 / no cached KD versus SE Ranking 18,100 / KD 88). Do not promise rankings or sum close variants.
- Worldwide SE Ranking baseline: 2,195 organic keyword entries, estimated organic traffic 1,361/mo. Top historical traffic regions: US 546, India 248, Canada 146, Germany 78, Australia 72, Philippines 58. These figures are modeled and not analytics for the new website. SE Ranking backlink pages identified 321 homepage links from 318 domains plus individual deep links.

## Selected opportunities and implementation

| Keyword | Database | Monthly volume | SE Ranking difficulty | Action |
| --- | --- | ---: | ---: | --- |
| ltr abkürzung | Germany | 590 | 8 | Review intent (unit vs relationship abbreviation) before creating new page |
| que veut dire tkt | France | 590 | 15 | Improve existing localized entry |
| que significa tqm | Spain | 390 | 0 | Keep existing native entry, monitor |
| cosa significa pov | Italy | 610 | 0 | Existing POV page; consolidate intent |
| tvb significato | Italy | 390 | 9 | Improve existing native page |
| rizz betekenis | Netherlands | 480 | 9 | Improve existing page |
| fomo betekenis | Netherlands | 880 | 28 | Add Dutch translation |
| tmm ne demek | Turkey | 260 | 8 | Improve existing native entry |
| goat 意味 | Japan | 880 | 9 | Improve localized definition |
| npc 意味 | Japan | 480 | 18 | Improve localized definition |
| معنى goat | Saudi Arabia | 390 | 11 | Improve Arabic definition |
| mitä pov tarkoittaa | Finland | 260 | 6 | Improve localized definition |
| nvm meaning in tagalog | Philippines | 260 | 11 | Add Filipino translation |
| fomo meaning in hindi | India | 740 | 38 | Add Hindi translation |
| oc meaning slang | USA | 920 | 10 | Add original OC entry |
| psa meaning slang | USA | 540 | 2 | Add original PSA entry |
| what does opt mean in texting | UK | 210 | 6 | Recover original OPT permalink; explain difference from OTP |
| tysm | Canada | 810 | 12 | Add TYSM entry and Bahasa Indonesia translation |
| hmm meaning in chat | USA | 590 | 7 | Add Hmm entry |

High-volume Indonesian queries (both providers, often high SE Ranking KD): Gabut, YTTA, NT, CMIIW, Worth it, Effort, Chill, Random, BTW, TYSM and FOMO. Add real usage explanations in Indonesian, not fake English-to-Indonesian equivalents. Improve Mexico/Latin American Spanish and Brazilian Portuguese POV examples; existing URLs retained. Improve Hinglish titles and examples. 
Prioritize historically strong OTP, NFS and WTV. Recover other meaningful old URLs, including DW, OG, OOMF, Brainrot, Drip, FT, PYO (qualified), I wish you the best, If time permits, Token of appreciation, Stop the cap, Chat, OPT and FML (neutral usage caution). 11 relevant permanent redirects added. Existing near-duplicate historical paths map only to the equivalent definition. Older image files, unrelated music lyrics, ambiguous initials and sensitive topics not yet adequately sourced remain excluded rather than falsely redirected to the homepage.

## Release safeguards

- Preserve 17 locales; link only translations that actually exist.
- Use original examples, useful references and no copied competitor wording. Sensitive FML entry has usage caution.
- Research report is internal project documentation, not a public SEO page.
- Default preview remains noindex until domain handover and explicit go-live configuration. Do not submit the Vercel preview URL to Google.
- Next batches: validate local-language gap candidates with live SERPs, regional slang guides and grammar comparisons, add evidence-backed translations, then test production sitemap/hreflang/canonical and review GSC after domain launch.
