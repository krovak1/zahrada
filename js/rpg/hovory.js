// Velká zásoba řečí: rozhovory obyvatel mezi sebou, hlášky, povídání s hrdinou a věty kolemjdoucích. Jen data, čte je i seznam pro dabing.
// Zápis rozhovoru: řádek „klíč: text“, mezi rozhovory prázdný řádek, volitelně @o2 = jen na podzim, @r2 = jen druhý rok.
const cti = t => t.trim().split(/\n\s*\n/).map(b => { const d = []; for (const l of b.trim().split('\n')) { const m = l.trim(); if (m[0] == '@') { for (const q of m.slice(1).split(/\s+/)) q[0] == 'o' ? d.o = +q[1] : d.rok = +q[1]; continue; } const i = m.indexOf(':'); d.push([m.slice(0, i), m.slice(i + 1).trim()]); } return d; });

export const HOVORY = cti(`
U: Dneska čteme v kroužku Babičku. Kdo ji dočetl?
N: Já ji nečetla. Já ji dělám.
U: To je vlastně ta nejlepší odpověď.

U: Pane Vomáčko, a vy jste četl Babičku?
v: Dvakrát. Podruhé jsem i otočil stránku.

F: Co dneska probíráte, Evo?
U: Dona Quijota. Rytíře, co bojoval s větrnými mlýny.
F: A vyhrál?
U: Nevyhrál. Ale lidi si o něm povídají čtyři sta let.

v: Větrný mlýny? Já bych na ně šel zespoda.
U: Vy byste je natřel, pane Vomáčko.
v: To taky. Jednou vrstvou, a mají po odporu.

E: Čtu Sherlocka Holmese. On pozná člověka podle bot.
N: To já taky. Podle bláta poznám, kdo mi šel přes záhon.
E: A kdo?
N: Vomáčka. Vždycky Vomáčka.

U: Švejk je knížka o tom, jak přežít tím, že posloucháte moc poctivě.
v: Tak takhle já dělám nákupy.
U: A co říká manželka?
v: Žádnou nemám. Vidíte, jak to funguje.

F: Robinson byl na ostrově osmadvacet let sám.
v: A stěžoval si?
F: Ze začátku. Pak si udělal kalendář, kozí stádo a klid.
v: Kozu bych nebral. Klid jo.

U: Kdo chce příště vybírat knížku?
N: Já. Něco s hodným koncem a velkými písmeny.
U: To máme jenom slabikář.
N: Ten dobře dopadne.

U: Pane Vomáčko, prý jste četl i Odysseu.
v: To je o tom, co jel domů deset let.
U: Přesně tak!
v: No jo. Taky jsem jel jednou vlakem s přestupem.

E: Verne poslal lidi na Měsíc dřív, než uměli pořádně do Brna.
F: Fantazie nepotřebuje jízdní řád.
E: To si napíšu na dveře lékárny.

N: V těch Třech mušketýrech jsou čtyři, víš to?
U: Vím, babičko. To je na tom to hezké.
N: Mně to spíš přijde jako špatně napočítané knedlíky.

U: Shakespeare vymyslel dva zamilované, co si nedali vědět včas.
E: Dneska by jim stačil pošťák Vilém.
U: S Vilémem by to nestihli taky.

v: Doktor Jekyll a pan Hyde, to byl jeden člověk?
E: Ano. Ráno hodný, večer hrozný.
v: Takže já, když mi někdo přejede trávník.

U: Kapitán Nemo žil pod mořem, protože už nechtěl s lidmi nic mít.
v: Rozumnej člověk. A jak to měl s listím?
U: Pod mořem listí není.
v: Kde se to dá koupit?

F: V Erbenovi když si děvče nepamatuje, že je polednice, je zle.
N: Moje máma s ní strašila. Já se pak v poledne bála i oběda.
F: A teď?
N: Teď je oběd moje oblíbená část dne.

U: Čapek napsal o zahradníkovi, že je to tvor, který roste ze země zadkem vzhůru.
N: To je pravda. Tak vypadá Božena od března do října.

E: Neruda psal o lidech z jedné ulice. Všichni si koukali do oken.
N: A v čem je ta novinka?
E: V ničem. Proto se to pořád dobře čte.

U: Máme mezi čtenáři i Olgu. Ta čte s tužkou v ruce.
E: Opravuju v detektivkách jedy. Půlka by nefungovala.
U: Olgo, ty mě občas děsíš.

v: Tu knížku o tom bílým velrybovi jsem taky dočet.
U: Opravdu? A jak to dopadlo?
v: Mokře.

F: Gulliver přišel mezi maličké lidi a hned chtěli, aby jim vyhrál válku.
U: A pak mezi obry a tam byl hračka.
F: Záleží, u koho člověk zrovna sedí na stole.

N: Já mám nejradši pohádky od Boženy Němcové. Tam drak aspoň ví, že je drak.
E: A dneska?
N: Dneska chodí v kravatě a chce asfaltovat louku.

S: Slyšel jsem, že čtete v hospodě. To je v pořádku, hlavně tiše.
H: Tiše? Včera se u Odyssey málem poprali.
S: Kvůli čemu?
H: Jestli se mělo jet doprava, nebo doleva.

K: Jirásek píše o rytířích v Blaníku. Prý vyjedou, až bude nejhůř.
H: A co čekají?
K: Asi na podkovy. Já je mám hotové.

J: Učitelka mi půjčila Pýchu a předsudek.
I: A o čem to je?
J: O chlapovi, co se tváří kysele, a pak je z něj zlato.
I: Takže o Vávrovi.

P: Dneska jsem nesl balík dvanáct kilo. Sebrané spisy.
U: To je pro mě! To je Dumas!
P: Příště chtějte básně. Ty jsou krátké a lehké.

A2: Paní učitelko, Tom Sawyer nechal kamarády natírat plot a ještě mu za to zaplatili!
U: A co jsi z toho pochopil?
A2: Že potřebuju plot.

V2: Ostrov pokladů je nejlepší. Mají mapu, pirátovi chybí noha a mluví papoušek.
A2: A co z toho máš ty?
V2: Mapu. Nohy mám obě. Papouška sháním.

a: Alenka spadla do králičí díry a potkala tam kočku, která zmizela.
V2: Celá?
a: Kromě úsměvu.
V2: Tak to naše kočka je naopak. Ta nikdy úsměv neměla.

U: Kubo, přečetl jsi tu povídku?
A2: Přečetl! O klukovi, co lhal, že jde vlk.
U: A co si z toho odneseš?
A2: Že vlk má přijít hned poprvé.

h: Tereza čte už třetí den a nemluví.
b: To je dobrá knížka, nebo zlá nálada?
h: To poznáme, až ji dočte.

t: V té knížce je zahrada za zdí, kam deset let nikdo nevkročil.
b: A co tam roste?
t: Všechno. I ti lidi.

v: Četl jsem Bibli. Celou.
F: To mě těší. A co vás zaujalo?
v: Ta záplava. Pořádek v listí tam měl ten Noe jen první den.

D: V té staré medicínské knize radí na kašel sádlo na prsa.
E: A pomáhá to?
D: Ne. Ale nikdo pak už nekašle nahlas, aby ho nenamazali.

H: Starosto, tys to slyšel? Nahoře na kopci stojí rozhledna.
S: Já ji schvaloval.
H: A byl jsi nahoře?
S: Byl jsem uprostřed. Uprostřed je to nejvyváženější.

v: Ty větrníky? Ty se točej kvůli mně.
H: Prosím tě, jak kvůli tobě?
v: Já první řek, že tam fouká.

v: Já jsem málem stavěl atomovou elektrárnu.
H: Málem?
v: Dělal jsem na ní vrátnici. Závoru jsem zvedal tak, že na mě vzpomínaj dodnes.

K: Prý je ta solární elektrárna u větrníků celá ze skla.
L: Hm.
K: Srny se v ní prohlížejí.
L: Ať. Zaslouží si to.

S: Vítr nám svítí v úřadě! To je pokrok.
C: Minulý týden bylo bezvětří a psal jste při svíčce.
S: I to byl pokrok. Jen opačným směrem.

P: Vyšel jsem na rozhlednu. Sto šedesát schodů.
D: A srdce?
P: To jsem nechal dole. Vrátil jsem se pro něj cestou zpátky.

Zd: Slyšela jste to o Vomáčkovi?
Ja: Neslyšela. A nechci to vědět.
Zd: Prý vysává trávník.
Ja: To už vím od úterka.

Zd: Víš, kdo šel včera večer kolem kašny?
Ja: Kdo?
Zd: No právě že nevím. Byla tma. Proto se ptám.

Zd: Jarmilo, ty jsi byla u kadeřnice?
Ja: Nebyla. To je od větru.
Zd: Tak tam choď častěji. K tomu větru.

Zd: Mladá Maruška vozí to dítě pořád dokola.
Ja: Protože když zastaví, tak brečí.
Zd: Dítě?
Ja: Oba.

Ja: Kučerová včera zametala do sedmi.
Zd: A co tam pořád má?
Ja: Manžela. Kudy projde, tam je hlína.

Zd: Říkám ti to jako tajemství.
Ja: Tak to už ví celá ves.
Zd: Celá ne. Vávra ne. Ale ten to neřekne ani stromům.

Zd: Dneska ráno nepřišel pošťák.
Ja: Přišel. Jen tys tu zrovna mluvila.

Ja: Chtěla jsem ti něco říct a zapomněla jsem co.
Zd: Tak to bude pravda. Lež by sis pamatovala.

Zd: Co budeš dneska vařit?
Ja: Rajskou.
Zd: Tak já taky. Ať se pak máme o čem hádat.

@o0
Zd: Cítíš to? Jaro!
Ja: To je hnůj.
Zd: No to říkám.

@o1
Ja: Takové vedro už dlouho nebylo.
Zd: Loni bylo.
Ja: Loni bylo dlouho.

@o2
Zd: Už zase padá listí.
Ja: Vomáčka to bere osobně.

@o3
Ja: Máš napečeno?
Zd: Mám sedm druhů.
Ja: Já osm.
Zd: Já to osmé nepočítám, to se připálilo.

Kv: Ty ses zase nezul!
Ku: Zul. Jenom až v kuchyni.
Kv: Kučero, já tě jednou zametu s tou hlínou ven.

Ku: Máš tam, mladej, ten rám křivě.
To: To není křivý. To je v perspektivě.
Ku: Tak to v té perspektivě srovnej.

Ku: Mrkev letos jde do hloubky.
Dv: To já v myšlenkách taky. A taky z toho nic není.

To: Pane Kučero, tu omítku vám dodělám do pátku.
Ku: Kterého?
To: To je dobrá otázka. Na tu odpovím ve čtvrtek.

Lo: Tondo, pojď na jedno.
To: Já jsem na žebříku.
Lo: Tak na jedno a ještě jedno, ať to stojí za to slézat.

Lo: Víš, že na kole je člověk rychlejší než v autě?
To: Jak to?
Lo: Nehledám klíče.

Dv: Karle, polévku. A noviny.
H: Noviny jsou včerejší.
Dv: To nevadí. Já v nich hledám, co se nestalo.

Dv: Za mých let stála tahle lavička tamhle.
F: A proč ji dali sem?
Dv: Já si sedl tady. Tak ji přinesli.

Dv: Farář hraje šachy sám se sebou.
Ku: A kdo vyhrává?
Dv: Prý trpělivost.

Kl: Dobrý den, pane Dvořáku! Pojďte se mnou běhat!
Dv: Já už doběhl, děvče. V osmašedesátém. Do vlaku.

Kl: Dneska deset kilometrů!
Al: A koleno?
Kl: To běží taky, jen trochu za mnou.

Al: Pan Dvořák byl zase na tlaku.
D: Něco ho bolí?
Al: Ne. Ale máme v čekárně lepší společnost než on doma.

Al: Paní doktorko, v čekárně je pět lidí.
D: A nemocní?
Al: Dva. Zbytek chce vědět, co mají ti dva.

Al: Další, prosím! Kdo je na řadě?
Dv: Já. Ale pusťte je. Já to mám rozečtené.

Mr: Konečně usnul. Neříkejte ani slovo.
Zd: Já přece nikdy nic neříkám!
Mr: A už nespí.

Mr: Paní Novotná, co jste dělala, když váš kluk nespal?
N: Nic. Já taky nespala. A pak vyrostl a teď spí do oběda.

Mr: Kolik stojí ty jahody?
Kv: Pro vás polovic. A pro toho prcka jedna zadarmo.
Mr: Ještě nemá zuby.
Kv: Tak si ji schová.

Be: Máš babu!
Ho: Nemám, já jsem v domečku!
Be: Domeček zrušil starosta!
Ho: To není fér!

Be: Umím skákat panáka po jedné noze pozpátku.
Ho: To umí každý.
Be: S rohlíkem v puse?
Ho: To chci vidět.

Ho: Až budu velký, budu mít sto krav.
Be: A kdo je podojí?
Ho: Ty.
Be: Tak já budu mít sto krav a ty budeš mít práci.

Ho: Víš, proč se točí větrníky?
Be: Aby foukal vítr!
Ho: To jsem si myslel taky.

Be: Proč ten pán na žebříku nespadne?
Ho: Protože se na něj koukáme.

A2: Pojďte si kopnout, chybí nám brankář!
Ho: Já nejsem brankář.
A2: Teď už jsi.

A2: Žába utekla.
V2: Která?
A2: Ty jich máš víc?
V2: Teď už o jednu míň.

V2: Našel jsem kost! Určitě z dinosaura.
A2: To je od kuřete.
V2: Kuře je taky dinosaurus. Říkala to paní učitelka.

a: Víš, že včely tancujou, když najdou kytku?
A2: A když nic nenajdou?
a: Tak asi taky. Aby se necítily trapně.

a: Pan Dvořák má v kapse bonbony.
Be: Jaké?
a: Staré. Ale poctivé.

H: Matěji, co piješ?
K: Na žízeň.
H: To máme točené i v lahvi.

H: Kdo nechal u baru ten hrnec?
P: To je koláč od babičky. Pro tebe.
H: Proč to neříkáš? Já se ho už hodinu bojím.

S: Kovářina má velkou budoucnost.
K: To říkáš, protože chceš něco zadarmo.
S: Chci bránu. Budoucnost je v ceně.

L: Prší.
H: To vidím.
L: Houby.
H: Kdy?
L: Čtvrtek.

L: V lese spadl strom.
H: A slyšel to někdo?
L: Já.
H: Tak to jsi zkazil filozofům řemeslo.

L: Ježek má mladé.
N: Kolik?
L: Čtyři.
N: To jsi toho dneska namluvil. Vezmi si koláč.

F: Matěji, zvon má nějakou rýmu.
K: Srdce je opotřebované.
F: To známe všichni.

F: Dneska jsem kázal o trpělivosti.
H: Já vím. Skončil jsi o půl hodiny dřív.
F: Došla mi.

P: Tak si představ, přišel dopis s adresou: Tomu hodnému pánovi u lípy.
S: To jsem já.
P: Dal jsem ho Dvořákovi.

P: Už třetí den nesu pohlednici od moře.
J: A pro koho?
P: Pro Vomáčku. Já mu ji dám, až vyjde sluníčko. Ať nezávidí.

J: Nikolo, vy máte rohlíky levnější!
I: O deset haléřů.
J: A moje jsou o deset let lepší.

I: Dneska tu byla paní, koupila jeden rohlík a platila kartou.
J: A co jsi řekla?
I: Dobrou chuť. Déle to trvalo mně.

C: Naměřil jsem Lojzovi na kole čtyřicet.
S: To je dobré!
C: Do kopce.

C: Někdo mi přemalovává na značce padesát na osmdesát.
S: A kdo?
C: Zatím jen vím, že má hezké písmo.

C: Pane Dvořáku, nevšiml jste si něčeho podezřelého?
Dv: Všiml. Usmíval jste se.

M: Deset dřepů denně a záda budou jako struna.
K: Já dělám deset podkov.
M: To je taky dřep. Jen dražší.

M: Paní Zdeno, jak je krku?
Zd: Špatně. Nemůžu se ohlížet.
M: A kam?
Zd: No na všechny strany!

Z: Kubo, kolik lízátek jsi dneska měl?
A2: Jedno.
Z: A včera?
A2: Taky jedno. Ale už od rána.

Z: Zuby jsou jako plot.
Ku: Bílé?
Z: Chybí v nich plaňka.

E: Kapky dvakrát denně, paní Jarmilo.
Ja: Před jídlem?
E: Před Zdenou. Uklidní vás to.

E: Lenko, dneska chtěl někdo prášek na odvahu.
D: A dala jsi mu ho?
E: Dala jsem mu bonbon a řekla, ať to udělá hned.

N: Tondo, slez z toho žebříku, spadneš.
To: Nespadnu, babičko.
N: To říkal můj děda taky. A pak si babičku vzal, protože mu dala obklad.

N: Dneska mi bylo zase dvacet.
Dv: Kdy?
N: Od osmi do půl deváté. Než jsem vstala.

N: Eva dneska učí násobilku.
F: A jak to jde?
N: Ze školy je slyšet, že bujaře.

b: Pane Kučero, čím to, že máte tak rovné řádky?
Ku: Provázek, paní Boženo. A strach z manželky.

b: Růže stříhejte nad očkem, Hanko.
h: Které očko je to správné?
b: To, které se na vás dívá.

b: Kopretiny nesekat, prosím.
v: To je plevel.
b: To je louka, která si vzala bílé šaty.

h: Terezo, co hledáš v té lednici?
t: Smysl.
h: Ten je za jogurtem.

t: Hani, nekoupila jsi dvacet žárovek?
h: Byly v akci.
t: Máme šest lamp.
h: Budeme mít světlou budoucnost.

t: Vlčák snědl máslo.
a: Nesnědl! On ho jen celé olíznul.
t: To mě uklidnilo.

a: Můžeme mít koně?
h: Ne.
a: A malého koně?
h: Ne.
a: A kozu, co si myslí, že je kůň?

a: Teto, proč se slepice koupou v prachu?
t: Aby byly čisté.
a: Tak já dneska už jsem.

r: Vomáčko, vy jste mi natřel branku.
v: Já? To bude vítr.
r: Ten vítr si u mě zapomněl štětec.

r: Viléme, dneska nic nenesete?
P: Dneska jen sebe.
r: To je hezčí než složenka. Pojďte dál.

v: Paní Růžičková, naučíte mě péct koláč?
r: Naučím. Ale musíte přiznat, že to neumíte.
v: Tak ho radši koupím.

v: Ten barometr mi zase lže.
r: A co ukazuje?
v: Hezky.
r: Však je hezky.
v: To si jen myslí.

r: Hvězdy jsou dneska blízko.
h: Josef je měl rád?
r: Říkal, že to jsou včely, které se zapomněly vrátit.

@r2
X: Marie, naměřil jsem, že koláč má třiadvacet centimetrů.
r: A chutná?
X: To se mi do tabulky nevešlo.

@r2
X: Pane Vomáčko, váš plot je o čtyři centimetry na sousedově.
v: Ten plot tam stojí třicet let. Pozemek se posunul.

@r2
Y: Tady se zdraví úplně každý.
N: Protože každý ví, že ho potkáme zítra znovu.

@o0
b: Už kvetou třešně.
h: Já kýchám.
b: To je potlesk.

@o0
Ku: Brambory do země!
Kv: A ty z gauče!

@o0
F: Jaro je důkaz, že někdo nahoře má barvičky.
U: A že s nimi neumí šetřit.

@o1
K: U výhně je dneska padesát.
H: U mě je dvanáct. V pivu.

@o1
A2: Pojďme se koupat do kašny!
V2: Starosta to zakázal.
A2: Koupat. Ale ne spadnout.

@o1
S: Zavádím letní hodiny pro veřejnost.
P: A to bude co?
S: Zavřeno.

@o2
L: Srnec se protahuje.
K: To já ráno taky.
L: Ne tak hezky.

@o2
Kv: Zavařila jsem čtyřicet okurek.
J: Tak to máte na celou zimu.
Kv: Na týden. Kučera chodí kolem spíže.

@o2
D: Nechoďte ven bez čepice.
P: Já nosím klobouk.
D: Ten chrání názory, ne uši.

@o3
H: Svařák, starosto?
S: Úředně ne.
H: A jinak?
S: Jinak dva.

@o3
V2: Olíznul jsem zábradlí.
A2: A?
V2: Uf niky.

@o3
C: Na návsi stojí sněhulák bez povolení.
S: A má čepici?
C: Má. Moji.

@o3
N: Zima je dobrá na vyprávění.
Mr: A na co ještě?
N: Na poslouchání. To se dá dělat pod dekou.

Fe: Karle, dej mi vodu.
H: Vodu? Tobě?
Fe: Chci vidět, jak vypadá. Už jsem ji dlouho nepotkal.

Fe: Ta kašna mi pořád skáče do řeči.
H: A co ti říká?
Fe: Že mám jít domů. Nikdo se jí neprosil.

C: Ferdo, dejchni.
Fe: Já dejchám celý život. Už je z toho zvyk.

C: Ferdo, kde bydlíš?
Fe: Tady.
C: To je lampa.
Fe: Ale svítí.

F: Ferdo, viděl jsem tě v kostele.
Fe: Hledal jsem východ, otče.
F: To my všichni.

S: Ferdo, co bys dělal jako starosta?
Fe: Rovný chodník. Tenhle se mnou pořád houpe.

Dv: Ferdo, dneska jdeš rovně.
Fe: To je omyl. To jde křivě ulice.

Fe: Paní Kučerová, vy zametáte krásně.
Kv: Uhni, nebo zametu i tebe.
Fe: Aspoň budu jednou uklizený.

Fe: Já jsem jednou nepil celý týden.
Lo: A co bylo?
Fe: Úterý. Pak už si to nepamatuju.

Fe: Doktorko, motá se mi hlava.
D: A kdy to začalo?
Fe: Když mi ukázali větrník zblízka.

Fe: Vomáčko, ty jsi dneska dva!
v: Já jsem vždycky za dva.
Fe: Ten druhý je hodnější.

Al: Pane Ferdo, máte tlak jako mladík.
Fe: Protože ho dlouho odkládám.

Mc: Vaňku, neolizuj starostu!
S: To je kocour, nebo žádost?
Mc: Obojí. Chce tvaroh.

Mc: Účetní dneska chytila myš.
Zd: Účetní?
Mc: Jo, kočka. Má na to papíry. Teda okousané.

Zd: Kolik těch koček vlastně máte?
Mc: Pět.
Zd: A včera?
Mc: Pět. Jen některé byly jiné.

Mc: Princezna nejí granule. Princezna chce ryby.
J: Tady je rohlík.
Mc: Tak teď se urazila. A já s ní.

Mc: Kočky mě vzbudily ve čtyři ráno.
Al: A co chtěly?
Mc: Zjistit, jestli dýchám. Pak si lehly na mě, abych přestala.

a: Můžu si pohladit Dvojku?
Mc: Můžeš. Ale nejdřív se představ.
a: Já jsem Anička.
Mc: Dvojka říká, že to ví.

L: Kočky do lesa nesmí.
Mc: Řekni jim to sám. Mě neposlouchají.
L: Říkal jsem.
Mc: A?
L: Přišly.

Fe: Paní Micková, ta vaše kočka mě sleduje.
Mc: Nesleduje. Čeká, až spadnete, že si na vás lehne.

De: Karle, dneska zahraju něco nového.
H: A znám to?
De: Ne. Ale tvoje nohy jo.

De: Ferdo, ty zase zpíváš jinou písničku, než hraju.
Fe: To je dvojhlas.
De: To jsou dvě písničky, kamaráde.

De: Starosto, autobus má zpoždění.
S: Kolik?
De: To nevím. Ještě jsem nevyjel.

P: Dežo, vezmeš mě kousek?
De: Naskoč. Jen nesmíš vzadu třídit dopisy. Minule jsem jel přes tři vesnice a rozdával pohledy.

N: Ilono, dáváš do těsta sádlo?
Il: Dávám, babičko.
N: Kolik?
Il: Tolik, co vy. Jen o lžíci víc.
N: Tak proto!

Il: Babičko, váš koláč je výborný.
N: A tvůj?
Il: Můj je taky výborný.
N: No vidíš, jak si rozumíme. A teď řekni, který je lepší.

Il: Dežo, kde máš noty?
De: V hlavě.
Il: A kde máš klíče od autobusu?
De: V notách.

Il: Paní Zdeno, prý víte všechno.
Zd: Skoro všechno.
Il: Tak kdo mi snědl tu bublaninu z okna?
Zd: Na to je moc brzo. Zeptejte se v šest.

U: Rozárko, kolik je devět krát dvanáct?
Rz: Sto osm. A naopak taky.
U: Výborně!
Rz: A Kuba právě počítá na prstech u nohou.

Rz: Pan Kučera má v řádku třicet sedm mrkví.
Ho: Jak to víš?
Rz: Bylo jich třicet osm.

Rz: Kubo, dlužíš mi dvě kuličky a úrok.
A2: Co je úrok?
Rz: Třetí kulička.

Pa: Kopej!
A2: Nemůžu, ty chytíš všechno!
Pa: Tak kopej vedle. Tam nejsem.

Pa: Dneska jsem chytil jedenáct střel a jednu včelu.
V2: Včelu?
Pa: Ta byla nejrychlejší.

M: Patriku, před zápasem protáhnout.
Pa: Já se protahuju. Mám ruku až u tyčky.

F: Dežo, zahrál bys v neděli v kostele?
De: Rád, otče. Pomalu, nebo aby vstali?
F: Začni pomalu. Vstanou sami.

K: Dežo, jak ti jede ten autobus?
De: Jede. Jen v zatáčkách mluví sprostě.
K: Přivez ho. Naučím ho slušnosti.

z4: Vy jste tu taky na recept?
z1: Já jsem tu na doktorku. Recept je jen záminka.

z1: Mě bolí tady. A když zmáčknu tady, tak i tam.
z4: Tak tam nemačkejte.
z1: To mi řekla taky. A studovala na to šest let.

z2: Dlouho čekáte?
z4: Od rána. Ale mám hezké místo u okna.

z5: Vy taky k zubaři?
z2: Ne, já jen doprovázím.
z5: Koho?
z2: Odvahu. Ještě nedorazila.

z1: Tyhle rohlíky jsou včerejší.
z5: Vy je znáte osobně?

z4: Prý bude zdražovat máslo.
z1: To říkali i loni. A mezitím jsem zhubla.

z2: Slyšel jste, že z rozhledny je vidět i naše okno?
z5: Já vím. Máte tam žlutý hrnek.

z4: Karle, ještě jedno a účet.
H: Účet, nebo ještě jedno?
z4: Tak ještě jedno.

z5: Je tu volno?
z1: Pro mladé vždycky. Jen musíte poslouchat.

z1: Dneska je na trhu všechno drahé.
Kv: Mrkev za korunu, paní!
z1: Tak mrkev ne. Ta je levná. Ta je podezřelá.
`);

