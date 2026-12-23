# schattingsexpert.be

Statische site in Astro. Pagina's: home en schattingen met prijzen.

```
npm install
npm run dev      # http://localhost:4321
npm run build    # naar dist/
```

- Prijzen, schattingen, mailadres en dakvormen: `src/data/site.js`
- Kleuren, lettertypes en knoppen: `src/styles/global.css`
- Foto's (Unsplash, voorlopig): `src/assets/foto/`

Voor livegang: `noindex` weghalen in `src/layouts/Basis.astro` het formulier aan een echte verzending koppelen, het btw-nummer invullen in `src/data/site.js` en de voorlopige tekst in `src/pages/privacy.astro` laten nakijken.
