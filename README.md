# Лукоморье · Lukomorie

Website for the Lukomorie Children's Center for Science & the Arts
(50 Kearney Road, Needham, MA).

A plain static site in Russian and English. It has no dependencies and needs only Node to build.

## Structure

```
src/
  build.mjs          builds every page into dist/
  lib.mjs            page shell, header, footer, shared helpers
  pages/*.mjs        one file per page: RU/EN text (dict) + markup (render)
  assets/            site.css, site.js, favicon.svg (copied as-is)
design/              the original design files the site was built from
```

The build writes Russian pages to the site root (`index.html`, `classes.html`,
`about.html`, `rules.html`, `news.html`) and English pages to `en/`. The
Русский / English switch in the top bar links between the two versions of a page.

To change any text, edit the `ru` or `en` block at the top of the page's file in
`src/pages/`. The header and footer text lives in `src/lib.mjs`.

## Build and preview

```bash
npm run build
```

```bash
npm run serve
```

`serve` builds the site and serves `dist/` at http://localhost:8000.

## Publishing

`.github/workflows/pages.yml` builds the site and deploys it to GitHub Pages on
every push to `main`. To turn it on, open the repository's **Settings → Pages** and set
**Source** to **GitHub Actions**.

## Interactivity

`assets/site.js` adds the About dropdown, the schedule day filter, the photo/video
filter and the policies accordion. Without JavaScript every page still shows all of
its content: the full schedule, all media and every policy expanded.

## Still to swap in

- The original cat logo (`lukologo1.png`): the wordmark is set in Ruslan Display as a stand-in
- Real photos for the gallery, teachers and director (placeholders are marked with dashed borders)
- Confirm the "Other group classes" price ($30 vs $40: the current site lists both)
