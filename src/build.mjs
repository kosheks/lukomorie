// Builds the static site into dist/: Russian pages at the root, English in dist/en/.
// Usage: node src/build.mjs
import { mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { layout, PAGES } from './lib.mjs';
import * as home from './pages/home.mjs';
import * as classes from './pages/classes.mjs';
import * as schedule from './pages/schedule.mjs';
import * as tuition from './pages/tuition.mjs';
import * as about from './pages/about.mjs';
import * as teachers from './pages/teachers.mjs';
import * as rules from './pages/rules.mjs';
import * as news from './pages/news.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');

await rm(out, { recursive: true, force: true });
await mkdir(join(out, 'en'), { recursive: true });
await cp(join(root, 'src', 'assets'), join(out, 'assets'), { recursive: true });

let count = 0;
for (const mod of [home, classes, tuition, schedule, about, teachers, rules, news]) {
  for (const lang of ['ru', 'en']) {
    const t = mod.dict[lang];
    const html = layout({
      lang,
      page: mod.page,
      title: t.metaTitle,
      description: t.metaDesc,
      body: (P) => mod.render(t, lang, P),
    });
    await writeFile(join(out, lang === 'en' ? 'en' : '', PAGES[mod.page]), html);
    count++;
  }
}
console.log(`Built ${count} pages into dist/`);
