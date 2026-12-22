# Projekt: Website für 3A FASADERSTVO d. o. o. (Fassadenbau, Slowenien)

## Ziel
Einfache, schnelle Website, die Vertrauen schafft und Anfragen bringt
(Anruf, WhatsApp, Kontaktformular). Wichtigste Handlung: kostenlose
Besichtigung und Angebot anfragen („brezplačen ogled objekta in
priprava ponudbe“). Zielgruppe: Hausbesitzer und Bauherren in
ganz Slowenien.

## Sprache und Land
- Die Website ist für den slowenischen Markt. Hauptsprache ist Slowenisch.
- Alle Inhalte auf der Seite auf Slowenisch: Texte, Buttons, Menüs,
  Formulare, Fehlermeldungen, Alt-Texte, Meta-Titel und -Beschreibungen.
- Natürliches, korrektes Slowenisch, keine wörtliche Übersetzung aus dem
  Deutschen. Fachbegriffe aus dem Fassadenbau so verwenden, wie Kunden
  in Slowenien sie suchen.
- HTML: lang="sl".
- Slowenische Formate: Telefon +386 …, Adressformat, Datum TT. MM. JJJJ.
- Domain: .si
- Mit mir (dem Entwickler) kommunizierst du auf Deutsch.
- Zweite Sprache: keine (Stand 24.11.2026, nur Slowenisch)

## Firmendaten
- Name: 3A FASADERSTVO d. o. o.
- Slogan: „Kakovost v vsakem sloju.“
- Inhaber: Fahrudin Coralic
- Adresse: TODO (vom Inhaber nachliefern)
- Telefon/WhatsApp: +386 70 207 771
- E-Mail: info@3a-fasaderstvo.si
- Arbeitszeiten: ponedeljek–petek, 7.00–17.00
- Einsatzgebiet: ganz Slowenien (Sitz/Ausgangspunkt: Škofja Loka)
- Alle Texte, Leistungen und Argumente: siehe inhalt/podatki-podjetja.md

## Technik
- Astro + Tailwind CSS, statische Seite
- Hosting: Netlify, Kontaktformular über Netlify Forms

## Befehle
- Entwicklung: npm run dev
- Build: npm run build (muss ohne Fehler durchlaufen)

## Inhalt
- Texte und Fotos liegen in inhalt/. Nur echte Inhalte verwenden,
  nichts erfinden (keine erfundenen Bewertungen, Projekte oder Zahlen).
  Fehlende Infos als TODO markieren und mir melden.
- Die Texte des Inhabers als Grundlage nehmen, sprachlich glätten,
  Aussagen aber nicht verändern.
- Fotos für das Web optimieren (Astro Image), sinnvolle Alt-Texte.
- Projektfotos: inhalt/fotos/, gepflegt über src/data/projekti.ts.
  Stand 15.12.2026 acht brauchbare Fotos (1600–2000 px), darunter ein
  Vorher-Nachher-Paar (objekt-08: Rohbau → fertige Fassade).
  objekt-01 (das Drohnenfoto, 548x319) ist auf Wunsch des Entwicklers
  weiter das Hintergrundbild im Hero. Es ist hochgerechnet und bei 100 %
  weich – TODO bleibt: Original aus der Drohne nachliefern, dann 1:1
  austauschen, Bildausschnitt stimmt dann weiter.
  Nicht verwendbar: inhalt/fotos/neuporabno/ – siehe LIESMICH.md dort.
  TODO: zu jedem Objekt Ort und Umfang der Arbeiten erfragen; ohne diese
  Angaben bleiben die Bildunterschriften allgemein und bringen wenig SEO.

## SEO
- Eine eigene Seite pro Leistung (siehe Liste in podatki-podjetja.md).
- Landesweit ausrichten („po vsej Sloveniji“), Škofja Loka als Sitz nennen.
  TODO: später eigene Regionsseiten prüfen, landesweite Begriffe sind
  deutlich schwerer zu ranken als lokale.
