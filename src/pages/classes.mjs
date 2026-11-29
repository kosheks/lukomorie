import { esc, map, pageHead, ENROLL } from '../lib.mjs';

export const page = 'classes';

export const dict = {
  ru: {
    metaTitle: 'Классы — Лукоморье',
    metaDesc: 'Программы «Лукоморья»: русский язык, литература и театр, рисование и лепка, «Егоза», техника Александера.',
    crumbLabel: 'Навигационная цепочка', home: 'Главная',
    title: 'Классы',
    lead: 'Небольшие группы по возрасту и году обучения — от малышей 2,5 лет до выпускников.',
    schedLink: 'Расписание занятий', tuitionLink: 'Оплата',
    progsTitle: 'Программы',
    lblTeacher: 'Педагог', lblLength: 'Урок', lblPrice: 'Стоимость',
    progs: [
      { name: 'Русский язык, литература и театр', ages: '3–18 лет', desc: 'Главная программа «Лукоморья»: 14 лет обучения — от первых букв до серьёзной литературы. Чтение, письмо, речь и сцена; со второго года — ежегодный концерт.', teacher: 'Людмила Старобинец, Люда Аракчеева', len: 'младшие 1 ч 15 мин · старшие 1 ч 30 мин', price: 'от $40 за урок' },
      { name: 'Рисование и лепка', ages: 'Все возрасты', desc: 'Рисунок, живопись и лепка в небольшой группе. Три группы по субботам.', teacher: 'Элина Старобинец', len: '1 ч 15 мин', price: '$40 за урок (семестр)' },
      { name: 'Программа комплексного развития «Егоза»', ages: '2,5–4 года', desc: 'Первое знакомство с «Лукоморьем» для самых маленьких — общий класс по воскресеньям.', teacher: 'Наталья Щукина', len: '1 ч 15 мин', price: 'по запросу' },
      { name: 'Техника Александера', ages: 'Возраст — по запросу', desc: 'Метод осознанного движения, осанки и свободы тела.', teacher: 'Анна Толстая', len: 'по запросу', price: 'по запросу' },
    ],
    ctaTitle: 'Не знаете, какая группа подойдёт?', ctaText: 'Напишите нам возраст ребёнка и уровень русского — мы подберём класс.', ctaBtn: 'Написать на lukocenter@gmail.com',
  },
  en: {
    metaTitle: 'Classes — Lukomorie',
    metaDesc: 'Lukomorie programs: Russian language, literature & theater, drawing & clay, “Egoza” and the Alexander Technique.',
    crumbLabel: 'Breadcrumb', home: 'Home',
    title: 'Classes',
    lead: 'Small groups organized by age and year of study — from toddlers of 2.5 to graduating seniors.',
    schedLink: 'See the weekly schedule', tuitionLink: 'Tuition',
    progsTitle: 'Programs',
    lblTeacher: 'Teacher', lblLength: 'Lesson', lblPrice: 'Tuition',
    progs: [
      { name: 'Russian Language, Literature & Theater', ages: 'Ages 3–18', desc: 'Lukomorie’s core program: a 14-year path from first letters to serious literature. Reading, writing, speech and the stage, with an annual concert from year two.', teacher: 'Lyudmila Starobinets, Lyuda Arakcheeva', len: 'younger 75 min · older 90 min', price: 'from $40 per lesson' },
      { name: 'Drawing & Clay Modeling', ages: 'All ages', desc: 'Drawing, painting and clay sculpture in a small group. Three groups on Saturdays.', teacher: 'Elina Starobinets', len: '75 min', price: '$40 per lesson (semester)' },
      { name: '“Egoza” Early Development', ages: 'Ages 2.5–4', desc: 'Our youngest learners’ first taste of Lukomorie — one mixed class on Sundays.', teacher: 'Natalia Shchukina', len: '75 min', price: 'on request' },
      { name: 'Alexander Technique', ages: 'Ages on request', desc: 'A method for mindful movement, posture and ease in the body.', teacher: 'Anna Tolstaya', len: 'on request', price: 'on request' },
    ],
    ctaTitle: 'Not sure which group fits?', ctaText: 'Tell us your child’s age and Russian level and we’ll suggest a class.', ctaBtn: 'Email lukocenter@gmail.com',
  },
};

export function render(t, lang, P) {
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
<div class="lk-actions" style="margin-top:24px;gap:8px 32px">
<a href="${P.to('schedule')}" class="lk-more">${esc(t.schedLink)} →</a>
<a href="${P.to('tuition')}" class="lk-more">${esc(t.tuitionLink)} →</a>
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