/* hlášky navíc pro ty, kdo už řeči mají, i první řeči nových */
export const REC_VIC = {
  hospodsky: ['Ve středu je tu čtenářský kroužek. Tržba nic moc, ale hádají se hezky.', 'Guláš je lepší druhý den. Problém je, že se ho druhý den nikdy nedočká.', 'Pivo má pěnu jako kostelní věž. Rovnou a na dva prsty.', 'Dvořák čte noviny od konce. Prý chce vědět, jak to dopadlo.', 'Zákazník má vždycky pravdu. Vomáčka má pravdu i o zákaznících.', 'Dneska jsem umyl čtyřicet půllitrů. Zítra je zase ušpiním. To je oběh vody v přírodě.', 'Kdo mlčí u prvního, ten zpívá u čtvrtého.', 'Tajemství hospody? Dobré je, co se nevynese. A špatné je, co se nedopije.'],
  starosta: ['Větrníky? Podepsal jsem je. Pak mi teprve řekli, jak jsou vysoké.', 'Rozhledna má sto šedesát schodů. Osobně jsem nechal spočítat každý.', 'Rozpočet je vyrovnaný. Nemáme nic a nic nedlužíme.', 'Voliči si přáli méně slov a více činů. Připravil jsem o tom dvouhodinový projev.', 'Lavička je základ demokracie. Každý si sedne a každý mluví do toho.', 'Mám tři telefony. Jeden zvoní, druhý ne a třetí je na ozdobu.', 'Kdo nepřijde na zasedání, je zvolen do komise. Od té doby je plno.', 'Četl jsem v kroužku o králi Learovi. Rozdělil majetek a pak pršelo. Tomu se říká špatná evidence.'],
  kovar: ['Jirásek má pravdu, dobrý meč je půlka pověsti. Ta druhá je, kdo ho ukoval.', 'Podkova pro štěstí visí nahoru. Jinak ti štěstí spadne na nohu.', 'Oheň je jako dítě. Když se nedíváš, něco provede.', 'Růže ze železa neuvadne. Jen občas zreziví, jako já v únoru.', 'Kdo spěchá, kuje křivě. Kdo nespěchá, má studené železo. Tak si vyber.', 'Lojzovi jsem opravil kolo. Teď jezdí rychleji, než brzdí.', 'Ticho? To mám v neděli a nevím, co s ním.', 'Nejtěžší na kladivu je ráno ho zvednout poprvé.'],
  hajny: ['Datel bubnuje. Někdo má holt nájem v podkroví.', 'Jezevec je hospodář. Větrá peřiny.', 'Stopa řekne víc než člověk. A nežvaní.', 'Smrk roste sto let a spadne za minutu. Neuspěchej to.', 'Mech je sever. Většinou.', 'Sova viděla všechno. Já se jí neptám.', 'Děti ať křičí na hřišti. V lese ať šeptají. A slyšíš, umí to.', 'Dneska jsem mluvil celé dopoledne. Se psem.'],
  farar: ['Učitelčin kroužek čte Dona Quijota. Já fandím oslovi.', 'Hřích je jako střecha. Když ho neopravíš včas, teče i do sousední místnosti.', 'Dneska jsem v kostele napočítal sedm lidí a jednu vlaštovku. Vlaštovka zpívala nejlíp.', 'Trpělivost růže přináší. Marie Růžičková by mohla vyprávět.', 'Modlitba nemusí být dlouhá. Děkuju stačí. Prosím taky.', 'Zvony slyší i ten, kdo nechce. V tom máme se zvony podobné povolání.', 'Kdo hledá, najde. Já už třetí den hledám brýle a našel jsem pokoru.', 'Varhany mají dvě píšťaly němé. Těm říkám posluchači.'],
  postak: ['Nejtěžší dopis váží dvacet gramů. A člověk ho nese celý den.', 'Dneska mě honila husa. Doporučeně.', 'Pohled od moře, účet za plyn a pozvánka na svatbu. Celý život v jedné brašně.', 'Kdybych měl korunu za každý schod, vlastním rozhlednu.', 'Lidi píšou míň. Zato složenky píšou pořád krásně.', 'Vím, kdo komu píše. A vím, kdo už nepíše. To druhé je těžší nosit.', 'Psi štěkají na uniformu. Na mě by neštěkali, my se známe.', 'V zimě nosím dopisy pod kabátem. Ať nevystydnou.'],
  prodavacka: ['Dneska se prodává hlavně deštník a naděje.', 'Rohlík je základ. Všechno ostatní je obložení.', 'Kdo nakupuje hladový, koupí i svíčky.', 'Paní Zdena u mě stráví hodinu a koupí droždí. Ale já vím všechno.', 'Mám čokoládu na dobrou náladu i na špatnou. Je to ta samá.', 'Pult mám po babičce. Úsměv po dědovi. Dluhy naštěstí po nikom.', 'Kávu melu ručně. Slyšet ji je půlka chuti.', 'Pozor na schod. Je tam sto let a pořád někoho překvapí.'],
  ucitelka: ['Ve středu v půl šesté máme v hospodě čtenářský kroužek. Hosté vítáni, Vomáčka přijde tak jako tak.', 'Verne, Dumas, Němcová. Mám plnou skříň lidí, kteří nikdy neruší.', 'Kuba napsal sloh o tom, proč nenapsal sloh. Dostal jedničku.', 'Kniha je jediné letadlo, na které se u nás nečeká.', 'Dnes jsme měřili školu na rohlíky. Má jich čtyři sta osmdesát.', 'Děti se ptají, proč je nebe modré. Pak na to přijdou samy a mně to neřeknou.', 'Nejtišší chvíle ve třídě je, když jim čtu. Druhá nejtišší je, když se rozbije okno.', 'Čapek psal o robotech a o pejskovi a kočičce. Tak široké může být jedno srdce.'],
  babka: ['Dřív jsme neměli hodinky. Měli jsme hlad, a ten chodil přesně.', 'Kdo se směje u plotny, tomu se nepřipálí.', 'Čtu Němcovou. Ta paní kněžna je hodná, ale prádlo by po sobě nevyprala.', 'Lipový květ na nachlazení, švestka na smutek a na hloupost nic.', 'Mladí běhají, aby byli zdraví. My běhali, protože nás honil býk.', 'V životě jsem byla dvakrát v Praze. Podruhé jsem si šla pro deštník.', 'Když nemůžeš spát, počítej lidi, které máš ráda. Dojdeš dál než s ovcemi.', 'Každá vráska má jméno. Tahle je Vilémek.'],
  doktorka: ['V čekárně je dneska plno. Polovina jsou zdraví a přišli si popovídat. To je taky léčba.', 'Předepsala jsem Kučerovi klid. Vyměnil si ho s manželkou za okurky.', 'Smích je nejlepší lék. Na zlomenou nohu ale dávám sádru.', 'Kdo chodí na rozhlednu, ke mně nemusí. Jen ať nahoře nepadá.', 'Vodu, prosím. Ne kávu, ne pivo. Vodu. Vím, že to bolí.', 'Internet říká, že máte tři dny života. Já říkám, že máte rýmu.', 'Alena je lepší než rentgen. Pozná simulanta podle chůze.', 'Srdce mám ráda. Poslouchám ho celý den a nikdy se neopakuje.'],
  zubar: ['Nit, kartáček, pasta. A kladivo, to je vtip.', 'Dneska jsem trhal osmičku. Bránila se jako hrad.', 'Lojza se bojí vrtačky. Tonda s ní pracuje a bojí se taky.', 'V křesle všichni souhlasí. Nemůžou totiž mluvit.', 'Zuby jsou jako přátelé. Když si jich nevšímáš, odejdou.', 'Nejlepší pacient je kůň. Otevře a nekecá.'],
  fyzio: ['Klára běhá. Kučera kope. Dvořák sedí. A všichni mají stejně bolavé rameno.', 'Rovná záda, nahoru hlavu. Teď vypadáš jako starosta, tak trochu povol.', 'Míč není na hraní. Dobře, je. Ale sedni si na něj zdravotně.', 'Kdo zvedá z kolen, ten zvedá dlouho.', 'Sto šedesát schodů na rozhlednu, to je celá moje ordinace zadarmo.', 'Protáhni se jako kočka. Kočka v životě nebyla na rehabilitaci.'],
  lekarnice: ['Dočetla jsem detektivku. Vrah byl zahradník a použil špatnou dávku.', 'Na rýmu kapky, na smutek čokoláda, na zvědavost Zdena.', 'Některé lékárny mají ticho. My máme Zdenu a Jarmilu.', 'Sirup chutná hrozně schválně. Jinak by ho Kuba pil k obědu.', 'Přečtěte si příbalový leták. Je to nejsmutnější povídka, jakou znám.', 'Bylinky sušit ve stínu. Lidi taky.'],
  straznik: ['Sherlock Holmes měl Watsona. Já mám radar a kočku.', 'Dneska jsem vyřešil případ. Ztracené klíče. Moje.', 'Zločinnost v obci: nula. Když nepočítám Vomáčkův vtip.', 'Lojzo na kole zvoní na všechno, co se hýbe. I na mě.', 'Uniforma mi dodává vážnost. Žena říká, že i kila.', 'Kdo ukradl z návsi květináč, ať ho vrátí. Už vím, že to byl vítr, ale ať to slyší.'],
  pokladni: ['Zákaznická karta? Já jsem Nikola, to stačí.', 'Pan Dvořák chodí jen na ochutnávku. Už ji máme jen kvůli němu.', 'Jednou jsem píp řekla knězi po amen.', 'Fronta je dneska jako v kině. Jen ten film je o rohlících.', 'Leták si vezměte. Je v něm křížovka a jedna pravda.', 'Banány naproti, trpělivost u mě.'],
  kluk: ['Byl jsem na rozhledně! Naše škola je odtamtud malinká. Konečně.', 'Umím vyjmenovat všechny hráče. Jsou tři.', 'Paní učitelka nám čte o Robinsonovi. Já bych tam vzal míč.', 'Lojza na kole umí jet bez držení. Než přijde pan Havel.', 'Víš, kolik je sedm krát osm? Já taky ne. Jsme na to dva.', 'Až mi vypadne zub, koupím si půl kopačky.', 'Honzík je malý, ale kope jako velký kůň.', 'Četl jsem celou stránku. A na druhé straně byla další!'],
  kluk2: ['Větrník má tři vrtule. Kdyby měl čtyři, uletí.', 'Mám v krabici brouka jménem Jirásek. Protože má dlouhá tykadla a je starý.', 'Pod mostem bydlí pstruh. Nikomu ani slovo.', 'Vyměním dva kaštany za jedno tajemství.', 'Slyšel jsem sovu. Řekla houby.', 'Až najdu poklad, půlku dám Kubovi a půlku žábě.', 'Dědeček Dvořák umí udělat z novin loď. Plave, dokud nečteš.', 'V kapse mám devět věcí. Jedna z nich se hýbe.'],
  vomacka: ['Dona Quijota? Četl. Ten kůň za nic nemohl.', 'Ty větrníky stojí nakřivo. O dva stupně. Měřil jsem to palcem.', 'Solární panely by potřebovaly posekat. Zespoda.', 'Já pomáhám každému. I když nechce.', 'Kdysi jsem vyhrál tombolu. Husu. Pořád ji potkávám.'], ruzickova: ['Čtu znovu Babičku. Josef z ní předčítal a dělal u toho hlasy.', 'Z té rozhledny je vidět můj stánek. Tak teď musím být učesaná.', 'Včely dneska letí nízko. Buď bude pršet, nebo si povídají.', 'Kdo sází růže, ten věří na příští rok.', 'Nejlepší hnojivo je stín zahradníka.'],
  vnuk: ['Rozhledna má třicet metrů a patnáct centimetrů. Tu patnáctku nikdo neocenil.', 'Čtu dědovy zápisky podruhé. Napodruhé je slyšet, kde se smál.', 'Naučil jsem se rozeznat Alžbětu od obyčejné dýně. Alžběta se dívá.', 'Včera jsem snil o vrstevnicích. Byly teplé.', 'Pan Kučera mi vysvětlil, že rovná řádka je charakter.'], dcera: ['Vyšla jsem na rozhlednu. Nahoře jsem plakala a dole jsem se smála. Oba směry stály za to.', 'Zdena se mě ptala na všechno. Odpověděla jsem na dvě věci a ona ví osm.', 'Koupila jsem si hrnek. Vypadá to, že zůstanu na čaj. Asi dlouhý.', 'Marie mlčí stejným způsobem jako moje máma.', 'Tady se nezavírá. Dveře ani rozhovory.'],
  kucera: ['Kučera, těší mě. Tady rostou okurky a tady rostu já.', 'Zahrada se musí obejít třikrát denně. Jednou kvůli zahradě a dvakrát kvůli ženě.', 'Rýč mám po tátovi. Vyměnil jsem násadu a kov. Pořád je to on.', 'Tonda mi dělá fasádu. Už druhé jaro.', 'Slimáci? Vyjednáváme.', 'Nejlepší část dne je, když si opřu hrábě a dělám, že přemýšlím.', 'Čapkův Zahradníkův rok mám na nočním stolku. Je to o mně, jen mladší.', 'Rajče se nedá uspěchat. Tchyně taky ne.'],
  kucerova: ['Dobrý den! Pozor, tady je zametené.', 'Zametám ráno a večer. Mezitím chodí Kučera.', 'Na stánku mám mrkev, rajčata a novinky. Novinky jsou zadarmo.', 'Kdo má čistý chodník, má čisté svědomí. A Vomáčka má vysavač.', 'Vy jste ten od chaty? Zdena říkala, že jste větší.', 'Koště vydrží rok. Chlap taky, než se naučí zouvat.', 'Vezměte si okurku. Jen tak. Ať máte důvod přijít zas.'],
  maruska: ['Pšš. Spí. Asi tak čtyři minuty.', 'Chodím s kočárkem dokola. Znám tu už každou dlaždici jménem.', 'Dneska jsem vypila kávu teplou. To je svátek.', 'Říkají, že to uteče. Zatím to hlavně kouše.', 'Kdybyste slyšel ve tři ráno zpívat Skákal pes, to jsem já.', 'Vyvezu ho na kopec k rozhledně. Dolů už pojede sám. Dělám si legraci!', 'Usmál se! Viděl jste to? Nebo to byl prd.'],
  lojza: ['Cink cink! Kolo má přednost a já mám dobrou náladu.', 'Auto? To je kolo pro líné.', 'Jezdím sem a tam. Tam je to do kopce a sem z kopce. Nebo obráceně.', 'Tonda leze po žebříku, já šlapu. Někdo tu vesnici pohánět musí.', 'Kovář mi seřídil brzdy. Teď brzdí i svědomí.', 'Kdybych měl na kole větrník, osvítím půl vsi.', 'V Karlově hospodě mám svoji židli. Pozná se podle montérek.'],
  dvorak: ['Sedněte si. Lavička je delší než můj den.', 'Byl jsem čtyřicet let výpravčí. Pořád koukám na hodinky, když jde Vilém.', 'Čtu včerejší noviny. Už vím, jak to dopadlo, a jsem klidnější.', 'Lidi dneska spěchají. Vlak taky spěchal a stejně čekal na zelenou.', 'V kapse mám bonbony. Pro děti. A pro sebe, když se nikdo nedívá.', 'Verneův pan Fogg objel svět za osmdesát dní. Já sedím osmdesát let a svět objel mě.', 'Dneska jsem viděl sedm lidí a jeden pozdrav. Ten byl váš.', 'Klobouk se smeká před dámou, před pohřbem a před dobrým gulášem.'],
  zdena: ['Já nic neříkám. Ale slyšel jste to o tom koštěti?', 'Vy jste od té chaty za lesem! Všechno vím. Skoro.', 'Já nejsem zvědavá. Já jsem informovaná.', 'Jarmila to řekla mně a já to říkám jen vám. A Janě. A Karlovi.', 'Viděla jsem vás na rozhledně. Mával jste. Nebo jste se škrábal?', 'Pomluva je, když to není pravda. Tohle je zpravodajství.', 'Kdybych tu nestála, kdo by věděl, že se nic neděje?'],
  jarmila: ['Zdenu neberte vážně. Ale poslouchejte ji, většinou to sedí.', 'Šla jsem jen pro mléko. To bylo v osm.', 'Dneska jsem mlčela celou minutu. Zdena si myslela, že je mi zle.', 'Máte hezky vyčištěné boty. To tady hned uvidí všichni.', 'Čtu detektivky, ale konec si čtu první. Nerada mám překvapení.', 'V tašce mám cibuli, noviny a trpělivost. Ta je nejtěžší.', 'Kašna dneska hezky šumí. Aspoň někdo mluví k věci.'],
  betka: ['Neviděl jsi Honzíka? Schoval se a já ho nehledám schválně.', 'Umím skákat přes švihadlo do sto. Pak neumím počítat.', 'Mám nový zub! A díru, kde byl starý.', 'Budu princezna a taky bagristka.', 'Pan Dvořák mi dal bonbon. Byl starší než já.', 'Křídou jsem nakreslila slunce. Teď už nemůže pršet.', 'Anička má slepici, co umí utíkat z vězení!'],
  honzik: ['Já mám babu! Vlastně nemám. Vlastně mám.', 'Skóroval jsem hlavou! Omylem, ale platí to.', 'Kuba říká, že jsem malý. Já jsem jen daleko.', 'Tonda mi půjčil helmu. Teď můžu jíst i špenát.', 'Chci na větrník! Aspoň jednou dokola!', 'Máma říká domů, až se rozsvítí lampy. Já jim fandím, ať nesvítí.', 'Našel jsem žížalu a pojmenoval ji Vlak.'],
  tonda: ['Nesahat, je to mokré! Teda to zelené. To bílé je od loňska.', 'Z žebříku je svět přehlednější. A pivo dál.', 'Hotovo bude, až to bude hotové. To je stavařská poučka.', 'Kučera říká, že je to křivé. Křivý je dům, já jsem rovný.', 'Helma je základ. Druhý základ je svačina.', 'Byl jsem na té rozhledně jako první. Přivrtával jsem ceduli.', 'Lojza mi drží žebřík. Morálně. Z hospody.'],
  klara: ['Nemůžu zastavit, mám tep!', 'Ještě kolečko! A pak ještě jedno, protože jsem lhala.', 'Běhám na rozhlednu a zpátky. Nahoře si vždycky řeknu, že už nikdy.', 'Studuju ve městě, ale dýchat jezdím sem.', 'Ve sluchátkách mám Verna. Kolem světa mi vychází na dvanáct kilometrů.', 'Pojďte taky! Nemusíte rychle. Stačí před Dvořákem.', 'Marek z rehabilitace říká odpočívat. Tak odpočívám při běhu.'],
  ferda: ['Tahle lampa mi rozumí. Svítí a neskáče mi do řeči.', 'Dobrý večer! Aha, je ráno. Tak dobré ráno i večer, ať je to vyřízené.', 'Já nejsem opilý. Já jsem jen dobře naladěný a špatně postavený.', 'Hoří, hoří, hvězdička, já mám v botě knedlíčka! To jsem složil sám.', 'Ztratil jsem klíče. Nebo dům. Jedno z toho určitě.', 'Kdysi jsem slíbil, že přestanu. A taky jsem přestal slibovat.', 'Ta kašna mrká. Já na ni mrkl první, to přiznávám.', 'Chodník se dneska nějak vlní. Asi bude bouřka.', 'Tamten kocour je starosta. Nebo naopak. Oba na mě koukají stejně.', 'Pozor, schod! Aha. To byla čára.', 'Pil jsem na zdraví celé vsi. Proto jste všichni tak zdraví. Není zač.', 'Holadrijá, louko má, tráva je ti po kolena! Druhou sloku mám u Karla.'],
  mickova: ['Vaňku, Nováku, Princezno, Dvojko, Účetní! Jdeme domů. Nebo nejdeme. Rozhodněte se.', 'Nemám pět koček. Pět koček má mě.', 'Pojmenovala jsem je po starostech. Taky pořád spali a chtěli jíst.', 'Nehlaďte Nováka proti srsti. Politicky je to citlivé.', 'Dřív jsem měla manžela. Ten taky předl, ale nechytal myši.', 'Princezna dneska nemluví. Dala jsem jí špatnou misku.', 'Čtu jim na dobrou noc o Mikešovi. Vaněk se u toho vždycky otočí zády.', 'Na kabátě mám tři kočky, i když žádná není na mně.', 'Kočka má devět životů. Účetní to má spočítané a dva si schovala.', 'Vidíte, jak vás pozorují? To znamená, že vás mají rády. Nebo že máte v kapse salám.'],
  dezo: ['Ahoj, gadžo! To je u nás doma slovo pro souseda, co ještě nepřišel na oběd. Tak přijď.', 'Přes den řídím autobus, večer housle. U obojího musíš vědět, kdy přibrzdit.', 'Housle jsou po dědovi. Smyčec po tátovi. A hlad po mně mají děti.', 'Lidi si nejdřív podupávají. Pak tancují. Pak hledají klíče.', 'Rozárka je na počty po Iloně. Já umím počítat do čtyř a pak zase od jedné.', 'Jízdní řád je taky muzika. Jen ho nikdo netančí.', 'Děda říkal: kdo hraje rychle, je mladý, kdo hraje pomalu, je zamilovaný.', 'Patrik chytá penalty a já zatáčky. Oběma nám tleskají, až když to vyjde.'],
  ilona: ['Dobrý den! Ochutnejte. Ne, celý. Půlku ochutnává jen ten, kdo mi nevěří.', 'Tajemství těsta? Teplé ruce a neposlouchat Deža, když říká, že už to stačí.', 'S babičkou Novotnou se hádáme o koláče už šest let. Je to moje nejlepší přátelství.', 'V jedné ruce plech, v druhé Patrikovy kopačky. A pak se divte, že to voní zvláštně.', 'Dežo hraje a já peču. On nakrmí uši, já zbytek.', 'Rozárka mi spočítala, že jsem upekla jedenáct tisíc koláčů. A že z toho Dežo snědl polovinu.', 'Kdo odejde od mého stánku hladový, ten šel jen kolem.'],
  rozarka: ['Víš, že na rozhlednu je sto šedesát schodů? Já šla po dvou, takže osmdesát.', 'Umím z hlavy násobilku do dvaceti. Kuba umí násobilku do oběda.', 'Až budu velká, spočítám hvězdy. Zatím mám levou polovinu.', 'Táta hraje na tři čtvrtě. To je sedmdesát pět procent.', 'Paní učitelka říká, že jsem jí snědla všechny příklady.', 'Panák má deset políček. Bětka skáče na jedenácté.', 'Mám tajný deník. Je v šifře. Klíč je sedm.'],
  patrik: ['Kopni mi! Kamkoliv! Tam ne.', 'Brankář je jediný, kdo smí být na zemi a nikdo mu neřekne, ať vstane.', 'Rukavice mám po bráchovi z města. Voní po vítězství. A po gumě.', 'Dneska nula obdržených. Taky nula zápasů, ale to se nepočítá.', 'Kuba střílí, Vojta sbírá žáby a já to všechno chytám.', 'Mamka říká, že chytám všechno kromě hrnce, když padá.', 'Jednou budu chytat za republiku. Zatím chytám za branku.'],
  sestra: ['Dobrý den, objednaný? Nevadí. Posaďte se, dneska nikdo není.', 'Další, prosím! Aha, vy jste jen na návštěvě.', 'Paní doktorka hned bude. Hned je u nás deset minut.', 'V čekárně se nešeptá. Všichni pak poslouchají ještě víc.', 'Tlak vám můžu změřit i jen tak. Uklidňuje to hlavně mě.', 'Pan Dvořák má u nás svou židli. Prý je tu líp topeno.', 'Kapesníky jsou vpravo, odvaha vlevo.'],
};

