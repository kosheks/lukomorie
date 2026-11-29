import { esc, map, pageHead, ENROLL } from '../lib.mjs';

export const page = 'news';

export const dict = {
  ru: {
    metaTitle: 'Новости, фото и пресса — Лукоморье',
    metaDesc: 'Новости «Лукоморья», фото и видео с концертов и занятий, статьи о нас в прессе.',
    crumbLabel: 'Навигационная цепочка', home: 'Главная',
    title: 'Новости, фото и пресса',
    n1Tag: 'Набор', n1Title: 'Спешите записываться на новый учебный год!', n1Text: 'Открыта запись в классы на 2026–2027 учебный год. Напишите нам, чтобы записаться или подобрать группу.', n1Btn: 'Записаться',
    n2Tag: 'Спектакли', n2Title: '«Театр на крыше»', n2Text: 'Информация о постановках, афиша и заказ билетов — на сайте театра.',
    mediaTitle: 'Фото и видео', mediaLead: 'Концерты, спектакли и обычные учебные дни.', mediaFilter: 'Показать',
    tabs: { all: 'Всё', photo: 'Фото', video: 'Видео' },
    media: [
      { k: 'photo', ph: 'Место для фото', cap: 'Зимний концерт', alt: 'Место для фото: зимний концерт' },
      { k: 'video', ph: 'Место для видео', cap: 'Спектакль старшей группы', alt: 'Место для видео: спектакль старшей группы' },
      { k: 'photo', ph: 'Место для фото', cap: 'Урок рисования и лепки', alt: 'Место для фото: урок рисования и лепки' },
      { k: 'photo', ph: 'Место для фото', cap: 'Малыши в «Егозе»', alt: 'Место для фото: занятие «Егоза»' },
      { k: 'video', ph: 'Место для видео', cap: 'Летний концерт младших групп', alt: 'Место для видео: летний концерт' },
      { k: 'photo', ph: 'Место для фото', cap: 'За кулисами', alt: 'Место для фото: за кулисами' },
    ],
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
    metaTitle: 'News, media & press — Lukomorie',
    metaDesc: 'Lukomorie news, photos and videos from concerts and classes, and articles about us in the press.',
    crumbLabel: 'Breadcrumb', home: 'Home',
    title: 'News, media & press',
    n1Tag: 'Enrollment', n1Title: 'Sign up for the new school year!', n1Text: 'Enrollment for 2026–2027 classes is open. Email us to register or to find the right group.', n1Btn: 'Enroll',
    n2Tag: 'Performances', n2Title: 'Theater on the Roof', n2Text: 'Productions, the season poster and tickets are on the theater’s website.',
    mediaTitle: 'Photo & video', mediaLead: 'Concerts, performances and everyday classes.', mediaFilter: 'Show',
    tabs: { all: 'All', photo: 'Photos', video: 'Videos' },
    media: [
      { k: 'photo', ph: 'Photo placeholder', cap: 'Winter concert', alt: 'Photo placeholder: winter concert' },
      { k: 'video', ph: 'Video placeholder', cap: 'Older group performance', alt: 'Video placeholder: older group performance' },
      { k: 'photo', ph: 'Photo placeholder', cap: 'Drawing & clay class', alt: 'Photo placeholder: drawing and clay class' },
      { k: 'photo', ph: 'Photo placeholder', cap: 'Toddlers at “Egoza”', alt: 'Photo placeholder: Egoza class' },
      { k: 'video', ph: 'Video placeholder', cap: 'Summer concert, younger groups', alt: 'Video placeholder: summer concert' },
      { k: 'photo', ph: 'Photo placeholder', cap: 'Backstage', alt: 'Photo placeholder: backstage' },
    ],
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

const VIDEO_ICON = '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8A6E55" stroke-width="1.6" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M10 8l6 4-6 4z"></path></svg>';
const PHOTO_ICON = '<svg aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#8A6E55" stroke-width="1.6" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="M21 16l-5-5-8 8"></path></svg>';

export function render(t, lang, P) {
  return `
${pageHead(t, P)}

<div class="lk-wrap lk-section lk-grid lk-grid-460" style="gap:32px">
<article aria-labelledby="news1" class="lk-panel lk-stack">
<p class="lk-tagline-green">${esc(t.n1Tag)}</p>
<h2 id="news1" class="lk-h2-news">${esc(t.n1Title)}</h2>
<p style="margin:0;color:#3F2F23">${esc(t.n1Text)}</p>
<div><a class="lk-btn" href="${ENROLL}">${esc(t.n1Btn)}</a></div>
</article>
<article aria-labelledby="news2" class="lk-panel lk-panel-brown lk-stack">
<p class="lk-tagline-amber">${esc(t.n2Tag)}</p>
<h2 id="news2" class="lk-h2-news" style="color:#FBF6EC">${esc(t.n2Title)}</h2>
<p style="margin:0;color:#E3D7C4">${esc(t.n2Text)}</p>
<div><a class="lk-btn lk-btn-light" href="http://theaterontheroof.com/">theaterontheroof.com <span aria-hidden="true">↗</span></a></div>
</article>
</div>

<section aria-labelledby="media-title" id="media" class="lk-white-band">
<div class="lk-wrap lk-section">
<div class="lk-section-head" style="margin-bottom:28px">
<div>
<h2 id="media-title" class="lk-h2">${esc(t.mediaTitle)}</h2>
<p class="lk-muted" style="margin:8px 0 0">${esc(t.mediaLead)}</p>
</div>
<div role="group" aria-label="${esc(t.mediaFilter)}" class="lk-pills lk-js-only" data-filter="media" hidden>
${map(['all', 'photo', 'video'], (k) => `<button type="button" class="lk-pill" aria-pressed="${k === 'all'}" data-value="${k}">${esc(t.tabs[k])}</button>`)}
</div>
</div>
<ul class="lk-grid lk-grid-260 lk-media" style="gap:20px">
${map(t.media, (m) => `<li data-key="${m.k}">
<figure>
<div role="img" aria-label="${esc(m.alt)}" class="lk-media-ph">
<span>${m.k === 'video' ? VIDEO_ICON : PHOTO_ICON}<span>${esc(m.ph)}</span></span>
</div>
<figcaption>${esc(m.cap)}</figcaption>
</figure>
</li>`)}
</ul>
</div>
</section>

<section aria-labelledby="press-title" id="press" class="lk-wrap lk-section">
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
</section>
`;
}
