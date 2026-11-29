import { esc, map, logo, ENROLL } from '../lib.mjs';

export const page = 'home';

export const dict = {
  ru: {
    metaTitle: 'Лукоморье — детский научно-эстетический центр в Нидеме',
    metaDesc: 'Русский язык, литература, театр, рисование и лепка для детей 2,5–18 лет в Большом Бостоне. С 1996 года.',
    eyebrow: 'Детский научно-эстетический центр · с 1996 года',
    h1: 'Русский язык, литература и театр для детей',
    lead: 'Уже тридцать лет «Лукоморье» помогает детям из русскоязычных семей Большого Бостона свободно говорить, читать и писать по-русски, полюбить литературу и смело выходить на сцену.',
    cta1: 'Записаться на 2026–2027 год',
    cta2: 'Классы и расписание',
    facts: [{ n: '1996', l: 'год основания' }, { n: '2,5–18', l: 'возраст учеников' }, { n: '14', l: 'лет обучения в программе' }],
    quoteBy: 'А. С. Пушкин, «Руслан и Людмила»',
    newsLabel: 'Объявление',
    newsTitle: 'Идёт запись на 2026–2027 учебный год.',
    newsText: 'Напишите нам — поможем подобрать группу по возрасту и уровню.',
    newsLink: 'Написать нам',
    progTitle: 'Наши программы',
    progLead: 'Занятия в небольших группах по возрасту — от малышей до выпускников.',
    progAll: 'Все классы и расписание',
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
    photoPh: 'Место для фотографии Людмилы Старобинец', photoShort: 'Фото',
    dirEyebrow: 'Основатель и директор',
    dirName: 'Людмила Старобинец',
    dirBio: 'Актриса, чтец и телеведущая, в 1996 году Людмила открыла в Бостоне класс русского языка, литературы и основ артистизма для русскоязычных детей. Из этого класса выросло «Лукоморье», выпустившее уже не одно поколение учеников.',
    dirLink: 'Наши учителя',
    pressTitle: 'О нас пишут',
    press: [{ name: 'Русская Америка', meta: 'Бостон · 2010' }, { name: 'Новые известия', meta: 'Москва · 2009' }, { name: 'Кругозор', meta: 'журнал · 2009' }, { name: 'Русская реклама', meta: '2009' }],
    pressLink: 'Читать статьи',
    thEyebrow: 'Спектакли', thTitle: '«Театр на крыше»',
    thText: 'Информация о постановках, афиша и заказ билетов — на сайте театра.',
    thLink: 'theaterontheroof.com',
    visEyebrow: 'Приходите знакомиться', visTitle: 'Как нас найти',
    visZoom: 'Можно заниматься и онлайн: при необходимости ученик подключается к уроку по Zoom.',
  },
  en: {
    metaTitle: 'Lukomorie — Children’s Center for Science & the Arts, Needham MA',
    metaDesc: 'Russian language, literature, theater, drawing and clay for children ages 2.5–18 in Greater Boston. Since 1996.',
    eyebrow: 'Children’s Center for Science & the Arts · since 1996',
    h1: 'Russian language, literature and theater for children',
    lead: 'For thirty years Lukomorie has helped children from Russian-speaking families across Greater Boston speak, read and write Russian with confidence, fall in love with its literature, and step onto the stage.',
    cta1: 'Enroll for 2026–2027',
    cta2: 'Classes & schedule',
    facts: [{ n: '1996', l: 'founded' }, { n: '2.5–18', l: 'student ages' }, { n: '14', l: 'years of curriculum' }],
    quoteBy: 'Alexander Pushkin, “Ruslan and Ludmila” (original Russian, with translation)',
    newsLabel: 'Announcement',
    newsTitle: 'Enrollment for the 2026–2027 school year is open.',
    newsText: 'Email us and we’ll help you find the right group for your child’s age and level.',
    newsLink: 'Email us',
    progTitle: 'Our programs',
    progLead: 'Small, age-based groups — from toddlers to graduating seniors.',
    progAll: 'All classes & schedule',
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
    photoPh: 'Placeholder for a photo of Lyudmila Starobinets', photoShort: 'Photo',
    dirEyebrow: 'Founder & director',
    dirName: 'Lyudmila Starobinets',
    dirBio: 'An actress, reciter and TV host, Lyudmila opened a class in Russian language, literature and the fundamentals of performance for Russian-speaking children in Boston in 1996. That class grew into Lukomorie, which has since graduated generation after generation of students.',
    dirLink: 'Meet our teachers',
    pressTitle: 'In the press',
    press: [{ name: 'Русская Америка', meta: 'Russian America · Boston · 2010' }, { name: 'Новые известия', meta: 'Novye Izvestia · Moscow · 2009' }, { name: 'Кругозор', meta: 'Krugozor magazine · 2009' }, { name: 'Русская реклама', meta: 'Russkaya Reklama · 2009' }],
    pressLink: 'Read the articles',
    thEyebrow: 'Performances', thTitle: 'Theater on the Roof',
    thText: 'Productions, the season poster and tickets are on the theater’s website.',
    thLink: 'theaterontheroof.com',
    visEyebrow: 'Come visit', visTitle: 'Find us',
    visZoom: 'Classes can also be joined online — students can connect to a lesson over Zoom when needed.',
  },
};

