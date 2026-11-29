import { esc, map } from '../lib.mjs';

export const page = 'tuition';

export const dict = {
  ru: {
    metaTitle: 'Оплата — Лукоморье',
    metaDesc: 'Стоимость занятий в «Лукоморье» на 2026–2027 учебный год: оплата за семестр или за урок, материалы и концерты.',
    crumbLabel: 'Навигационная цепочка', home: 'Главная', year: '2026–2027 учебный год',
    title: 'Оплата',
    classesLink: 'Все классы', scheduleLink: 'Расписание',
    feeLead: 'Стоимость одного урока при оплате за семестр или за каждое занятие отдельно.', feeCaption: 'Стоимость занятий',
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
    metaTitle: 'Tuition — Lukomorie',
    metaDesc: 'Lukomorie tuition for the 2026–2027 school year: per semester or per lesson, plus materials and concert fees.',
    crumbLabel: 'Breadcrumb', home: 'Home', year: '2026–2027 school year',
    title: 'Tuition',
    classesLink: 'All classes', scheduleLink: 'Schedule',
    feeLead: 'Price per lesson, paid for the whole semester or lesson by lesson.', feeCaption: 'Tuition per lesson',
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
<section aria-labelledby="page-title" class="lk-pagehead">
<div class="lk-wrap">
<nav aria-label="${esc(t.crumbLabel)}" class="lk-crumbs"><a href="${P.to('home')}">${esc(t.home)}</a> <span aria-hidden="true">/</span> <span>${esc(t.year)}</span> <span aria-hidden="true">/</span> <span aria-current="page">${esc(t.title)}</span></nav>
<h1 id="page-title">${esc(t.title)}</h1>
<p class="lk-lead">${esc(t.feeLead)}</p>
</div>
</section>

<section aria-label="${esc(t.feeCaption)}" class="lk-wrap lk-section">
<div class="lk-stack lk-tuition">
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
<h2 class="lk-h3-sm" style="margin-top:24px;font-size:22px;line-height:30px">${esc(t.extraTitle)}</h2>
<ul class="lk-bullets">
${map(t.extras, (x) => `<li>${esc(x)}</li>`)}
</ul>
<div class="lk-actions" style="margin-top:8px;gap:8px 32px">
<a href="${P.to('rules')}" class="lk-more">${esc(t.rulesLink)} →</a>
<a href="${P.to('schedule')}" class="lk-more">${esc(t.scheduleLink)} →</a>
<a href="${P.to('classes')}" class="lk-more">${esc(t.classesLink)} →</a>
</div>
</div>
</section>
`;
}
