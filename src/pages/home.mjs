import { esc, map } from '../lib.mjs';

export const page = 'home';

export const dict = {
  ru: {
    metaTitle: 'Лукоморье — детский научно-эстетический центр в Нидеме',
    metaDesc: 'Русский язык, литература, театр, рисование и лепка для детей 2,5–18 лет в Большом Бостоне. С 1996 года.',
    h1: 'Русский язык, литература и театр для детей',
    lead: 'Уже тридцать лет «Лукоморье» помогает детям из русскоязычных семей Большого Бостона свободно говорить, читать и писать по-русски, полюбить литературу и смело выходить на сцену.',

    cta2: 'Наши классы',
    facts: [{ n: '1996', l: 'год основания' }, { n: '2,5–18', l: 'возраст учеников' }, { n: '14', l: 'лет обучения в программе' }],
    newsLabel: 'Объявление',
    newsTitle: 'Запись на 2026–2027 год завершена.',
    newsText: 'Если ваш ребёнок хочет начать заниматься в следующем году — напишите нам.',
    newsLink: 'Написать нам',
    progTitle: 'Наши программы',
    progLead: 'Занятия в небольших группах по возрасту — от малышей до выпускников.',
    progAll: 'Все классы',
    progs: [
      { h: 'Русский язык, литература и театр', a: '3–18 лет · 14 лет обучения', d: 'Чтение, письмо, грамматика и речь — через литературу, игру и сценическое мастерство. Со второго года — ежегодный концерт.', m: 'Пн–Сб · 1 ч 15 мин или 1 ч 30 мин' },
      { h: 'Рисование и лепка', a: 'Все возрасты', d: 'Рисунок, живопись и лепка в небольшой группе под руководством художника.', m: 'Суббота · Элина Старобинец' },
      { h: '«Егоза»', a: 'Малыши 2,5–4 года', d: 'Программа комплексного развития для самых маленьких: первый шаг в «Лукоморье».', m: 'Воскресенье, 10:00 · Наталья Щукина' },
      { h: 'Техника Александера', a: 'с Анной Толстой', d: 'Метод осознанного движения, осанки и свободы тела.', m: 'Расписание — по запросу' },
    ],
    apTitle: 'Как мы учим',
    apLead: 'Выпускники «Лукоморья» говорят, читают и пишут грамотно, хорошо знают русскую литературу, математику и логику.',
    approach: [
      { n: '01', h: 'Детское сообщество', d: 'Создаём дружный коллектив и бережём индивидуальность каждого ребёнка.' },
      { n: '02', h: 'Мышление и творчество', d: 'Развиваем внимание, память, воображение, фантазию и инициативу.' },
      { n: '03', h: 'Движение и игра', d: 'Ролевые и словесные игры, движение и сцена — язык живёт в действии.' },
      { n: '04', h: 'Опыт и эксперимент', d: 'Практические опыты, через которые знание становится своим.' },
    ],
    datesTitle: 'Ближайшие даты',
    datesLead: 'Учебный год 2026–2027',
    dates: [
      { d: '25 декабря', iso: '2026-12-25', l: 'Занятий нет' },
      { d: '31 дек. – 1 янв.', iso: '2026-12-31', l: 'Занятий нет' },
      { d: '24 января', iso: '2027-01-24', l: 'Зимний концерт старших групп (репетиции 21–23 янв.)' },
      { d: '31 янв. – 7 фев.', iso: '2027-01-31', l: 'Зимние каникулы' },
      { d: '8 февраля', iso: '2027-02-08', l: 'Начало второго семестра' },
      { d: '23 мая', iso: '2027-05-23', l: 'Летний концерт младших групп' },
    ],
    datesAll: 'Полный календарь и оплата',
    dirEyebrow: 'Основатель и директор',
    dirName: 'Людмила Старобинец',
    dirBio: 'Актриса, чтец и телеведущая, в 1996 году Людмила открыла в Бостоне класс русского языка, литературы и основ артистизма для русскоязычных детей. Из этого класса выросло «Лукоморье», выпустившее уже не одно поколение учеников.',
    dirLink: 'Наши учителя',
    pressTitle: 'О нас пишут',
    press: [{ name: 'Русская Америка', meta: 'Бостон · 2010' }, { name: 'Новые известия', meta: 'Москва · 2009' }, { name: 'Кругозор', meta: 'журнал · 2009' }, { name: 'Русская реклама', meta: '2009' }],
    pressLink: 'Читать статьи',
  },
  en: {
    metaTitle: 'Lukomorie — Children’s Center for Science & the Arts, Needham MA',
    metaDesc: 'Russian language, literature, theater, drawing and clay for children ages 2.5–18 in Greater Boston. Since 1996.',
    h1: 'Russian language, literature and theater for children',
    lead: 'For thirty years Lukomorie has helped children from Russian-speaking families across Greater Boston speak, read and write Russian with confidence, fall in love with its literature, and step onto the stage.',

    cta2: 'Our classes',
    facts: [{ n: '1996', l: 'founded' }, { n: '2.5–18', l: 'student ages' }, { n: '14', l: 'years of curriculum' }],
    newsLabel: 'Announcement',
    newsTitle: 'Enrollment for 2026–2027 is closed.',
    newsText: 'If your child would like to start next year, email us.',
    newsLink: 'Email us',
    progTitle: 'Our programs',
    progLead: 'Small, age-based groups — from toddlers to graduating seniors.',
    progAll: 'All classes',
    progs: [
      { h: 'Russian Language, Literature & Theater', a: 'Ages 3–18 · 14-year curriculum', d: 'Reading, writing, grammar and speech — taught through literature, play and stagecraft. An annual concert from the second year on.', m: 'Mon–Sat · 75 or 90 minutes' },
      { h: 'Drawing & Clay Modeling', a: 'All ages', d: 'Drawing, painting and sculpting in clay in a small group led by an artist.', m: 'Saturdays · Elina Starobinets' },
      { h: '“Egoza”', a: 'Toddlers 2.5–4', d: 'A whole-child development program for our youngest — their first step into Lukomorie.', m: 'Sundays, 10:00 am · Natalia Shchukina' },
      { h: 'Alexander Technique', a: 'with Anna Tolstaya', d: 'A method for mindful movement, posture and ease in the body.', m: 'Schedule on request' },
    ],
    apTitle: 'How we teach',
    apLead: 'Lukomorie graduates speak, read and write Russian correctly and know Russian literature, math and logic well.',
    approach: [
      { n: '01', h: 'A children’s community', d: 'We build a close-knit group while nurturing each child’s individuality.' },
      { n: '02', h: 'Thinking & creativity', d: 'We develop attention, memory, imagination, creativity and initiative.' },
      { n: '03', h: 'Movement & play', d: 'Role-play, word games, movement and the stage — language comes alive in action.' },
      { n: '04', h: 'Hands-on discovery', d: 'Practical experiments that make knowledge their own.' },
    ],
    datesTitle: 'Upcoming dates',
    datesLead: '2026–2027 school year',
    dates: [
      { d: 'Dec 25', iso: '2026-12-25', l: 'No classes' },
      { d: 'Dec 31 – Jan 1', iso: '2026-12-31', l: 'No classes' },
      { d: 'Jan 24', iso: '2027-01-24', l: 'Winter concert, older groups (rehearsals Jan 21–23)' },
      { d: 'Jan 31 – Feb 7', iso: '2027-01-31', l: 'Winter break' },
      { d: 'Feb 8', iso: '2027-02-08', l: 'Second semester begins' },
      { d: 'May 23', iso: '2027-05-23', l: 'Summer concert, younger groups' },
    ],
    datesAll: 'Full calendar & tuition',
    dirEyebrow: 'Founder & director',
    dirName: 'Lyudmila Starobinets',
    dirBio: 'An actress, reciter and TV host, Lyudmila opened a class in Russian language, literature and the fundamentals of performance for Russian-speaking children in Boston in 1996. That class grew into Lukomorie, which has since graduated generation after generation of students.',
    dirLink: 'Meet our teachers',
    pressTitle: 'In the press',
    press: [{ name: 'Русская Америка', meta: 'Russian America · Boston · 2010' }, { name: 'Новые известия', meta: 'Novye Izvestia · Moscow · 2009' }, { name: 'Кругозор', meta: 'Krugozor magazine · 2009' }, { name: 'Русская реклама', meta: 'Russkaya Reklama · 2009' }],
    pressLink: 'Read the articles',
  },
};

