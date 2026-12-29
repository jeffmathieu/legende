/* Alle beslissingen.
   Gebeurtenis: k soort, w moment (pre, mid, moment), s sport (weglaten = beide), if voorwaarde, need vlag van eerder, t titel, x tekst, o opties.
   Optie: l knop, t karakter dat helpt (+20%), p kans op a (anders b), a/b = [tekst, gevolgen].
   Gevolgen: c coach, r kleedkamer, f fans, b fysiek, a niveau, p potentieel, w jaarlonen, perf vorm, team ploeg, out deel van het seizoen gemist, flag onthouden */
const young = S => S.age <= 21, old = S => S.age >= 31, star = S => S.abil >= 84, key = S => S.share > .6, fringe = S => S.share < .45;
const EVENTS = [
// ---------- beide sporten: coach
{ id: "bench", k: "Coach", w: "pre", if: fringe, t: "Niet in de basis", x: "Coach {coach} leest de ploeg voor. Jouw naam valt niet. Na de training staat zijn deur nog open.", o: [
  { l: "Vragen wat er beter moet", a: ["Hij waardeert dat je komt vragen in plaats van klagen. Je krijgt drie concrete werkpunten mee.", { c: 9, a: .6 }] },
  { l: "Eisen dat je speelt", p: .3, t: "leider", a: ["“Eindelijk iemand met lef.” Je krijgt je kans.", { c: 6, perf: .06 }], b: ["“Je speelt wanneer ik het zeg.” Het gesprek duurt veertig seconden.", { c: -13 }] },
  { l: "Je agent naar de pers laten lekken", p: .4, a: ["De fans nemen het voor je op en de coach voelt de druk.", { f: 8, c: -6, perf: .04, flag: "wantout" }], b: ["Iedereen weet meteen waar het lek zit.", { c: -14, r: -7 }] }] },
{ id: "newcoach", k: "Coach", w: "pre", if: S => S.now.newCoach, t: "Een nieuwe coach", x: "{club} stelt {coach} aan. Op dag één vraagt hij je om een andere rol, met meer loopwerk en minder vrijheid.", o: [
  { l: "De rol aanvaarden", a: ["Je cijfers zijn minder mooi, maar hij bouwt zijn ploeg rond jouw discipline.", { c: 16, perf: -.05, team: .8 }] },
  { l: "Uitleggen waar jij het best rendeert", p: S => .3 + S.abil / 400 + (S.trait === "leider" ? .1 : 0), a: ["Hij tekent het plan opnieuw, met jou in het midden.", { c: 9, perf: .08 }], b: ["Hij knikt, en geeft de rol aan iemand anders.", { c: -11 }] },
  { l: "Ja zeggen, je eigen zin doen", p: .35, t: "flair", a: ["Het werkt. Niemand stelt nog vragen.", { perf: .1, f: 6 }], b: ["Bij de videoanalyse staat jouw naam op elke tweede beeldenreeks.", { c: -15 }] }] },
{ id: "subbed", k: "Coach", w: "mid", t: "Gewisseld", x: "Je voelt dat het je avond wordt. Dan zie je jouw nummer op het bord. {coach} steekt zijn hand uit als je langs de bank loopt.", o: [
  { l: "Handen schudden en gaan zitten", a: ["Niemand schrijft erover. Precies goed.", { c: 6, r: 3 }] },
  { l: "Meteen de spelerstunnel in", a: ["De camera volgt je tot aan de deur. Drie dagen lang gaat het nergens anders over.", { c: -11, r: -4, f: 2 }] },
  { l: "Zeggen wat je denkt", p: .35, t: "leider", a: ["Na de wedstrijd praten jullie het uit. Hij had liever dit dan stilte.", { c: 8 }], b: ["Het staat op beeld, met ondertitels.", { c: -14, f: -3 }] }] },
{ id: "coachhot", k: "Coach", w: "mid", if: key, t: "De coach wankelt", x: "Vijf nederlagen op rij. De voorzitter belt je persoonlijk en vraagt of {coach} de kleedkamer nog heeft.", o: [
  { l: "De coach verdedigen", p: .55, a: ["Hij blijft en de resultaten keren. Hij weet wat jij hebt gedaan.", { c: 17, r: 4, team: .5 }], b: ["Hij wordt toch ontslagen. De nieuwe man weet dat jij voor de oude was.", { c: -9, r: 3 }] },
  { l: "Eerlijk zeggen dat het op is", a: ["Een week later staat er een nieuwe coach. Niet iedereen vindt dat jouw rol netjes was.", { r: -9, flag: "newcoach", team: .5 }] },
  { l: "Je erbuiten houden", a: ["“Daar ga ik niet over.” De voorzitter had op meer gehoopt.", { c: -2 }] }] },
{ id: "video", k: "Coach", w: "mid", t: "Afgemaakt bij de video", x: "{coach} zet het beeld stil op jouw fout en speelt ze vier keer af, met de hele groep erbij.", o: [
  { l: "Je fout toegeven", a: ["“Mijn schuld.” Het wordt stil, en dan gaat het gewoon verder.", { c: 7, r: 5 }] },
  { l: "Er een grap van maken", p: .55, t: "flair", a: ["De zaal ligt plat. Zelfs de coach.", { r: 11, c: 2 }], b: ["Alleen jij lacht.", { c: -9, r: -2 }] },
  { l: "Wijzen naar wie je liet staan", a: ["Je had gelijk. Dat maakt het niet beter.", { r: -12, c: 1 }] }] },
{ id: "tactic", k: "Coach", w: "mid", if: S => S.age >= 25 && S.coach > 55, t: "Jouw mening telt", x: "{coach} legt twee plannen op tafel voor de topper van zondag en vraagt wat jij zou doen.", o: [
  { l: "Vol aanvallen", p: .5, a: ["Na twintig minuten is de wedstrijd gespeeld. In jullie voordeel.", { c: 7, f: 8, team: .8 }], b: ["Het wordt een pandoering. De coach neemt de schuld op zich, maar kijkt wel even naar jou.", { c: -5, f: -4 }] },
  { l: "Compact en geduldig", p: .7, a: ["Lelijk, saai en gewonnen.", { c: 7, team: .5 }], b: ["Saai en verloren.", { f: -4 }] },
  { l: "“Jij bent de coach”", a: ["Een veilig antwoord. Hij vraagt het je niet nog eens.", { c: -3 }] }] },
// ---------- kleedkamer
{ id: "fight", k: "Kleedkamer", w: "mid", t: "Ruzie op training", x: "{mate} gaat hard door op je enkel. Jullie staan neus aan neus en de groep kijkt toe.", o: [
  { l: "Weglopen", a: ["Een halfuur later staat hij aan je kast om sorry te zeggen.", { r: 4, b: -2 }] },
  { l: "Terugduwen", p: .45, a: ["Het wordt een duw- en trekpartij, en daarna een vreemd soort respect.", { r: 9, c: -3 }], b: ["Het filmpje staat online nog voor je gedoucht bent.", { r: -8, c: -9, f: -4 }] },
  { l: "Het 's avonds uitpraten", t: "leider", p: .7, a: ["Twee uur en een pizza later zijn jullie vrienden.", { r: 12, flag: "friend" }], b: ["Hij komt niet opdagen.", { r: -3 }] }] },
{ id: "captain", k: "Kleedkamer", w: "pre", if: S => S.age >= 24 && S.room > 55 && !S.flags.cap && key(S), t: "De aanvoerdersband", x: "De groep heeft gestemd en jouw naam kwam het vaakst terug. {mate}, al jaren aanvoerder, weet het nog niet.", o: [
  { l: "Aanvaarden en het zelf aan {mate} vertellen", a: ["Hij slikt, en geeft je dan de band. “Zorg er goed voor.”", { r: 13, c: 7, f: 5, flag: "cap" }] },
  { l: "Aanvaarden, de club regelt de rest", a: ["Je bent aanvoerder. {mate} zit voortaan aan de andere tafel.", { r: -3, c: 6, f: 5, flag: "cap" }] },
  { l: "Bedanken voor de eer", a: ["Je wilt met je spel spreken. Dat begrijpen ze, min of meer.", { r: 3, perf: .04 }] }] },
{ id: "bonus", k: "Kleedkamer", w: "mid", if: key, t: "Premies", x: "De club wil de winstpremies schrappen. De kleedkamer vraagt of jij namens iedereen onderhandelt.", o: [
  { l: "Hard onderhandelen", p: .5, t: "leider", a: ["De premies blijven en jij krijgt applaus in de bus.", { r: 15, w: .1 }], b: ["Het bestuur hangt je naam aan het conflict.", { c: -6, f: -6, r: 5 }] },
  { l: "Een compromis zoeken", a: ["Niemand is blij, niemand is boos.", { r: 4 }] },
  { l: "Je eigen premie laten regelen", p: .5, a: ["Netjes geregeld, en het blijft geheim.", { w: .3 }], b: ["Het lekt uit. Aan tafel schuift niemand nog aan.", { r: -20, w: .3 }] }] },
{ id: "party", k: "Kleedkamer", w: "mid", if: S => S.age < 30, t: "Feest in de stad", x: "{mate} is jarig en heeft een hele club afgehuurd. Over twee dagen spelen jullie een topper.", o: [
  { l: "Gaan en om elf uur vertrekken", a: ["Je was er, en je was er op tijd weer weg.", { r: 6, b: -1 }] },
  { l: "Blijven tot het licht aangaat", p: .4, t: "flair", a: ["Legendarische avond, en zondag speel je ook nog goed.", { r: 14, perf: .03 }], b: ["Iemand filmt je om vijf uur 's ochtends. Zondag loop je als een standbeeld.", { r: 6, c: -11, b: -6, perf: -.05 }] },
  { l: "Thuisblijven", a: ["Je slaapt negen uur. De groep merkt dat je er niet was.", { r: -4, b: 4, c: 2 }] }] },
{ id: "youngster", k: "Kleedkamer", w: "pre", if: S => S.age >= 27, t: "Het nieuwe talent", x: "{young} is achttien, speelt op jouw positie en vraagt of hij na de training mag blijven om van je te leren.", o: [
  { l: "Hem alles leren", a: ["Hij zuigt het op. En jij begrijpt je eigen spel ineens ook beter.", { r: 9, f: 4, c: 5, flag: "mentor" }] },
  { l: "Af en toe een tip geven", a: ["Beleefd en veilig.", { r: 2 }] },
  { l: "Duidelijk maken wiens plek het is", p: .5, a: ["Op training win je elk duel. Iedereen ziet dat jij nog lang niet klaar bent.", { perf: .07, r: -5 }], b: ["De groep kiest partij voor de jongen.", { r: -13, c: -5 }] }] },
{ id: "mentor2", k: "Kleedkamer", w: "mid", need: "mentor", t: "{young} breekt door", x: "De speler die jij hielp, wordt verkozen tot revelatie van het jaar. In zijn dankwoord noemt hij jou eerst.", o: [
  { l: "Hem publiek feliciteren", a: ["De foto van jullie twee hangt een week later in het stadion.", { f: 11, r: 9 }] },
  { l: "Hem bellen en scherp houden", a: ["“Dit is het begin, niet het einde.” Hij speelt daarna nóg beter.", { r: 7, team: 1.2 }] }] },
{ id: "friend2", k: "Kleedkamer", w: "mid", need: "friend", t: "{mate} zit erdoor", x: "Sinds jullie de ruzie uitpraatten, vertrouwt {mate} je. Nu vertelt hij dat hij al maanden slecht slaapt en eraan denkt te stoppen.", o: [
  { l: "Met hem naar de clubpsycholoog gaan", a: ["Het kost tijd. In het voorjaar is hij weer zichzelf.", { r: 14, team: .8 }] },
  { l: "Luisteren en het voor je houden", p: .55, a: ["Meer had hij niet nodig.", { r: 9 }], b: ["In februari last hij een pauze in. Je blijft je afvragen of je meer had moeten doen.", { r: 2, team: -.6 }] }] },
{ id: "clique", k: "Kleedkamer", w: "mid", t: "Twee kampen", x: "De kleedkamer is in twee gesplitst: de oudgedienden en de nieuwkomers. Beide tafels houden een stoel voor je vrij.", o: [
  { l: "Een etentje voor iedereen betalen", a: ["Het begint stroef en eindigt met karaoke.", { r: 14, w: -.02 }] },
  { l: "Kiezen voor de oudgedienden", a: ["Zij hebben het oor van de coach.", { c: 7, r: -5 }] },
  { l: "Alleen eten met je koptelefoon op", a: ["Rust. Ook een beetje eenzaam.", { r: -5, perf: .04 }] }] },
// ---------- media en fans
{ id: "interview", k: "Media", w: "mid", t: "Een gevaarlijke vraag", x: "“Ben jij nu al beter dan de sterkhouder van de rivaal?” Dertig microfoons wachten op je antwoord.", o: [
  { l: "“Ja.”", p: .5, t: "flair", a: ["Je maakt het waar. Het citaat staat een maand later op sjaals.", { f: 16, perf: .05 }], b: ["Hij hangt je uitspraak in zijn kast en speelt jullie van het kastje naar de muur.", { f: -9, r: -4 }] },
  { l: "Hem prijzen", a: ["Een nette kop op pagina zes.", { f: 3, r: 2 }] },
  { l: "Alleen over de ploeg praten", a: ["De journalisten zuchten. De coach glimlacht.", { c: 6, r: 4 }] }] },
{ id: "social", k: "Media", w: "mid", t: "Middernacht, telefoon in de hand", x: "Na een zwakke wedstrijd staat je tijdlijn vol haat. Eén bericht gaat over je familie.", o: [
  { l: "Je telefoon een maand wegleggen", a: ["De stilte doet wonderen.", { perf: .06, f: -2 }] },
  { l: "Terugschrijven", p: .3, a: ["Eén rake zin. Het hele land staat achter je.", { f: 13 }], b: ["Je antwoord wordt zelf het nieuws.", { f: -11, c: -5 }] },
  { l: "Er een campagne tegen haat van maken", a: ["Andere spelers sluiten zich aan. Dit is groter dan sport.", { f: 11, perf: -.02 }] }] },
{ id: "docu", k: "Media", w: "pre", if: S => S.fame > 45, t: "Camera's in huis", x: "Een streamingdienst wil je een jaar lang volgen voor een documentaire, ook in de kleedkamer.", o: [
  { l: "Alles laten filmen", p: .45, t: "flair", a: ["De reeks wordt een hit. Je bent nu ook bekend bij mensen die nooit sport kijken.", { f: 20, w: .5, r: -4 }], b: ["Aflevering drie toont een ruzie die binnenskamers had moeten blijven.", { f: 8, w: .5, r: -17, c: -9 }] },
  { l: "Ja, maar niet in de kleedkamer", a: ["Een braaf portret met veel hond.", { f: 8, w: .25 }] },
  { l: "Weigeren", a: ["Je houdt je hoofd bij het spel.", { c: 4, perf: .04 }] }] },
{ id: "fansangry", k: "Fans", w: "mid", if: S => S.fans < 45, t: "Gefluit", x: "Bij elk balcontact klinkt gefluit. Van je eigen supporters.", o: [
  { l: "Na de match naar het vak stappen", p: .6, t: "leider", a: ["Tien minuten praten. De week erna zingen ze je naam.", { f: 20 }], b: ["Het gesprek loopt uit de hand en stewards halen je weg.", { f: -5 }] },
  { l: "Harder werken en zwijgen", a: ["Tegen de lente is het gefluit verstomd.", { f: 8, perf: .03 }] },
  { l: "Je hand achter je oor houden", p: .4, t: "koel", a: ["Je beslist de wedstrijd en legt het stadion het zwijgen op.", { f: 7, perf: .1 }], b: ["Ze fluiten nu ook tijdens de opwarming.", { f: -14 }] }] },
{ id: "kid", k: "Fans", w: "mid", t: "Een brief van Lotte", x: "Lotte (9) ligt in het ziekenhuis en heeft jouw poster boven haar bed. Op je enige vrije dag kun je op bezoek.", o: [
  { l: "Gaan, zonder camera's", a: ["Jullie spelen twee uur op de console. Je verliest alles.", { f: 5, r: 4, perf: .04 }] },
  { l: "Gaan, met de clubpers erbij", a: ["Mooie beelden. Lotte lacht, al is ze wat verlegen door de lampen.", { f: 12 }] },
  { l: "Een gesigneerd shirt sturen", a: ["Het hangt nu naast de poster.", { f: 2, b: 2 }] }] },
// ---------- privé en geld
{ id: "sponsor", k: "Geld", w: "pre", if: S => S.fame > 25, t: "Twee schoenendeals", x: "{agent} legt twee contracten op tafel. Het grote merk betaalt goed. Het kleine merk wil een eigen lijn rond jou bouwen.", o: [
  { l: "Het grote merk", a: ["Geld op de rekening, jouw gezicht op bushokjes.", { w: .5, f: 4 }] },
  { l: "Het kleine merk", p: .4, a: ["Je schoen is binnen een maand uitverkocht. Je hebt aandelen.", { w: 1.6, f: 11 }], b: ["Het merk gaat failliet. Je hebt wel nog tweehonderd paar schoenen.", { w: .05 }] },
  { l: "Geen van beide, focus", a: ["{agent} moet even gaan zitten.", { perf: .05, c: 3 }] }] },
{ id: "invest", k: "Geld", w: "pre", if: S => S.money > 5, t: "Een zeker plan", x: "Een oude schoolvriend zoekt geld voor zijn restaurantketen. “Dit kán niet misgaan.”", o: [
  { l: "Fors instappen", p: .3, a: ["Veertien vestigingen later is het je beste transfer ooit.", { w: 2 }], b: ["Het ging mis.", { w: -.7, perf: -.03 }] },
  { l: "Een klein bedrag, voor de vriendschap", p: .5, a: ["Je krijgt het netjes terug, plus gratis frietjes voor het leven.", { w: .15 }], b: ["Geld weg, vriend gebleven.", { w: -.08 }] },
  { l: "Weigeren", a: ["Hij is teleurgesteld. Je boekhouder stuurt een taart.", {}] }] },
{ id: "baby", k: "Privé", w: "mid", if: S => S.age >= 23 && !S.flags.baby, t: "Het is zover", x: "Je partner belt: de bevalling is begonnen. Over vijf uur speel je de belangrijkste wedstrijd van het seizoen.", o: [
  { l: "Naar het ziekenhuis", a: ["Een gezonde dochter. De ploeg stuurt een filmpje vanuit de kleedkamer.", { r: 7, f: 6, perf: .05, flag: "baby" }] },
  { l: "Eerst spelen, dan rijden", p: .5, a: ["Je beslist de match, racet weg en bent er tien minuten voor de geboorte.", { f: 15, c: 7, perf: .03, flag: "baby" }], b: ["Je mist het. Dat blijft nog lang aan je knagen.", { c: 6, perf: -.08, flag: "baby" }] }] },
{ id: "home", k: "Privé", w: "mid", if: S => S.now.moved, t: "Heimwee", x: "Nieuwe stad, leeg appartement, en je kent alleen de weg naar het trainingscentrum.", o: [
  { l: "Je beste vriend laten overkomen", a: ["Hij kookt slecht, maar het huis leeft weer.", { perf: .05, r: -1 }] },
  { l: "De groep opzoeken", a: ["{mate} toont je de stad. Tegen de winter voelt het als thuis.", { r: 11 }] },
  { l: "Extra trainen tot je moe bent", a: ["Je wordt er beter van. Gelukkiger niet echt.", { a: .7, b: -5, r: -3 }] }] },
{ id: "agent", k: "Geld", w: "pre", if: S => S.age >= 21, t: "Een nieuwe agent", x: "Een beroemde superagent belt. Hij belooft je de top, als je {agent} nog vandaag ontslaat.", o: [
  { l: "Overstappen", p: .55, a: ["Zijn telefoon staat niet stil. Er bewegen dingen.", { w: .3, flag: "wantout", f: -2 }], b: ["Je bent één van zijn 140 klanten. Hij noemt je bij de verkeerde naam.", { w: -.1, perf: -.03 }] },
  { l: "Trouw blijven aan {agent}", a: ["Je krijgt een lange omhelzing en een scherper contractvoorstel.", { w: .15, r: 2 }] }] },
// ---------- lichaam en training
{ id: "extra", k: "Training", w: "pre", if: S => S.age <= 27, t: "De zomer", x: "Zes weken vakantie. {mate} heeft een villa aan zee gehuurd. Een privétrainer heeft een ander voorstel.", o: [
  { l: "Zes weken met de trainer", p: .75, t: "werker", a: ["Je komt terug als een andere speler.", { a: 1.6, p: .6, b: -3 }], b: ["Je overdrijft en begint het seizoen met een zere hamstring.", { a: .5, b: -14 }] },
  { l: "Half om half", a: ["Uitgerust en toch scherp.", { a: .7, b: 4, r: 3 }] },
  { l: "Naar de villa", a: ["Geweldige vakantie. De eerste looptest iets minder.", { r: 9, b: 6, c: -4 }] }] },
{ id: "weak", k: "Training", w: "pre", if: S => S.age <= 25, t: "Waar werk je aan?", x: "De assistent wil dit jaar elke dag twintig minuten met je apart zetten. Jij kiest het onderwerp.", o: [
  { l: "Je zwakke punt", a: ["Het duurt maanden voor het went. Daarna ben je completer.", { p: 1.3, perf: -.03 }] },
  { l: "Je sterkste wapen", a: ["Iedereen weet wat je gaat doen. Niemand houdt het tegen.", { perf: .08, a: .4 }] },
  { l: "Kracht en souplesse", a: ["Minder spectaculair, meer wedstrijden.", { b: 13, a: .3 }] }] },
{ id: "injury", k: "Blessure", w: "mid", if: S => S.body < 78, t: "Er knapt iets", x: "Je voelt een steek in je dijbeen. De dokter zegt acht weken. Over vier weken wacht de topper.", o: [
  { l: "Acht weken rusten", a: ["Saai, verstandig, volledig hersteld.", { out: .22, b: 13 }] },
  { l: "Terug na vier weken", p: S => .3 + S.body / 250, a: ["Het houdt. De fans hebben je nooit harder toegejuicht.", { out: .1, f: 12, c: 8 }], b: ["Het scheurt opnieuw, dieper dit keer.", { out: .45, b: -16, a: -.8 }] },
  { l: "Een eigen specialist zoeken", p: .6, a: ["Een onbekende dokter in München lost het op in vijf weken.", { out: .13, b: 6, w: -.03 }], b: ["Dure thee en kristallen. Je verliest er drie weken mee.", { out: .32, w: -.06 }] }] },
{ id: "knee", k: "Blessure", w: "mid", if: S => S.body < 60 || S.age > 29, t: "De knie", x: "Het kraakbeen is versleten. Een operatie kost je een half seizoen. Zonder ingreep moet je leren leven met pijn.", o: [
  { l: "Opereren", p: .8, a: ["Het herstel is lang en eenzaam. Maar de knie voelt weer als toen je twintig was.", { out: .5, b: 28 }], b: ["De knie wordt nooit meer helemaal de oude.", { out: .65, b: 6, a: -1.8 }] },
  { l: "Doorspelen met prikken", a: ["Je speelt. 's Ochtends kom je de trap niet af.", { b: -17, f: 6, c: 6, r: 4 }] },
  { l: "Je spel aanpassen", t: "koel", p: .6, a: ["Minder lopen, meer denken. Het werkt verrassend goed.", { b: 6, perf: .03, p: -.4 }], b: ["Je lijkt een stap te laat. Omdat je een stap te laat bent.", { perf: -.09 }] }] },
{ id: "diet", k: "Lichaam", w: "pre", if: S => S.age >= 26, t: "Kok aan huis", x: "De fysiotherapeut zegt dat je er twee topjaren bij kunt winnen. Dan moet alles anders: eten, slapen, reizen.", o: [
  { l: "Alles omgooien", t: "werker", p: .8, a: ["Geen suiker, negen uur slaap, ijsbaden. Je lichaam wordt jonger dan je paspoort.", { b: 20, w: -.03, flag: "fit" }], b: ["Je houdt het zeven weken vol. Dan ruik je een frituur.", { b: 6 }] },
  { l: "Alleen beter slapen", a: ["Een kleine moeite met een merkbaar verschil.", { b: 9 }] },
  { l: "“Het gaat toch goed zo?”", a: ["Voorlopig wel.", { b: -5, r: 2 }] }] },
{ id: "painkiller", k: "Lichaam", w: "mid", if: S => S.age >= 22, t: "Een flesje zonder etiket", x: "Een kennis van een ploeggenoot heeft iets waarmee je sneller herstelt. “Het staat op geen enkele lijst.”", o: [
  { l: "Weigeren en het melden", a: ["De clubdokter pakt het stil aan. Een week later is de kennis verdwenen.", { c: 8, r: -4 }] },
  { l: "Weigeren en zwijgen", a: ["Je hebt niets gezien.", { }] },
  { l: "Het toch nemen", p: .5, a: ["Je voelt je onverwoestbaar, en je schrikt van elke dopingcontrole.", { b: 14, perf: .08 }], b: ["Positief. Een schorsing, en een vraagteken dat nooit meer weggaat.", { out: .7, f: -30, c: -15, w: -.4, flag: "doping" }] }] },
{ id: "legendcall", k: "Privé", w: "pre", if: S => S.age <= 24 && S.pot > 86, t: "Een oude kampioen belt", x: "Een clublegende die je alleen van posters kent, wil je een week meenemen naar zijn huis in de bergen. Zonder telefoon.", o: [
  { l: "Meegaan", a: ["Hij praat weinig over sport en veel over geduld. Je begrijpt het pas maanden later.", { p: 1.5, perf: .04 }] },
  { l: "Vragen of het in het weekend kan", a: ["“Dan ben je er nog niet klaar voor.” Hij hangt op.", {}] }] },
{ id: "record", k: "Geld", w: "mid", if: S => S.age >= 28 && S.fame > 50, t: "Je stadsgenoten", x: "De burgemeester van je geboortestad vraagt of je wilt helpen om het vervallen sportpleintje te redden.", o: [
  { l: "Het hele plein betalen", a: ["Het draagt jouw naam. Op de openingsdag spelen er tweehonderd kinderen.", { f: 14, w: -.25 }] },
  { l: "Een benefietmatch organiseren", a: ["Alle grote namen komen. Je bent er wel een vrije week aan kwijt.", { f: 9, b: -3, r: 3 }] },
  { l: "Er nu geen tijd voor hebben", a: ["Het wordt een parking.", { f: -4 }] }] },
{ id: "rival", k: "Transfer", w: "mid", if: S => key(S) && S.clubYears >= 2, t: "Gespot", x: "Een foto van jou in een restaurant met de voorzitter van de aartsrivaal gaat rond. Het ging écht over zijn zoon.", o: [
  { l: "Meteen de waarheid vertellen", p: .65, a: ["Droog en geloofwaardig. Na twee dagen is het voorbij.", { f: 3 }], b: ["Niemand gelooft het.", { f: -10 }] },
  { l: "Het embleem kussen na je volgende actie", t: "flair", p: .75, a: ["Kippenvel in het stadion.", { f: 15, flag: "loyal" }], b: ["Het oogt een beetje geforceerd.", { f: -3 }] },
  { l: "Zwijgen, het helpt je onderhandeling", a: ["{agent} knipoogt.", { w: .3, f: -9, flag: "wantout" }] }] },

// ---------- alleen voetbal
{ id: "loan", s: "f", k: "Transfer", w: "pre", if: S => S.age <= 22 && S.share < .42 && !S.loan, t: "Uitgeleend?", x: "Bij {club} zit de weg naar de ploeg verstopt. {loan} wil je een jaar huren en belooft speelminuten.", o: [
  { l: "Een jaar naar {loan}", a: ["Kleiner stadion, zwaardere duels, en elke week spelen.", { loan: 1, p: .3 }] },
  { l: "Blijven en vechten", p: .4, t: "werker", a: ["Je traint iedereen gek. In oktober krijg je je kans.", { c: 14, a: .8 }], b: ["Je wordt een vaste waarde bij de beloften.", { c: -2, a: .2 }] }] },
{ id: "penalty", s: "f", k: "Op het veld", w: "moment", if: S => S.pos !== "gk", t: "Strafschop in minuut 90", x: "Gelijkspel tegen een rechtstreekse concurrent. {mate} is de vaste nemer, maar jij hebt de bal vast.", o: [
  { l: "Zelf nemen", p: S => .5 + (S.abil - 65) / 110, t: "koel", a: ["Laag in de hoek. Het stadion ontploft.", { goal: 1, f: 11, r: -2, perf: .04 }], b: ["Hoog over. {mate} kijkt naar de grond.", { f: -9, r: -7 }] },
  { l: "De bal aan {mate} geven", p: .76, a: ["Hij scoort en wijst meteen naar jou.", { r: 10, c: 5 }], b: ["Hij mist. Niemand verwijt jou iets.", { r: 4 }] },
  { l: "Een panenka", p: .5, t: "flair", a: ["De keeper ligt al. De bal zweeft. De beelden gaan de wereld rond.", { goal: 1, f: 22 }], b: ["De keeper blijft gewoon staan.", { f: -16, c: -11, r: -4 }] }] },
{ id: "solo", s: "f", k: "Op het veld", w: "moment", if: S => ["st", "wg", "mf"].includes(S.pos), t: "Op volle snelheid", x: "Een counter in de derby, 0-0. Links loopt {mate} helemaal vrij. Voor jou staat nog één verdediger.", o: [
  { l: "De verdediger opzoeken", p: S => .28 + (S.abil - 60) / 90, t: "flair", a: ["Kap, schaar, verre hoek. Doelpunt van het jaar.", { goal: 1, f: 16, perf: .05 }], b: ["Balverlies. {mate} staat nog altijd met zijn armen wijd.", { r: -8 }] },
  { l: "Afleggen op {mate}", p: .75, a: ["Hij hoeft hem alleen nog binnen te tikken.", { assist: 1, r: 9, c: 5 }], b: ["Hij schuift hem naast.", { r: 4 }] },
  { l: "Tempo eruit, balbezit houden", a: ["De coach knikt, de tribune zucht.", { c: 5, f: -3 }] }] },
{ id: "dive", s: "f", k: "Op het veld", w: "moment", if: S => ["st", "wg", "mf"].includes(S.pos), t: "Licht contact", x: "Je voelt een hand op je schouder in het strafschopgebied. Je kunt blijven lopen. Of niet.", o: [
  { l: "Blijven lopen en afwerken", p: S => .3 + (S.abil - 60) / 100, a: ["Uit een onmogelijke hoek, toch binnen.", { goal: 1, f: 10 }], b: ["Net naast. De scheidsrechter geeft je een knikje.", { f: 4 }] },
  { l: "Gaan liggen", p: .45, a: ["Strafschop. Drie punten. Eindeloze discussies.", { goal: 1, f: -4, team: .5 }], b: ["De videoref kijkt mee. Geel, en een bijnaam die blijft hangen.", { f: -13, c: -3 }] }] },
{ id: "lastman", s: "f", k: "Op het veld", w: "moment", if: S => S.pos === "df", t: "Laatste man", x: "1-0 voor, minuut 88. Hun spits is je voorbij en alleen de keeper staat nog tussen hem en de gelijkmaker.", o: [
  { l: "Een sliding op leven en dood", p: S => .3 + (S.abil - 60) / 80, t: "koel", a: ["Bal. Alleen bal. Je viert het als een doelpunt.", { f: 16, c: 8, perf: .05 }], b: ["Rood en een strafschop.", { out: .06, c: -7, f: -5 }] },
  { l: "Hem slim vasthouden, rood pakken", a: ["Professioneel, zeggen ze. De drie punten zijn binnen, jij bent geschorst.", { out: .06, c: 7, r: 6, f: -2 }] },
  { l: "Hem naar buiten dwingen", p: .55, a: ["Hij kiest de moeilijke hoek en mist.", { c: 7 }], b: ["Hij kiest de moeilijke hoek en scoort.", { c: -4 }] }] },
{ id: "corner", s: "f", k: "Op het veld", w: "moment", if: S => S.pos === "df", t: "Hoekschop, laatste minuut", x: "Achterstand. Iedereen mag mee naar voren. De bal komt jouw kant op, hoog en net achter je.", o: [
  { l: "Een omhaal", p: .28, t: "flair", a: ["Je landt op je rug en hoort het aan het lawaai.", { goal: 1, f: 24 }], b: ["Je raakt vooral lucht.", { f: 1, b: -4 }] },
  { l: "Terugkoppen voor {mate}", p: .55, a: ["{mate} staat waar hij moet staan.", { assist: 1, r: 9, f: 4 }], b: ["De keeper plukt hem uit de lucht.", { }] },
  { l: "Achterin blijven voor de counter", a: ["Het blijft bij die ene goal achterstand.", { c: 2, f: -4 }] }] },
{ id: "gkpen", s: "f", k: "Op het veld", w: "moment", if: S => S.pos === "gk", t: "Oog in oog", x: "Strafschop tegen, minuut 87. Volgens de video schiet hij zeven op tien keer rechts van jou. Hij weet dat jij dat weet.", o: [
  { l: "Naar rechts duiken", p: S => .36 + (S.abil - 65) / 140, a: ["Volle vuist. Je ploeggenoten bedelven je.", { f: 17, r: 8, perf: .05 }], b: ["Links binnen. Hij wist het.", { f: -2 }] },
  { l: "Blijven staan", p: .3, t: "koel", a: ["Een panenka. Jij vangt hem met één hand.", { f: 25, perf: .06 }], b: ["Strak in de hoek, terwijl jij toekijkt.", { f: -7 }] },
  { l: "Hem uit zijn concentratie praten", p: .42, t: "flair", a: ["Hij lacht, twijfelt en schiet op de paal.", { f: 15 }], b: ["Goal, en geel voor jou.", { c: -4, f: 1 }] }] },
{ id: "gkout", s: "f", k: "Op het veld", w: "moment", if: S => S.pos === "gk", t: "Diepe bal", x: "Hun snelste man sprint achter een lange bal aan. Je kunt er misschien net eerst bij zijn.", o: [
  { l: "Uitkomen tot buiten de zestien", p: S => .35 + (S.abil - 60) / 85, t: "flair", a: ["Je kapt hem uit en opent de tegenaanval. Het publiek kan zijn ogen niet geloven.", { f: 13, c: 4 }], b: ["Je mist de bal. Hij niet.", { c: -8, f: -9, perf: -.03 }] },
  { l: "Op je lijn blijven", p: S => .35 + (S.abil - 65) / 130, a: ["Een reflex die je zelf niet helemaal begrijpt.", { f: 9, c: 4 }], b: ["Kansloos, maar niemand neemt het je kwalijk.", { }] }] },
{ id: "derbygoal", s: "f", k: "Op het veld", w: "moment", if: S => S.seasons.length > 2 && S.pos !== "gk" && S.now.moved && !S.loan, t: "Scoren tegen je oude club", x: "Je eerste keer terug bij je vorige club. In minuut 70 ligt jouw schot in het net. Beide vakken kijken naar je.", o: [
  { l: "Niet vieren", a: ["Je oude fans klappen. Je nieuwe fans begrijpen het.", { goal: 1, f: 5 }] },
  { l: "Het hele veld over sprinten", t: "flair", p: .5, a: ["Je nieuwe fans dragen je voortaan op handen.", { goal: 1, f: 18 }], b: ["Er vliegt van alles het veld op en je krijgt geel.", { goal: 1, f: 6, c: -6 }] }] },
{ id: "position", s: "f", k: "Coach", w: "pre", if: S => S.pos !== "gk" && S.age < 30, t: "Een andere positie", x: "Door blessures vraagt {coach} of je een paar maanden op een plek wilt spelen waar je nog nooit stond.", o: [
  { l: "“Waar je me nodig hebt.”", p: .6, a: ["Je ziet het spel ineens van de andere kant. Daar word je beter van.", { c: 14, p: .9, perf: -.05 }], b: ["Het is geen succes, maar je hebt wel krediet opgebouwd.", { c: 11, perf: -.12 }] },
  { l: "Weigeren", a: ["Hij vindt iemand anders, en onthoudt het.", { c: -11, perf: .02 }] }] },
{ id: "freekick", s: "f", k: "Kleedkamer", w: "mid", if: S => ["st", "wg", "mf"].includes(S.pos), t: "Wie neemt de vrije trappen?", x: "{mate} neemt ze al jaren, met één goal per seizoen. Op training schiet jij ze er blind in.", o: [
  { l: "Na de training een wedstrijdje voorstellen", p: S => .35 + (S.abil - 60) / 80, t: "koel", a: ["Acht op tien. Hij geeft je de bal met een buiging.", { perf: .09, r: 5 }], b: ["Hij wint, en blijft het jaren vertellen.", { r: 4 }] },
  { l: "De bal gewoon pakken in de wedstrijd", p: .4, a: ["Kruising. Discussie gesloten.", { goal: 1, perf: .06, r: -6, f: 8 }], b: ["In de muur. {mate} zegt niets, en dat is erger.", { r: -13 }] },
  { l: "Het zo laten", a: ["Eén goal per seizoen dus.", { r: 4 }] }] },
{ id: "saudi", s: "f", k: "Transfer", w: "mid", if: S => S.abil > 82 && S.age >= 26 && S.lg !== "KSA", t: "Een bod uit Riyad", x: "Een club uit de Saudi Pro League biedt je in volle seizoen een bedrag met een absurd aantal nullen. Antwoord voor middernacht.", o: [
  { l: "Weigeren: je wilt prijzen", a: ["De fans hangen een spandoek op. De club verhoogt stilletjes je loon.", { f: 15, w: .35, r: 4 }] },
  { l: "Laten weten dat je er in de zomer over praat", a: ["Het lekt uit. Er staat straks wel een bod klaar.", { f: -9, flag: "saudi" }] },
  { l: "Het bod gebruiken voor loonsverhoging", p: .6, t: "koel", a: ["Je club slikt en betaalt.", { w: .9, c: -4 }], b: ["“Veel plezier daar dan.” Je blijft, met schaamrood op de wangen.", { c: -10, f: -8 }] }] },
{ id: "euronight", s: "f", k: "Op het veld", w: "moment", if: S => S.now.euro === "cl", t: "Champions League-avond", x: "De hymne galmt. De spelersgroep is moe na drie wedstrijden in acht dagen. Jij voelt je hamstring een beetje.", o: [
  { l: "Spelen, dit is waar je het voor doet", p: S => .3 + S.body / 200, a: ["De wedstrijd van je leven. Heel Europa kent nu je naam.", { f: 16, perf: .08, fame: 6 }], b: ["Na 30 minuten grijp je naar je been.", { out: .15, b: -9 }] },
  { l: "Op de bank beginnen", p: .5, a: ["Je valt in en maakt het verschil.", { c: 6, f: 8 }], b: ["Je kijkt toe hoe het 0-0 blijft.", { c: 4, b: 3 }] }] },
{ id: "racism", s: "f", k: "Op het veld", w: "moment", t: "Geroep uit het vak", x: "{mate} staat stil bij de zijlijn. Uit het bezoekersvak klinken racistische kreten. Hij kijkt naar jou.", o: [
  { l: "De ploeg van het veld halen", a: ["Twintig minuten later wordt er hervat, met een leeg vak. {mate} vergeet dit nooit.", { r: 18, f: 6 }] },
  { l: "De scheidsrechter inlichten", a: ["Het protocol wordt gevolgd. Er komt een omroepbericht.", { r: 6 }] },
  { l: "Hem omhelzen en samen verder spelen", p: .6, a: ["{mate} scoort en jullie vieren het samen voor dat vak.", { r: 13, f: 7, team: .4 }], b: ["Hij speelt zichtbaar aangeslagen verder.", { r: 5 }] }] },
{ id: "natcoach", s: "f", k: "Nationale ploeg", w: "mid", if: S => S.caps > 5 && S.age > 23, t: "Interland of rust?", x: "Een oefeninterland aan de andere kant van de wereld. {coach} vraagt of je niet toevallig een beetje geblesseerd bent.", o: [
  { l: "Toch voor je land spelen", a: ["Veertien uur vliegen voor een 1-1. De bondscoach onthoudt het.", { c: -6, b: -5, f: 6 }] },
  { l: "Ineens wat last van je kuit", p: .7, a: ["Rust. Niemand vraagt door.", { c: 8, b: 6 }], b: ["Iemand filmt je op een padelveld.", { f: -12, c: 3 }] }] },
{ id: "owner", s: "f", k: "Transfer", w: "pre", if: key, t: "Nieuwe eigenaar", x: "Een investeringsfonds koopt {club}. De nieuwe voorzitter wil jou als gezicht van het project, en vraagt wie er weg mag.", o: [
  { l: "Geen namen noemen", a: ["De kleedkamer hoort dat je niemand hebt verraden.", { r: 11 }] },
  { l: "Eerlijk zeggen waar het schort", p: .5, a: ["Er komen drie sterke spelers bij.", { team: 2.2, r: -5 }], b: ["De club verkoopt de verkeerde, en jouw naam valt.", { r: -15, team: -.5 }] },
  { l: "Eerst over je eigen contract praten", a: ["Een zakenman, denkt hij. Dat klopt.", { w: .5, f: -3 }] }] },
{ id: "ultras", s: "f", k: "Fans", w: "mid", if: S => S.fans > 60, t: "De capo wacht aan de poort", x: "De leider van de harde kern vraagt of je bij de derby met een spandoek over het bestuur wilt poseren.", o: [
  { l: "Poseren", a: ["De tribune zingt een uur lang. Het bestuur noteert het.", { f: 13, c: -9 }] },
  { l: "Weigeren, maar een rondje betalen", a: ["Hij lacht. “Volgende keer dan.”", { f: 4 }] },
  { l: "Doorrijden", a: ["Je zijspiegel is eraf.", { f: -8, c: 2 }] }] },

// ---------- alleen NBA
{ id: "buzzer", s: "b", k: "Op het veld", w: "moment", t: "Vier seconden", x: "Eén punt achter. {coach} tekent het laatste schot voor {mate}. De bal komt bij jou terecht, met een hand in je gezicht.", o: [
  { l: "Schieten", p: S => .3 + (S.abil - 68) / 90, t: "koel", a: ["De zoemer klinkt terwijl de bal in de lucht hangt. Swish.", { f: 18, perf: .05, c: 3 }], b: ["Voorkant ring. De arena loopt stil leeg.", { f: -5, c: -5 }] },
  { l: "{mate} zoeken in de hoek", p: .5, a: ["Hij raakt hem. Je krijgt de bal cadeau.", { r: 12, c: 7 }], b: ["Mis, maar het was de juiste pass.", { r: 5, c: 3 }] },
  { l: "Naar de ring en een fout uitlokken", p: .52, a: ["Twee vrijworpen. Allebei raak.", { f: 9, c: 5 }], b: ["Geen fluitsignaal. Je zegt iets te veel tegen de scheidsrechter.", { w: -.005, f: 1 }] }] },
{ id: "hot", s: "b", k: "Op het veld", w: "moment", if: S => S.abil > 77, t: "48 punten, derde kwart", x: "Alles valt binnen en jullie staan 26 punten voor. {coach} wil je op de bank. Het clubrecord is 61.", o: [
  { l: "Vragen om te blijven staan", p: S => .35 + (S.abil - 75) / 60, t: "flair", a: ["63 punten. De arena staat recht en je ploegmaats gieten een koelbox over je heen.", { f: 22, fame: 8, r: -2 }], b: ["Je forceert zeven missers en stopt op 52.", { f: 6, r: -8, c: -5 }] },
  { l: "Gaan zitten", a: ["De jongens van de bank krijgen minuten. Zij zullen het onthouden.", { r: 11, c: 9, b: 2 }] }] },
{ id: "loadm", s: "b", k: "Lichaam", w: "mid", if: S => S.age >= 25, t: "Load management", x: "De medische staf wil je twaalf wedstrijden laten rusten. Op één daarvan heeft een vader zijn zoon meegenomen, uit een andere staat.", o: [
  { l: "Alle twaalf rusten", a: ["Je bent fris in april. De tv-zenders klagen.", { out: .14, b: 17, f: -7, team: .4 }] },
  { l: "Alleen de verplaatsingen rusten", a: ["Een compromis waar je knieën mee kunnen leven.", { out: .06, b: 8 }] },
  { l: "Alles spelen", a: ["82 op 82. Je krijgt een ovatie, en later een ijsbad.", { b: -11, f: 11, r: 5 }] }] },
{ id: "minutes", s: "b", k: "Coach", w: "mid", if: S => S.share < .55, t: "Zesde man", x: "{coach} wil je van de bank laten komen. “Tegen hun invallers maak jij gehakt van ze.”", o: [
  { l: "De rol omarmen", a: ["Elke avond breng je energie. De arena juicht al als je je trainingsjas uittrekt.", { c: 13, r: 7, f: 6, perf: .05, flag: "sixth" }] },
  { l: "Zeggen dat je een starter bent", p: .35, t: "leider", a: ["Hij probeert het een week. Je geeft de plek niet meer af.", { c: 5, perf: .08 }], b: ["Je begint op de bank, zonder rol.", { c: -12 }] }] },
{ id: "superteam", s: "b", k: "Transfer", w: "mid", if: S => S.abil > 84 && S.age > 23, t: "Een berichtje na de All-Star", x: "Twee sterren van andere teams sturen je: “Stel dat we ooit samen spelen?” Het is nu februari.", o: [
  { l: "“Regel het.”", a: ["Jullie plannen iets. In de zomer gaat je telefoon.", { flag: "superteam", r: -5 }] },
  { l: "“Ik wil jullie verslaan.”", a: ["Je zet het gesprek op stil en gaat trainen.", { perf: .06, f: 9, flag: "loyal" }] },
  { l: "Het gesprek tonen aan je manager", p: .5, a: ["Hij begrijpt de hint en haalt versterking.", { team: 2.5, c: 3 }], b: ["Er komt een onderzoek naar ongeoorloofde contacten. Boete.", { w: -.03, f: -3 }] }] },
{ id: "traderq", s: "b", k: "Transfer", w: "mid", if: S => S.contract > 1 && S.clubYears >= 2 && S.lastWin < 42, t: "Weer een verloren seizoen", x: "Het team bouwt al jaren “aan de toekomst”. {agent} vraagt of het tijd is om een trade te eisen.", o: [
  { l: "Een trade eisen", a: ["Binnen het uur is het wereldnieuws. Je shirt gaat in de solden.", { f: -18, r: -8, flag: "trade" }] },
  { l: "Achter gesloten deuren om hulp vragen", p: .5, a: ["De club ruilt draftpicks voor een echte medespeler.", { team: 3, c: 3 }], b: ["“Vertrouw het proces.”", { perf: -.02 }] },
  { l: "Publiek trouw zweren", a: ["De stad hangt je portret op een gebouw van twaalf verdiepingen.", { f: 19, r: 5, flag: "loyal" }] }] },
{ id: "techs", s: "b", k: "Op het veld", w: "moment", t: "De scheidsrechter", x: "Derde keer dat je geslagen wordt zonder fluitsignaal. Je hebt al één technische fout.", o: [
  { l: "Je mond houden", a: ["In het laatste kwart krijg je alle fluitsignalen.", { c: 4, perf: .02 }] },
  { l: "Hem de waarheid zeggen", a: ["Uitgesloten. De arena scandeert je naam terwijl je vertrekt.", { f: 8, c: -7, w: -.01 }] },
  { l: "Je frustratie op de ring afreageren", p: .55, t: "flair", a: ["De dunk van het jaar, boven op hun center.", { f: 17 }], b: ["De bal vliegt tot rij negen.", { f: -3 }] }] },
{ id: "defend", s: "b", k: "Coach", w: "pre", t: "Wie verdedigt hun ster?", x: "{coach} zoekt iemand die elke avond de beste speler van de tegenstander pakt. Dat kost je energie in de aanval.", o: [
  { l: "“Geef hem maar aan mij.”", t: "werker", p: .75, a: ["Je scoort iets minder, maar niemand speelt nog graag tegen je.", { c: 14, perf: -.05, team: 1.5, flag: "stopper" }], b: ["Je loopt van de ene fout in de andere.", { c: 6, perf: -.06 }] },
  { l: "Je sparen voor de aanval", a: ["Je punten gaan omhoog. De discussies over je verdediging ook.", { perf: .07, c: -5 }] }] },
{ id: "allstar", s: "b", k: "Media", w: "mid", if: S => S.abil > 82, t: "Het All-Star Weekend", x: "Drie uitnodigingen: de dunkwedstrijd, de driepuntenwedstrijd, of vier dagen strand.", o: [
  { l: "De dunkwedstrijd", p: .45, t: "flair", a: ["Over een auto. Vijf keer een tien.", { f: 21, w: .06 }], b: ["Drie pogingen, drie missers, duizend memes.", { f: -5, b: -4 }] },
  { l: "De driepuntenwedstrijd", p: .45, t: "koel", a: ["Je wint in de laatste reeks.", { f: 13, w: .04 }], b: ["Uit in ronde één. Geen schande.", { f: 2 }] },
  { l: "Het strand", a: ["Je telefoon lag in de kluis.", { b: 12, f: -3 }] }] },
{ id: "big3", s: "b", k: "Training", w: "pre", if: S => S.age <= 26, t: "Je schot verbouwen", x: "De schottrainer wil je hele techniek herbouwen. Eerst wordt het slechter. Daarna, belooft hij, veel beter.", o: [
  { l: "Alles herbouwen", p: .65, t: "werker", a: ["Tegen maart valt alles binnen.", { p: 1.6, a: .8, perf: -.04 }], b: ["Je twijfelt nu bij elk schot.", { perf: -.12, p: .3 }] },
  { l: "Kleine bijsturing", a: ["Een paar procent beter. Dat telt.", { a: .7 }] },
  { l: "Er afblijven", a: ["Als het niet kapot is.", { perf: .03 }] }] },
{ id: "beef", s: "b", k: "Media", w: "mid", if: S => S.fame > 35, t: "Podcast-oorlog", x: "Een oud-kampioen noemt je in zijn podcast “zacht” en zegt dat je in zijn tijd geen tien punten had gemaakt.", o: [
  { l: "Terugslaan met cijfers", p: .5, a: ["Je zet zijn statistieken naast de jouwe. Het internet doet de rest.", { f: 13 }], b: ["Hij maakt er vijf afleveringen over.", { f: -5, perf: -.02 }] },
  { l: "Hem uitnodigen voor een één-tegen-één", t: "flair", p: .6, a: ["Hij komt echt. 11-2. Daarna gaan jullie samen eten.", { f: 19 }], b: ["Hij zegt dat zijn knie het niet toelaat.", { f: 5 }] },
  { l: "Niets zeggen, 40 punten maken", a: ["Na afloop: “Ik luister geen podcasts.”", { perf: .06, f: 5 }] }] },
{ id: "flight", s: "b", k: "Kleedkamer", w: "mid", t: "Kaarten op vlucht 41", x: "In het vliegtuig wordt om geld gespeeld. Een rookie staat 80.000 dollar in het krijt bij {mate} en kijkt bleek.", o: [
  { l: "Zijn schuld overnemen en de pot sluiten", a: ["Voortaan spelen jullie om push-ups.", { r: 13, w: -.01 }] },
  { l: "Meespelen", p: .45, t: "koel", a: ["Je wint alles terug en geeft de rookie zijn geld.", { r: 16 }], b: ["Nu staan jullie allebei in het krijt.", { w: -.02, r: 3 }] },
  { l: "Doen alsof je slaapt", a: ["Twee weken later vechten ze op training.", { r: -7 }] }] },
{ id: "playthru", s: "b", k: "Op het veld", w: "moment", if: S => S.age > 21, t: "Een gebroken vinger", x: "Het is je schothand. De röntgenfoto laat geen twijfel. De strijd om de play-offs ook niet.", o: [
  { l: "Tape erop en spelen", p: .5, t: "werker", a: ["Je schiet scheef, maar je speelt. De stad vergeet dit niet.", { f: 18, r: 11, b: -6 }], b: ["Je vinger geneest krom.", { f: 9, r: 7, a: -.8, b: -9, perf: -.05 }] },
  { l: "Zes weken aan de kant", a: ["Je juicht vanaf de bank in een duur pak.", { out: .22, b: 9 }] }] },
{ id: "nbacup", s: "b", k: "Op het veld", w: "moment", if: S => S.abil > 74, t: "Las Vegas in december", x: "Halve finale van de NBA Cup. De winnaars krijgen een half miljoen dollar per man. Voor de jongens achteraan de bank is dat enorm.", o: [
  { l: "Alles geven voor de bank", p: S => .3 + (S.rate - 72) / 60, a: ["Jullie winnen de NBA Cup. De twaalfde man huilt op je schouder.", { trophy: "NBA Cup", r: 16, b: -4, w: .01 }], b: ["Verloren na verlenging. Ze hebben gezien dat je ervoor ging.", { r: 9, b: -4 }] },
  { l: "Je sparen, het is december", a: ["Uitgeschakeld. In het vliegtuig is het stil.", { r: -9, b: 5 }] }] },
{ id: "tank", s: "b", k: "Coach", w: "mid", if: S => S.lastWin < 32, t: "Verliezen met een plan", x: "Het management laat vallen dat een paar extra nederlagen goed zouden zijn voor de draft. Jouw “rugpijn” mag gerust wat langer duren.", o: [
  { l: "Weigeren en elke match spelen", a: ["Jullie winnen er zes te veel. De fans houden van je, het management iets minder.", { f: 13, r: 9, c: -6 }] },
  { l: "Meewerken", a: ["De club krijgt een topkeuze. Je voelt je er niet goed bij.", { out: .2, f: -7, b: 8, team2: 4 }] }] },

{ id: "keepergoal", s: "f", k: "Op het veld", w: "moment", if: S => S.pos === "gk", t: "Minuut 95, hoekschop", x: "Jullie staan 1-0 achter. {coach} wuift met beide armen: jij mag mee naar voren.", o: [
  { l: "Naar de eerste paal sprinten", p: .22, t: "flair", a: ["Je kopt hem binnen. Een keeper. Je weet niet eens hoe je moet juichen.", { goal: 1, f: 28, r: 8 }], b: ["De bal wordt weggewerkt. Je sprint tachtig meter terug, net op tijd.", { f: 4 }] },
  { l: "In je doel blijven", a: ["Verloren, maar niet belachelijk.", { c: 1, f: -3 }] }] },
{ id: "backpass", s: "f", k: "Op het veld", w: "moment", if: S => S.pos === "gk", t: "Een slechte terugspeelbal", x: "{mate} speelt de bal te kort terug. Hun spits is even snel als jij.", o: [
  { l: "Er vol voor gaan", p: S => .4 + (S.abil - 60) / 90, t: "koel", a: ["Bal eerst. {mate} geeft je een kus op je voorhoofd.", { r: 11, f: 8 }], b: ["Strafschop en geel. {mate} durft je niet aan te kijken.", { r: 3, c: -5 }] },
  { l: "Hem naar de zijkant drijven", p: .6, a: ["De hoek wordt te scherp. Zijnet.", { c: 6 }], b: ["Hij legt breed en het is een intikker.", { c: -3, f: -3 }] }] },
{ id: "gkbuild", s: "f", k: "Coach", w: "moment", if: S => S.pos === "gk", t: "Opbouwen van achteruit", x: "{coach} wil dat je elke bal kort speelt, ook onder druk. In minuut twaalf komen er drie man op je af.", o: [
  { l: "Kort blijven spelen", p: .58, t: "koel", a: ["Drie man uitgespeeld met één pass. {coach} springt recht.", { c: 13, perf: .04 }], b: ["Balverlies, goal. “Blijven doen”, roept {coach}.", { c: 6, f: -11 }] },
  { l: "De lange bal", a: ["Veilig. {coach} schudt zijn hoofd.", { c: -8, f: 2 }] }] },
{ id: "marking", s: "f", k: "Op het veld", w: "moment", if: S => S.pos === "df", t: "De topschutter komt langs", x: "De beste spits van de competitie heeft in elf wedstrijden op rij gescoord. Vandaag is hij van jou.", o: [
  { l: "Kort op zijn huid", p: S => .35 + (S.abil - 62) / 75, t: "werker", a: ["Negentig minuten, nul schoten. Hij wisselt niet eens van shirt met je.", { f: 14, c: 9, perf: .05 }], b: ["Eén draai en hij is weg. Twaalf op rij.", { f: -7, c: -4 }] },
  { l: "Ruimte geven en lezen", p: .55, a: ["Je staat altijd net waar de bal komt.", { c: 8, f: 5 }], b: ["Hij schiet vanop afstand, in de winkelhaak.", { c: -3 }] },
  { l: "Hem uit zijn spel praten", p: .5, t: "flair", a: ["Rood voor hem, na een elleboog. Jij knipoogt naar de camera.", { f: 11, b: -3 }], b: ["Hij lacht, scoort twee keer en vertelt daarna wat je zei.", { f: -12 }] }] },
{ id: "ballout", s: "f", k: "Op het veld", w: "moment", if: S => S.pos === "df", t: "Aan de bal op de middellijn", x: "Er ligt vijftig meter gras voor je. Niemand komt naar je toe.", o: [
  { l: "Zelf gaan", p: S => .25 + (S.abil - 62) / 80, t: "flair", a: ["Je loopt en loopt, en schiet hem dan ook nog binnen.", { goal: 1, f: 19 }], b: ["Balverlies, en je staat tachtig meter van je plek.", { c: -8 }] },
  { l: "De diepe bal op {mate}", p: .5, a: ["Een pass als met een liniaal getrokken. Assist.", { assist: 1, r: 7, f: 6 }], b: ["Te hard.", {}] },
  { l: "Rustig breed", a: ["Balbezit is ook een plan.", { c: 3 }] }] },
{ id: "hattrick", s: "f", k: "Op het veld", w: "moment", if: S => ["st", "wg"].includes(S.pos), t: "Op zoek naar de derde", x: "Je hebt er al twee gemaakt. In minuut 88 krijgen jullie een strafschop. {young} heeft nog nooit gescoord en kijkt je smekend aan.", o: [
  { l: "Je hattrick pakken", p: S => .62 + (S.abil - 70) / 120, a: ["Drie. De wedstrijdbal gaat mee naar huis.", { goal: 3, f: 13, r: -4 }], b: ["Gemist. {young} zucht hoorbaar.", { goal: 2, r: -7 }] },
  { l: "De bal aan {young} geven", p: .72, a: ["Hij scoort en loopt recht op jou af. De hele bank staat op het veld.", { goal: 2, r: 15, f: 11 }], b: ["Hij mist en is ontroostbaar. Jij blijft bij hem zitten.", { goal: 2, r: 11 }] }] },
{ id: "longshot", s: "f", k: "Op het veld", w: "moment", if: S => ["st", "wg", "mf"].includes(S.pos), t: "De keeper staat ver uit zijn doel", x: "Je onderschept een bal op de middellijn. Hun keeper is nog aan het teruglopen.", o: [
  { l: "Meteen schieten", p: .3, t: "flair", a: ["Vijftig meter in de lucht, één keer stuiten, binnen.", { goal: 1, f: 24, fame: 4 }], b: ["Hij plukt hem met één hand uit de lucht.", { f: 2, c: -4 }] },
  { l: "Oprukken met de bal", p: S => .4 + (S.abil - 65) / 110, a: ["Je blijft kalm en rondt af.", { goal: 1, f: 7, c: 4 }], b: ["Hun laatste man haalt je in.", { }] },
  { l: "{mate} wegsturen", p: .55, a: ["Perfect op maat.", { assist: 1, r: 8 }], b: ["Buitenspel.", { }] }] },
{ id: "tired", s: "f", k: "Op het veld", w: "moment", if: S => ["st", "wg", "mf"].includes(S.pos), t: "Kramp in minuut 80", x: "Je kuiten verkrampen. Alle wissels zijn op en het staat 1-1.", o: [
  { l: "Hoog blijven staan en loeren", p: S => .32 + (S.abil - 62) / 110, t: "koel", a: ["Eén bal, één kans, één goal. Daarna ga je liggen.", { goal: 1, f: 12 }], b: ["Er komt geen bal. De coach vond dat je moest meeverdedigen.", { c: -6 }] },
  { l: "Meeverdedigen tot je valt", a: ["Je ploeggenoten zien het. De volgende ochtend kun je niet lopen.", { r: 10, c: 9, b: -9 }] }] },
{ id: "stealgame", s: "b", k: "Op het veld", w: "moment", t: "Laatste verdedigende actie", x: "Eén punt voor, tien seconden. Hun ster dribbelt en kijkt je recht in de ogen.", o: [
  { l: "Voor de steal gaan", p: S => .28 + (S.abil - 68) / 100, t: "flair", a: ["Bal, sprint, dunk. Het dak gaat eraf.", { f: 18, perf: .04 }], b: ["Hij is je voorbij. Layup, verloren.", { f: -7, c: -8 }] },
  { l: "Voor hem blijven", p: .56, a: ["Hij neemt een onmogelijk schot. Mis.", { c: 10, r: 4 }], b: ["Hij neemt een onmogelijk schot. Raak. Soms is dat zo.", { c: 3 }] },
  { l: "Hem naar {mate} sturen", t: "leider", p: .58, a: ["De block van {mate} haalt elke samenvatting.", { r: 11, c: 5 }], b: ["{mate} komt te laat en kijkt naar jou.", { r: -7 }] }] },
{ id: "tripled", s: "b", k: "Op het veld", w: "moment", if: S => S.pos !== "sg", t: "Eén rebound te weinig", x: "28 punten, 12 assists, 9 rebounds. De match is gespeeld en er staan nog twee minuten op de klok.", o: [
  { l: "Een rebound van {mate} afpakken", p: .7, a: ["Triple-double. {mate} rolt met zijn ogen.", { f: 11, r: -6 }], b: ["De bal springt weg. Nu heb je er nog altijd negen, en een boze ploegmaat.", { r: -8, f: -3 }] },
  { l: "Vragen om een wissel", a: ["“Negen is ook mooi.” De bank lacht.", { r: 8, c: 6, b: 3 }] }] },
{ id: "comeback", s: "b", k: "Op het veld", w: "moment", if: S => S.clubYears === 0 && S.seasons.length > 1, t: "Terug in je oude arena", x: "Ze tonen een filmpje met je mooiste momenten. Een deel van de zaal klapt, een deel fluit.", o: [
  { l: "Je hand op je hart leggen", a: ["Het fluiten stopt. Je speelt met een krop in de keel.", { f: 10, perf: -.01 }] },
  { l: "Veertig punten maken", p: S => .25 + (S.abil - 72) / 60, t: "koel", a: ["41. En je kijkt bij elke driepunter naar dezelfde rij.", { f: 14, perf: .05 }], b: ["Vier op negentien. Ze genieten ervan.", { f: -8 }] }] },
{ id: "ot", s: "b", k: "Op het veld", w: "moment", t: "Derde verlenging", x: "Je staat al 51 minuten op het veld. {coach} houdt zijn hand voor zijn mond en vraagt: “Kun je nog?”", o: [
  { l: "“Altijd.”", p: S => .3 + S.body / 220, t: "werker", a: ["58 minuten, de winnende assist en een foto die in de gang van de arena komt.", { f: 16, r: 8, b: -7 }], b: ["Je benen zijn op. Je laat je man twee keer lopen.", { b: -9, c: -3 }] },
  { l: "Eerlijk zeggen dat het op is", p: .5, a: ["Een invaller wordt de held. Hij draagt de wedstrijd aan jou op.", { r: 12, c: 6 }], b: ["Verloren met twee. Je was wel eerlijk.", { c: 5, f: -4 }] }] },

// ---------- late carrière
{ id: "decline", k: "Coach", w: "pre", if: S => S.age >= 33, t: "Een andere rol", x: "{coach} vraagt je op zijn kantoor. Hij praat lang over ervaring. Hij bedoelt de bank.", o: [
  { l: "Het aanvaarden en de groep dragen", a: ["Je speelt minder en betekent meer.", { r: 15, c: 11, b: 9, perf: -.03 }] },
  { l: "Bewijzen dat je het nog kunt", p: .4, t: "werker", a: ["Je bent weer jong, minstens tot kerst.", { perf: .12, f: 11, b: -9 }], b: ["Het hoofd wil, de benen niet.", { b: -13, c: -6 }] }] },
{ id: "analyst", k: "Privé", w: "mid", if: S => S.age >= 32, t: "Wat komt hierna?", x: "Een tv-zender biedt je nu al een plek als analist aan. De club zou je liever later zien als jeugdcoach.", o: [
  { l: "Je trainersdiploma halen", a: ["'s Avonds zit je in de les, naast iemand die vroeger om je handtekening vroeg.", { c: 9, r: 6, flag: "trainer" }] },
  { l: "Proefdraaien op tv", a: ["Je bent scherp en grappig. Iets té scherp over je eigen ploeg.", { f: 9, w: .1, r: -6, flag: "tv" }] },
  { l: "Daar nog niet aan denken", a: ["Eerst nog een prijs pakken.", { perf: .05 }] }] },
{ id: "statue", k: "Fans", w: "pre", if: S => S.age >= 31 && S.clubYears >= 7 && S.fans > 65, t: "Een standbeeld", x: "De supporters van {club} hebben geld ingezameld voor een standbeeld van jou voor het stadion. Ze willen weten welke pose.", o: [
  { l: "Juichend, armen wijd", a: ["Het lijkt niet helemaal. Je houdt er toch van.", { f: 13, fame: 5 }] },
  { l: "Vragen of het geld naar de jeugd mag", a: ["Er komt een nieuw jeugdveld, met een heel klein beeldje erbij.", { f: 18, r: 6 }] }] }
];

