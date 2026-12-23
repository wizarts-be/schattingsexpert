import { defineConfig } from 'astro/config';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// De testversie op GitHub Pages staat in een submap. BASIS=/schattingsexpert zet dan alle interne links goed.
const basis = process.env.BASIS || '';
const submap = {
  name: 'links-in-submap',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (!basis) return;
      const map = fileURLToPath(dir);
      const al = `(?!/|${basis.slice(1)}(?:/|["'\`]))`;
      for (const naam of await readdir(map, { recursive: true })) {
        if (!/\.(html|js|css)$/.test(naam)) continue;
        const pad = join(map, naam);
        const tekst = await readFile(pad, 'utf8');
        const nieuw = tekst
          .replace(new RegExp(`((?:href|src|action)=["']|url\\(["']?|url=)/${al}`, 'g'), `$1${basis}/`)
          .replace(new RegExp('(`)/aanvraag/', 'g'), `$1${basis}/aanvraag/`);
        if (nieuw !== tekst) await writeFile(pad, nieuw);
      }
    },
  },
};

export default defineConfig({
  site: 'https://schattingsexpert.com',
  base: basis || undefined,
  trailingSlash: 'always',
  redirects: { '/contact/': `${basis}/aanvraag/` },
  devToolbar: { enabled: false },
  integrations: [submap],
});
