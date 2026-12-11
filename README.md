# Лукоморье · Lukomorie

Website for the Lukomorie Children's Center for Science & the Arts
(50 Kearney Road, Needham, MA).

A plain static site in Russian and English. It has no dependencies and needs only Node to build.

Picking the project up? Start with [`HANDOFF.md`](HANDOFF.md): current state, GitHub settings,
open questions and how changes were checked.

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
`tuition.html`, `schedule.html`, `about.html`, `teachers.html`, `rules.html`, `news.html`) and English pages to `en/`. The
Русский / English switch in the top bar links between the two versions of a page.

To add a news story, add an entry to the `news` list in `src/pages/news.mjs` (both `ru` and
`en`), with its date. Upcoming events go first, soonest first; past announcements follow.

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

## Typography

- Headlines: Merriweather (bold), section headings 34px / 42px. A metric-matched
  "Merriweather Fallback" built on Times New Roman keeps headings the same size while the font loads.
- Body copy: Golos Text, 18px / 30px.
- Logo: `src/assets/logo.png`.

## Interactivity

`assets/site.js` adds the mobile menu (the nav collapses behind a hamburger button below 900px), the About dropdown, the schedule day filter
and the policies accordion. Without JavaScript every page still shows all of
its content: the full schedule and every policy expanded.

## Still to swap in

- A real photo for the home page hero (placeholders are marked with dashed borders)
- A photo of Лена Драйс (the old site had none); a sharper photo of Наталья Щукина would also help
- Confirm the "Other group classes" price ($30 / $35); it is not in the 2026/2027 price sheet

Teacher portraits live in `src/assets/team/` (320×320 JPEGs, cropped from the photos on the old
lukomorieschool.com staff page).