const ICONS = [
  { bg: '#FBE3D6', svg: '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#B83A12" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z"></path><path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"></path></svg>' },
  { bg: '#E4EEDD', svg: '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2F5D3A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4-4-7.2-9-7.2z"></path><circle cx="7.5" cy="11" r="1.2"></circle><circle cx="10.5" cy="7" r="1.2"></circle><circle cx="15" cy="7.5" r="1.2"></circle></svg>' },
  { bg: '#FCEBCB', svg: '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#8A5A0B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"></path><path d="M5 11c0-2.8 3.1-5 7-5s7 2.2 7 5-3.1 6-7 10c-3.9-4-7-7.2-7-10z"></path><path d="M5 11h14"></path></svg>' },
  { bg: '#E3E9F2', svg: '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2D4A73" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2"></circle><path d="M12 7v7"></path><path d="M8 10l4-1 4 1"></path><path d="M12 14l-3 7"></path><path d="M12 14l3 7"></path></svg>' },
];

// Background oak leaves in the first section: each grows slowly, then fades out, on its own
// timing (see .lk-leaf in site.css). x/y are % of the section, size in px, r = rotation,
// o = peak opacity, d = cycle length in s, delay = negative offset so they start mid-cycle.
const LEAF_PATH = 'M20 4Q31 6 27 13Q36 17 28 24Q38 30 28 36Q36 42 27 47Q28 53 21 53V62H19V53Q12 53 13 47Q4 42 12 36Q2 30 12 24Q4 17 13 13Q9 6 20 4Z';
const LEAVES = [
  { x: 3, y: 12, size: 70, r: -24, o: 0.12, d: 34, delay: -4, c: '#8FD46A' },
  { x: 14, y: 70, size: 34, r: 18, o: 0.10, d: 28, delay: -17, c: '#6FAE52' },
  { x: 27, y: 4, size: 26, r: 40, o: 0.09, d: 31, delay: -9, c: '#8FD46A' },
  { x: 40, y: 82, size: 56, r: -40, o: 0.08, d: 42, delay: -25, c: '#6FAE52' },
  { x: 48, y: 20, size: 22, r: 12, o: 0.07, d: 26, delay: -2, c: '#8FD46A' },
  { x: 55, y: 58, size: 40, r: 64, o: 0.07, d: 38, delay: -30, c: '#8FD46A' },
  { x: 66, y: 6, size: 48, r: -12, o: 0.11, d: 36, delay: -13, c: '#6FAE52' },
  { x: 78, y: 74, size: 84, r: 28, o: 0.10, d: 46, delay: -6, c: '#8FD46A' },
  { x: 88, y: 30, size: 30, r: -52, o: 0.12, d: 29, delay: -21, c: '#6FAE52' },
  { x: 94, y: 4, size: 58, r: 8, o: 0.13, d: 40, delay: -33, c: '#8FD46A' },
  { x: 8, y: 42, size: 20, r: 70, o: 0.08, d: 24, delay: -11, c: '#8FD46A' },
  { x: 70, y: 44, size: 24, r: -30, o: 0.06, d: 33, delay: -19, c: '#6FAE52' },
];
const leaves = () => `<div class="lk-leaves" aria-hidden="true">
${map(LEAVES, (l) => `<svg class="lk-leaf" viewBox="0 0 40 64" width="${l.size}" height="${Math.round(l.size * 1.6)}" style="left:${l.x}%;top:${l.y}%;--r:${l.r}deg;--o:${l.o};animation-duration:${l.d}s;animation-delay:${l.delay}s"><path d="${LEAF_PATH}" fill="${l.c}"></path><path d="M20 9V52" stroke="#10241D" stroke-width="1.2" stroke-linecap="round" opacity=".6"></path></svg>`)}
</div>`;