/* co říká rodina a sousedi v jednotlivých obdobích navíc: jaro, léto, podzim, zima */
export const KECY_VIC = {
  h: [['Vidíš ty větrníky? Vypadají, jako by mávaly.', 'Na jaře mám pocit, že stihneme všechno. V květnu mě to přejde.', 'Dneska jsem otevřela okno a vletěl motýl. Dala jsem ho na seznam hostů.'], ['Večer si sedneme ven. Bez telefonu a s melounem.', 'Vlčák našel stín a nehodlá se o něj dělit.', 'Kdybys jel do vsi, vezmi rohlíky. A drby od Zdeny.'], ['Ráno byla mlha a dům vypadal, že pluje.', 'Čaj je v konvici a svetr na židli. Víc podzim nepotřebuje.', 'Dneska uklidíme zahradní nábytek. Jo, říkám to každý den.'], ['V kamnech praská a venku mlčí. To mám ráda.', 'Dala jsem ptákům do krmítka. Hádají se jako starosta s Karlem.', 'Rukavice jsou v šuplíku. Obě levé.']],
  t: [['Peču mazanec. Kocour se tváří, že mi pomáhá.', 'Učitelka mi půjčila knížku. Dneska nečekej večeři.', 'Kvete šeřík a já nic nestíhám. Stojí to za to.'], ['Udělala jsem limonádu. Kyselou, jak má být.', 'Četla jsem na dece a usnula na straně osm. Už potřetí.', 'Kdo mi vypil ledové kafe? Vousy tě prozradily.'], ['Voní skořice. To znamená, že je na světě pořádek.', 'Dočetla jsem Robinsona. Taky bych chtěla ostrov. S troubou.', 'Z listí jsem udělala věnec. A z věnce zase listí, vlčák pomáhal.'], ['Peču jedenáct druhů. Deset z nich jsou vanilkové rohlíčky.', 'Čtu si u kamen. Neruš, zrovna se tam vraždí.', 'Mráz namaloval na okno kapradí. A neumí to smazat.']],
  a: [['Viděla jsem čápa! Nebo to byl větrník.', 'Pampelišky jsou zlaté peníze. Nasbírala jsem milion.', 'Naučila jsem Karamelku chodit po schodech. Dolů to dělá zadkem.'], ['Byla jsem na rozhledně a viděla jsem naši skluzavku! Byla prázdná. Tak jsem běžela domů.', 'Mám pihu navíc. Spočítala jsem je.', 'Nakreslila jsem tě. Jsi ten s velkýma rukama.'], ['Nasbírala jsem šípky, žaludy a jednoho šneka. Šnek se vrátil.', 'Větrníky dneska spěchají. Asi na oběd.', 'Udělala jsem draka z papíru. Létá jen dolů.'], ['Andělíčky do sněhu se dělají zády. Pudl to dělá břichem.', 'Paní učitelka nám čte o sněhové královně. Já bych jí dala čaj.', 'Slepice nechtějí ven. Já je chápu, taky nemám boty na peří.']],
  b: [['Ledoví muži přijdou v květnu. Zmrzlého nikoho nepustíme do záhonu.', 'Kompost je banka. Vložíte slupky a vyberete rajčata.', 'Slyšel jste první kukačku? Měl jste mít v kapse drobné.'], ['Dneska bych zalévala i mraky, kdyby se dalo.', 'Mšice vyženete mýdlem. Nebo slunéčkem sedmitečným, to nechce peníze.', 'Čapek psal, že zahradník si přeje, aby nedělali kytky zespoda. Měl dobré koleno i pero.'], ['Dýně necháme dýchat. Na slámě, ne na televizi.', 'Listí pod keře, prosím. Ježek vám poděkuje.', 'Cibule tulipánů do země. Zakopáváme si jaro.'], ['Prohlížím si katalogy semen. To je moje detektivka.', 'Pod sněhem je tráva zelená. Jen to nikomu neříká.', 'Jmelí visí, koláč se peče a já jsem spokojená.']],
  v: [['Teď se nesmí šlápnout na trávník do května. Ani myslet na to.', 'Učitelka chce, abych četl knížky. Já už je všechny znám podle hřbetů.', 'Krtek. Zase. Vedeme válku. On vyhrává, ale já mám víc řečí.'], ['Zalívám v noci. Aby to neviděl úřad.', 'Na rozhledně jsem byl. Je z ní vidět, kdo neseká.', 'Meloun jsem pěstoval taky. Byl jako hrášek, ale chuť měl.'], ['Podzim je nejhorší. Listí nemá žádnou kázeň.', 'Alžběta měla včera narozeniny. Koupil jsem jí deku.', 'Dneska jsem vysál tři stromy.'], ['Sníh odhazuju k vám. Teda od sebe. Vyjde to nastejno.', 'Zima je dobrá. Trávník mlčí a já s ním.', 'Čtu tu Odysseu. Potřetí. Pořád jede domů.']],
  r: [['Dneska jsem otevřela úl a zavoněl březen.', 'Sazenice mají radši, když se na ně mluví. Vomáčku ale nemusí.', 'Na jaře mi Josef vždycky nosil první fialku. Teď si ji nosím sama a taky voní.'], ['Med teče a léto s ním.', 'V poledne zavírám stánek a otevírám okno.', 'Lípa kvete. Zavřete oči, to je celé kázání.'], ['Zavařila jsem léto do dvaceti sklenic.', 'Listí na hrobě neuklízím hned. Josef měl podzim rád.', 'Šípkový čaj. Trpělivost s cukrem.'], ['Včely se teď drží za ruce a hřejí se. Taky by se nám to hodilo.', 'Pletu šálu. Neptejte se pro koho, je zelená jako jeho plot.', 'V kamnech hoří jabloň. Voní i kouřem.']],
};

