# Лукоморье · Lukomorie

Website redesign for the Lukomorie Children's Center for Science & the Arts
(50 Kearney Road, Needham, MA).

## Contents

The `design/` folder holds the redesign as exported from the Claude design canvas
("Lukomorie School — Website Redesign"):

| File | Page |
| --- | --- |
| `Main.dc.html` | Главная · Home |
| `Classes.dc.html` | Классы и расписание · Classes & schedule |
| `About.dc.html` | О центре · About, teachers, tuition |
| `Rules.dc.html` | Правила · Policies |
| `News.dc.html` | Новости, пресса, фото · News, press, media |
| `Header.dc.html` | Shared header component (RU/EN switch, nav) |
| `Footer.dc.html` | Shared footer component |
| `canvas.json` | Canvas layout and design notes |

Every page is bilingual (Russian / English) with a language toggle in the header.

## Format note

These are Design Component (`.dc.html`) files: HTML templates with `{{…}}` holes,
`<sc-for>` / `<sc-if>` blocks, `<dc-import>` for shared components, and a
`class Component extends DCLogic` script holding the copy and state. They load a
`support.js` runtime that the design canvas provides and that is not in this repo,
so opening them directly in a browser does not render the finished page yet.

## Still to swap in (from the design notes)

- The original cat logo (`lukologo1.png`): the wordmark is set in Ruslan Display as a stand-in
- Real photos for the gallery, teachers and director
- Confirm the "Other group classes" price ($30 vs $40: the current site lists both)
