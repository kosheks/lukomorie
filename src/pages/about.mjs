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
    calTitle: 'Календарь 2026–2027',
    cal: [
      { k: 'I семестр', v: '15 сентября – 30 января' },
      { k: 'Зимние каникулы', v: '31 января – 7 февраля' },
      { k: 'II семестр', v: '8 февраля – 19 июня' },
      { k: 'Нет занятий', v: '26 ноября, 25 и 31 декабря, 1 января' },
      { k: 'Зимний концерт (старшие)', v: '24 января · репетиции 21–23 января' },
      { k: 'Летний концерт (младшие)', v: '23 мая · репетиции 20–22 мая' },
      { k: 'Остальные праздники', v: 'обычные учебные дни' },
    ],
    feeTitle: 'Оплата', feeLead: 'Стоимость одного урока при оплате за семестр или за каждое занятие отдельно.', feeCaption: 'Стоимость занятий',
    fClass: 'Занятие', fSem: 'За семестр', fOne: 'Разово',
    fees: [
      { name: 'Русский язык и литература — младшие', len: '1 ч 15 мин', sem: '$40', one: '$45' },
      { name: 'Русский язык и литература — старшие', len: '1 ч 30 мин', sem: '$50', one: '$55' },
      { name: 'Рисование и лепка', len: '1 ч 15 мин', sem: '$40', one: '$45' },
      { name: 'Другие групповые занятия', len: '1 ч 15 мин', sem: '$30', one: '$35' },
    ],
    extraTitle: 'Дополнительные взносы',
    extras: ['Материалы, русский язык: $150 за семестр (призы, копии, реквизит, костюмы)', 'Материалы, рисование и лепка: $130 за семестр', 'Репетиции и концерт: $130 (младшие) или $150 (старшие)'],
    rulesLink: 'Правила оплаты и пропусков',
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
    calTitle: '2026–2027 calendar',
    cal: [
      { k: 'Semester I', v: 'Sep 15 – Jan 30' },
      { k: 'Winter break', v: 'Jan 31 – Feb 7' },
      { k: 'Semester II', v: 'Feb 8 – Jun 19' },
      { k: 'No classes', v: 'Nov 26, Dec 25, Dec 31, Jan 1' },
      { k: 'Winter concert (older groups)', v: 'Jan 24 · rehearsals Jan 21–23' },
      { k: 'Summer concert (younger groups)', v: 'May 23 · rehearsals May 20–22' },
      { k: 'All other holidays', v: 'regular class days' },
    ],
    feeTitle: 'Tuition', feeLead: 'Price per lesson, paid for the whole semester or lesson by lesson.', feeCaption: 'Tuition per lesson',
    fClass: 'Class', fSem: 'Per semester', fOne: 'Per lesson',
    fees: [
      { name: 'Russian language & literature — younger', len: '75 min', sem: '$40', one: '$45' },
      { name: 'Russian language & literature — older', len: '90 min', sem: '$50', one: '$55' },
      { name: 'Drawing & clay modeling', len: '75 min', sem: '$40', one: '$45' },
      { name: 'Other group classes', len: '75 min', sem: '$30', one: '$35' },
    ],
    extraTitle: 'Additional fees',
    extras: ['Materials, Russian classes: $150 per semester (prizes, copies, props, costumes)', 'Materials, drawing & clay: $130 per semester', 'Rehearsals & concert: $130 (younger) or $150 (older)'],
    rulesLink: 'Payment & absence policies',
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

<div class="lk-wrap lk-section lk-grid lk-grid-440" style="align-items:start">
<section aria-labelledby="cal-title" id="calendar" class="lk-panel">
<h2 id="cal-title" class="lk-h2-sm">${esc(t.calTitle)}</h2>
<dl class="lk-cal">
${map(t.cal, (c) => `<div><dt>${esc(c.k)}</dt><dd>${esc(c.v)}</dd></div>`)}
</dl>
</section>
<section aria-labelledby="fee-title" id="tuition" class="lk-stack">
<h2 id="fee-title" class="lk-h2-sm">${esc(t.feeTitle)}</h2>
<p class="lk-small-muted" style="margin:0">${esc(t.feeLead)}</p>
<div class="lk-table-box lk-table-box-white">
<table class="lk-table lk-fee">
<caption class="lk-visually-hidden">${esc(t.feeCaption)}</caption>
<thead>
<tr>
<th scope="col">${esc(t.fClass)}</th>
<th scope="col">${esc(t.fSem)}</th>
<th scope="col">${esc(t.fOne)}</th>
</tr>
</thead>
<tbody>
${map(t.fees, (f) => `<tr>
<th scope="row">${esc(f.name)}<span>${esc(f.len)}</span></th>
<td class="lk-num" style="font-weight:700">${esc(f.sem)}</td>
<td class="lk-num">${esc(f.one)}</td>
</tr>`)}
</tbody>
</table>
</div>
<h3 class="lk-h3-sm" style="margin-top:8px">${esc(t.extraTitle)}</h3>
<ul class="lk-bullets">
${map(t.extras, (x) => `<li>${esc(x)}</li>`)}
</ul>
<a href="${P.to('rules')}" class="lk-more">${esc(t.rulesLink)} →</a>
</section>
</div>
`;
}