/* popovídat si: malé rozhovory s hrdinou, vybírají se postupně */
const pov = o => Object.fromEntries(Object.entries(o).map(([k, t]) => [k, cti(t)]));
export const POVIDANI = pov({
  h: `
h: Kdyby hořelo, co bys zachránil první?
j: Tebe.
h: A pak?
j: Seznam. Abych věděl, co dál.

h: Víš, co mi na tom všem chybí nejmíň? Výtah.
j: A co nejvíc?
h: Nic. A to mě občas děsí. Tak si vždycky vymyslím, že potřebujeme novou konvičku.

h: Tereza mi vykládala o Pýše a předsudku. Dvě stě stran se nemají rádi a pak se vezmou.
j: My jsme to zvládli za jedno léto.
h: Protože jsi neměl kočár. Měl jsi trakař.`,
  t: `
t: Čtu Verna. Vsadili se, že objedou svět za osmdesát dní.
j: A stihli to?
t: Neprozradím. Ale mně trvá osmdesát dní najít druhou ponožku.

t: Kdybys mohl být postava z knížky, kdo bys byl?
j: Robinson. Měl klid a kozu.
t: Ty máš klid, kozu, dvě sestry a Vomáčku. To je Robinson pro pokročilé.

t: Víš, proč se těsto musí nechat odpočinout?
j: Protože je unavené?
t: Protože já jsem unavená. Těsto to jen dělá se mnou.`,
  a: `
a: Kdo je silnější, vlk, nebo sto slepic?
j: Vlk.
a: Ale sto slepic a Pipina!
j: Tak to nevím. To bych nechtěl být vlk.

a: Proč se větrníky točí všechny na jednu stranu?
j: Protože se dohodly.
a: A slepice se nikdy nedohodnou.
j: Proto nesvítí.

a: Paní učitelka četla, jak Gulliver byl obr a přivázali ho provázkama.
j: A co ty na to?
a: Já bych mu dala housku a on by nám postavil druhý dům.`,
  b: `
b: Víte, co je na zahradě nejtěžší?
j: Rytí?
b: Odejít od ní večer domů a nedívat se zpátky.

b: Mám doma Čapkův Zahradníkův rok. Celý ohmataný od hlíny.
j: A co radí?
b: Že máme čekat. A u čekání klečet, aby to vypadalo jako práce.

b: Rostliny mají paměť. Tahle růže pořád ví, že jsem ji loni ostříhala nakřivo.
j: A zlobí se?
b: Kvete. To je její způsob.`,
  v: `
v: Já jsem četl všechno. Němcovou, Jiráska, i ten telefonní seznam.
j: A co bylo nejlepší?
v: Seznam. Tam jsem byl taky.

v: Kdyby Robinson uměl sekat trávu, nemusel tam bejt osmadvacet let.
j: Jak to?
v: Někdo by si ho všimnul z lodi. Pruhy jsou vidět zdálky.

v: Slyšel jsem, že na té elektrárně ze slunce maj málo stínu.
j: To je u ní v pořádku.
v: Já jim nabíd slunečník po Alžbětě. Ani neodepsali.`,
  r: `
r: Josef neuměl tancovat. Zato uměl stát vedle mě tak, že to vypadalo jako tanec.
j: To je hezké.
r: Šlapal mi u toho na nohu. Ale to do vzpomínek nepatří.

r: Večer čtu nahlas. Ze zvyku.
j: A kdo poslouchá?
r: Růže. A myslím, že za plotem i Vomáčka. Včera na konci kapitoly zakašlal dojetím.

r: Víte, proč včelám nevadí, že žijí jen pár týdnů?
j: Proč?
r: Protože nikdy nepočítají, kolik jich zbývá. Jen kolik kvete.`,
  H: `
H: Víš, jak poznáš dobrou hospodu?
j: Podle piva?
H: Podle toho, že zná tvoje trápení a nalije ti dřív, než ho řekneš.

H: Kroužek čte Švejka. Od té doby si všichni objednávají pivo s historkou.
j: A platí i tu historku?
H: Tu mi vracejí s úrokem.

H: Můj děda tu točil pivo, když ještě silnice byla rybník.
j: A co se změnilo?
H: Silnice. Vomáčkův děda tu taky věděl všechno nejlíp.`,
  S: `
S: Přemýšlím, že bychom rozhledně dali jméno.
j: Třeba Bláhova?
S: To jsem neřekl já. To řekl občan. Zapište to!

S: V knize o Donu Quijotovi mu slíbí, že Sancho bude místodržící ostrova.
j: A byl?
S: Byl. A rozhodoval spravedlivě. Pak toho měl dost a šel domů k oslovi. Tomu já rozumím.

S: Kolik lidí podle vás poslouchá moje projevy?
j: Všichni.
S: Děkuji. A teď pravdu.
j: Kašna.`,
  K: `
K: Železo se nedá obelhat. Buď je teplé, nebo není.
j: A lidi?
K: Lidi jsou vlažní. S tím se blbě pracuje.

K: Učitelka mi četla, jak Odysseus stavěl postel z olivovníku, co rostl v domě.
j: To je dobrý truhlář.
K: To je dobrý manžel. Na takovou postel si někdo počká i dvacet let.

K: Kdybych nebyl kovář, byl bych hodinář.
j: S těma rukama?
K: Věžní. Věžní hodinář.`,
  L: `
L: Četl jsem.
j: Vy? A co?
L: O muži, co šel do lesa a nevrátil se.
j: A jak to dopadlo?
L: Dobře. Byl tam klid.

L: Poslouchej.
j: Nic neslyším.
L: Tak ještě jednou.
j: Aha. Datel.
L: Za rok tě to naučím celé.

L: Vlk tu byl. Před stopadesáti lety.
j: A chybí vám?
L: Srnám ne.`,
  F: `
F: Dostojevského jsem četl měsíc. Pak jsem měsíc chodil mlčky.
j: A co potom?
F: Potom jsem si dal u Karla guláš a svět se zase poskládal.

F: Lidé se mě ptají, jestli mají psi duši.
j: A co jim říkáte?
F: Že o psech pochyby nemám. U lidí je to práce na celý život.

F: Víte, proč je kostelní věž špičatá?
j: Aby ukazovala nahoru?
F: Aby na ní neseděl Vomáčka.`,
  P: `
P: Kdybych měl napsat knihu, byla by samé adresy.
j: A příběh?
P: Ten je mezi nimi. Kdo se odstěhoval, kdo se vrátil a kdo má novou schránku pro dva.

P: Kurýr carův jel přes celou Sibiř s jedním dopisem.
j: Vy byste taky jel?
P: Já bych ho dal na přepážku. Ale prvních sto metrů bych jel statečně.

P: Nejradši nosím dopisy psané rukou.
j: Voní?
P: Některé. A jeden před lety plakal. Byl celý rozpitý.`,
  U: `
U: Kdybyste si měl vzít na ostrov jednu knihu, která by to byla?
j: Jak postavit loď.
U: To mi v kroužku řekl i Vomáčka. Musím změnit otázku.

U: Dnes jsme četli Malou mořskou vílu od Andersena.
j: A děti?
U: Kluci dělali, že jim něco spadlo do oka. Všem naráz.

U: Víte, co mají společného Ferda, Sherlock a naše Zdena?
j: Všude jsou první?
U: A všude něco najdou. Jen Zdena to neřeší, ta to rozhlásí.`,
  N: `
N: Posaď se. Řeknu ti pohádku.
j: Už jsem velký.
N: Právě. Malí ji nepotřebují. Byl jeden a měl všechno. A pak si sedl na lavičku a zjistil, že ano.

N: Moje máma uměla předpovídat počasí podle koček.
j: A vycházelo to?
N: Kočkám ano.

N: V Babičce je nejhezčí, jak všem dá chleba, než se zeptá, co chtějí.
j: To děláte taky.
N: No vidíš. A to jsem jí to neřekla.`,
  J: `
J: Víš, co se prodává nejvíc, když prší?
j: Deštníky?
J: Čokoláda. Deštník má každý. Čokoládu má každý jen do soboty.

J: Kdybych měla psát román, začínal by u pultu.
j: A končil?
J: Taky. Ale mezitím by jeden zákazník přestal chodit pro rohlíky a začal chodit kvůli mně.`,
  D: `
D: Víte, kdo mi dal nejlepší radu na celé studium? Uklízečka.
j: Jakou?
D: Dívejte se na boty. Nemocný člověk si je nezaváže.

D: Doktor Watson napsal o jednom pacientovi čtyři romány.
j: A vy?
D: Já o Vomáčkovi čtyři šanony. A pořád je zdravý.`,
  C: `
C: Kdyby se tu stal zločin, měl bych ho do rána.
j: Podle stop?
C: Podle Zdeny.

C: Čtu Sherlocka Holmese pod lavicí. Teda pod pultem.
j: Naučil jste se něco?
C: Že mám nosit čepici. Bez ní nikdo nevěří závěrům.`,
  X: `
X: Děda psal, že louka se nedá změřit, jen obejít.
j: A tys ji změřil.
X: Změřil. A pak jsem ji obešel. Vyšla větší.

X: Marie mi čte z Babičky. Dělá u toho hlasy.
j: Josef je dělal taky.
X: Já vím. Říkala, že jednu z nich má po něm.`,
  Y: `
Y: Celý život jsem si myslela, že nemám kam jet na prázdniny.
j: A teď?
Y: Teď mám kam jet a nemám proč odjíždět.

Y: Máma mi četla Andersena. To o ošklivém káčátku.
j: To je hezké.
Y: Vždycky u něj zavřela oči. Až tady jsem pochopila, že myslela sama sebe.`,
  Ku: `
Ku: Máte pravítko?
j: Nemám.
Ku: Tak to nejste zahradník, ale umělec. Vaše mrkev bude mít osobnost.

Ku: Okurky letos natruc rostou do kopce.
j: A co s nimi?
Ku: Nic. Žena je zavaří a jsou zase rovné. Ve sklenici se každý srovná.`,
  Kv: `
Kv: Padesát let zametám ten samý chodník.
j: A nebaví vás to někdy?
Kv: Ale ano. Vždycky když končím.

Kv: Víte, co je tajemství dlouhého manželství?
j: Láska?
Kv: Dvě lopaty. Aby se nehádali o jednu.`,
  Mr: `
Mr: Víte, co je luxus? Dojít si na záchod sama.
j: To zní rozumně.
Mr: Malý na mě pak kouká, jako bych byla na dovolené.

Mr: Čtu mu Erbena. Nic jiného ho neuspí.
j: To nejsou zrovna milé pohádky.
Mr: On usne u rytmu. Já pak nespím u obsahu.`,
  Lo: `
Lo: Víš, kolik kilometrů jsem najel?
j: Kolik?
Lo: Taky nevím. Ale řetěz už jo.

Lo: Chtěl bych jednou dojet na kole až k moři.
j: Tak proč nejedeš?
Lo: V pátek je tu guláš.`,
  Dv: `
Dv: Čtyřicet let jsem mával vlakům.
j: Smutné povolání?
Dv: Kdepak. Všichni mi mávali zpátky. Zkuste to někdy v kanceláři.

Dv: Neruda psal o panu Vorlovi, co si otevřel krámek a nikdo k němu nešel.
j: To je smutné.
Dv: Proto u Jany kupuju bonbony, i když nemám zuby.`,
  Zd: `
Zd: Tak co je u vás nového? Já nic neřeknu.
j: Nic zvláštního.
Zd: Aha! Takže něco tajíte. To si zapamatuju.

Zd: Věděl jste, že Shakespearova Julie na to měla jen čtyři dny?
j: Na co?
Zd: Na všechno! Seznámení, svatbu i průšvih. Tady by to trvalo do dožínek.`,
  Ja: `
Ja: Zdena si myslí, že vím všechno.
j: A víte?
Ja: Vím. Ale nechávám ji hádat, má pak o čem mluvit.

Ja: Kdybych napsala knihu, jmenovala by se Čtyřicet let vedle Zdeny.
j: A o čem by byla?
Ja: O tichu. Jen by tam žádné nebylo.`,
  To: `
To: Každý dům chce spadnout. My mu to jen rozmlouváme.
j: Hezky řečeno.
To: To říkal můj mistr. A pak na něj spadla polička.

To: Kučera chce fasádu jako slonovou kost.
j: A co dostane?
To: Kost ano. Slona ještě sháním.`,
  Kl: `
Kl: Víš, na co při běhu myslím?
j: Na cíl?
Kl: Na knedlíky. Cíl je u nich na talíři.

Kl: Ve městě běhám po páse. Pořád stejná zeď.
j: A tady?
Kl: Tady mě zdraví třicet lidí a honí jeden pes. To je tempo!`,
  Fe: `
Fe: Víš, proč piju?
j: Proč?
Fe: Protože mi to teče do úst. Kdyby to teklo jinam, budu mokrej.

Fe: Já jsem býval kapelník, víš to?
j: To jsem nevěděl.
Fe: Já taky ne. Říkal mi to včera Karel.

Fe: Jednou přestanu. Už mám vybraný den.
j: Který?
Fe: Pátek třicátého února. Tak si to napiš, ať to nezapomenu.
j: Ferdo, přijď k nám někdy na oběd. Hanka vaří za tři.
Fe: To se počítá. To je nejhezčí věc, co mi dneska někdo řekl. A mluvil jsem i s lampou.`,
  Mc: `
Mc: Vaněk se dneska díval z okna a povzdechl si.
j: Možná je smutný.
Mc: Ne. Viděl Bláhu. To dělají všichni bývalí starostové.

Mc: Lidé si myslí, že jsem s těmi kočkami sama.
j: A nejste?
Mc: Zkuste být sám, když vám pět tvorů sedí na novinách.

Mc: Víte, jak se kočka omlouvá?
j: Jak?
Mc: Já taky ne. Čekám na to dvacet let.`,
  De: `
De: Gadžo, slyšel jsi někdy housle brečet?
j: Jednou. Když na ně hrál Kuba.
De: To nebyl pláč, to bylo volání o pomoc.

De: Můj děda hrál na svatbách po celém kraji. Když hrál on, tancovaly i židle.
j: A ty hraješ jeho písničky?
De: Hraju. Jen je pokaždé trochu poničím, aby byly moje. Tak to dělal i on.

De: V autobuse je každé ráno ticho. Dvacet lidí a nikdo nic.
j: A co ty na to?
De: Začnu si pískat. U třetí zastávky už píská půlka vozu.`,
  Il: `
Il: Babička Novotná mi řekla, že dávám moc skořice.
j: A co vy na to?
Il: Že ona málo cukru. Pak jsme si obě přidaly a snědly to spolu.

Il: Když jsme se sem přistěhovali, nikdo nás neznal.
j: A pak?
Il: Pak jsem otevřela okno a dala na něj chladnout buchty. Do večera jsme znali všechny.`,
  Rz: `
Rz: Hádej, na jaké číslo myslím.
j: Na sedm?
Rz: To myslí všichni. Já myslím na sedm celých jedna.

Rz: Spočítala jsem, že větrník se za den otočí asi dvacet tisíckrát.
j: To se musí motat.
Rz: Proto má ta oka zavřená.`,
  Pa: `
Pa: Víš, co je na chytání nejtěžší?
j: Skočit na správnou stranu?
Pa: Počkat. Skočit umí každý.

Pa: Kuba chtěl, abych mu jednu pustil.
j: A pustil jsi?
Pa: Jednu. Ale řekl jsem mu, že to byla nejlepší střela na světě. Byl šťastný do večera.`,
  Al: `
Al: Poznám, kdo je opravdu nemocný.
j: Podle čeho?
Al: Nemluví o tom.

Al: Víte, co lidem v čekárně pomáhá nejvíc?
j: Časopisy?
Al: Že tam nejsou sami. Někdy se objednají i bez nemoci.`,
});

