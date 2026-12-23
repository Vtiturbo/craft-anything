# Golf Tips Checker site

Static site, ten pages. No build step and no server code: open `index.html` through any web server, or upload the folder to any static host.

- `index.html`, `tip-sheet.html`, `tipster-tracker.html`, `results.html`, `vip.html`, `calculator.html`, `contact.html`, `tipster-registration.html`, `privacy-policy.html`, `404.html`
- `css/site.css`: colours, type and layout. The tokens are at the top.
- `js/site.js`: menu, hole tabs, season chart, search and sort, calculator, forms. No libraries. Pages can be read with JavaScript off.

## Before going live

- **Forms.** Three forms (contact, newsletter, tipster registration) have an empty `data-endpoint`. Set it to a URL that accepts a form POST. Until then each form says that nothing was sent.
- **Data.** The tip sheet, tipster tracker, results and prices were copied from the current site, its results spreadsheet and its Patreon page on 23 December 2026. They do not update by themselves.

## Where things came from

| Item | Source |
| --- | --- |
| Photographs in `images/*.webp` | Generated with Canva's image generator for this site. The people are not real. |
| Logo mark, favicon, hole map lines, golf ball buttons, chart | Drawn for this site in SVG and CSS |
| Sofia Sans Extra Condensed, Instrument Sans | SIL Open Font License 1.1, licence files in `fonts/` |
| Text, figures and testimonials | golftipschecker.com and its public results sheet |
