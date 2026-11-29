import { esc, map, pageHead, ENROLL } from '../lib.mjs';

export const page = 'schedule';

export const dict = {
  ru: {
    metaTitle: 'Расписание — Лукоморье',
    metaDesc: 'Недельное расписание занятий «Лукоморья» на 2026–2027 учебный год.',
    title: 'Расписание',
    lead: 'Учебный год 2026–2027: первый семестр — 15 сентября – 30 января, второй — 8 февраля – 19 июня. Нажмите на день недели, чтобы оставить только его занятия.',
    classesLink: 'Описание всех программ',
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
    crumbLabel: 'Навигационная цепочка',
    home: 'Главная',
    schedTitle: 'Занятия по дням недели',
    filterLabel: 'Фильтр по дню недели',
    all: 'Все дни',
    captionAll: 'Расписание на неделю, 2026–2027',
    captionDay: 'Занятия: ',
    countOne: 'Показано занятий: {n}',
    countOther: 'Показано занятий: {n}',
    cDay: 'День',
    cTime: 'Время',
    cClass: 'Класс',
    cGroup: 'Группа',
    cTeacher: 'Педагог',
    days: { mon: 'Понедельник', tue: 'Вторник', thu: 'Четверг', fri: 'Пятница', sat: 'Суббота', sun: 'Воскресенье' },
    short: { mon: 'Пн', tue: 'Вт', thu: 'Чт', fri: 'Пт', sat: 'Сб', sun: 'Вс' },
    prog: { rlt: 'Русский язык, литература и театр', art: 'Рисование и лепка', egoza: '«Егоза»' },
    group: (r) => (r.p === 'art' ? 'Все возрасты' : r.p === 'egoza' ? '2,5–4 года · общий класс' : r.a + ' лет · ' + r.y + '-й год'),
    teachers: { LS: 'Людмила Старобинец', LA: 'Люда Аракчеева', ES: 'Элина Старобинец', NS: 'Наталья Щукина' },
    parTitle: 'Параллельные группы',
    parLead: 'Одна и та же программа идёт в двух днях — выбирайте удобный:',
    parallel: ['4-й год: вторник 16:30 или суббота 12:30', '8-й год: вторник 18:00 или суббота 10:45', '1-й год: четверг 16:30 или суббота 12:30', '5-й год: четверг 18:00 или суббота 11:00'],
    zoomTitle: 'Можно онлайн',
    zoomText: 'Если ребёнок не может прийти, он может подключиться к уроку по Zoom. Предупредите нас не позднее чем за 2 часа до начала занятия.',
    ctaTitle: 'Не знаете, какая группа подойдёт?',
    ctaText: 'Напишите нам возраст ребёнка и уровень русского — мы подберём класс.',
    ctaBtn: 'Написать на lukocenter@gmail.com',
  },
  en: {
    metaTitle: 'Schedule — Lukomorie',
    metaDesc: 'The weekly Lukomorie class schedule for the 2026–2027 school year.',
    title: 'Schedule',
    lead: '2026–2027 school year: Semester I runs Sep 15 – Jan 30, Semester II Feb 8 – Jun 19. Pick a day to show only that day’s classes.',
    classesLink: 'About all our programs',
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
    crumbLabel: 'Breadcrumb',
    home: 'Home',
    schedTitle: 'Classes by day',
    filterLabel: 'Filter by day of the week',
    all: 'All days',
    captionAll: 'Weekly schedule, 2026–2027',
    captionDay: 'Classes on ',
    countOne: 'Showing {n} class',
    countOther: 'Showing {n} classes',
    cDay: 'Day',
    cTime: 'Time',
    cClass: 'Class',
    cGroup: 'Group',
    cTeacher: 'Teacher',
    days: { mon: 'Monday', tue: 'Tuesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' },
    short: { mon: 'Mon', tue: 'Tue', thu: 'Thu', fri: 'Fri', sat: 'Sat', sun: 'Sun' },
    prog: { rlt: 'Russian Language, Literature & Theater', art: 'Drawing & Clay Modeling', egoza: '“Egoza” Early Development' },
    group: (r) => (r.p === 'art' ? 'All ages' : r.p === 'egoza' ? 'Ages 2.5–4 · mixed class' : 'Ages ' + r.a + ' · Year ' + r.y),
    teachers: { LS: 'Lyudmila Starobinets', LA: 'Lyuda Arakcheeva', ES: 'Elina Starobinets', NS: 'Natalia Shchukina' },
    parTitle: 'Parallel groups',
    parLead: 'These levels meet on two different days — choose the one that works for you:',
    parallel: ['Year 4: Tuesday 4:30 pm or Saturday 12:30 pm', 'Year 8: Tuesday 6:00 pm or Saturday 10:45 am', 'Year 1: Thursday 4:30 pm or Saturday 12:30 pm', 'Year 5: Thursday 6:00 pm or Saturday 11:00 am'],
    zoomTitle: 'Join online',
    zoomText: 'If your child can’t come in, they can join the lesson over Zoom. Just let us know at least 2 hours before class.',
    ctaTitle: 'Not sure which group fits?',
    ctaText: 'Tell us your child’s age and Russian level and we’ll suggest a class.',
    ctaBtn: 'Email lukocenter@gmail.com',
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

<section aria-labelledby="sched-title" class="lk-white-band">
<div class="lk-wrap lk-section">
<div class="lk-section-head" style="margin-bottom:28px">
<div>
<h2 id="sched-title" class="lk-h2">${esc(t.schedTitle)}</h2>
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

<section aria-labelledby="cal-title" id="calendar" class="lk-wrap lk-section">
<div class="lk-panel lk-cal-panel">
<h2 id="cal-title" class="lk-h2-sm">${esc(t.calTitle)}</h2>
<dl class="lk-cal">
${map(t.cal, (c) => `<div><dt>${esc(c.k)}</dt><dd>${esc(c.v)}</dd></div>`)}
</dl>
</div>
</section>
`;
}