/* Beslissende wedstrijden. Elke optie: l, d = verschil op de basiskans (functie van S), w tekst bij winst, v bij verlies */
const lead = S => (S.room - 50) / 250 + (S.trait === "leider" ? .1 : 0), cool = S => (S.abil - 82) / 90 + (S.trait === "koel" ? .1 : 0), show = S => (S.abil - 85) / 70 + (S.trait === "flair" ? .1 : 0) - .04;
const FINALS = {
  att: [
    { x: "0-0, minuut 84. Je breekt door en ziet de keeper aarzelen.", o: [
      { l: "Beheerst in de verre hoek", d: cool, g: 1, w: "Via de paal binnen. Je hoort niets meer, zo hard is het lawaai.", v: "De paal. En in de verlengingen slaan zij toe." },
      { l: "Over de keeper lobben", d: show, g: 1, w: "Een lob die ze over dertig jaar nog tonen.", v: "Net over. De tegenstander straft het af." },
      { l: "Breed leggen op {mate}", d: lead, as: 1, w: "{mate} schuift hem binnen en springt in je armen.", v: "Hij krijgt de bal net achter zich. De kans is weg, de beker ook." }] },
    { x: "Strafschoppen. Het staat 4-4 en jij bent de vijfde.", o: [
      { l: "Hard door het midden", d: cool, w: "Het net bolt. Vijftig meter verder begint iedereen te rennen.", v: "De keeper raakt hem met zijn voet." },
      { l: "Laag in de hoek", d: S => .02 + cool(S) / 2, w: "Hij kiest de juiste hoek en komt net te laat.", v: "Hij kiest de juiste hoek." },
      { l: "{mate} laten gaan, jij voelt je niet goed", d: lead, w: "{mate} scoort. Later vertel je eerlijk waarom je het doorgaf.", v: "{mate} mist. Je zult altijd weten wie er had moeten staan." }] },
    { x: "Rust, 1-0 achter. In de kleedkamer zegt niemand iets.", o: [
      { l: "Zelf het woord nemen", d: S => lead(S) + .02, w: "Wat je zei, blijft in die kleedkamer. Het wordt 2-1.", v: "Mooie woorden. Het blijft 1-0." },
      { l: "Elke bal opeisen", d: show, g: 1, w: "Je scoort, geeft de assist en stort neer bij het laatste fluitsignaal.", v: "Drie man op jou, en je blijft het toch proberen." },
      { l: "Geduld vragen", d: cool, w: "In minuut 79 gaat het gat eindelijk open.", v: "Het gat gaat nooit open." }] }],
  df: [
    { x: "1-0 voor, minuut 89. Hun hele ploeg staat in jullie strafschopgebied.", o: [
      { l: "De verdediging hoger zetten", d: show, w: "Drie man buitenspel. Je balt je vuist.", v: "Eentje blijft net achter. 1-1, en daarna de verlengingen." },
      { l: "Je voor elke bal gooien", d: cool, w: "Schot, been. Schot, ribben. Fluitsignaal.", v: "De derde bal wijkt af via jouw been." },
      { l: "Iedereen op zijn plaats schreeuwen", d: lead, w: "Je stem is weg, de beker is er.", v: "Niemand hoort je in dat lawaai." }] },
    { x: "0-0 in de verlenging. Hoekschop voor jullie. Je mag mee, maar hun spits staat te wachten op de counter.", o: [
      { l: "Meegaan", d: show, g: 1, w: "Je kopt hem erin met alles wat je hebt.", v: "De bal wordt weggewerkt, en jij loopt tachtig meter achter de feiten aan." },
      { l: "Achterblijven", d: cool, w: "De counter komt en jij staat er. Daarna win je de strafschoppen.", v: "Strafschoppen dan maar. Jullie missen er twee." }] }],
  gk: [
    { x: "Strafschoppen. Als jij deze stopt, is de beker voor jullie.", o: [
      { l: "Links", d: cool, w: "Vingertoppen, paal, en dan ligt iedereen op je.", v: "Hij schiet rechts." },
      { l: "Rechts", d: cool, w: "Je zit er vol achter. Gewonnen.", v: "Hij schiet links." },
      { l: "Dansen op de lijn", d: show, w: "Hij kijkt één tel te lang naar je en schiet over.", v: "Hij kijkt niet eens." }] },
    { x: "Minuut 93, 1-0 voor. Een hoge voorzet zeilt je doelgebied in, vol lichamen.", o: [
      { l: "Uitkomen en vuisten", d: show, w: "Door drie man heen. De scheidsrechter fluit af.", v: "Je zit eronder." },
      { l: "Op je lijn blijven", d: cool, w: "De kopbal komt recht op je borst.", v: "De kopbal gaat in de kruising." },
      { l: "Je verdediger laten koppen", d: lead, w: "“Los!” Hij hoort je en kopt hem weg.", v: "Twee man aarzelen op elkaar." }] }],
  b: [
    { x: "Nog 9 seconden, één punt achter. Iedereen in de arena weet waar de bal heen gaat.", o: [
      { l: "Pull-up driepunter", d: show, w: "Recht erdoor. Je blijft staan met je hand in de lucht.", v: "Lang op de ring. Voorbij." },
      { l: "Naar de ring", d: cool, w: "Contact, bal via het bord, erin.", v: "Hun center tikt hem van het bord." },
      { l: "De double-team lokken en {mate} vinden", d: lead, w: "{mate} staat helemaal alleen. Raak.", v: "Uitstekende pass. Naast." }] },
    { x: "Vierde kwart, twaalf punten achter. {coach} neemt een time-out en kijkt naar jou.", o: [
      { l: "“Geef mij de bal, elke keer.”", d: show, w: "22 punten in negen minuten. Ze maken er later een documentaire over.", v: "Je komt tot op drie punten. Dan zijn je benen op." },
      { l: "“We gaan verdedigen.”", d: lead, w: "Zij scoren vijf minuten lang niet meer.", v: "Zij raken drie onmogelijke schoten." },
      { l: "Kalm blijven, het plan volgen", d: cool, w: "Twee punten per keer kruipen jullie terug, en erover.", v: "De klok is sneller." }] },
    { x: "Je hebt vijf fouten en er zijn nog zes minuten te spelen. De stand is gelijk.", o: [
      { l: "Blijven staan en voorzichtig verdedigen", d: cool, w: "Je maakt geen zesde fout, en wel de beslissende korf.", v: "Ze vallen jou elke keer aan. Je kunt niets doen." },
      { l: "Even op de bank", d: lead, w: "De bank houdt stand. Jij komt terug voor de laatste twee minuten.", v: "Als je terugkomt, is het tien punten verschil." },
      { l: "Agressief blijven", d: show, w: "Eén block, één dunk, één titel.", v: "Fluitsignaal. Zesde fout. Je kijkt toe met een handdoek over je hoofd." }] }]
};
if (typeof module !== "undefined") module.exports = { EVENTS, FINALS, young, old, star, key, fringe };