export function render(t, lang, P) {
  return `
<section aria-labelledby="hero-title" class="lk-hero">
<svg aria-hidden="true" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" class="lk-hero-bg">
<path d="M0 600 C 300 560 520 640 820 600 S 1260 560 1440 600 V 640 H 0 Z" fill="#0B1A15"></path>
</svg>
${leaves()}
<div class="lk-wrap lk-hero-grid lk-hero-home">
<div>
<h1 id="hero-title" class="lk-hero-title">${esc(t.h1)}</h1>
<p class="lk-hero-lead">${esc(t.lead)}</p>
<div class="lk-actions">
<a class="lk-btn" href="${P.to('classes')}">${esc(t.cta2)}</a>
</div>
<dl class="lk-facts">
${map(t.facts, (f) => `<div><dt>${esc(f.l)}</dt><dd>${esc(f.n)}</dd></div>`)}
</dl>
</div>
<section aria-labelledby="director-title" class="lk-director lk-hero-director">
<div class="lk-director-head">
<img src="${P.asset('team/lyudmila-starobinets.jpg')}" alt="${esc(t.dirName)}" width="140" height="140" class="lk-director-photo lk-director-img">
<div>
<p class="lk-eyebrow lk-eyebrow-amber">${esc(t.dirEyebrow)}</p>
<h2 id="director-title" class="lk-h2-sm" style="color:#FBF6EC;margin-top:6px">${esc(t.dirName)}</h2>
</div>
</div>
<p style="margin:0;color:#D7DDD2">${esc(t.dirBio)}</p>
<a href="${P.to('about', '#teachers')}" class="lk-more" style="color:#F2A93B">${esc(t.dirLink)} →</a>
</section>
</div>
</section>

<section aria-label="${esc(t.newsLabel)}" class="lk-banner">
<div class="lk-wrap lk-banner-in">
<p>
<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2A1D14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-7-7 18-2.5-7.5z"></path></svg>
<span><strong>${esc(t.newsTitle)}</strong> ${esc(t.newsText)}</span>
</p>
<a href="mailto:lukocenter@gmail.com?subject=Lukomorie%202027-2028" class="lk-banner-link">${esc(t.newsLink)} →</a>
</div>
</section>

<section aria-labelledby="programs-title" class="lk-wrap lk-section">
<div class="lk-section-head">
<div style="max-width:640px">
<h2 id="programs-title" class="lk-h2">${esc(t.progTitle)}</h2>
<p class="lk-muted" style="margin:14px 0 0">${esc(t.progLead)}</p>
</div>
<a href="${P.to('classes')}" class="lk-more">${esc(t.progAll)} →</a>
</div>
<ul class="lk-grid lk-grid-250">
${map(t.progs, (p, i) => `<li class="lk-card lk-prog">
<span class="lk-prog-icon" style="background:${ICONS[i].bg}">${ICONS[i].svg}</span>
<h3>${esc(p.h)}</h3>
<p class="lk-prog-ages">${esc(p.a)}</p>
<p class="lk-prog-desc">${esc(p.d)}</p>
<p class="lk-prog-meta">${esc(p.m)}</p>
</li>`)}
</ul>
</section>

<section aria-labelledby="approach-title" class="lk-band">
<div class="lk-wrap lk-section">
<h2 id="approach-title" class="lk-h2" style="max-width:720px">${esc(t.apTitle)}</h2>
<p class="lk-muted" style="margin:14px 0 44px;max-width:720px">${esc(t.apLead)}</p>
<ol class="lk-grid lk-grid-240 lk-approach">
${map(t.approach, (a) => `<li>
<span aria-hidden="true" class="lk-approach-n">${esc(a.n)}</span>
<h3>${esc(a.h)}</h3>
<p>${esc(a.d)}</p>
</li>`)}
</ol>
</div>
</section>

<div class="lk-wrap lk-section lk-grid lk-grid-440 lk-dates-press">
<section aria-labelledby="dates-title" class="lk-panel lk-dates-panel">
<h2 id="dates-title" class="lk-h2-sm">${esc(t.datesTitle)}</h2>
<p class="lk-small-muted" style="margin:8px 0 24px">${esc(t.datesLead)}</p>
<ol class="lk-dates">
${map(t.dates, (d) => `<li><time datetime="${d.iso}">${esc(d.d)}</time><span>${esc(d.l)}</span></li>`)}
</ol>
<a href="${P.to('about', '#calendar')}" class="lk-more" style="margin-top:12px">${esc(t.datesAll)} →</a>
</section>
<section aria-labelledby="press-title" class="lk-panel lk-press-panel">
<h2 id="press-title" class="lk-h2-sm">${esc(t.pressTitle)}</h2>
<ul class="lk-press-mini">
${map(t.press, (p) => `<li><span lang="ru">${esc(p.name)}</span><span>${esc(p.meta)}</span></li>`)}
</ul>
<a href="${P.to('news', '#press')}" class="lk-more" style="margin-top:12px">${esc(t.pressLink)} →</a>
</section>
</div>
`;
}
