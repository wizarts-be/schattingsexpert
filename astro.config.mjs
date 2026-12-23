import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://schattingsexpert.com',
  trailingSlash: 'always',
  redirects: { '/contact/': '/aanvraag/' },
  devToolbar: { enabled: false },
});
