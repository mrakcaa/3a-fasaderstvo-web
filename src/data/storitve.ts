// Fachtexte: fachlich uebliche Standardangaben zum Fassadenbau.
// TODO: Fahrudin muss jeden Text fachlich freigeben, bevor er online geht.
export interface Razdelek {
  naslov: string;
  odstavki?: string[];
  seznam?: string[];
}

export interface Storitev {
  slug: string;
  kratko: string;
  kratekOpis: string;
  h1: string;
  metaNaslov: string;
  metaOpis: string;
  uvod: string;
  razdelki: Razdelek[];
}

export const storitve: Storitev[] = [
  {
    slug: 'izdelava-fasad',
    kratko: 'Izdelava novih fasad',
    kratekOpis: 'Celovita izvedba fasade na novogradnji, od priprave podlage do zaključnega sloja.',
    h1: 'Izdelava novih fasad',
    metaNaslov: 'Izdelava fasad po vsej Sloveniji | 3A FASADERSTVO',
    metaOpis:
      'Izdelava novih fasad na novogradnjah po vsej Sloveniji. Celovita izvedba od priprave podlage do zaključnega sloja. Brezplačen ogled objekta in ponudba.',
    uvod:
      'Fasada ni le zunanji videz hiše. Je zaščitni ovoj, ki objekt varuje pred dežjem, mrazom in vročino ter zadržuje toploto v notranjosti. Prav zato je pomembno, kako je izvedena – vsak sloj mora biti narejen pravilno in v pravem vrstnem redu.',
    razdelki: [
      {
        naslov: 'Kaj zajema izdelava fasade',
        odstavki: [
          'Sodobna kontaktna fasada je sestavljena iz več slojev, ki delujejo kot celota. Če je en sloj izveden slabo, se to prej ali slej pokaže na celotni fasadi.',
        ],
        seznam: [
          'Priprava in pregled podlage',
          'Nanos lepilne malte in lepljenje toplotnoizolacijskih plošč',
          'Mehanska pritrditev plošč s sidri, kadar jo sistem zahteva',
          'Armirni sloj z vtisnjeno armaturno mrežico',
          'Osnovni premaz pred zaključnim slojem',
          'Zaključni dekorativni sloj v izbrani barvi in strukturi',
        ],
      },
      {
        naslov: 'Priprava podlage je temelj vsega',
        odstavki: [
          'Podlaga mora biti nosilna, čista, suha in brez prahu ali maščob. Neravnine se odpravijo pred lepljenjem, saj jih kasnejši sloji ne morejo popraviti.',
          'Pri novogradnjah je pomembno, da se vgrajena vlaga iz zidu in estrihov najprej posuši. Prehitra izvedba fasade zapre vlago v konstrukciji, kar se kasneje pokaže kot madeži ali odstopanje slojev.',
        ],
      },
      {
        naslov: 'Kdaj je pravi čas za izvedbo',
        odstavki: [
          'Fasado izvajamo v toplejšem delu leta. Večina proizvajalcev fasadnih sistemov predpisuje, da temperatura tudi ponoči ne pade pod +5 °C, saj se sloji sicer ne morejo pravilno vezati.',
          'Odsvetujemo izvedbo med močnim dežjem, vetrom ali na direktnem soncu. Natančne pogoje predpiše proizvajalec izbranega sistema, mi pa jih pri izvedbi upoštevamo.',
        ],
      },
      {
        naslov: 'Zakaj izbrati sistemsko rešitev',
        odstavki: [
          'Lepilo, izolacijske plošče, mrežica, osnovni premaz in zaključni sloj naj izvirajo iz istega fasadnega sistema enega proizvajalca. Materiali so takrat med seboj usklajeni, proizvajalec pa za sistem kot celoto jamči.',
          'Mešanje materialov različnih proizvajalcev je navidezen prihranek, ki lahko vodi v razpoke in izgubo garancije.',
        ],
      },
    ],
  },
  {
    slug: 'toplotna-izolacija-fasade',
    kratko: 'Toplotna in zvočna izolacija',
    kratekOpis: 'Nižji stroški ogrevanja, prijetnejše bivanje in manj hrupa iz okolice.',
    h1: 'Toplotna in zvočna izolacija fasade',
    metaNaslov: 'Toplotna izolacija fasade | 3A FASADERSTVO',
    metaOpis:
      'Toplotna in zvočna izolacija fasade po vsej Sloveniji. Svetujemo pri izbiri materiala in debeline izolacije. Brezplačen ogled objekta in priprava ponudbe.',
    uvod:
      'Največ toplote uide skozi slabo izoliran zunanji ovoj stavbe. Toplotna izolacija fasade je zato naložba, ki se pozna pri stroških ogrevanja in pri udobju bivanja – pozimi in poleti.',
    razdelki: [
      {
        naslov: 'Kaj pridobite s pravilno izvedeno izolacijo',
        seznam: [
          'Manjše toplotne izgube in nižji stroški ogrevanja',
          'Prijetnejše bivanje: topleje pozimi, dlje hladno poleti',
          'Manj hladnih sten in s tem manjša nevarnost kondenza ter plesni',
          'Boljša zvočna zaščita pred hrupom iz okolice',
          'Zaščita konstrukcije pred temperaturnimi obremenitvami',
        ],
      },
      {
        naslov: 'Materiali za fasadno izolacijo',
        odstavki: [
          'Izbira materiala je odvisna od objekta, zahtev in proračuna. Najpogosteje uporabljamo naslednje:',
        ],
        seznam: [
          'EPS (stiropor): najpogostejša in cenovno najugodnejša izbira z dobrim razmerjem med ceno in učinkom.',
          'Grafitni EPS: pri enaki debelini izolira bolje kot navadni EPS, med vgradnjo pa je bolj občutljiv na direktno sonce.',
          'Kamena volna: negorljiva in zelo paroprepustna, z boljšo zvočno zaščito. Je dražja in težja od EPS.',
          'XPS: uporablja se predvsem na coklu in delih, ki so izpostavljeni vlagi ali stiku s terenom.',
        ],
      },
      {
        naslov: 'Kakšna debelina izolacije je prava',
        odstavki: [
          'Debeline ni mogoče določiti po občutku ali po tem, kar ima sosed. Odvisna je od stanja in konstrukcije objekta, želene učinkovitosti in morebitnih pogojev sofinanciranja.',
          'Ob brezplačnem ogledu objekta pregledamo obstoječe stanje in vam predlagamo smiselno debelino ter material. Prevelika debelina ne prinese sorazmerno večjega prihranka, premajhna pa zapravi del naložbe.',
        ],
      },
      {
        naslov: 'Izolacija pri starejših objektih',
        odstavki: [
          'Pri starejših hišah je treba pred izolacijo preveriti stanje podlage in morebitno vlago v zidu. Če vzroka vlage ne odpravimo, ga izolacija samo prekrije in težava se vrne.',
        ],
      },
    ],
  },
  {
    slug: 'sanacija-fasade',
    kratko: 'Obnova in sanacija fasad',
    kratekOpis: 'Odprava razpok in vlage ter nov, trajen videz starejših objektov.',
    h1: 'Obnova in sanacija starih fasad',
    metaNaslov: 'Sanacija fasade | Obnova starih fasad | 3A FASADERSTVO',
    metaOpis:
      'Sanacija in obnova starih fasad po vsej Sloveniji: razpoke, odstopanje ometa, vlaga, alge in plesen. Najprej odpravimo vzrok, nato popravimo. Brezplačen ogled.',
    uvod:
      'Stara fasada ne izgubi le videza. Ko začne razpokati ali odstopati, voda dobi pot do konstrukcije in škoda se iz leta v leto veča. Pravočasna sanacija je bistveno cenejša od popolne prenove.',
    razdelki: [
      {
        naslov: 'Kdaj je sanacija potrebna',
        seznam: [
          'Razpoke v zaključnem sloju, tudi mikro razpoke',
          'Odstopanje ometa ali votla mesta, ki ob potrkavanju zvenijo prazno',
          'Temni madeži, alge ali plesen, zlasti na severnih in senčnih straneh',
          'Poškodbe po toči, vetru ali mehanskih udarcih',
          'Obledela, umazana ali luščeča se barva',
        ],
      },
      {
        naslov: 'Najprej vzrok, šele nato popravilo',
        odstavki: [
          'Razpoka ali vlažen madež je posledica, ne vzrok. Preden karkoli popravimo, ugotovimo, od kod prihaja voda: lahko gre za poškodovano kritino, zamašen žleb, neustrezno obrobo, dvigajočo se vlago iz tal ali za napako pri prvotni izvedbi.',
          'Če vzroka ne odpravimo, se bo ista težava po nekaj letih vrnila, ne glede na to, kako lepo je popravilo izvedeno.',
        ],
      },
      {
        naslov: 'Alge in plesen na fasadi',
        odstavki: [
          'Zelene ali črne obloge se najpogosteje pojavijo tam, kjer se fasada počasi suši: na severni strani, v senci dreves, ob grmovju ali pod premajhnim napuščem.',
          'Pri sanaciji površino očistimo in obdelamo s protiglivičnim premazom, nato pa obnovimo zaključni sloj. Kjer je mogoče, svetujemo tudi ukrepe, ki fasadi omogočijo hitrejše sušenje.',
        ],
      },
      {
        naslov: 'Kako poteka sanacija',
        seznam: [
          'Pregled objekta in ugotovitev vzroka poškodb',
          'Odstranitev slabo sprijetih in poškodovanih delov',
          'Priprava in utrditev podlage',
          'Popravilo razpok ter po potrebi nov armirni sloj',
          'Osnovni premaz in nov zaključni sloj',
        ],
      },
    ],
  },
  {
    slug: 'barvanje-fasade',
    kratko: 'Barvanje fasad',
    kratekOpis: 'Osvežitev barve in dodatna zaščita fasade pred vremenskimi vplivi.',
    h1: 'Barvanje fasad',
    metaNaslov: 'Barvanje fasade | 3A FASADERSTVO',
    metaOpis:
      'Barvanje fasad po vsej Sloveniji. Osvežitev barve in dodatna zaščita pred vremenskimi vplivi, s pravilno pripravo podlage. Brezplačen ogled in ponudba.',
    uvod:
      'Kadar je fasadni sistem še v dobrem stanju, barva pa je obledela ali umazana, je barvanje najhitrejša in najugodnejša pot do urejenega videza – in hkrati nova zaščitna plast.',
    razdelki: [
      {
        naslov: 'Kdaj zadostuje barvanje',
        odstavki: [
          'Barvanje je smiselno, kadar je podlaga še trdna in dobro sprijeta, fasada pa je predvsem izgubila barvo ali se umazala.',
          'Če so prisotne večje razpoke, votla mesta ali vlaga, samo barvanje ne reši težave. V takem primeru je potrebna sanacija fasade, ki odpravi vzrok.',
        ],
      },
      {
        naslov: 'Priprava podlage je ključna',
        odstavki: [
          'Nova barva zdrži le toliko, kolikor zdrži podlaga pod njo. Zato fasado najprej temeljito očistimo, odstranimo prah, alge in slabo sprijete dele ter popravimo manjše razpoke.',
          'Kjer so bile prisotne alge ali plesen, nanesemo protiglivični premaz. Sledi osnovni premaz, ki poenoti vpojnost podlage in izboljša oprijem barve.',
        ],
      },
      {
        naslov: 'Katero fasadno barvo izbrati',
        odstavki: ['Barve se razlikujejo po paroprepustnosti, odpornosti in ceni:'],
        seznam: [
          'Silikatne barve: zelo paroprepustne, primerne za mineralne podlage in starejše objekte.',
          'Silikonske barve: dobro odbijajo vodo in ostanejo dlje čiste, hkrati pa ostanejo paroprepustne.',
          'Akrilne barve: odporne na mehanske obremenitve in cenovno ugodne, a manj paroprepustne.',
        ],
      },
      {
        naslov: 'Postopek barvanja',
        seznam: [
          'Čiščenje fasade in odstranitev oblog',
          'Popravilo razpok in poškodovanih mest',
          'Protiglivični premaz, kadar je potreben',
          'Osnovni premaz',
          'Dvakratni nanos fasadne barve',
        ],
      },
    ],
  },
  {
    slug: 'napusci-in-dekorativni-elementi',
    kratko: 'Napušči in dekorativni elementi',
    kratekOpis: 'Napušči, obrobe in okrasni elementi, ki dajo fasadi dokončan videz.',
    h1: 'Izdelava napuščev in dekorativnih elementov',
    metaNaslov: 'Napušči in dekorativni elementi na fasadi | 3A FASADERSTVO',
    metaOpis:
      'Izdelava in obdelava napuščev, okenskih obrob in dekorativnih elementov na fasadi. Podrobnosti, ki dajo fasadi dokončan videz. Brezplačen ogled objekta.',
    uvod:
      'Fasada je dokončana šele s podrobnostmi. Napušč, obrobe okoli oken in dekorativni profili dajo hiši značaj, hkrati pa imajo povsem praktično vlogo pri odvajanju vode.',
    razdelki: [
      {
        naslov: 'Obdelava napušča',
        odstavki: [
          'Napušč je del strehe, ki sega čez zid in fasado ščiti pred dežjem. Pravilno izveden in obdelan napušč podaljša življenjsko dobo fasade, saj voda ne teče neposredno po steni.',
          'Poskrbimo za lepo in čisto izvedbo prehoda med fasado in napuščem, kar je eno od mest, kjer se površna izvedba najhitreje opazi.',
        ],
      },
      {
        naslov: 'Okenske obrobe in špalete',
        odstavki: [
          'Okoli oken in vrat se fasada stika z drugimi materiali. Ta mesta so najbolj izpostavljena razpokam in vdoru vode, zato jim namenimo posebno pozornost.',
          'Pravilno izvedene špalete in obrobe poskrbijo, da voda odteka stran od stika, ne vanj.',
        ],
      },
      {
        naslov: 'Dekorativni elementi',
        odstavki: [
          'Z gradbenimi profili, venci in okraski lahko fasadi dodate značaj – od umirjenih sodobnih linij do bogatejših klasičnih oblik.',
          'Pri izbiri svetujemo tudi glede tega, kako posamezen element vpliva na odtekanje vode, saj nepremišljeno nameščen okras lahko postane mesto, kjer se zadržuje umazanija.',
        ],
      },
    ],
  },
  {
    slug: 'svetovanje-in-izmere',
    kratko: 'Svetovanje in izmere',
    kratekOpis: 'Svetovanje pri izbiri sistema in debeline izolacije ter natančne izmere na objektu.',
    h1: 'Strokovno svetovanje in izmere',
    metaNaslov: 'Svetovanje in izmere za fasado | 3A FASADERSTVO',
    metaOpis:
      'Brezplačen ogled objekta, natančne izmere in svetovanje pri izbiri fasadnega sistema ter debeline izolacije. Ponudba brez obveznosti, po vsej Sloveniji.',
    uvod:
      'Odločitev o fasadi je za večino lastnikov enkratna naložba za desetletja. Zato se splača začeti s pogovorom na objektu in ne s številko iz telefona.',
    razdelki: [
      {
        naslov: 'Brezplačen ogled objekta',
        odstavki: [
          'Pridemo na teren, si ogledamo objekt in opravimo natančne izmere. Ogled in priprava ponudbe sta brezplačna in vas k ničemur ne zavezujeta.',
        ],
      },
      {
        naslov: 'Kaj na ogledu preverimo',
        seznam: [
          'Stanje in nosilnost obstoječe podlage',
          'Morebitne razpoke, vlago, alge ali odstopanje ometa',
          'Ravnost sten in zahtevnejša mesta, kot so špalete in napušči',
          'Dostop do objekta ter potrebo po odru',
          'Vaše želje glede barve, strukture in rokov',
        ],
      },
      {
        naslov: 'Ponudba brez obveznosti',
        odstavki: [
          'Na podlagi izmer pripravimo ponudbo z opisom del in materialov, da veste, kaj je vključeno in kaj ne. Če imate ponudbe drugih izvajalcev, vam z veseljem pojasnimo razlike med njimi.',
        ],
      },
    ],
  },
];

export const najdiStoritev = (slug: string) => storitve.find((s) => s.slug === slug);
