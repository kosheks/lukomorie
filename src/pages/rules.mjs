import { esc, map, pageHead } from '../lib.mjs';

export const page = 'rules';

export const dict = {
  ru: {
    metaTitle: 'Правила — Лукоморье',
    metaDesc: 'Правила «Лукоморья»: оплата, пропуски, концерты, каникулы и занятия по Zoom.',
    crumbLabel: 'Навигационная цепочка', home: 'Главная',
    title: 'Правила', lead: 'Всё об оплате, пропусках, концертах и занятиях онлайн — коротко и по делу.',
    keyTitle: 'Главное', ask: 'Остались вопросы?',
    key: ['Предупреждайте об отсутствии минимум за 2 часа до урока.', 'Не учебные дни — только те, что указаны в календаре.', 'Отмена по вине школы или погоды — замена или возврат.', 'К уроку можно подключиться по Zoom.'],
    rulesTitle: 'Все правила', expandAll: 'Развернуть все', collapseAll: 'Свернуть все',
    rules: [
      { title: 'Стоимость занятий', body: ['Русский язык: младшие (1 ч 15 мин) — $40 за урок при оплате за семестр, $45 разово; старшие (1 ч 30 мин) — $50 и $55.', 'Другие предметы — см. таблицу оплаты на странице «О центре».'] },
      { title: 'Дополнительные расходы', body: ['Русский язык: $150 за семестр — призы, копии, материалы, реквизит, костюмы для концертов.', 'Рисование и лепка: $130 за семестр.'] },
      { title: 'Концерты', body: ['Со второго года обучения дети выступают в одном концерте в год; дата объявляется в начале семестра.', 'Две репетиции и концерт: $130 для младших групп и $150 для старших. Оплачиваются независимо от посещения репетиций.'] },
      { title: 'Праздники и каникулы', body: ['Не учебными являются только дни, указанные в календаре. Остальные праздники и школьные каникулы — обычные учебные дни.', 'Даты концертов заранее внесены в календарь, чтобы семьи могли планировать.'] },
      { title: 'Отмена занятий школой', body: ['Если занятие отменяет школа или власти (например, из-за снегопада), в конце семестра предлагается замена или возврат оплаты.'] },
      { title: 'Пропуски занятий', body: ['При разовой оплате предупредите не менее чем за 2 часа до урока — иначе занятие оплачивается.', 'При оплате за семестр пропуски по инициативе семьи не возмещаются, даже с предупреждением.', 'Пропуски во время праздников и каникул не оплачиваются при разовой оплате, если предупредить не менее чем за неделю.', 'О запланированном пропуске сообщите накануне, чтобы мы подготовили домашнее задание.'] },
      { title: 'Домашнее задание', body: ['После пропуска заберите домашнее задание заранее, чтобы ребёнок был готов к следующему уроку.'] },
      { title: 'Занятия по Zoom', body: ['Ученики могут подключаться к урокам по Zoom. Для разового подключения предупредите за 2 часа, чтобы ссылка была активна.'] },
    ],
  },
  en: {
    metaTitle: 'Policies — Lukomorie',
    metaDesc: 'Lukomorie policies: tuition, absences, concerts, holidays and joining on Zoom.',
    crumbLabel: 'Breadcrumb', home: 'Home',
    title: 'Policies', lead: 'Everything about payment, absences, concerts and joining online — short and to the point.',
    keyTitle: 'The essentials', ask: 'Questions?',
    key: ['Let us know about an absence at least 2 hours before class.', 'The only days off are the ones listed in the calendar.', 'Classes canceled by the school or for weather are made up or refunded.', 'Students can join a lesson over Zoom.'],
    rulesTitle: 'All policies', expandAll: 'Expand all', collapseAll: 'Collapse all',
    rules: [
      { title: 'Tuition', body: ['Russian classes: younger (75 min) $40 per lesson paid by semester, $45 per single lesson; older (90 min) $50 and $55.', 'Other subjects — see the tuition table on the About page.'] },
      { title: 'Supply fees', body: ['Russian classes: $150 per semester — prizes, copies, materials, props and concert costumes.', 'Drawing & clay modeling: $130 per semester.'] },
      { title: 'Concerts', body: ['From the second year of Russian study, children perform in one concert a year; the date is announced at the start of the semester.', 'Two rehearsals plus the concert: $130 for younger groups, $150 for older groups — due whether or not the child attends rehearsals.'] },
      { title: 'Holidays & breaks', body: ['Only the days listed in the calendar are days off. Other holidays and public-school vacations are regular class days.', 'Concert dates are set in the calendar in advance so families can plan.'] },
      { title: 'Classes canceled by the school', body: ['If the school or the authorities cancel a class (for example, for snow), we offer a make-up or a refund at the end of the semester.'] },
      { title: 'Absences', body: ['On per-lesson plans, notify us at least 2 hours before class — otherwise the lesson is charged.', 'On semester plans, absences initiated by the family are not refunded, even with notice.', 'Absences during holidays and breaks are not charged on per-lesson plans if you tell us at least a week ahead.', 'For a planned absence, tell us the day before so we can prepare homework.'] },
      { title: 'Homework', body: ['After a missed class, pick up the homework early so your child is ready for the next lesson.'] },
      { title: 'Joining on Zoom', body: ['Students can join lessons over Zoom. For an occasional session, let us know 2 hours ahead so the link is active.'] },
    ],
  },
};

// Every panel is open in the markup so the policies read fine without JavaScript;
// site.js collapses all but the first one.
export function render(t, lang, P) {
  return `
${pageHead(t, P)}

<div class="lk-wrap lk-section lk-rules-layout">
<aside aria-labelledby="key-title" class="lk-keybox">
<h2 id="key-title">${esc(t.keyTitle)}</h2>
<ul>
${map(t.key, (k) => `<li>${esc(k)}</li>`)}
</ul>
<p>${esc(t.ask)} <a href="mailto:lukocenter@gmail.com">lukocenter@gmail.com</a> · <a href="tel:+17814444300">781-444-4300</a></p>
</aside>
<section aria-labelledby="rules-title" class="lk-rules-main">
<div class="lk-rules-head">
<h2 id="rules-title" class="lk-h2-rules">${esc(t.rulesTitle)}</h2>
<button type="button" class="lk-outline-btn lk-js-only" data-accordion-all data-expand="${esc(t.expandAll)}" data-collapse="${esc(t.collapseAll)}" hidden>${esc(t.collapseAll)}</button>
</div>
<div class="lk-accordion" data-accordion>
${map(t.rules, (r, i) => `<div class="lk-acc-item">
<h3><button type="button" class="lk-acc" id="rule-btn-${i}" aria-expanded="true" aria-controls="rule-panel-${i}">
<span>${esc(r.title)}</span>
<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#B83A12" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14"></path><path d="M5 12h14"></path></svg>
</button></h3>
<div id="rule-panel-${i}" role="region" aria-labelledby="rule-btn-${i}" class="lk-acc-panel">
<ul>
${map(r.body, (b) => `<li>${esc(b)}</li>`)}
</ul>
</div>
</div>`)}
</div>
</section>
</div>
`;
}
