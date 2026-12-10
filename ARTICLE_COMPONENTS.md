# Huyawo Research: authoring interactive articles

The component backend is a versioned article data format, not an online service. GitHub Pages needs no build step, server, third-party script, credentials or network query.

1. Write the article in its normal HTML template. Put a unique component target where it belongs (for example, `<div class="research-module" id="chart-1">…</div>`). Add working static fallback HTML inside, including a data table for a chart or native disclosure details for cards.
2. Include `research-article.css` and the deferred `research-components.js`. Place the component array in `<script type="application/json" id="article-components">` at the end of the body. Validate the payload against `assets/article-components.schema.json`. When creating that script block programmatically, escape `<` in the serialized JSON as `\u003c` so editors' text cannot close the block.
3. Use `version: 1` and either `type: cards` (title, summary and detail for each entry) or `type: bar` (title, description/source, unit, scale maximum and labeled numbers). Choose the displayed language for labels and numbers in each article version. Require unique IDs and values within the documented chart range. If invalid values are supplied, the runtime keeps the article's fallback.
4. For research plots, identify source, unit and measured population. For illustrated examples, explicitly say the data are simulated.

5. Use an English, lowercase, hyphenated slug for every article in every language. Reuse the same slug across translations; only the locale suffix changes. When renaming a published slug, keep redirects for the old routes and update all links, canonical tags, language alternates, and the sitemap.
