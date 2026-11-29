import { esc, map } from '../lib.mjs';

export const page = 'about';

export const dict = {
  ru: {
    metaTitle: 'О нашем центре — Лукоморье',
    metaDesc: 'История «Лукоморья», наши учителя, календарь 2026–2027 и стоимость занятий.',
    crumbLabel: 'Навигационная цепочка', home: 'Главная',
    title: 'О нашем центре',
    lead: 'Детский научно-эстетический центр «Лукоморье» — место, где русский язык, литература, математика и театр соединяются в одну живую школу.',
    stats: [{ n: '1996', l: 'год основания' }, { n: '6', l: 'педагогов и сотрудников' }, { n: '4', l: 'программы' }, { n: '2', l: 'концерта в год' }],
    histTitle: 'Наша история',
    hist: [
      'В 1996 году Людмила Старобинец — актриса, чтец и телеведущая — открыла в Бостоне класс русского языка, литературы и основ артистизма для русскоязычных детей. Из этого класса вырос Детский научно-эстетический центр «Лукоморье».',
      'С тех пор центр выпустил не одно поколение учеников. Наши выпускники говорят, читают и пишут по-русски грамотно, хорошо знают русскую литературу, математику и логику — и умеют держаться на сцене.',
    ],
    teachTitle: 'Наши учителя', teachLead: 'Небольшая команда, которая знает каждого ученика по имени.',
    photoPh: 'Место для фото: ',
    staff: [
      { name: 'Людмила Старобинец', role: 'Директор и творческий руководитель · русский язык, литература и театр', ini: 'ЛС', photo: 'team/lyudmila-starobinets.jpg' },
      { name: 'Людмила Аракчеева', role: 'Педагог · русский язык, литература и театр; секретарь', ini: 'ЛА', photo: 'team/lyudmila-arakcheeva.jpg' },
      { name: 'Элина Старобинец', role: 'Педагог · рисование и лепка', ini: 'ЭС', photo: 'team/elina-starobinets.jpg' },
      { name: 'Наталья Щукина', role: 'Педагог · программа «Егоза»', ini: 'НЩ', photo: 'team/natalia-shchukina.jpg' },
      { name: 'Анна Толстая', role: 'Педагог · техника Александера', ini: 'АТ', photo: 'team/anna-tolstaya.jpg' },
      { name: 'Лена Драйс', role: 'Секретарь', ini: 'ЛД' },
    ],
  },
  en: {
    metaTitle: 'About the center — Lukomorie',
    metaDesc: 'Lukomorie’s story, our teachers, the 2026–2027 calendar and tuition.',
    crumbLabel: 'Breadcrumb', home: 'Home',
    title: 'About the center',
    lead: 'Lukomorie Children’s Center for Science & the Arts is where Russian language, literature, math and theater come together in one living school.',
    stats: [{ n: '1996', l: 'founded' }, { n: '6', l: 'teachers & staff' }, { n: '4', l: 'programs' }, { n: '2', l: 'concerts a year' }],
    histTitle: 'Our story',
    hist: [
      'In 1996 Lyudmila Starobinets — an actress, reciter and TV host — opened a class in Russian language, literature and the fundamentals of performance for Russian-speaking children in Boston. That class grew into the Lukomorie Children’s Center for Science & the Arts.',
      'Since then the center has graduated generation after generation of students. Our graduates speak, read and write Russian correctly, know Russian literature, math and logic well — and are at home on a stage.',
    ],
    teachTitle: 'Our teachers', teachLead: 'A small team that knows every student by name.',
    photoPh: 'Photo placeholder: ',
    staff: [
      { name: 'Lyudmila Starobinets', role: 'Director & artistic leader · Russian language, literature & theater', ini: 'LS', photo: 'team/lyudmila-starobinets.jpg' },
      { name: 'Lyudmila Arakcheeva', role: 'Teacher · Russian language, literature & theater; office', ini: 'LA', photo: 'team/lyudmila-arakcheeva.jpg' },
      { name: 'Elina Starobinets', role: 'Teacher · Drawing & clay modeling', ini: 'ES', photo: 'team/elina-starobinets.jpg' },
      { name: 'Natalia Shchukina', role: 'Teacher · “Egoza” early development', ini: 'NS', photo: 'team/natalia-shchukina.jpg' },
      { name: 'Anna Tolstaya', role: 'Teacher · Alexander Technique', ini: 'AT', photo: 'team/anna-tolstaya.jpg' },
      { name: 'Lena Drays', role: 'Office', ini: 'LD' },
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

<section aria-labelledby="teachers-title" id="teachers" class="lk-band lk-band-bordered">
<div class="lk-wrap lk-section">
<h2 id="teachers-title" class="lk-h2">${esc(t.teachTitle)}</h2>
<p class="lk-muted" style="margin:10px 0 36px">${esc(t.teachLead)}</p>
<ul class="lk-grid lk-grid-260">
${map(t.staff, (s) => `<li class="lk-person">
${s.photo
  ? `<img src="${P.asset(s.photo)}" alt="${esc(s.name)}" width="96" height="96" loading="lazy" class="lk-avatar lk-avatar-photo">`
  : `<div role="img" aria-label="${esc(t.photoPh + s.name)}" class="lk-avatar">${esc(s.ini)}</div>`}
<div>
<h3>${esc(s.name)}</h3>
<p>${esc(s.role)}</p>
</div>
</li>`)}
</ul>
</div>
</section>
`;
}
