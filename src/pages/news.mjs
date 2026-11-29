import { esc, map, pageHead, ENROLL } from '../lib.mjs';

export const page = 'news';

export const dict = {
  ru: {
    metaTitle: 'Новости и пресса — Лукоморье',
    metaDesc: 'Новости «Лукоморья» и статьи о нас в прессе.',
    crumbLabel: 'Навигационная цепочка', home: 'Главная',
    title: 'Новости и пресса',
    newsTitle: 'Новости',
    news: [
      {
        iso: '2027-01-24', date: '24 января 2027', tag: 'Концерт',
        title: 'Зимний концерт старших групп',
        body: ['Старшие группы выступают на зимнем концерте в воскресенье, 24 января.'],
        list: ['Репетиции: 21, 22 и 23 января (четверг – суббота)', 'Концерт: 24 января (воскресенье)'],
        after: ['Участие в репетициях и концерте для старших групп — $150. Подробности — в правилах.'],
        more: true,
      },
      {
        iso: '2027-05-23', date: '23 мая 2027', tag: 'Концерт',
        title: 'Летний концерт младших групп',
        body: ['Младшие группы выступают на летнем концерте в воскресенье, 23 мая.'],
        list: ['Репетиции: 20, 21 и 22 мая (четверг – суббота)', 'Концерт: 23 мая (воскресенье)'],
        after: ['Участие в репетициях и концерте для младших групп — $130. Подробности — в правилах.'],
        more: true,
      },
      {
        iso: '2026-07-01', date: '1 июля 2026', tag: 'Набор',
        title: 'Спешите записываться на новый учебный год!',
        body: [
          'Детский научно-эстетический центр «Лукоморье» объявляет набор на 2026–2027 учебный год, который начнётся 15 сентября, во все классы:',
        ],
        list: ['Русский язык, литература и театр', 'Рисование и лепка', 'Развивающая программа для малышей «Егоза»'],
        after: [
          'Классы русского языка нулевого уровня (3–5 лет) — по четвергам с 16:30 до 17:45 и по субботам с 12:30 до 13:45 с Людой Аракчеевой.',
          'До 15 сентября каждый ученик получит письмо с днём и временем первого занятия. Пожалуйста, прочитайте наши правила.',
        ],
        cta: 'Записаться',
      },
    ],
    n2Tag: 'Спектакли', rulesLink: 'Правила', n2Title: '«Театр на крыше»', n2Text: 'Информация о постановках, афиша и заказ билетов — на сайте театра.',
    pressTitle: 'О нас пишут', pressLead: 'Статьи о «Лукоморье» в русскоязычной прессе США и России.',
    press: [
      { pub: 'Русская Америка', meta: 'Бостон · июнь 2010', title: 'Русский язык в Америке, или «В гостях у Людмилы»', sum: 'Елена Нева о том, как дети изучают язык, литературу и театр через игру.' },
      { pub: 'Новые известия', meta: 'Москва · август 2009', title: 'Америка глазами «Новых известий»', sum: 'О подходе центра: серьёзная литература вместе с театром, шахматами, математикой и рисованием.' },
      { pub: 'Кругозор', meta: 'журнал · апрель 2009', title: 'Загляните в «Лукоморье»', sum: 'И. Белкин побывал на занятиях и поговорил с директором об атмосфере и педагогах центра.' },
      { pub: 'Русская реклама', meta: '2009', title: 'Это нужно не только мне', sum: 'Д. Кукунов о спектакле по Вампилову и о роли центра в жизни общины.' },
    ],
    letterTitle: 'Письмо Анатолия Смелянского', letterText: 'Среди наших отзывов — письмо президента Школы-студии МХАТ Анатолия Смелянского о работе «Лукоморья».',
  },
  en: {
    metaTitle: 'News & press — Lukomorie',
    metaDesc: 'Lukomorie news and articles about us in the press.',
    crumbLabel: 'Breadcrumb', home: 'Home',
    title: 'News & press',
    newsTitle: 'News',
    news: [
      {
        iso: '2027-01-24', date: 'January 24, 2027', tag: 'Concert',
        title: 'Winter concert, older groups',
        body: ['Our older groups perform at the winter concert on Sunday, January 24.'],
        list: ['Rehearsals: January 21, 22 and 23 (Thursday – Saturday)', 'Concert: January 24 (Sunday)'],
        after: ['The rehearsals and concert fee for older groups is $150. See our policies for details.'],
        more: true,
      },
      {
        iso: '2027-05-23', date: 'May 23, 2027', tag: 'Concert',
        title: 'Summer concert, younger groups',
        body: ['Our younger groups perform at the summer concert on Sunday, May 23.'],
        list: ['Rehearsals: May 20, 21 and 22 (Thursday – Saturday)', 'Concert: May 23 (Sunday)'],
        after: ['The rehearsals and concert fee for younger groups is $130. See our policies for details.'],
        more: true,
      },
      {
        iso: '2026-07-01', date: 'July 1, 2026', tag: 'Enrollment',
        title: 'Sign up for the new school year!',
        body: [
          'The Lukomorie Children’s Center for Science & the Arts is enrolling for the 2026–2027 school year, which starts on September 15, in all classes:',
        ],
        list: ['Russian Language, Literature & Theater', 'Drawing & Clay Modeling', '“Egoza” early development for toddlers'],
        after: [
          'Beginner Russian classes (ages 3–5) meet on Thursdays, 4:30–5:45 pm, and Saturdays, 12:30–1:45 pm, with Lyuda Arakcheeva.',
          'By September 15 every student will receive an email with the day and time of their first class. Please read our policies.',
        ],
        cta: 'Enroll',
      },
    ],
    n2Tag: 'Performances', rulesLink: 'Policies', n2Title: 'Theater on the Roof', n2Text: 'Productions, the season poster and tickets are on the theater’s website.',
    pressTitle: 'In the press', pressLead: 'Articles about Lukomorie in the Russian-language press in the US and Russia (in Russian).',
    press: [
      { pub: 'Русская Америка', meta: 'Russian America · Boston · June 2010', title: 'Русский язык в Америке, или «В гостях у Людмилы»', sum: 'Elena Neva on how children learn language, literature and theater through play.' },
      { pub: 'Новые известия', meta: 'Novye Izvestia · Moscow · August 2009', title: 'Америка глазами «Новых известий»', sum: 'On the center’s approach: serious literature combined with theater, chess, math and drawing.' },
      { pub: 'Кругозор', meta: 'Krugozor magazine · April 2009', title: 'Загляните в «Лукоморье»', sum: 'I. Belkin visits classes and talks with the director about the center’s atmosphere and teachers.' },
      { pub: 'Русская реклама', meta: 'Russkaya Reklama · 2009', title: 'Это нужно не только мне', sum: 'D. Kukunov on the center’s Vampilov production and its role in the community.' },
    ],
    letterTitle: 'A letter from Anatoly Smelyansky', letterText: 'Among our testimonials is a letter about Lukomorie’s work from Anatoly Smelyansky, president of the Moscow Art Theatre School.',
  },
};