/* sestřička volá pacienty */
export const VOLANI = { pacD: ['Další, prosím! Paní doktorka čeká.', 'Tak kdo je na řadě? Pojďte dál.', 'Prosím do ordinace. Kabát můžete nechat, trpělivost taky.', 'Další! A kapesník s sebou.'], zubK: ['K panu zubaři, prosím. Nebojte se, už obědval.', 'Křeslo je volné! Kdo má odvahu?', 'Další k zubaři. Neutíkejte, vidím vás.'], cvik: ['Na rehabilitaci, prosím! Záda berte s sebou.', 'Marek čeká. A má dneska dobrou náladu, tak pozor.'] };

/* kolemjdoucí podle místa: z1 starší paní, z2 mladá paní, z4 starší pán, z5 mladý pán */
export const MISTNI = {
  str: [['z1', 'Já jsem jen na recept. A na kousek řeči.'], ['z1', 'Koleno mě bolí před deštěm, po dešti a při dešti.'], ['z1', 'Doktorka je hodná. Vždycky řekne, že to nic není, a já jsem uražená.'], ['z2', 'Vzala jsem si číslo a knížku. Jsem na straně sto dvacet.'], ['z2', 'K zubaři. Tvařte se prosím povzbudivě.'], ['z2', 'Sestřička je anděl. Jen ty jehly by mohla nechat doma.'], ['z4', 'Chodím sem každé úterý. Je tu teplo a hezké časopisy.'], ['z4', 'Mně nic není. Ale žena říkala, ať to zjistím.'], ['z4', 'Záda. Zvedal jsem dýni. Ona vyhrála.'], ['z5', 'Hlavně nemluvte o vrtačce.'], ['z5', 'Šlápl jsem na hrábě. Ano, i podruhé.'], ['z5', 'Už jsem na řadě? Ne? Nespěchám.']],
  mar: [['z1', 'Za mých časů byl jeden druh jogurtu a všichni jsme byli šťastní.'], ['z1', 'Nevidíte na tu cenu? Já mám brýle na čtení doma, na čtení.'], ['z2', 'Přišla jsem pro mléko. Mám svíčku, ponožky a kaktus.'], ['z2', 'Tyhle rohlíky, nebo tamty? Život je těžký.'], ['z4', 'Ta druhá fronta jede vždycky rychleji. I když je jen jedna.'], ['z4', 'Hledám droždí. Už čtvrt hodiny. Asi vykynulo a odešlo.'], ['z5', 'Seznam mám od ženy. Písmo má jako doktor.'], ['z5', 'Akce tři plus jedna. Já chtěl jeden. Teď mám čtyři.']],
  hos: [['z1', 'Já si dám jen malinovku. A ten větrník. A ten druhý.'], ['z1', 'Tady to vonělo stejně, když mi bylo dvacet.'], ['z2', 'Mají tu výbornou polévku. A ještě lepší drby.'], ['z2', 'Přišla jsem na chvíli. To bylo ve dvě.'], ['z4', 'Sedím tu od rána. Hlídám židli.'], ['z4', 'Karel točí tak pomalu, že člověk mezitím zmoudří.'], ['z5', 'Přisedněte, jestli vám nevadí fotbal.'], ['z5', 'Po práci je nejlepší práce skončit.']],
  nav: [['z1', 'Dobrý den! Hezky dnes na návsi, že?'], ['z1', 'Jdu z kostela přes koloniál ke kašně. To je můj maraton.'], ['z2', 'Nevíte, v kolik jede autobus? Já vím, ale chci si být jistá.'], ['z2', 'Byla jsem na rozhledně! Nohy mám pořád nahoře.'], ['z4', 'Lípa je letos krásná. Loni byla taky. Ona to umí.'], ['z4', 'Procházka. Doktorka říkala tisíc kroků. Počítám i zpátky.'], ['z5', 'Pěkná vesnice. Skoro jsem zapomněl, že někam spěchám.'], ['z5', 'Přišel jsem se podívat na ty větrníky. Jsou větší než moje plány.']],
  kol: [['z1', 'Jana má nejlepší chleba. A nejlepší zprávy.'], ['z2', 'Potřebuju mouku, cukr a někoho, kdo to upeče.'], ['z4', 'Beru to samé co včera. Už to bude třicet let.'], ['z5', 'Mají tu i hřebíky! To je civilizace.']],
  ura: [['z1', 'Jdu si pro razítko. Beru si svačinu.'], ['z2', 'Chtěla bych jen podpis. Starosta mi k němu dává projev.'], ['z4', 'Podávám stížnost na holuby. Písemně, aby si ji mohli přečíst.'], ['z5', 'Prý potřebuju formulář o tom, že nepotřebuju formulář.']],
  dom: [['z1', 'Pleju. Plevel je jediná rostlina, která mě nikdy nezklamala.'], ['z2', 'Zkouším zahradu. Zatím zkouší ona mě.'], ['z4', 'Tady budou brambory. A tamhle taky.'], ['z5', 'Koupil jsem dům se zahradou. Tu zahradu mi zamlčeli.']],
  trh: [['z1', 'V sobotu na trh, v neděli do kostela, a v pondělí mě bolí nohy.'], ['z2', 'Tyhle jahody voní jako prázdniny!'], ['z4', 'Smlouvat se má. Je to sport pro starší.'], ['z5', 'Už jsem ochutnal devět věcí a nekoupil nic. Jsem talent.']],
  kos: [['z1', 'Tiše. Otec Tomáš zrovna hledá brýle.'], ['z2', 'Mně se tu nejvíc líbí to světlo z oken.'], ['z4', 'Třetí lavice, vlevo. Moje místo od křtin.'], ['z5', 'Já jsem tu kvůli varhanám.']],
  kin: [['z1', 'Film jsem viděla třikrát. Pokaždé to dopadne stejně a já stejně pláču.'], ['z2', 'Pšš, už to začíná!'], ['z4', 'Dřív se v kině kouřilo a film se trhal. To byla romantika.'], ['z5', 'Popcorn došel. Došel u mě.']],
  hri: [['z1', 'Běžte, kluci! Kdo to vlastně hraje?'], ['z2', 'Lipová! Lipová!'], ['z4', 'V sedmdesátém bychom to dali. Teď to dáme aspoň do novin.'], ['z5', 'Rozhodčí! Aha, my žádného nemáme.']],
  vse: [['z1', 'Dobrý den přeju. Vy jste ten od chaty, viďte?'], ['z1', 'Pozdravujte doma! A slepice taky.'], ['z1', 'Dneska je krásně. I kdyby pršelo.'], ['z2', 'Ahoj! Nebo dobrý den? Já to nikdy nevím.'], ['z2', 'Hezký den! Já musím, běží mi trouba.'], ['z2', 'U vás na louce to prý voní medem až na silnici.'], ['z4', 'Zdravíčko. Jak jde hospodářství?'], ['z4', 'Tak co, sejete, nebo už sklízíte?'], ['z4', 'Vaše auto znám. Červené a slušně parkuje.'], ['z5', 'Čau. Nevíš, kde se tu dá sehnat klid?'], ['z5', 'Zdar! Vidíš ty větrníky? Paráda.'], ['z5', 'Nazdar, sousede od lesa.']],
};
