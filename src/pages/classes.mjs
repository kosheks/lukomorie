import { esc, map, pageHead, ENROLL } from '../lib.mjs';

export const page = 'classes';

export const dict = {
  ru: {
    metaTitle: 'Классы и расписание — Лукоморье',
    metaDesc: 'Программы и недельное расписание занятий «Лукоморья» на 2026–2027 учебный год.',
    crumbLabel: 'Навигационная цепочка', home: 'Главная',
    title: 'Классы и расписание',
    lead: 'Группы формируются по возрасту и году обучения. Учебный год 2026–2027: первый семестр — 15 сентября – 30 января, второй — 8 февраля – 19 июня.',
    progsTitle: 'Программы',
    lblTeacher: 'Педагог', lblLength: 'Урок', lblPrice: 'Стоимость',
    progs: [
      { name: 'Русский язык, литература и театр', ages: '3–18 лет', desc: 'Главная программа «Лукоморья»: 14 лет обучения — от первых букв до серьёзной литературы. Чтение, письмо, речь и сцена; со второго года — ежегодный концерт.', teacher: 'Людмила Старобинец, Люда Аракчеева', len: 'младшие 1 ч 15 мин · старшие 1 ч 30 мин', price: 'от $40 за урок' },
      { name: 'Рисование и лепка', ages: 'Все возрасты', desc: 'Рисунок, живопись и лепка в небольшой группе. Три группы по субботам.', teacher: 'Элина Старобинец', len: '1 ч 15 мин', price: '$40 за урок (семестр)' },
      { name: 'Программа комплексного развития «Егоза»', ages: '2,5–4 года', desc: 'Первое знакомство с «Лукоморьем» для самых маленьких — общий класс по воскресеньям.', teacher: 'Наталья Щукина', len: '1 ч 15 мин', price: 'по запросу' },
      { name: 'Техника Александера', ages: 'Возраст — по запросу', desc: 'Метод осознанного движения, осанки и свободы тела.', teacher: 'Анна Толстая', len: 'по запросу', price: 'по запросу' },
    ],
    schedTitle: 'Расписание занятий', schedLead: 'Нажмите на день недели, чтобы оставить только его занятия.',
    filterLabel: 'Фильтр по дню недели', all: 'Все дни', captionAll: 'Расписание на неделю, 2026–2027', captionDay: 'Занятия: ',
    countOne: 'Показано занятий: {n}', countOther: 'Показано занятий: {n}',
    cDay: 'День', cTime: 'Время', cClass: 'Класс', cGroup: 'Группа', cTeacher: 'Педагог',
    days: { mon: 'Понедельник', tue: 'Вторник', thu: 'Четверг', fri: 'Пятница', sat: 'Суббота', sun: 'Воскресенье' },
    short: { mon: 'Пн', tue: 'Вт', thu: 'Чт', fri: 'Пт', sat: 'Сб', sun: 'Вс' },
    prog: { rlt: 'Русский язык, литература и театр', art: 'Рисование и лепка', egoza: '«Егоза»' },
    group: (r) => (r.p === 'art' ? 'Все возрасты' : r.p === 'egoza' ? '2,5–4 года · общий класс' : r.a + ' лет · ' + r.y + '-й год'),
    teachers: { LS: 'Людмила Старобинец', LA: 'Люда Аракчеева', ES: 'Элина Старобинец', NS: 'Наталья Щукина' },
    parTitle: 'Параллельные группы', parLead: 'Одна и та же программа идёт в двух днях — выбирайте удобный:',
    parallel: ['4-й год: вторник 16:30 или суббота 12:30', '8-й год: вторник 18:00 или суббота 10:45', '1-й год: четверг 16:30 или суббота 12:30', '5-й год: четверг 18:00 или суббота 11:00'],
    zoomTitle: 'Можно онлайн', zoomText: 'Если ребёнок не может прийти, он может подключиться к уроку по Zoom. Предупредите нас не позднее чем за 2 часа до начала занятия.',
    ctaTitle: 'Не знаете, какая группа подойдёт?', ctaText: 'Напишите нам возраст ребёнка и уровень русского — мы подберём класс.', ctaBtn: 'Написать на lukocenter@gmail.com',
  },
  en: {
    metaTitle: 'Classes & schedule — Lukomorie',
    metaDesc: 'Lukomorie programs and the weekly class schedule for the 2026–2027 school year.',
    crumbLabel: 'Breadcrumb', home: 'Home',
    title: 'Classes & schedule',
    lead: 'Groups are organized by age and year of study. 2026–2027 school year: Semester I runs Sep 15 – Jan 30, Semester II Feb 8 – Jun 19.',
    progsTitle: 'Programs',
    lblTeacher: 'Teacher', lblLength: 'Lesson', lblPrice: 'Tuition',
    progs: [
      { name: 'Russian Language, Literature & Theater', ages: 'Ages 3–18', desc: 'Lukomorie’s core program: a 14-year path from first letters to serious literature. Reading, writing, speech and the stage, with an annual concert from year two.', teacher: 'Lyudmila Starobinets, Lyuda Arakcheeva', len: 'younger 75 min · older 90 min', price: 'from $40 per lesson' },
      { name: 'Drawing & Clay Modeling', ages: 'All ages', desc: 'Drawing, painting and clay sculpture in a small group. Three groups on Saturdays.', teacher: 'Elina Starobinets', len: '75 min', price: '$40 per lesson (semester)' },
      { name: '“Egoza” Early Development', ages: 'Ages 2.5–4', desc: 'Our youngest learners’ first taste of Lukomorie — one mixed class on Sundays.', teacher: 'Natalia Shchukina', len: '75 min', price: 'on request' },
      { name: 'Alexander Technique', ages: 'Ages on request', desc: 'A method for mindful movement, posture and ease in the body.', teacher: 'Anna Tolstaya', len: 'on request', price: 'on request' },
    ],
    schedTitle: 'Weekly schedule', schedLead: 'Pick a day to show only that day’s classes.',
    filterLabel: 'Filter by day of the week', all: 'All days', captionAll: 'Weekly schedule, 2026–2027', captionDay: 'Classes on ',
    countOne: 'Showing {n} class', countOther: 'Showing {n} classes',
    cDay: 'Day', cTime: 'Time', cClass: 'Class', cGroup: 'Group', cTeacher: 'Teacher',
    days: { mon: 'Monday', tue: 'Tuesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' },
    short: { mon: 'Mon', tue: 'Tue', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' },
    prog: { rlt: 'Russian Language, Literature & Theater', art: 'Drawing & Clay Modeling', egoza: '“Egoza” Early Development' },
    group: (r) => (r.p === 'art' ? 'All ages' : r.p === 'egoza' ? 'Ages 2.5–4 · mixed class' : 'Ages ' + r.a + ' · Year ' + r.y),
    teachers: { LS: 'Lyudmila Starobinets', LA: 'Lyuda Arakcheeva', ES: 'Elina Starobinets', NS: 'Natalia Shchukina' },
    parTitle: 'Parallel groups', parLead: 'These levels meet on two different days — choose the one that works for you:',
    parallel: ['Year 4: Tuesday 4:30 pm or Saturday 12:30 pm', 'Year 8: Tuesday 6:00 pm or Saturday 10:45 am', 'Year 1: Thursday 4:30 pm or Saturday 12:30 pm', 'Year 5: Thursday 6:00 pm or Saturday 11:00 am'],
    zoomTitle: 'Join online', zoomText: 'If your child can’t come in, they can join the lesson over Zoom. Just let us know at least 2 hours before class.',
    ctaTitle: 'Not sure which group fits?', ctaText: 'Tell us your child’s age and Russian level and we’ll suggest a class.', ctaBtn: 'Email lukocenter@gmail.com',
  },
};

// The weekly schedule: day, start, end, program, ages, year, teacher.
const ROWS = [
  { d: 'mon', s: '16:30', e: '17:45', p: 'rlt', a: '4–6', y: 2, t: 'LS' },
  { d: 'mon', s: '18:00', e: '19:30', p: 'rlt', a: '13–14', y: 11, t: 'LS' },
  { d: 'mon', s: '19:30', e: '21:00', p: 'rlt', a: '14–15', y: 12, t: 'LS' },
  { d: 'tue', s: '16:30', e: '17:45', p: 'rlt', a: '7–8', y: 4, t: 'LS' },
  { d: 'tue', s: '18:00', e: '19:30', p: 'rlt', a: '10–11', y: 8, t: 'LS' },
  { d: 'thu', s: '16:30', e: '17:45', p: 'rlt', a: '9–10', y: 6, t: 'LS' },
  { d: 'thu', s: '16:30', e: '17:45', p: 'rlt', a: '3–5', y: 1, t: 'LA' },
  { d: 'thu', s: '18:00', e: '19:15', p: 'rlt', a: '8–9', y: 5, t: 'LS' },
  { d: 'fri', s: '16:00', e: '17:15', p: 'rlt', a: '6–7', y: 3, t: 'LS' },
  { d: 'fri', s: '17:30', e: '19:30', p: 'rlt', a: '17–18', y: 14, t: 'LS' },
  { d: 'sat', s: '10:45', e: '12:15', p: 'rlt', a: '10–11', y: 8, t: 'LS' },
  { d: 'sat', s: '11:00', e: '12:15', p: 'art', t: 'ES' },
  { d: 'sat', s: '11:00', e: '12:15', p: 'rlt', a: '8–9', y: 5, t: 'LA' },
  { d: 'sat', s: '12:30', e: '13:45', p: 'rlt', a: '3–5', y: 1, t: 'LA' },
  { d: 'sat', s: '12:30', e: '13:45', p: 'art', t: 'ES' },
  { d: 'sat', s: '12:30', e: '13:45', p: 'rlt', a: '7–8', y: 4, t: 'LS' },
  { d: 'sat', s: '14:00', e: '15:15', p: 'art', t: 'ES' },
  { d: 'sun', s: '10:00', e: '11:15', p: 'egoza', t: 'NS' },
];

const fmt = (hm, lang) => {
  if (lang === 'ru') return hm;
  const [hh, mm] = hm.split(':');
  let h = parseInt(hh, 10);
  const ap = h >= 12 ? 'pm' : 'am';
  h = h % 12 || 12;
  return `${h}:${mm} ${ap}`;
};

export function render(t, lang, P) {
  const dayKeys = ['mon', 'tue', 'thu', 'fri', 'sat', 'sun'];
  const n = ROWS.length;
  return `
${pageHead(t, P)}

<section aria-labelledby="progs-title" class="lk-wrap lk-section">
<h2 id="progs-title" class="lk-h2" style="margin-bottom:32px">${esc(t.progsTitle)}</h2>
<ul class="lk-grid lk-grid-500">
${map(t.progs, (p) => `<li class="lk-panel lk-panel-sm lk-stack-sm">
<div class="lk-prog-top">
<h3 class="lk-h3">${esc(p.name)}</h3>
<span class="lk-chip">${esc(p.ages)}</span>
</div>
<p class="lk-muted" style="margin:0;font-size:17px">${esc(p.desc)}</p>
<dl class="lk-kv">
<dt>${esc(t.lblTeacher)}</dt><dd>${esc(p.teacher)}</dd>
<dt>${esc(t.lblLength)}</dt><dd>${esc(p.len)}</dd>
<dt>${esc(t.lblPrice)}</dt><dd>${esc(p.price)}</dd>
</dl>
</li>`)}
</ul>
</section>

<section aria-labelledby="sched-title" id="schedule" class="lk-white-band">
<div class="lk-wrap lk-section">
<div class="lk-section-head" style="margin-bottom:28px">
<div>
<h2 id="sched-title" class="lk-h2">${esc(t.schedTitle)}</h2>
<p class="lk-muted lk-js-only" style="margin:8px 0 0" hidden>${esc(t.schedLead)}</p>
</div>
<div role="group" aria-label="${esc(t.filterLabel)}" class="lk-pills lk-js-only" data-filter="schedule" hidden>
<button type="button" class="lk-pill" aria-pressed="true" data-value="all">${esc(t.all)}</button>
${map(dayKeys, (k) => `<button type="button" class="lk-pill" aria-pressed="false" data-value="${k}" data-name="${esc(t.days[k])}">${esc(t.short[k])}</button>`)}
</div>
</div>
<p role="status" class="lk-small-muted" style="margin:0 0 12px" data-count-one="${esc(t.countOne)}" data-count-other="${esc(t.countOther)}">${esc((n === 1 ? t.countOne : t.countOther).replace('{n}', n))}</p>
<div class="lk-table-box">
<table class="lk-table lk-sched">
<caption data-all="${esc(t.captionAll)}" data-day="${esc(t.captionDay)}">${esc(t.captionAll)}</caption>
<thead>
<tr>
<th scope="col">${esc(t.cDay)}</th>
<th scope="col">${esc(t.cTime)}</th>
<th scope="col">${esc(t.cClass)}</th>
<th scope="col">${esc(t.cGroup)}</th>
<th scope="col">${esc(t.cTeacher)}</th>
</tr>
</thead>
<tbody>
${map(ROWS, (r) => `<tr data-key="${r.d}">
<th scope="row">${esc(t.days[r.d])}</th>
<td class="lk-nowrap lk-num">${fmt(r.s, lang)}–${fmt(r.e, lang)}</td>
<td><span class="lk-tag lk-tag-${r.p}">${esc(t.prog[r.p])}</span></td>
<td>${esc(t.group(r))}</td>
<td>${esc(t.teachers[r.t])}</td>
</tr>`)}
</tbody>
</table>
</div>
<div class="lk-grid lk-grid-340" style="margin-top:32px">
<section aria-labelledby="par-title" class="lk-note">
<h3 id="par-title">${esc(t.parTitle)}</h3>
<p>${esc(t.parLead)}</p>
<ul>
${map(t.parallel, (x) => `<li>${esc(x)}</li>`)}
</ul>
</section>
<section aria-labelledby="zoom-title" class="lk-note lk-note-green">
<h3 id="zoom-title">${esc(t.zoomTitle)}</h3>
<p style="margin:0">${esc(t.zoomText)}</p>
</section>
</div>
</div>
</section>

<section aria-labelledby="cta-title" class="lk-wrap lk-section lk-cta">
<div style="max-width:640px">
<h2 id="cta-title" class="lk-h2-cta">${esc(t.ctaTitle)}</h2>
<p class="lk-muted" style="margin:10px 0 0">${esc(t.ctaText)}</p>
</div>
<a class="lk-btn" href="${ENROLL}">${esc(t.ctaBtn)}</a>
</section>
`;
}
