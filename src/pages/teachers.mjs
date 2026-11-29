import { esc, map, pageHead } from '../lib.mjs';

export const page = 'teachers';

export const dict = {
  ru: {
    metaTitle: 'Наши учителя — Лукоморье',
    metaDesc: 'Педагоги и сотрудники детского научно-эстетического центра «Лукоморье».',
    crumbLabel: 'Навигационная цепочка', home: 'Главная',
    title: 'Наши учителя',
    lead: 'Небольшая команда, которая знает каждого ученика по имени.',
    photoPh: 'Место для фото: ',
    staff: [
      { name: 'Людмила Старобинец', role: 'Директор и творческий руководитель · русский язык, литература и театр', ini: 'ЛС', photo: 'team/lyudmila-starobinets.jpg' },
      { name: 'Людмила Аракчеева', role: 'Педагог · русский язык, литература и театр; секретарь', ini: 'ЛА', photo: 'team/lyudmila-arakcheeva.jpg' },
      { name: 'Элина Старобинец', role: 'Педагог · рисование и лепка', ini: 'ЭС', photo: 'team/elina-starobinets.jpg' },
      { name: 'Наталья Щукина', role: 'Педагог · программа «Егоза»', ini: 'НЩ', photo: 'team/natalia-shchukina.jpg' },
      { name: 'Анна Толстая', role: 'Педагог · техника Александера', ini: 'АТ', photo: 'team/anna-tolstaya.jpg' },
      { name: 'Лена Драйс', role: 'Секретарь', ini: 'ЛД' },
    ],
  },
  en: {
    metaTitle: 'Our teachers — Lukomorie',
    metaDesc: 'Teachers and staff of the Lukomorie Children’s Center for Science & the Arts.',
    crumbLabel: 'Breadcrumb', home: 'Home',
    title: 'Our teachers',
    lead: 'A small team that knows every student by name.',
    photoPh: 'Photo placeholder: ',
    staff: [
      { name: 'Lyudmila Starobinets', role: 'Director & artistic leader · Russian language, literature & theater', ini: 'LS', photo: 'team/lyudmila-starobinets.jpg' },
      { name: 'Lyudmila Arakcheeva', role: 'Teacher · Russian language, literature & theater; office', ini: 'LA', photo: 'team/lyudmila-arakcheeva.jpg' },
      { name: 'Elina Starobinets', role: 'Teacher · Drawing & clay modeling', ini: 'ES', photo: 'team/elina-starobinets.jpg' },
      { name: 'Natalia Shchukina', role: 'Teacher · “Egoza” early development', ini: 'NS', photo: 'team/natalia-shchukina.jpg' },
      { name: 'Anna Tolstaya', role: 'Teacher · Alexander Technique', ini: 'AT', photo: 'team/anna-tolstaya.jpg' },
      { name: 'Lena Drays', role: 'Office', ini: 'LD' },
    ],
  },
};

export function render(t, lang, P) {
  return `
${pageHead(t, P)}

<section aria-label="${esc(t.title)}" class="lk-wrap lk-section">
<ul class="lk-grid lk-grid-260">
${map(t.staff, (s) => `<li class="lk-person">
${s.photo
  ? `<img src="${P.asset(s.photo)}" alt="${esc(s.name)}" width="96" height="96" loading="lazy" class="lk-avatar lk-avatar-photo">`
  : `<div role="img" aria-label="${esc(t.photoPh + s.name)}" class="lk-avatar">${esc(s.ini)}</div>`}
<div>
<h2 class="lk-person-name">${esc(s.name)}</h2>
<p>${esc(s.role)}</p>
</div>
</li>`)}
</ul>
</section>
`;
}
