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

/*
  KEIN Review-Schema fuer eigene Kundenstimmen.

  Google schreibt in der Doku zum Review-Snippet woertlich:

    "If the entity that's being reviewed controls the reviews about itself,
     their pages that use LocalBusiness or any other type of Organization
     structured data are ineligible for star review feature. For example,
     a review about entity A is placed on the website of entity A, either
     directly in their structured data or through an embedded third-party
     widget (for example, Google Business reviews or Facebook reviews
     widget)."

  https://developers.google.com/search/docs/appearance/structured-data/review-snippet

  Stimmen auf der eigenen Seite bringen also keine Sterne in der Suche -
  egal ob selbst eingetragen oder per Widget eingebunden. Markup dafuer
  waere wirkungslos und wuerde nur selbstbedienend aussehen.

  Die Sterne erscheinen im Google-Unternehmensprofil selbst. Dort gehoeren
  die Bewertungen hin; auf der Website wirken sie als Vertrauensbeweis
  fuer Besucher, nicht als SEO-Massnahme.
*/
