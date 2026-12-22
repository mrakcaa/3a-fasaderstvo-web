# Kundenstimmen einsammeln

Für Fahrudin. Ziel: zwei bis drei echte Stimmen, die auf die Website dürfen.

## Wann fragen
Zwei bis sieben Tage nach der Abnahme. Da ist die Freude am größten und
das Haus sieht noch aus wie am ersten Tag. Nach vier Wochen antwortet
kaum noch jemand.

## Wen fragen
Die Kunden, die sich von selbst bedankt haben. Nicht die schwierigen
Baustellen, nicht die, bei denen etwas nachgebessert werden musste.

## Was wir brauchen
- Zwei bis vier Sätze in ihren eigenen Worten
- Vorname (Nachname nur, wenn sie ausdrücklich einverstanden sind)
- Ort des Objekts
- Die Erlaubnis, das auf der Website zu zeigen

Wer nicht schreiben mag: am Telefon fragen, mitschreiben, den Text
zurückschicken und bestätigen lassen. Das ist völlig in Ordnung, solange
die Aussage von ihnen stammt und sie sie freigeben.

---

## Vorlage WhatsApp (slowenisch, zum Kopieren)

> Pozdravljeni, [ime]!
>
> Upam, da ste s fasado zadovoljni. Postavljamo spletno stran in zelo bi
> nam pomagalo, če bi napisali nekaj stavkov o sodelovanju z nami –
> karkoli, kar se vam zdi pomembno. Dovolj sta dva ali trije stavki.
>
> Objavili bi samo vaše ime in kraj, nič drugega. Če vam je ljubše,
> lahko napišemo mi, vi pa samo potrdite.
>
> Hvala in lep pozdrav,
> Fahrudin, 3A fasaderstvo

## Vorlage Google-Bewertung (slowenisch)

> Pozdravljeni, [ime]!
>
> Če ste bili z našim delom zadovoljni, bi nam zelo pomagala vaša ocena
> na Googlu. Traja minuto, novim strankam pa zelo olajša odločitev.
>
> [povezava]
>
> Hvala!
> Fahrudin, 3A fasaderstvo

---

## Wichtig: Google-Unternehmensprofil

Das Profil bei Google fehlt noch und ist kostenlos. Es bringt mehr als
jede Bewertung auf der eigenen Website, weil es direkt in der Suche und
in Google Maps erscheint.

Anlegen unter google.com/business mit: Firmenname, Adresse (sobald sie
vorliegt), Telefon, Arbeitszeiten, Einsatzgebiet, Fotos.
Dieselben Projektfotos können dort hochgeladen werden.

TODO: sobald das Profil steht, Link in den Fußbereich der Website.

---

## Was damit passiert

Die Zitate kommen in src/data/mnenja.ts. Solange dort nichts steht,
erscheint auf der Website kein Abschnitt – es geht also nichts
Halbfertiges online. Mit den Stimmen erscheinen sie auf der Startseite
und auf der Referenzseite.

Kein Review-Schema: Google zeigt keine Sterne für Bewertungen, die ein
Betrieb über sich selbst auf der eigenen Seite zeigt – weder selbst
eingetragen noch per Widget. Die Sterne erscheinen im
Google-Unternehmensprofil. Auf der Website wirken die Stimmen für
Besucher, nicht für die Suche.

Erfundene Stimmen kommen nicht auf die Seite. Das ist in Slowenien
unlautere Werbung, und erfundene Bewertungen fallen fast immer auf.
