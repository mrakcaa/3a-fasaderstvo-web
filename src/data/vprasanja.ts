// Fachliche Standardangaben zum Fassadenbau, eigenständig formuliert.
// Bewusst ohne harte Zahlen dort, wo sie je nach Hersteller, Objekt oder
// geltender Vorschrift schwanken.
// TODO: Fahrudin muss jede Antwort fachlich freigeben.
export interface Vprasanje {
  v: string;
  o: string[];
}

export const vprasanja: Vprasanje[] = [
  {
    v: 'Kakšna je cena fasade?',
    o: [
      'Cene ni mogoče resno določiti po telefonu. Odvisna je predvsem od vrste in debeline izolacije, stanja podlage, zahtevnosti objekta ter od tega, koliko odra je potrebno postaviti.',
      'Zato objekt najprej brezplačno pregledamo in opravimo izmere, nato pa pripravimo ponudbo z jasnim opisom del in materialov.',
    ],
  },
  {
    v: 'Katera toplotna izolacija je cenovno najugodnejša?',
    o: [
      'Najugodnejši je beli EPS-F, torej klasični fasadni stiropor. Je lahek, enostaven za vgradnjo in se uporablja tako pri novogradnjah kot pri prenovah starejših objektov.',
      'Cenovno najugodnejša izbira pa ni vedno najprimernejša. Pri starejših vlažnih zidovih ali tam, kjer so zahteve glede požarne varnosti strožje, je smiselna druga rešitev.',
    ],
  },
  {
    v: 'Kakšna je razlika med belim EPS, grafitnim EPS in kameno volno?',
    o: [
      'Beli EPS-F je najpogostejša in najugodnejša izbira. Grafitni EPS-F pri enaki debelini izolira bolje, zato z njim dosežete enak učinek pri tanjšem sloju – med vgradnjo pa je bolj občutljiv na direktno sonce, zato ga je treba ustrezno zaščititi.',
      'Kamena volna je negorljiva in zelo paroprepustna, ponuja boljšo zvočno zaščito, je pa težja in dražja. Pogosto je prva izbira pri sanaciji starejših objektov in povsod, kjer so zahteve glede požarne varnosti strožje.',
      'Natančne vrednosti toplotne prevodnosti se razlikujejo med izdelki posameznih proizvajalcev, zato jih preverimo za konkreten sistem, ki ga predlagamo.',
    ],
  },
  {
    v: 'Kakšna je razlika med ploščami in lamelami iz kamene volne?',
    o: [
      'Razlika je v usmerjenosti vlaken. Pri ploščah ležijo vlakna vzporedno s steno, pri lamelah pa prečno, pravokotno na podlago.',
      'Zaradi tega imajo lamele večjo razplastno trdnost, kar na nekaterih podlagah omogoča vgradnjo brez dodatnega mehanskega sidranja. Katero rešitev izbrati, je odvisno od podlage, višine objekta in navodil proizvajalca sistema.',
    ],
  },
  {
    v: 'Do katere temperature je mogoče nanašati zaključni sloj?',
    o: [
      'Večina proizvajalcev predpisuje, da temperatura med nanosom in med sušenjem ne pade pod +5 °C, tudi ponoči. Pri nižjih temperaturah se sloji ne morejo pravilno vezati.',
      'Čas sušenja ni vnaprej določljiv, saj je odvisen od temperature, vlage v zraku, vetra in izbranega materiala. Odsvetujemo izvedbo med dežjem, močnim vetrom ali na direktnem soncu.',
      'Natančne pogoje vedno predpiše proizvajalec izbranega fasadnega sistema in teh se pri izvedbi držimo.',
    ],
  },
  {
    v: 'V čem je razlika med silikatnim, silikonskim in akrilnim zaključnim slojem?',
    o: [
      'Razlikujejo se predvsem po paroprepustnosti in vodoodbojnosti. Silikatni sloji so zelo paroprepustni in primerni za mineralne podlage ter starejše objekte, ki se morajo sušiti navzven.',
      'Akrilni sloji so bolj vodoodbojni in mehansko odporni, a manj paroprepustni. Silikonski sloji so nekje vmes: dobro odbijajo vodo in ostanejo dlje čisti, hkrati pa ohranjajo paroprepustnost.',
    ],
  },
  {
    v: 'Ali je treba izolacijske plošče dodatno mehansko sidrati?',
    o: [
      'Ni vedno. Potreba po dodatnem sidranju je odvisna od višine objekta, debeline in vrste izolacije, nosilnosti podlage ter obremenitve z vetrom.',
      'Odločitev ni stvar občutka – predpiše jo proizvajalec fasadnega sistema glede na konkreten objekt. Na ogledu preverimo podlago in vam povemo, kaj je v vašem primeru potrebno.',
    ],
  },
  {
    v: 'Katero izolacijo uporabiti pri vlažnih stenah starejše hiše?',
    o: [
      'Najprej je treba ugotoviti in odpraviti vzrok vlage. Če tega ne storimo, izolacija težavo samo prekrije in ta se čez nekaj let vrne.',
      'Pri starejših vlažnih zidovih uporabljamo paroprepustne materiale, ki zidu omogočajo, da se suši navzven. Zaprt, neprepusten sistem na vlažni steni je najpogostejši vzrok za kasnejše madeže in plesen.',
    ],
  },
  {
    v: 'Kaj se uporablja na podnožju oziroma coklu?',
    o: [
      'Podnožje je v stiku s terenom in izpostavljeno brizgajoči vodi ter snegu, zato se tam uporabljajo materiali, ki slabo vpijajo vodo – najpogosteje XPS ali namenske cokelske plošče.',
      'Pravilno izveden cokel preprečuje dvig vlage v fasadni sistem, zato mu namenimo posebno pozornost.',
    ],
  },
  {
    v: 'Ali je gradbeni oder vključen v ceno?',
    o: [
      'Oder se obračuna ločeno od cene kvadratnega metra fasade. Njegov obseg je odvisen od višine objekta, terena in dostopa.',
      'V ponudbi je oder vedno naveden posebej, da veste, kaj plačujete.',
    ],
  },
  {
    v: 'Kako dolgo trajajo dela?',
    o: [
      'Trajanje je odvisno od velikosti in zahtevnosti objekta, stanja podlage ter vremena. Realen rok se dogovorimo ob ogledu objekta, ko vidimo dejansko stanje.',
      'Dogovorjene roke začetka in zaključka del dosledno spoštujemo.',
    ],
  },
  {
    v: 'Kaj pa čistoča med deli in po njih?',
    o: [
      'Okolico hiše pred začetkom del skrbno zaščitimo, po zaključku pa gradbišče pospravimo za seboj. Vašo lastnino spoštujemo.',
    ],
  },
];
