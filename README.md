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

`https://lexraa.com` is the intended canonical origin. Until the auction domain is delivered and HTTPS resolves correctly, the default build deliberately uses `noindex, follow` and omits the sitemap directive from robots.txt. Set `LEXRAA_INDEXABLE=true` in the production Vercel environment and redeploy only once the custom domain is working. The search UI remains noindex, and all language sitemaps are generated at build time. Verify the submitted sitemaps and canonical host in Google Search Console after the domain is connected.

## Content scope

The second release covers 119 English terms, 24 core translations in each of the other 16 supported languages, seven localized tools, and 11 English reading guides (plus the initial localized guides). Language alternates are included only for genuinely existing translated entries, not unresolved or English-only placeholders. Language switching on an untranslated entry goes to that edition's home. Add more translations to the existing source data after linguistic review.

Old URLs are restored when an original and relevant educational entry exists. Specific regional-language guides use the relevant historical root routes. Related entries are chosen by topic clusters and linked to relevant guides; sources are linked where available. Only clearly equivalent URL variants are redirected; removed URLs remain 404. The old website's articles and assets are not copied. Sensitive or ambiguous abbreviations are handled conservatively. No analytics or ads have been added.

## Editorial notes

Before a public launch, review the new content for regional meanings, translations, and unclear expansions, and confirm the contact channel. The site does not claim prior ownership, reader counts, expert credentials or historical traffic.
