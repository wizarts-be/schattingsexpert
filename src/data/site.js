// Contactgegevens, dakvormen en prijzen op één plek.
export const site = {
  naam: 'Schattingsexpert',
  mail: 'info@schattingsexpert.be',
  btw: 'BE 0766.579.221',
  bedrijf: { naam: 'Makelaarshuys BV', adres: 'Coupure 88, 9000 Gent', url: 'https://www.makelaarshuys.be' },
};

// Dakvormen uit de logo-animatie. Elke vorm heeft 6 dakpunten, zodat ze in elkaar kunnen overgaan.
// Coördinaten binnen 152 x 100, hoogte in verhouding tot de breedte. `woning` is exact het dak uit het logo.
export const daken = {
  woning: [[2, 32.6], [43.1, 22.4], [84.2, 12.2], [125.25, 2], [137.6, 17.3], [150, 32.6]],
  duo: [[2, 40], [38, 6], [76, 38], [76, 38], [114, 6], [150, 40]],
  blok: [[2, 30], [28, 4], [60, 4], [92, 4], [124, 4], [150, 30]],
  kantoor: [[2, 38], [68, 38], [68, 6], [96, 6], [122, 6], [150, 6]],
  fabriek: [[2, 40], [51, 10], [51, 34], [101, 10], [101, 34], [150, 10]],
  grond: [[2, 48], [32, 43], [62, 44], [92, 48], [122, 49], [150, 46]],
};

// Voorlopige richtprijzen, incl. 21% btw.
export const schattingen = [
  { id: 'nalatenschap', naam: 'Nalatenschap (VLABEL)', prijs: 595, groep: ['particulier', 'notaris'], dak: 'woning', top: true,
    tekst: 'Verslag voor de aangifte van nalatenschap, volgens de eisen van de Vlaamse Belastingdienst.' },
  { id: 'echtscheiding', naam: 'Echtscheiding', prijs: 495, groep: ['particulier', 'notaris'], dak: 'duo', top: true,
    tekst: 'Eén onderbouwde waarde om het vermogen te verdelen.' },
  { id: 'verdeling', naam: 'Verdeling of onverdeeldheid', prijs: 495, groep: ['notaris', 'particulier'], dak: 'duo',
    tekst: 'Objectieve waarde wanneer mede-eigenaars uit onverdeeldheid treden.' },
  { id: 'schenking', naam: 'Schenking', prijs: 495, groep: ['particulier', 'notaris'], dak: 'woning', top: true,
    tekst: 'Onderbouwde waarde om met uw notaris te bespreken.' },
  { id: 'uitgebreid', naam: 'Uitgebreid verslag', prijs: 450, groep: ['particulier'], dak: 'woning',
    tekst: 'Rapport met plaatsbezoek en vergelijkingspunten.' },
  { id: 'marktwaarde', naam: 'Beknopt advies marktwaarde', prijs: 295, groep: ['particulier'], dak: 'woning',
    tekst: 'Indicatieve waarde met beknopt schriftelijk advies.' },
  { id: 'aankoop-verkoop', naam: 'Aankoop of verkoop', prijs: 295, groep: ['particulier'], dak: 'woning', top: true,
    tekst: 'Prijsadvies voor u een bod doet of verkoopt.' },
  { id: 'appartement', naam: 'Appartement of studio', type: 'Appartement', prijs: 295, groep: ['particulier'], dak: 'blok', top: true,
    tekst: 'Ook als het in een groter gebouw met mede-eigenaars ligt.' },
  { id: 'bouwgrond', naam: 'Bouwgrond', type: 'Bouwgrond', prijs: 395, groep: ['particulier'], dak: 'grond', top: true,
    tekst: 'Waarde van een standaard bouwperceel.' },
  { id: 'renovatie', naam: 'Waarde na renovatie', prijs: 595, groep: ['particulier'], dak: 'woning',
    tekst: 'Huidige en verwachte waarde, op basis van uw plannen.' },
  { id: 'huurwaarde', naam: 'Huurwaarde', prijs: 225, groep: ['particulier'], dak: 'blok',
    tekst: 'Welke huur u kunt vragen.' },
  { id: 'opbrengsteigendom', naam: 'Opbrengsteigendom', prijs: 695, groep: ['zakelijk'], dak: 'blok',
    tekst: 'Analyse van huurinkomsten en rendement.' },
  { id: 'handelspand', naam: 'Handelspand of kantoor', type: 'Handelspand', prijs: 695, groep: ['zakelijk'], dak: 'kantoor', top: true,
    tekst: 'Winkel, horeca, praktijk of kantoorruimte.' },
  { id: 'industrieel', naam: 'Industrieel vastgoed', prijs: 895, groep: ['zakelijk'], dak: 'fabriek',
    tekst: 'Magazijn, werkplaats of bedrijfsgebouw, na controle van het dossier.' },
  { id: 'vennootschap', naam: 'Inbreng in een vennootschap', prijs: 695, groep: ['zakelijk', 'notaris'], dak: 'kantoor',
    tekst: 'Waardering voor uw accountant of notaris.' },
  { id: 'boekhouding', naam: 'Boekhouding en balans', prijs: 595, groep: ['zakelijk'], dak: 'kantoor',
    tekst: 'Waarde van uw pand voor de jaarrekening.' },
  { id: 'portefeuille', naam: 'Meerdere panden', prijs: 0, groep: ['zakelijk'], dak: 'fabriek',
    tekst: 'Offerte volgens aantal en complexiteit.' },
];

export const euro = (n) => (n ? `€\u00a0${n}` : 'Op aanvraag');
