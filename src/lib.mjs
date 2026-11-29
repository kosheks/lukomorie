// Shared helpers, page shell, header and footer.

export const esc = (s) =>
  String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export const map = (list, fn) => list.map(fn).join('\n');

export const PAGES = {
  home: 'index.html',
  classes: 'classes.html',
  tuition: 'tuition.html',
  schedule: 'schedule.html',
  about: 'about.html',
  teachers: 'teachers.html',
  rules: 'rules.html',
  news: 'news.html',
};

// Content hashes of the CSS and JS, added to their URLs so browsers fetch the new
// copy after every change instead of a cached old one.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
const ASSET_DIR = new URL('./assets/', import.meta.url);
const VERSIONS = Object.fromEntries(['site.css', 'site.js'].map((f) => [f, createHash('sha256').update(readFileSync(new URL(f, ASSET_DIR))).digest('hex').slice(0, 10)]));

export const ENROLL = 'mailto:lukocenter@gmail.com?subject=Lukomorie%20enrollment%202026-2027';

// Russian pages live at the site root, English pages in /en/.
// Pages in the same language share a folder, so links between them are plain file names.
export function paths(lang, page) {
  return {
    to: (name, hash = '') => PAGES[name] + hash,
    asset: (file) => (lang === 'en' ? '../assets/' : 'assets/') + file + (VERSIONS[file] ? '?v=' + VERSIONS[file] : ''),
    alt: (lang === 'en' ? '../' : 'en/') + PAGES[page],
  };
}

const LOGO = `<svg aria-hidden="true" viewBox="0 0 64 64" width="{s}" height="{s}" fill="none" style="{st}">
<circle cx="32" cy="22" r="17" fill="#2F5D3A"></circle><circle cx="18" cy="27" r="11" fill="#3B7048"></circle><circle cx="46" cy="27" r="11" fill="#3B7048"></circle>
<path d="M29 38h6l2.5 19h-11z" fill="#6B4423"></path>
<path d="M13 32c7 7 31 7 38 0" stroke="#D9A21B" stroke-width="2.5" stroke-dasharray="3 2.5" stroke-linecap="round"></path>
<path d="M8 58h48" stroke="#6B4423" stroke-width="3" stroke-linecap="round"></path>
</svg>`;
export const logo = (size, style = '') => LOGO.replace(/\{s\}/g, size).replace('{st}', style);

const HEADER = {
  ru: { home: 'Лукоморье — на главную', tagline: 'Детский научно-эстетический центр', nav: 'Основное меню', about: 'О центре', aboutCenter: 'О нашем центре', teachers: 'Наши учителя', classes: 'Классы', year: '2026–2027 учебный год', tuition: 'Оплата', schedule: 'Расписание', rules: 'Правила', news: 'Новости', enroll: 'Записаться', menu: 'Меню', langLabel: 'Язык сайта / Site language', skip: 'Перейти к основному содержанию' },
  en: { home: 'Lukomorie — home', tagline: 'Lukomorie · Children’s Center for Science & the Arts', nav: 'Main menu', about: 'About', aboutCenter: 'About the center', teachers: 'Our teachers', classes: 'Classes', year: '2026–2027 school year', tuition: 'Tuition', schedule: 'Schedule', rules: 'Policies', news: 'News', enroll: 'Enroll', menu: 'Menu', langLabel: 'Язык сайта / Site language', skip: 'Skip to main content' },
};

function header(lang, active, P) {
  const t = HEADER[lang];
  const items = [
    { key: 'news', href: P.to('news'), label: t.news },
  ];
  const langLink = (code, label) =>
    code === lang
      ? `<a class="lk-lang" lang="${code}" hreflang="${code}" href="${PAGES[active] || PAGES.home}" aria-current="true">${label}</a>`
      : `<a class="lk-lang" lang="${code}" hreflang="${code}" href="${P.alt}">${label}</a>`;
  return `<a href="#main" class="lk-skip">${esc(t.skip)}</a>
<header class="lk-header">
<div class="lk-topbar">
<div class="lk-wrap lk-topbar-in">
<p class="lk-topbar-contacts">
<span>50 Kearney Road, Needham, MA 02494</span>
<a href="tel:+17814444300">781-444-4300</a>
<a href="mailto:lukocenter@gmail.com">lukocenter@gmail.com</a>
</p>
<nav aria-label="${esc(t.langLabel)}" class="lk-langs">
${langLink('ru', 'Русский')}
${langLink('en', 'English')}
</nav>
</div>
</div>
<div class="lk-wrap lk-header-main">
<a href="${P.to('home')}" aria-label="${esc(t.home)}" class="lk-brand">
<img src="${P.asset('logo.png')}" alt="Лукоморье" width="250" height="54" class="lk-logo">
<span class="lk-tagline">${esc(t.tagline)}</span>
</a>
<button type="button" class="lk-burger" aria-expanded="false" aria-controls="lk-navpanel">
<svg aria-hidden="true" class="lk-icon-open" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"></path></svg>
<svg aria-hidden="true" class="lk-icon-close" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>
<span>${esc(t.menu)}</span>
</button>
<div id="lk-navpanel" class="lk-navpanel">
<nav aria-label="${esc(t.nav)}">
<ul class="lk-menu">
<li class="lk-dropdown">
<button type="button" class="lk-nav" aria-expanded="false" aria-controls="lk-about-menu"${['about', 'teachers', 'rules'].includes(active) ? ' data-current' : ''}>${esc(t.about)}<svg aria-hidden="true" class="lk-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"></path></svg></button>
<ul id="lk-about-menu" class="lk-submenu" hidden>
<li><a href="${P.to('about')}"${active === 'about' ? ' aria-current="page"' : ''}>${esc(t.aboutCenter)}</a></li>
<li><a href="${P.to('teachers')}"${active === 'teachers' ? ' aria-current="page"' : ''}>${esc(t.teachers)}</a></li>
<li><a href="${P.to('rules')}"${active === 'rules' ? ' aria-current="page"' : ''}>${esc(t.rules)}</a></li>
</ul>
</li>
<li><a href="${P.to('classes')}" class="lk-nav"${active === 'classes' ? ' aria-current="page"' : ''}>${esc(t.classes)}</a></li>
<li class="lk-dropdown">
<button type="button" class="lk-nav" aria-expanded="false" aria-controls="lk-year-menu"${['schedule', 'tuition'].includes(active) ? ' data-current' : ''}>${esc(t.year)}<svg aria-hidden="true" class="lk-chev" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"></path></svg></button>
<ul id="lk-year-menu" class="lk-submenu" hidden>
<li><a href="${P.to('schedule')}"${active === 'schedule' ? ' aria-current="page"' : ''}>${esc(t.schedule)}</a></li>
<li><a href="${P.to('tuition')}"${active === 'tuition' ? ' aria-current="page"' : ''}>${esc(t.tuition)}</a></li>
</ul>
</li>
${map(items, (i) => `<li><a href="${i.href}" class="lk-nav"${i.key === active ? ' aria-current="page"' : ''}>${esc(i.label)}</a></li>`)}
</ul>
</nav>
<a href="${ENROLL}" class="lk-enroll">${esc(t.enroll)}</a>
</div>
</div>
</header>`;
}

