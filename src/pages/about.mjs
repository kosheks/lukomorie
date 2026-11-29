import { esc, map } from '../lib.mjs';

export const page = 'about';

export const dict = {
  ru: {
    metaTitle: 'О нашем центре — Лукоморье',
    metaDesc: 'История «Лукоморья» и то, чем живёт наш центр.',
    crumbLabel: 'Навигационная цепочка', home: 'Главная',
    teachLinkTitle: 'Наши учителя', teachLinkText: 'Познакомьтесь с командой «Лукоморья» — с фотографиями и предметами.',
    title: 'О нашем центре',
    lead: 'Детский научно-эстетический центр «Лукоморье» — место, где русский язык, литература, математика и театр соединяются в одну живую школу.',
    stats: [{ n: '1996', l: 'год основания' }, { n: '6', l: 'педагогов и сотрудников' }, { n: '4', l: 'программы' }, { n: '2', l: 'концерта в год' }],
    histTitle: 'Наша история',
    hist: [
      'В 1996 году Людмила Старобинец — актриса, чтец и телеведущая — открыла в Бостоне класс русского языка, литературы и основ артистизма для русскоязычных детей. Из этого класса вырос Детский научно-эстетический центр «Лукоморье».',
      'С тех пор центр выпустил не одно поколение учеников. Наши выпускники говорят, читают и пишут по-русски грамотно, хорошо знают русскую литературу, математику и логику — и умеют держаться на сцене.',
    ],
  },
  en: {
    metaTitle: 'About the center — Lukomorie',
    metaDesc: 'Lukomorie’s story and what makes the center special.',
    crumbLabel: 'Breadcrumb', home: 'Home',
    teachLinkTitle: 'Our teachers', teachLinkText: 'Meet the Lukomorie team — with photos and the subjects they teach.',
    title: 'About the center',
    lead: 'Lukomorie Children’s Center for Science & the Arts is where Russian language, literature, math and theater come together in one living school.',
    stats: [{ n: '1996', l: 'founded' }, { n: '6', l: 'teachers & staff' }, { n: '4', l: 'programs' }, { n: '2', l: 'concerts a year' }],
    histTitle: 'Our story',
    hist: [
      'In 1996 Lyudmila Starobinets — an actress, reciter and TV host — opened a class in Russian language, literature and the fundamentals of performance for Russian-speaking children in Boston. That class grew into the Lukomorie Children’s Center for Science & the Arts.',
      'Since then the center has graduated generation after generation of students. Our graduates speak, read and write Russian correctly, know Russian literature, math and logic well — and are at home on a stage.',
    ],
  },
};

export function render(t, lang, P) {
  return `
<section aria-labelledby="page-title" class="lk-hero">
<div class="lk-wrap lk-hero-grid lk-hero-about">
<div>
<nav aria-label="${esc(t.crumbLabel)}" class="lk-crumbs lk-crumbs-dark"><a href="${P.to('home')}">${esc(t.home)}</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(t.title)}</span></nav>
<h1 id="page-title" class="lk-page-title" style="color:#FBF6EC">${esc(t.title)}</h1>
<p class="lk-hero-lead" style="margin:20px 0 0">${esc(t.lead)}</p>
</div>
<div class="lk-stats">
${map(t.stats, (s) => `<div><p class="lk-stat-n">${esc(s.n)}</p><p class="lk-stat-l">${esc(s.l)}</p></div>`)}
</div>
</div>
</section>

<section aria-labelledby="history-title" class="lk-wrap lk-section lk-grid lk-grid-420" style="gap:48px">
<div><h2 id="history-title" class="lk-h2">${esc(t.histTitle)}</h2></div>
<div class="lk-stack" style="gap:18px;color:#3F2F23">
${map(t.hist, (p) => `<p style="margin:0">${esc(p)}</p>`)}
</div>
</section>

<section aria-labelledby="teachers-link-title" class="lk-wrap lk-section lk-teachers-link-wrap">
<a href="${P.to('teachers')}" class="lk-panel lk-teachers-link">
<span>
<span id="teachers-link-title" class="lk-teachers-link-title">${esc(t.teachLinkTitle)}</span>
<span class="lk-teachers-link-text">${esc(t.teachLinkText)}</span>
</span>
<span class="lk-teachers-link-arrow" aria-hidden="true">→</span>
</a>
</section>
`;
}