const ICONS = [
  { bg: '#FBE3D6', svg: '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#B83A12" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H2z"></path><path d="M22 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z"></path></svg>' },
  { bg: '#E4EEDD', svg: '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2F5D3A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4-4-7.2-9-7.2z"></path><circle cx="7.5" cy="11" r="1.2"></circle><circle cx="10.5" cy="7" r="1.2"></circle><circle cx="15" cy="7.5" r="1.2"></circle></svg>' },
  { bg: '#FCEBCB', svg: '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#8A5A0B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v3"></path><path d="M5 11c0-2.8 3.1-5 7-5s7 2.2 7 5-3.1 6-7 10c-3.9-4-7-7.2-7-10z"></path><path d="M5 11h14"></path></svg>' },
  { bg: '#E3E9F2', svg: '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#2D4A73" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.5" r="2"></circle><path d="M12 7v7"></path><path d="M8 10l4-1 4 1"></path><path d="M12 14l-3 7"></path><path d="M12 14l3 7"></path></svg>' },
];

export function render(t, lang, P) {
  return `
<section aria-labelledby="hero-title" class="lk-hero">
<svg aria-hidden="true" viewBox="0 0 1440 640" preserveAspectRatio="xMidYMid slice" class="lk-hero-bg">
<circle cx="90" cy="120" r="3" fill="#8FD46A" opacity=".7"></circle>
<circle cx="210" cy="520" r="2.5" fill="#8FD46A" opacity=".55"></circle>
<circle cx="640" cy="80" r="2" fill="#8FD46A" opacity=".5"></circle>
<circle cx="760" cy="580" r="3" fill="#8FD46A" opacity=".6"></circle>
<circle cx="1360" cy="140" r="2.5" fill="#8FD46A" opacity=".6"></circle>
<circle cx="1300" cy="560" r="2" fill="#8FD46A" opacity=".45"></circle>
<circle cx="980" cy="40" r="2" fill="#8FD46A" opacity=".5"></circle>
<path d="M0 600 C 300 560 520 640 820 600 S 1260 560 1440 600 V 640 H 0 Z" fill="#0B1A15"></path>
</svg>
<div class="lk-wrap lk-hero-grid">
<div>
<p class="lk-eyebrow lk-eyebrow-amber">${esc(t.eyebrow)}</p>
<h1 id="hero-title" class="lk-hero-title">${esc(t.h1)}</h1>
<p class="lk-hero-lead">${esc(t.lead)}</p>
<div class="lk-actions">
<a class="lk-btn" href="${ENROLL}">${esc(t.cta1)}</a>
<a class="lk-btn lk-btn-light" href="${P.to('classes')}">${esc(t.cta2)}</a>
</div>
<dl class="lk-facts">
${map(t.facts, (f) => `<div><dt>${esc(f.l)}</dt><dd>${esc(f.n)}</dd></div>`)}
</dl>
</div>
<figure class="lk-poem">
${logo(96, 'display:block;margin-bottom:20px')}
<blockquote lang="ru">У лукоморья дуб зелёный;
Златая цепь на дубе том:
И днём и ночью кот учёный
Всё ходит по цепи кругом…</blockquote>
${lang === 'en' ? `<p lang="en" class="lk-poem-tr">By the curving shore a green oak stands,
a golden chain wound round its trunk,
and day and night a learned cat
walks round and round upon the chain…</p>` : ''}
<figcaption>${esc(t.quoteBy)}</figcaption>
</figure>
</div>
</section>

<section aria-label="${esc(t.newsLabel)}" class="lk-banner">
<div class="lk-wrap lk-banner-in">
<p>
<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#2A1D14" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-7-7 18-2.5-7.5z"></path></svg>
<span><strong>${esc(t.newsTitle)}</strong> ${esc(t.newsText)}</span>
</p>
<a href="${ENROLL}" class="lk-banner-link">${esc(t.newsLink)} →</a>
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

<div class="lk-wrap lk-section lk-grid lk-grid-460">
<section aria-labelledby="dates-title" class="lk-panel">
<h2 id="dates-title" class="lk-h2-sm">${esc(t.datesTitle)}</h2>
<p class="lk-small-muted" style="margin:8px 0 24px">${esc(t.datesLead)}</p>
<ol class="lk-dates">
${map(t.dates, (d) => `<li><time datetime="${d.iso}">${esc(d.d)}</time><span>${esc(d.l)}</span></li>`)}
</ol>
<a href="${P.to('about', '#calendar')}" class="lk-more" style="margin-top:12px">${esc(t.datesAll)} →</a>
</section>
<section aria-labelledby="director-title" class="lk-panel lk-panel-dark lk-director">
<div class="lk-director-head">
<div role="img" aria-label="${esc(t.photoPh)}" class="lk-director-photo">${esc(t.photoShort)}</div>
<div>
<p class="lk-eyebrow lk-eyebrow-amber">${esc(t.dirEyebrow)}</p>
<h2 id="director-title" class="lk-h2-sm" style="color:#FBF6EC;margin-top:6px">${esc(t.dirName)}</h2>
</div>
</div>
<p style="margin:0;color:#D7DDD2">${esc(t.dirBio)}</p>
<a href="${P.to('about', '#teachers')}" class="lk-more" style="color:#F2A93B">${esc(t.dirLink)} →</a>
</section>
</div>

<section aria-labelledby="press-title" class="lk-pressbar">
<div class="lk-wrap lk-pressbar-in">
<h2 id="press-title">${esc(t.pressTitle)}</h2>
<ul>
${map(t.press, (p) => `<li><span lang="ru">${esc(p.name)}</span><span>${esc(p.meta)}</span></li>`)}
</ul>
<a href="${P.to('news', '#press')}" class="lk-more">${esc(t.pressLink)} →</a>
</div>
</section>

<div class="lk-wrap lk-section lk-grid lk-grid-460">
<section aria-labelledby="theater-title" class="lk-panel lk-panel-brown lk-theater">
<svg aria-hidden="true" width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="#4A382B" stroke-width="1.2" class="lk-theater-art"><path d="M3 21l9-16 9 16"></path><path d="M7 21v-5h10v5"></path><path d="M3 8h18"></path></svg>
<p class="lk-eyebrow lk-eyebrow-amber">${esc(t.thEyebrow)}</p>
<h2 id="theater-title" class="lk-h2-md" style="color:#FBF6EC">${esc(t.thTitle)}</h2>
<p style="margin:0;color:#E3D7C4;max-width:30em">${esc(t.thText)}</p>
<div><a class="lk-btn lk-btn-light" href="http://theaterontheroof.com/">${esc(t.thLink)} <span aria-hidden="true">↗</span></a></div>
</section>
<section aria-labelledby="visit-title" class="lk-panel lk-stack">
<p class="lk-eyebrow lk-eyebrow-brick">${esc(t.visEyebrow)}</p>
<h2 id="visit-title" class="lk-h2-md">${esc(t.visTitle)}</h2>
<address class="lk-address">
<span>50 Kearney Road, Needham, MA 02494</span>
<a href="tel:+17814444300">781-444-4300</a>
<a href="mailto:lukocenter@gmail.com">lukocenter@gmail.com</a>
</address>
<p class="lk-small-muted" style="margin:0">${esc(t.visZoom)}</p>
<div><a class="lk-btn" href="${ENROLL}">${esc(t.cta1)}</a></div>
</section>
</div>
`;
}
