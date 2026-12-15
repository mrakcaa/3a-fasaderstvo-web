import objekt02 from '../assets/objekt-02-hisa-krem.jpg';
import objekt03 from '../assets/objekt-03-vecstanovanjski.jpg';
import objekt04 from '../assets/objekt-04-hisa-sivi-pas.jpg';
import objekt05 from '../assets/objekt-05-novogradnja.jpg';
import objekt06 from '../assets/objekt-06-hisa-bela.jpg';
import objekt07 from '../assets/objekt-07-napusci.jpg';
import prej08 from '../assets/objekt-08-prej.jpg';
import potem08 from '../assets/objekt-08-potem.jpg';

/*
  Alle Projektfotos stammen vom Inhaber. Die Beschreibungen sagen nur das,
  was auf dem Bild zu sehen ist - keine erfundenen Orte, Flaechen oder Jahre.

  TODO Fahrudin: je Objekt Ort und Umfang der Arbeiten nachliefern, dann
  koennen die Beschreibungen konkreter werden (gut fuer die Suche).
*/
export const projekti = [
  {
    slika: objekt02,
    naslov: 'Enodružinska hiša',
    opis: 'Zaključena fasada v topli krem barvi s temno sivim soklom in obrobami.',
    alt: 'Enodružinska hiša s končano fasado v krem barvi in temno sivim soklom',
  },
  {
    slika: objekt03,
    naslov: 'Večstanovanjski objekt',
    opis: 'Dvobarvna fasada v beli in antracitni kombinaciji, izvedena med gradnjo objekta.',
    alt: 'Večstanovanjski objekt z belo in antracitno fasado, mojstra pri delu',
  },
  {
    slika: objekt05,
    naslov: 'Novogradnja',
    opis: 'Fasada na novogradnji z velikimi steklenimi površinami in temnimi okenskimi okvirji.',
    alt: 'Novogradnja s svetlo fasado in temnimi okenskimi okvirji',
  },
  {
    slika: objekt06,
    naslov: 'Enodružinska hiša',
    opis: 'Svetla fasada z nežno sivim spodnjim pasom in temnim soklom.',
    alt: 'Enodružinska hiša s svetlo fasado in sivim spodnjim pasom',
  },
  {
    slika: objekt04,
    naslov: 'Hiša s sivimi poudarki',
    opis: 'Bela fasada z vodoravnimi sivimi poudarki, ki poudarijo obliko objekta.',
    alt: 'Bela fasada z vodoravnimi sivimi poudarki in temnim soklom',
  },
  {
    slika: objekt07,
    naslov: 'Napušči in obrobe strehe',
    opis: 'Obnovljeni napušči z novimi profili. Streha dobi dokončan videz, fasada pa boljšo zaščito pred dežjem.',
    alt: 'Hiša z obnovljenimi napušči in novimi profili pod streho',
  },
];

// TODO Fahrudin: Ort und Jahr; das Vorher-Bild ist ein Standbild aus einem Video
export const prejPotem = {
  naslov: 'Od surovega zidu do končane fasade',
  besedilo:
    'Isti objekt pred začetkom in po zaključku del. Surov zid smo pripravili, izolirali in zaključili s strukturnim ometom, vključno s soklom in obrobami.',
  prej: {
    slika: prej08,
    alt: 'Hiša v fazi surove gradnje, vidna opečna stena brez fasade',
  },
  potem: {
    slika: potem08,
    alt: 'Ista hiša po izvedbi fasade, v svetlem odtenku s temno sivim soklom',
  },
};
