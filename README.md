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

Elke push naar `main` zet de testversie op https://wizarts-be.github.io/schattingsexpert/ (zie `.github/workflows/pages.yml`). Die wordt gebouwd met `BASIS=/schattingsexpert`; voor de echte site laat u dat weg.

Voor livegang: `noindex` weghalen in `src/layouts/Basis.astro`, het formulier aan een echte verzending koppelen, en de voorlopige tekst in `src/pages/privacy.astro` laten nakijken.
