# January 2, 2027 — historic query and landing-page opportunities

Source: authenticated Google Search Console domain property, Web, 28-day
preset. Report chart December 8–31, 2026: 25 clicks, approximately 21.3K
impressions, 0.1% CTR, average position 16.7. December 8 accounts for
16,112 impressions (before the current deployment); December 30–31
show 251 and 138 impressions, respectively. Recent days may be incomplete.
Among the 1,000 named queries displayed, 440 at average position >3–10
had 7,121 impressions and 4 clicks; 125 at >10–20 had 1,476 impressions
and 1 click. These are historical query data, not current www rankings.
No CTR benchmark calculation is presented because the connector failed.

| Historical apex page | Impressions | Clicks | Average position |
|---|---:|---:|---:|
| /bw-meaning-explained/ | 1,255 | 0 | 5.6 |
| /syd-meaning-in-text/ | 971 | 3 | 8.2 |
| /yh-meaning-in-text/ | 734 | 1 | 10.2 |
| /ftf-mean-in-slang/ | 640 | 1 | 7.2 |
| /js-text-meaning-explained/ | 624 | 0 | 8.2 |
| /what-does-qty-mean/ | 577 | 0 | 9.6 |
| /dp-meaning-slang/ | 553 | 0 | 12.4 |
| /ph-mean-in-slang/ | 544 | 0 | 6.7 |
| /what-does-ntn-mean-in-text-slang/ | 338 | 0 | 4.2 |

All 263 displayed page rows were historical apex URLs (211 base paths,
52 URL fragments). No localized path was listed. Avoid title/meta rewrites
of existing recent multilingual improvements until current page-level
data supports them.

Google URL Inspection showed the www BW page crawled Jan 2 with crawl,
fetch and indexing allowed, but classified as a duplicate because Google
still selected the old apex URL. Its old indexed copy was last crawled
Dec 16. Google’s live test of the apex URL on Jan 2 successfully fetched
the current page and reported the user-declared www canonical. The www
sitemap was successful with 4,536 discovered pages as of Jan 2. Do not
reverse the canonical host migration or repeat indexing requests already
made for this page. The current generated inventory contains 4,704
sitemap URLs; Google's discovered count can lag.

Implementation: keep all URLs, metadata, advertising and indexing
configuration unchanged. Add 40 missing historical anchors across eight
English articles by attaching aliases to existing relevant visible
content and adding compact, original explanations for uncovered
reader questions. This preserves all 52 observed historical fragment
targets, including 12 previously restored on BW and SYD. For ambiguous
initials, preserve uncertainty rather than reproducing prior unsupported
claims. This is not a proposal to reproduce the legacy website.
The original fragments are English; no other-language URL was observed
in this performance report, so translations are not rewritten blindly.

The inventory and regression test account for all 211 observed base paths:
164 direct canonical routes, 25 permanent redirects and 22 intentionally
deferred paths (ambiguous or out-of-scope terms, unresearched regional
guides, and old pagination). No thin, unsafe or unrelated page/redirect
was generated solely to capture traffic. Fragment rows may overlap
parent page impressions; do not add the two together.

Measurement: repeat the page/query analysis after Google processes the
new www canonicals; then compare current impressions/CTR/positions at
least 28 settled days after deployment. Do not predict additional clicks
or assume a ranking improvement from anchor restoration alone.