- Wichtige Suchbegriffe: fasaderstvo Slovenija, fasade Slovenija,
  izdelava fasad, toplotna izolacija fasade, sanacija fasade,
  barvanje fasade, fasade Škofja Loka (Sitz)
- Pro Seite eigener Meta-Titel und eigene Meta-Beschreibung.
- LocalBusiness-Schema (JSON-LD) mit Firmendaten und Arbeitszeiten,
  Sitemap, hreflang falls zweite Sprache.

## Design
- Farben aus dem Logo: dunkles Anthrazit (ca. #2B2E33) und Gold
  (ca. #C9A24A), dazu viel Weiß bzw. helles Grau für Lesbarkeit.
  Gold sparsam für Akzente und Buttons einsetzen.
- Wirkung: hochwertig, seriös, handwerklich. Viel Platz für Projektfotos.
- Logo: inhalt/logo-foto.png (Mockup-Render) und inhalt/logo-karta.png
  (zugeschnitten). TODO: saubere Vektor-/PNG-Version mit transparentem
  Hintergrund fehlt noch.
- Mobil zuerst: Die meisten Besucher kommen vom Handy.
- Telefonnummer auf dem Handy immer gut sichtbar, mit Click-to-call.

## Regeln
- Vor jeder größeren Änderung kurz den Plan nennen.
- Nach jeder Änderung npm run build ausführen und Fehler beheben.
- In kleinen Schritten arbeiten und nach jedem Schritt committen.

## Wettbewerb
- Referenzseite des Mitbewerbers: fasaderstvo-oblak.si (23 Seiten, Unterseite
  je Thema, starker Ratgeber-Bereich, Kundenstimmen, EKO sklad, Preisliste).
- Struktur und Themenauswahl dürfen wir uns dort abschauen, Texte und vor
  allem Zahlen nicht. Seine Preise liegen als interne Notiz in
  inhalt/konkurenca-oblak-cenik.md und gehören nicht auf die Website.
- Offene Fragen an den Inhaber: eigene m2-Preise, Gerüstsatz, Systemgarantie,
  MwSt.-Satz, EKO sklad (Antragshilfe ja/nein), Thermografie, Fensterbänke.

## Freigabe durch den Inhaber (Stand 05.12.2026)
Diese Inhalte stehen auf der Seite, muss Fahrudin aber fachlich bestätigen:
- Fassadenaufbau in sieben Schichten (src/components/Sloji.astro) –
  Reihenfolge und Bezeichnungen passend zum verwendeten System?
- Strukturen und Granulationen (src/components/Videz.astro) – bietet ihr
  zaribano und zaglajeno an? Die Farbfelder sind nur Beispiele und stehen
  ausdrücklich so auf der Seite.
- „Kaj piše v naši ponudbi" (src/pages/index.astro) – enthalten eure
  Angebote wirklich Aufmaß, Leistungsverzeichnis, Einzelpreise und Termin?
- Zitat „Za nas to ni le ime, ampak osebna zaveza." mit Namensnennung
  Fahrudin Coralic – Schreibweise des Nachnamens prüfen (Čoralić?).

## Was der Startseite noch fehlt
- Kundenstimmen: Technik steht (src/data/mnenja.ts, Mnenja.astro,
  Review-Schema). Die Liste ist leer, deshalb erscheint auf der Seite
  noch kein Abschnitt. TODO Fahrudin: zwei bis drei echte Stimmen
  einholen, Vorlagen in inhalt/mnenja-prosnja.md.
- Google-Unternehmensprofil fehlt komplett. Kostenlos, wirkt stärker als
  Bewertungen auf der eigenen Seite. Danach Link in die Fußzeile.
- Teamfoto; solange es fehlt, steht dort das Zitat des Inhabers.
- Eigenes Vorher-Foto vom gelben Haus (Napušči). Das gelieferte Vorher-Bild
  ist ein Apple-Maps-Screenshot und darf nicht veröffentlicht werden.
- Personen auf objekt-03 (zwei Mitarbeiter): deren Einverständnis für die
  Veröffentlichung einholen.