export function render(t, lang, P) {
  return `
${pageHead(t, P)}

<section aria-labelledby="news-title" class="lk-wrap lk-section">
<h2 id="news-title" class="lk-h2" style="margin-bottom:32px">${esc(t.newsTitle)}</h2>
<ol class="lk-news-list">
${map(t.news, (n, i) => `<li>
<article aria-labelledby="news-${i}" class="lk-news-item">
<p class="lk-news-meta"><time datetime="${n.iso}">${esc(n.date)}</time><span class="lk-news-tag">${esc(n.tag)}</span></p>
<h3 id="news-${i}" class="lk-news-title">${esc(n.title)}</h3>
${map(n.body, (p) => `<p>${esc(p)}</p>`)}
${n.list ? `<ul class="lk-bullets">${map(n.list, (x) => `<li>${esc(x)}</li>`)}</ul>` : ''}
${map(n.after || [], (p) => `<p>${esc(p)}</p>`)}
${n.cta ? `<div class="lk-actions"><a class="lk-btn" href="${ENROLL}">${esc(n.cta)}</a><a class="lk-more" href="${P.to('rules')}">${esc(t.rulesLink)} →</a></div>` : ''}
${!n.cta && n.more ? `<a class="lk-more" href="${P.to('rules', '#rules-title')}">${esc(t.rulesLink)} →</a>` : ''}
</article>
</li>`)}
</ol>

<aside aria-labelledby="theater-title" class="lk-panel lk-panel-brown lk-stack lk-news-theater">
<p class="lk-tagline-amber">${esc(t.n2Tag)}</p>
<h2 id="theater-title" style="color:#FBF6EC">${esc(t.n2Title)}</h2>
<p style="margin:0;color:#E3D7C4">${esc(t.n2Text)}</p>
<div><a class="lk-btn lk-btn-light" href="http://theaterontheroof.com/">theaterontheroof.com <span aria-hidden="true">↗</span></a></div>
</aside>
</section>

<section aria-labelledby="press-title" id="press" class="lk-white-band"><div class="lk-wrap lk-section">
<h2 id="press-title" class="lk-h2">${esc(t.pressTitle)}</h2>
<p class="lk-muted" style="margin:8px 0 32px">${esc(t.pressLead)}</p>
<ol class="lk-press">
${map(t.press, (p) => `<li>
<article>
<div>
<p lang="ru" class="lk-press-pub">${esc(p.pub)}</p>
<p class="lk-press-meta">${esc(p.meta)}</p>
</div>
<div class="lk-press-body">
<h3 lang="ru">${esc(p.title)}</h3>
<p>${esc(p.sum)}</p>
</div>
</article>
</li>`)}
</ol>
<aside aria-labelledby="letter-title" class="lk-letter">
<h3 id="letter-title">${esc(t.letterTitle)}</h3>
<p>${esc(t.letterText)}</p>
</aside>
</div></section>
`;
}
