/*
  Kundenstimmen.

  WICHTIG: Hier kommen ausschliesslich echte Zuschriften rein, woertlich
  oder hoechstens sprachlich geglaettet. Keine erfundenen Stimmen, keine
  "sinngemaess" nacherzaehlten. Eine erfundene Bewertung ist in Slowenien
  unlautere Werbung und fliegt frueher oder spaeter auf.

  Solange die Liste leer ist, erscheint auf der Website kein Abschnitt.

  So wird eine Stimme eingetragen:
  {
    besedilo: 'Ekipa je prišla točno ob dogovorjeni uri in za seboj vse pospravila.',
    ime: 'Marko',          // Vorname reicht, voller Name nur mit Zustimmung
    kraj: 'Kranj',         // Ort des Objekts
    datum: '2026-09-14',   // Datum der Zuschrift, JJJJ-MM-TT
    ocena: 5,              // optional, 1 bis 5; nur eintragen, wenn wirklich
                           // eine Sternebewertung abgegeben wurde
  }

  TODO Fahrudin: zwei bis drei Stimmen von zufriedenen Kunden einholen.
  Vorlage fuer die Anfrage: inhalt/mnenja-prosnja.md
*/
export interface Mnenje {
  besedilo: string;
  ime: string;
  kraj: string;
  datum?: string;
  ocena?: number;
}

export const mnenja: Mnenje[] = [];

/* Review-Schema fuer Google. Liefert nur etwas, wenn echte Stimmen da sind. */
export function shemaMnenj(imePodjetja: string) {
  return mnenja
    .filter((m) => m.ocena)
    .map((m) => ({
      '@context': 'https://schema.org',
      '@type': 'Review',
      itemReviewed: { '@type': 'HomeAndConstructionBusiness', name: imePodjetja },
      author: { '@type': 'Person', name: m.ime },
      reviewRating: { '@type': 'Rating', ratingValue: m.ocena, bestRating: 5 },
      reviewBody: m.besedilo,
      ...(m.datum ? { datePublished: m.datum } : {}),
    }));
}