const FOOTER = {
  ru: { contact: 'Приходите знакомиться', zoom: 'Можно заниматься и онлайн: при необходимости ученик подключается к уроку по Zoom.', theater: '«Театр на крыше»', theaterText: 'Информация о постановках, афиша и заказ билетов.', sections: 'Разделы', legal: 'Детский научно-эстетический центр «Лукоморье»',
    links: [['О центре', 'about'], ['Наши учителя', 'teachers'], ['Правила', 'rules'], ['Классы', 'classes'], ['Расписание', 'schedule'], ['Оплата', 'tuition'], ['Новости', 'news']] },
  en: { contact: 'Come visit', zoom: 'Classes can also be joined online: students can connect to a lesson over Zoom when needed.', theater: 'Theater on the Roof', theaterText: 'Productions, the season poster and ticket orders.', sections: 'Explore', legal: 'Lukomorie Children’s Center for Science & the Arts',
    links: [['About', 'about'], ['Our teachers', 'teachers'], ['Policies', 'rules'], ['Classes', 'classes'], ['Schedule', 'schedule'], ['Tuition', 'tuition'], ['News', 'news']] },
};

function footer(lang, P) {
  const t = FOOTER[lang];
  return `<footer class="lk-footer">
<div class="lk-wrap lk-footer-grid">
<section aria-labelledby="ft-contact">
<h2 id="ft-contact">${esc(t.contact)}</h2>
<address>
<span>50 Kearney Road</span><span>Needham, MA 02494</span>
<a href="tel:+17814444300">781-444-4300</a>
<a href="mailto:lukocenter@gmail.com">lukocenter@gmail.com</a>
</address>
<p class="lk-footer-note">${esc(t.zoom)}</p>
</section>
<section aria-labelledby="ft-theater">
<h2 id="ft-theater">${esc(t.theater)}</h2>
<p>${esc(t.theaterText)}</p>
<a href="http://theaterontheroof.com/" class="lk-tall">theaterontheroof.com <span aria-hidden="true">&#160;↗</span></a>
</section>
<nav aria-labelledby="ft-nav">
<h2 id="ft-nav">${esc(t.sections)}</h2>
<ul class="lk-footer-links">
${map(t.links, ([label, page, hash]) => `<li><a href="${P.to(page, hash)}">${esc(label)}</a></li>`)}
</ul>
</nav>
</div>
<div class="lk-footer-bottom">
<div class="lk-wrap lk-footer-bottom-in">
<p>© 1996–2026 ${esc(t.legal)}</p>
<p lang="ru" class="lk-footer-mark">Лукоморье</p>
</div>
</div>
</footer>`;
}

export function layout({ lang, page, title, description, body }) {
  const P = paths(lang, page);
  const ruHref = lang === 'ru' ? PAGES[page] : '../' + PAGES[page];
  const enHref = lang === 'en' ? PAGES[page] : 'en/' + PAGES[page];
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="alternate" hreflang="ru" href="${ruHref}">
<link rel="alternate" hreflang="en" href="${enHref}">
<script>document.documentElement.classList.add('js')</script>
<link rel="icon" href="${P.asset('favicon.svg')}" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Golos+Text:wght@400;500;600;700&amp;family=Merriweather:wght@400;700&amp;family=Ruslan+Display&amp;display=swap" rel="stylesheet">
<link rel="stylesheet" href="${P.asset('site.css')}">
<script src="${P.asset('site.js')}" defer></script>
</head>
<body>
${header(lang, page, P)}
<main id="main">
${body(P)}
</main>
${footer(lang, P)}
</body>
</html>
`;
}

// Shared hero for inner pages: breadcrumb, title and optional lead.
export function pageHead({ crumbLabel, home, title, lead }, P) {
  return `<section aria-labelledby="page-title" class="lk-pagehead">
<div class="lk-wrap">
<nav aria-label="${esc(crumbLabel)}" class="lk-crumbs"><a href="${P.to('home')}">${esc(home)}</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(title)}</span></nav>
<h1 id="page-title">${esc(title)}</h1>
${lead ? `<p class="lk-lead">${esc(lead)}</p>` : ''}
</div>
</section>`;
}
