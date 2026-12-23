export const vragen = [
  ['Moet de Vlaamse Belastingdienst de schatting aanvaarden?', 'Voor een nalatenschap is ze bindend als drie voorwaarden samen vervuld zijn: de schatter is erkend, het verslag is goed gemotiveerd en volgt de wettelijke vormvereisten, en u voegt het bij de aangifte op het moment dat u die indient.'],
  ['Hoeveel tijd heb ik voor de aangifte van nalatenschap?', 'Vier maanden als het overlijden in België plaatsvond. Een schatting aanvragen verlengt die termijn niet. Geef de datum van overlijden daarom mee in uw aanvraag.'],
  ['Is een schatting ook bindend bij een schenking?', 'Nee. De regeling voor bindende schattingen geldt alleen voor nalatenschappen. Bij een schenking gebruikt u het verslag om de waarde met uw notaris te bespreken.'],
  ['Kan de prijs nog veranderen?', 'De prijzen op deze site zijn richtprijzen, incl. 21% btw. Voor bijzondere panden, meerdere percelen of een adres buiten de regio krijgt u eerst een offerte. Alain bevestigt de prijs altijd voor hij begint.'],
  ['Wie krijgt mijn verslag te zien?', 'Alain bezorgt het alleen aan wie de schatting aanvraagt. U beslist daarna wie het krijgt: uw notaris, uw familie of, bij een nalatenschap, de Belastingdienst.'],
];

export const schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: vragen.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
