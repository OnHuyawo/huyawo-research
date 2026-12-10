# Huyawo Research: authoring interactive articles

The component backend is a versioned article data format, not an online service. GitHub Pages needs no build step, server, third-party script, credentials or network query.

1. Write the article in its normal HTML template. Put a unique component target where it belongs (for example, `<div class="research-module" id="chart-1">…</div>`). Add working static fallback HTML inside, including a data table for a chart or native disclosure details for cards.
2. Include `research-article.css` and the deferred `research-components.js`. Place the component array in `<script type="application/json" id="article-components">` at the end of the body. Validate the payload against `assets/article-components.schema.json`. When creating that script block programmatically, escape `<` in the serialized JSON as `\u003c` so editors' text cannot close the block.
3. Use `version: 1` and either `type: cards` (title, summary and detail for each entry) or `type: bar` (title, description/source, unit, scale maximum and labeled numbers). Choose the displayed language for labels and numbers in each article version. Require unique IDs and values within the documented chart range. If invalid values are supplied, the runtime keeps the article's fallback.
4. For research plots, identify source, unit and measured population. For illustrated examples, explicitly say the data are simulated.

5. Use an English, lowercase, hyphenated slug for every article in every language. Reuse the same slug across translations; only the locale suffix changes. When renaming a published slug, keep redirects for the old routes and update all links, canonical tags, language alternates, and the sitemap.

## Search metadata for all articles

The site serves complete HTML on GitHub Pages. Search metadata is generated at authoring time, never injected by browser JavaScript.

1. Create the localized HTML pages at `posts/<english-slug>/<language>/index.html`. Put exactly one `<h1>` in each page, set the corresponding HTML `lang` and reading direction, and keep the full text, source links and essential component fallbacks available without JavaScript. The article must link to its cited sources directly. Keep a normal crawlable homepage or article-index link to the new article.
2. In each page's head, place the marker pair below. Do not duplicate title, description, canonical, alternate, social, robots or article-schema tags outside this managed block. Preserve the existing CSS, theme and component scripts.

   ```html
   <!-- article-search:start -->
   <!-- article-search:end -->
   ```

3. Add the article to `article-search.json`, using the existing entry as a model: English slug, readable localized descriptions only for published translations, existing default locale, real author URL, original publication date, optional substantive modification date, cover path and actual dimensions, and optional source URLs present in every translation. The script uses each page’s visible title and image alt text. Avoid changing dates for deploys or boilerplate edits. Descriptions should explain the actual subject and distinguish hypotheses, simulation and measured results.
4. From the repository root, run `python3 scripts/article_search.py` and then `python3 scripts/article_search.py --check` before committing. Commit the registry, affected HTML and generated `sitemap.xml` together. The check rejects missing translations, mismatched covers, broken registration and duplicate managed metadata. Old redirect pages stay out of the sitemap and keep their redirect/noindex metadata.
5. Keep public articles crawlable for search. This change preserves the existing robots policy, including access for Googlebot, Bingbot and OAI-SearchBot; search crawling and model training are separate settings. The optional `llms.txt` companion is not required for indexation or citation. Do not add hidden article copies, invented results or special AI schema.

References: [Google’s AI search guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [article structured data](https://developers.google.com/search/docs/appearance/structured-data/article), [localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions), [Bing’s sitemap guidance](https://blogs.bing.com/webmaster/2025/7/Keeping-Content-Discoverable-with-Sitemaps-in-AI-Powered-Search/), [OpenAI search crawlers](https://developers.openai.com/api/docs/bots).
