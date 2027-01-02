/* Verhaallijnen die een hele carrière meegaan, extra situaties, en alle extra finales.
   De rivaal {rival}, je jeugdtrainer {mentor} en de journalist {journo} komen jaren later terug. arc onthoudt hoe het tussen jullie zit. */
if (typeof require !== "undefined" && typeof window === "undefined") Object.assign(globalThis, require("./events.js"));
const pro = n => S => S.seasons.length >= n;
EVENTS.push(
// ---------- rode draad: de rivaal
{ id: "riv1", k: "Je verhaal", w: "pre", once: 1, u: 6, if: S => S.age <= 22, t: "{rival} tekent ook", x: "Jullie deelden vroeger een slaapkamer op elk jeugdtoernooi. Vandaag tekent {rival} ook zijn eerste contract. De krant vraagt wie van jullie twee de beste wordt.", o: [
  { l: "“Wij allebei.”", a: ["Hij stuurt je een oude foto: twee kinderen met één bal.", { r: 4, arc: ["riv", "vriend"], flag: "riv1" }] },
  { l: "“Ik. En dat weet hij.”", t: "flair", a: ["Hij knipt het artikel uit en hangt het boven zijn bed.", { f: 7, perf: .04, arc: ["riv", "vijand"], flag: "riv1" }] },
  { l: "“Vraag het over vijftien jaar nog eens.”", t: "koel", a: ["De journalist schrijft de datum op. Echt waar.", { c: 4, arc: ["riv", "respect"], flag: "riv1" }] }] },
{ id: "riv2f", k: "Je verhaal", w: "mid", need: "riv1", if: S => S.age >= 22 && S.arc.riv !== "vijand", t: "{rival} zit vast", x: "Zijn knie, voor de tweede keer. {rival} belt je om elf uur 's avonds. Hij zegt dat hij belt over een serie.", o: [
  { l: "In je auto stappen en naar hem rijden", a: ["Drie uur heen, drie uur terug. Jullie praten inderdaad vooral over die serie.", { b: -2, perf: .03, arc: ["riv", "vriend"], flag: "riv2" }] },
  { l: "Hem jouw arts bezorgen", a: ["Zes maanden later staat hij er weer. Sneller dan voordien, zegt hij.", { r: 3, arc: ["riv", "vriend"], flag: "riv2" }] },
  { l: "Over die serie praten", a: ["Hij hangt op na twintig minuten. Je weet dat je iets hebt laten liggen.", { arc: ["riv", "respect"], flag: "riv2" }] }] },
{ id: "riv2v", k: "Je verhaal", w: "moment", need: "riv1", if: S => S.age >= 22 && S.arc.riv === "vijand", t: "Oog in oog met {rival}", x: "Eerste keer tegenover elkaar bij de profs. Voor de aftrap geeft hij je een hand en laat net te laat los.", o: [
  { l: "Hem de hele wedstrijd opzoeken", p: S => .35 + (S.abil - 66) / 70, t: "werker", a: ["Jij wint elk duel. Na afloop loopt hij zonder iets te zeggen naar binnen.", { f: 13, perf: .06, arc: ["riv", "vijand"], flag: "riv2" }], b: ["Hij beslist de match en viert het pal voor jou.", { f: -7, perf: -.03, arc: ["riv", "vijand"], flag: "riv2" }] },
  { l: "Je eigen spel spelen", a: ["Jullie zijn allebei goed. Hij knikt, één keer.", { c: 5, arc: ["riv", "respect"], flag: "riv2" }] },
  { l: "Hem laten lachen", p: .55, t: "flair", a: ["Een oud grapje uit het jeugdkamp. De spanning van jaren is weg.", { r: 3, arc: ["riv", "vriend"], flag: "riv2" }], b: ["Hij kijkt dwars door je heen.", { arc: ["riv", "vijand"], flag: "riv2" }] }] },
{ id: "riv3f", k: "Je verhaal", w: "winter", need: "riv2", if: S => S.age >= 26 && S.arc.riv !== "vijand", t: "Een voorstel van {rival}", x: "“Wat als we ooit nog één keer samen spelen?” Hij meent het. Zijn club zoekt iemand zoals jij.", o: [
  { l: "“Laat je club maar bellen.”", a: ["Je vertelt het thuis met een glimlach die je al lang niet meer had.", { leave: 1, perf: .03, flag: "riv3" }] },
  { l: "“Na onze carrière. Met de oude mannen.”", a: ["Hij schrijft het op een servet en laat jou tekenen.", { r: 3, perf: .03, flag: "riv3" }] },
  { l: "“Ik versla je liever.”", a: ["“Dat dacht ik al”, zegt hij. Jullie lachen allebei.", { perf: .06, f: 3, flag: "riv3" }] }] },
{ id: "riv3v", k: "Je verhaal", w: "winter", need: "riv2", if: S => S.age >= 26 && S.arc.riv === "vijand", t: "{rival} noemt je naam", x: "In een groot interview zegt hij dat jij “nooit iets beslist hebt als het telde”. Je telefoon staat roodgloeiend.", o: [
  { l: "Antwoorden met een lijst van je beste wedstrijden", p: .5, a: ["Kort, droog en vernietigend. Zijn eigen fans delen het.", { f: 12, flag: "riv3" }], b: ["Hij antwoordt met een lijst van je slechtste.", { f: -9, flag: "riv3" }] },
  { l: "Hem bellen", p: .6, t: "leider", a: ["Twee uur lang zeggen jullie alles wat in tien jaar niet gezegd werd.", { perf: .05, arc: ["riv", "vriend"], flag: "riv3" }], b: ["Hij neemt op, hoort je stem en legt neer.", { flag: "riv3" }] },
  { l: "Het op je kast plakken", t: "werker", a: ["Je leest het voor elke wedstrijd. Het is de beste peptalk die je ooit kreeg.", { perf: .1, r: -2, flag: "riv3" }] }] },
{ id: "riv4", k: "Je verhaal", w: "pre", need: "riv3", if: S => S.age >= 31, t: "{rival} stopt ermee", x: "Hij is de eerste van jullie twee. Op zijn afscheidsmatch is één stoel gereserveerd, met jouw naam erop.", o: [
  { l: "Gaan", a: ["Hij ziet je zitten en wijst. Het hele stadion draait zich om.", { f: 9, perf: .03, arc: ["riv", "vriend"] }] },
  { l: "Een brief sturen", a: ["Twee bladzijden. Hij heeft ze nooit aan iemand getoond, hoor je later.", { arc: ["riv", "respect"] }] },
  { l: "Trainen", t: "werker", a: ["De stoel blijft leeg. Jij maakt die dag je beste tijd op de sprint.", { perf: .06, arc: ["riv", "vijand"] }] }] },

// ---------- rode draad: je jeugdtrainer
{ id: "men1", k: "Je verhaal", w: "winter", once: 1, u: 6, if: S => S.age <= 23 && pro(1)(S), t: "{mentor} op de tribune", x: "Je eerste trainer, de man die je elke zaterdag naar huis bracht, zit helemaal bovenaan. Hij heeft zijn kaartje zelf betaald.", o: [
  { l: "Hem na de match de kleedkamer tonen", a: ["Hij geeft iedereen een hand en legt daarna, uit gewoonte, de shirts recht.", { r: 8, f: 3, arc: ["men", "dank"], flag: "men1" }] },
  { l: "Hem vragen wat beter kan", t: "werker", a: ["“Je kijkt te laat op.” Hij heeft gelijk, zoals altijd.", { a: .6, p: .5, arc: ["men", "dank"], flag: "men1" }] },
  { l: "Zwaaien, je bus vertrekt", a: ["Hij zwaait terug. Je neemt je voor om te bellen.", { arc: ["men", "spijt"], flag: "men1" }] }] },
{ id: "men2", k: "Je verhaal", w: "pre", need: "men1", if: S => S.age >= 26, t: "Het veldje van {mentor}", x: "Je jeugdclub heeft geen trainers meer en {mentor} is 74. Hij vraagt niets. Zijn dochter wel.", o: [
  { l: "Elke vrije woensdag zelf training geven", a: ["Zestien kinderen, één profvoetbalster in wording en jij met een fluitje.", { b: -3, f: 8, perf: .04, arc: ["men", "dank"], flag: "men2" }] },
  { l: "Twee trainers betalen", a: ["Het veldje leeft weer. {mentor} zit op een klapstoel en heeft op alles commentaar.", { w: -.04, f: 5, arc: ["men", "dank"], flag: "men2" }] },
  { l: "Zeggen dat het dit jaar niet lukt", a: ["“Natuurlijk, jongen.” Dat is het ergste antwoord.", { arc: ["men", "spijt"], flag: "men2" }] }] },
{ id: "men3", k: "Je verhaal", w: "winter", need: "men2", if: S => S.age >= 29, t: "De kerk zit vol", x: "{mentor} is gestorven. Op zijn nachtkastje lag een schriftje met de namen van al zijn spelers. Bij de jouwe staat één zin.", o: [
  { l: "De zin voorlezen", a: ["“Bleef altijd langer dan hij moest.” Je stem houdt het net.", { f: 6, r: 6, perf: .05 }] },
  { l: "De zin voor jezelf houden", a: ["Je vouwt het blaadje op en stopt het in je schoen. Daar zit het nog.", { perf: .08 }] },
  { l: "Het volgende doelpunt of schot aan hem opdragen", a: ["Je wijst naar boven, naar de hoogste rij. Waar hij altijd zat.", { f: 10, perf: .03 }] }] },

// ---------- rode draad: de journalist en het blaadje
{ id: "goal", k: "Je verhaal", w: "mid", once: 1, u: 8, if: S => S.seasons.length <= 1 && S.age <= 20, t: "Een blaadje papier", x: "De ploegpsycholoog deelt blaadjes uit. “Schrijf op wat je ooit wilt bereiken. Eén ding. Je krijgt het terug als je stopt.”", o: [
  { l: "De allergrootste beker winnen", a: ["Je schrijft het zonder na te denken en vouwt het vier keer dubbel.", { perf: .03, arc: ["goal", "top"] }] },
  { l: "De beste ter wereld worden", t: "flair", a: ["Je dekt het af met je hand. {mate} zag het toch.", { p: .5, r: -2, arc: ["goal", "best"] }] },
  { l: "Trouw blijven aan één club", a: ["De psycholoog leest het en glimlacht. “Dat is de moeilijkste.”", { f: 5, arc: ["goal", "home"] }] }] },
{ id: "jou1", k: "Media", w: "winter", once: 1, if: S => S.fame > 15 && S.age < 28, t: "{journo} wil het echte verhaal", x: "Geen clichés, geen persdienst. Eén avond, één opnametoestel, en alles wat je zegt verschijnt.", o: [
  { l: "Eerlijk zijn over je twijfels", p: .75, a: ["Het wordt het meest gelezen stuk van het jaar. Onbekenden geven je een hand op straat.", { f: 13, arc: ["jou", "goed"], flag: "jou1" }], b: ["De kop is harder dan het stuk, en niemand leest het stuk.", { f: -5, c: -5, arc: ["jou", "slecht"], flag: "jou1" }] },
  { l: "Veilig antwoorden", a: ["Halfweg legt {journo} de pen neer. “Bel me als je iets te zeggen hebt.”", { arc: ["jou", "slecht"], flag: "jou1" }] },
  { l: "Vragen stellen in plaats van antwoorden", t: "koel", a: ["Jullie praten tot sluitingstijd. Er verschijnt geen woord, maar je hebt er iemand bij.", { perf: .03, arc: ["jou", "goed"], flag: "jou1" }] }] },
{ id: "jou2g", k: "Media", w: "mid", need: "jou1", if: S => S.age >= 25 && S.arc.jou === "goed", t: "Een waarschuwing van {journo}", x: "“Morgen verschijnt er een stuk over ruzie in jullie kleedkamer. Niet van mij. Je hebt tot acht uur.”", o: [
  { l: "De groep meteen bijeenroepen", t: "leider", a: ["Als het stuk verschijnt, zitten jullie samen aan het ontbijt. Het is al geen nieuws meer.", { r: 17, c: 6 }] },
  { l: "{coach} bellen", a: ["Hij regelt het en vraagt niet hoe je het wist.", { c: 13 }] },
  { l: "Zelf het hele verhaal vertellen", a: ["Nu staat jouw versie er ook. De helft van de ploeg vindt dat fijn.", { f: 10, r: -8 }] }] },
{ id: "jou2s", k: "Media", w: "mid", need: "jou1", if: S => S.age >= 25 && S.arc.jou === "slecht", t: "Vier bladzijden van {journo}", x: "“De speler die nooit iets zegt.” Het is mooi geschreven, en het doet pijn omdat het klopt.", o: [
  { l: "Alsnog bellen", a: ["“Nu wil je praten?” Jullie praten. Het vervolgstuk is zachter.", { f: 9, perf: .02 }] },
  { l: "Het negeren", a: ["Je fans zijn boos in jouw plaats.", { f: 2 }] },
  { l: "Op het veld antwoorden", p: S => .35 + (S.abil - 68) / 70, a: ["Je speelt je beste maand ooit. Onder het volgende stuk staat één woord: “Goed.”", { perf: .1, f: 8 }], b: ["Je wilt te veel, en het lukt te weinig.", { perf: -.05 }] }] },

// ---------- nieuwe situaties, beide sporten
{ id: "captainvs", k: "Kleedkamer", w: "pre", if: S => S.now.moved && S.abil > 74, t: "Twee hanen", x: "Jij bent de nieuwe ster. {mate} was dat tot gisteren. Bij de eerste training nemen jullie allebei de bal.", o: [
  { l: "Hem de bal geven en achter hem gaan lopen", a: ["Hij merkt het. Na een week vraagt hij jou om raad.", { r: 13 }] },
  { l: "Hem uitdagen voor de hele groep", p: .5, t: "flair", a: ["Je wint. Niemand vraagt nog van wie deze ploeg is.", { perf: .08, r: -3, f: 4 }], b: ["Je verliest, en het is pas dag één.", { r: -11 }] },
  { l: "{coach} laten kiezen", a: ["Hij kiest jou op zondag en hem op woensdag.", { c: 4, r: -2 }] }] },
{ id: "language", k: "Kleedkamer", w: "mid", if: S => S.now.moved, t: "Je verstaat de helft", x: "Iedereen lacht om een grap. Jij lacht drie tellen later mee.", o: [
  { l: "Elke dag een uur les", t: "werker", a: ["In maart maak je zelf een grap. Hij is slecht, maar ze lachen echt.", { r: 14, c: 5, b: -2 }] },
  { l: "Leren van de kinderen in je straat", a: ["Je kent nu vooral scheldwoorden en dierennamen.", { r: 8, f: 6 }] },
  { l: "Een tolk vragen", a: ["Praktisch. Op het veld staat hij er niet bij.", { c: 2, r: -4 }] }] },
{ id: "superst", k: "Training", w: "pre", t: "Een oud ritueel", x: "Je draagt al jaren dezelfde versleten sokken. De wasserij heeft ze weggegooid, op de ochtend van de eerste match.", o: [
  { l: "Het hele stort doorzoeken", p: .4, a: ["Gevonden, onder een kilo koffiedik. Je speelt geweldig en niemand komt in je buurt.", { perf: .09, r: 4 }], b: ["Je vindt veel. Geen sokken.", { perf: -.02, r: 6 }] },
  { l: "Besluiten dat het onzin is", t: "koel", a: ["Je speelt goed. Op gewone sokken. Dat is een bevrijding.", { perf: .05 }] },
  { l: "Sokken van {mate} lenen", a: ["Hij wil ze niet terug. Ze horen nu bij jou.", { r: 7 }] }] },
{ id: "psych", k: "Lichaam", w: "winter", once: 1, if: pro(2), t: "Je slaapt niet meer", x: "Je ligt elke nacht wakker en speelt elke fout opnieuw af. Niemand weet het. Aan je cijfers is nog niets te zien.", o: [
  { l: "Hulp zoeken", a: ["Om de week een uur praten. In het voorjaar slaap je zeven uur aan één stuk.", { perf: .07, b: 8 }] },
  { l: "Het aan de groep vertellen", p: .8, t: "leider", a: ["Het is even stil. Dan steekt {mate} zijn hand op: “Ik ook.”", { r: 19, perf: .04 }], b: ["Ze weten niet wat ze moeten zeggen. Een week later ligt er een kaartje in je kast.", { r: 5 }] },
  { l: "Doorbijten", p: .3, a: ["Het gaat vanzelf over. Je weet niet waarom.", { perf: .02 }], b: ["Het gaat niet over. In maart speel je als een schaduw.", { perf: -.12, b: -7 }] }] },
{ id: "doccrisis", k: "Lichaam", w: "pre", if: S => S.age >= 24, t: "Een andere loopstijl", x: "Een bewegingsexpert toont je een filmpje van jezelf. “Zo ga je stuk op je dertigste. Anders lopen duurt een halfjaar.”", o: [
  { l: "Opnieuw leren lopen", p: .7, a: ["Het voelt maanden fout, en dan nooit meer.", { b: 22, perf: -.05, flag: "fit" }], b: ["Je loopt als een ooievaar. {mate} doet het voor in de bus.", { perf: -.08, r: 7, b: 5 }] },
  { l: "Alleen je schoenen veranderen", a: ["Eén procent hier, één procent daar.", { b: 7 }] },
  { l: "“Ik loop al zo sinds mijn tweede.”", a: ["Dat is net het probleem, zegt ze.", { b: -4, perf: .02 }] }] },
{ id: "strangerletter", k: "Fans", w: "mid", if: S => S.fame > 20, t: "Rij 14, stoel 6", x: "Een weduwnaar schrijft dat zijn vrouw 31 jaar op stoel 6 zat. Hij wil stoppen met zijn abonnement. Hij wilde jou dat even zeggen.", o: [
  { l: "Hem uitnodigen in de kleedkamer", a: ["Hij vertelt over 1994. Zelfs de jongste spelers vergeten hun telefoon.", { r: 12, f: 9 }] },
  { l: "Stoel 6 voor altijd laten vrijhouden", a: ["Er hangt een sjaal over. De club verkoopt die stoel nooit meer.", { f: 15 }] },
  { l: "Hem terugschrijven", a: ["Hij houdt zijn abonnement. Voor jou, schrijft hij.", { f: 6 }] }] },
{ id: "tifo", k: "Fans", w: "moment", if: S => S.fans > 62 && S.clubYears >= 2, t: "Je gezicht, zestig meter hoog", x: "Je loopt het veld op en de hele tribune rolt een doek af. Jij staat erop. Groter dan het scorebord.", o: [
  { l: "Blijven staan en kijken", a: ["De scheidsrechter wacht. Iedereen wacht. Het mag.", { f: 12, perf: .05 }] },
  { l: "Je ploegmaats erbij halen", t: "leider", a: ["“Zij moeten er ook op.” Volgend jaar hangt er een doek met drieëntwintig gezichten.", { r: 14, f: 6 }] },
  { l: "Het meteen waarmaken", p: S => .4 + (S.abil - 72) / 70, t: "flair", a: ["Na vier minuten beslis je de match. Het doek hangt nog.", { f: 19, perf: .07 }], b: ["Je speelt onzichtbaar. Het doek wordt zachtjes opgerold.", { f: -6 }] }] },
{ id: "siblings", k: "Privé", w: "winter", once: 1, if: S => S.age >= 20, t: "Je broer is de andere zoon", x: "Op elk familiefeest gaat het over jou. Je broer werkt nachten in een magazijn en zegt ineens: “Vraag mij eens iets.”", o: [
  { l: "Een week met hem meewerken", a: ["Om vijf uur 's ochtends drinken jullie koffie op een laadkade. Je leerde hem opnieuw kennen.", { b: -3, perf: .06 }] },
  { l: "Hem een baan aanbieden", p: .5, a: ["Hij regelt je agenda beter dan wie ook, en durft je tegen te spreken.", { perf: .05, c: 3 }], b: ["“Ik wil jouw geld niet.” Het wordt een stille kerst.", { perf: -.04 }] },
  { l: "Hem gewoon iets vragen", a: ["Het duurt tot drie uur 's nachts. Hij had veel te vertellen.", { perf: .04 }] }] },
{ id: "dog", k: "Privé", w: "mid", once: 1, if: pro(1), t: "Er zit een hond aan de poort", x: "Drie dagen op rij. Mager, één oor, en hij loopt alleen achter jou aan.", o: [
  { l: "Hem meenemen", a: ["Hij heet nu Penalty. Je slaapt beter met iemand die snurkt.", { perf: .05, b: 3, f: 4 }] },
  { l: "Hem aan de club geven", a: ["Hij krijgt een eigen accreditatie en ligt bij elke training langs de lijn.", { r: 11, f: 7 }] },
  { l: "Het asiel bellen", a: ["Een gezin met drie kinderen neemt hem mee. Je krijgt elk jaar een foto.", { f: 2 }] }] },
{ id: "exam", k: "Privé", w: "pre", once: 1, if: S => S.age <= 23, t: "Je diploma", x: "Je moeder heeft je examenrooster geprint. Je laatste examen valt op een trainingsdag.", o: [
  { l: "Het examen doen", p: .65, a: ["Geslaagd. Je moeder kust het papier, daarna jou.", { perf: .03, c: -3 }], b: ["Gezakt op aardrijkskunde, terwijl je elke week in een ander land bent.", { c: -3, r: 5 }] },
  { l: "Naar de training gaan", t: "werker", a: ["{coach} weet het niet. Je moeder wel.", { c: 4, a: .3 }] },
  { l: "{coach} vragen om mee te blokken", a: ["Hij blijkt ooit leraar geschiedenis te zijn geweest. Je haalt een negen.", { c: 12 }] }] },
{ id: "refchat", k: "Op het veld", w: "moment", t: "De scheidsrechter geeft toe", x: "“Ik heb het fout gezien”, zegt hij zacht in de middencirkel. “Het spijt me.” Jij bent de enige die het hoorde.", o: [
  { l: "Hem een hand geven", a: ["Jaren later zegt hij dat hij daarom is blijven fluiten.", { f: 7, c: 2 }] },
  { l: "Het aan iedereen vertellen", a: ["Het wordt wereldnieuws. Hij fluit nooit meer.", { f: 3, perf: -.02 }] },
  { l: "Er de rest van de match gebruik van maken", p: .6, t: "koel", a: ["Elke twijfel valt jouw kant op.", { team: .5, perf: .04 }], b: ["Hij voelt het en fluit alles tegen.", { team: -.3 }] }] },
{ id: "newkit", k: "Kleedkamer", w: "pre", if: pro(2), t: "Het nieuwe shirt", x: "De club toont het shirt voor volgend seizoen. De fans haten het. Jij moet er morgen mee op de foto.", o: [
  { l: "Met overtuiging lachen", a: ["Het wordt een meme, en daarna een cultshirt.", { c: 3, f: 2 }] },
  { l: "In het oude shirt verschijnen", p: .55, t: "flair", a: ["De club plooit: het nieuwe wordt een uitshirt.", { f: 17, c: -5 }], b: ["Boete, en je moet het nieuwe shirt nu elke dag dragen.", { c: -10, w: -.02, f: 7 }] },
  { l: "Een veiling houden met het oude", a: ["Het geld gaat naar de jeugd. Niemand praat nog over het nieuwe.", { f: 10 }] }] },
{ id: "elimination", k: "Kleedkamer", w: "winter", if: pro(2), t: "Zes nederlagen op rij", x: "In de bus zegt niemand iets. De chauffeur heeft zelfs de radio uitgezet. Nog drie uur te rijden.", o: [
  { l: "Opstaan en over je slechtste wedstrijd ooit vertellen", t: "leider", p: .7, a: ["Dan vertelt de volgende de zijne. Als jullie aankomen, is er gelachen. De week erna winnen jullie.", { r: 17, team: 1 }], b: ["Het verhaal is langer dan je dacht en niet zo grappig.", { r: 2 }] },
  { l: "De chauffeur vragen om te stoppen voor frieten", a: ["Dertig mannen in trainingspak langs de weg. Het begin van de ommekeer, zeggen ze later.", { r: 13, b: -2, f: 4 }] },
  { l: "De beelden van de match bekijken", t: "werker", a: ["Je vindt de fout. {coach} leest je nota's en past het plan aan.", { c: 11, team: .6 }] }] },
{ id: "teammateexit", k: "Kleedkamer", w: "winter", if: S => S.clubYears >= 2, t: "{mate} vertrekt", x: "Na jaren naast jou in de kleedkamer pakt {mate} zijn tas in. Hij laat één ding liggen op jouw stoel: zijn armband.", o: [
  { l: "Hem elke match dragen", a: ["Hij knelt een beetje. Je doet hem nooit meer af.", { perf: .05 }] },
  { l: "Een afscheidsfeest geven", a: ["Zelfs {coach} danst. Dat wil je niet nog eens zien.", { r: 12, b: -2 }] },
  { l: "Het jongste talent zijn plaats geven", a: ["{young} zit nu naast jou. Hij durft de eerste week niets te zeggen.", { r: 8, flag: "mentor" }] }] },
{ id: "stats", k: "Coach", w: "mid", if: pro(1), t: "De computer zegt nee", x: "De data-afdeling vindt dat je vaker moet passen en minder moet schieten. {coach} haalt zijn schouders op: “Jij beslist.”", o: [
  { l: "De cijfers volgen", p: .65, a: ["Saai en efficiënt. De ploeg draait als een klok.", { team: 1, c: 6, f: -2 }], b: ["Je denkt na bij elke bal. Dat is één seconde te lang.", { perf: -.07 }] },
  { l: "Je gevoel volgen", p: .5, t: "flair", a: ["De computer wordt aangepast. Aan jou.", { perf: .1, f: 6 }], b: ["Achteraf had de computer gelijk. Hij zegt er niets van.", { perf: -.04, c: -4 }] },
  { l: "Een avond meekijken met de analisten", a: ["Je leert waar de ruimte ligt voor ze er is.", { a: .6 }] }] },
{ id: "oldshirt", k: "Je verhaal", w: "mid", once: 1, if: S => S.age >= 30, t: "Een doos op zolder", x: "Je ruimt op en vindt je allereerste shirt. Maat 128. Er zit nog modder op.", o: [
  { l: "Het inlijsten", a: ["Het hangt naast de duurste dingen die je hebt, en het is het enige waar bezoek naar kijkt.", { perf: .04 }] },
  { l: "Het aan {young} geven", a: ["Hij begrijpt eerst niet waarom. Dan leest hij de naam van het dorp.", { r: 11 }] },
  { l: "Het terugbrengen naar je eerste club", a: ["Een kind met jouw oude nummer past het. Het past perfect.", { f: 11 }] }] },

// ---------- alleen voetbal
{ id: "f_goalline", s: "f", k: "Op het veld", w: "moment", if: S => S.pos !== "gk", t: "Jij op doel", x: "Jullie keeper krijgt rood en alle wissels zijn op. Er ligt één paar handschoenen op het gras. Strafschop tegen.", o: [
  { l: "De handschoenen aantrekken", p: .35, t: "flair", a: ["Je pakt hem. Je weet niet hoe. De foto hangt nu in elk café van de stad.", { f: 28, r: 12 }], b: ["Goal, maar je houdt daarna drie ballen uit. Ze zingen je naam toch.", { f: 12, r: 8 }] },
  { l: "{mate} naar voren duwen", a: ["Hij is groot, maar niet snel.", { r: -3, f: -2 }] }] },
{ id: "f_derbyweek", s: "f", k: "Fans", w: "mid", t: "Derbyweek", x: "De bakker wil weten of je zondag scoort. De postbode ook. Je buurman is voor de andere ploeg en heeft zijn gevel geverfd.", o: [
  { l: "Je eigen gevel verven", t: "flair", a: ["De straat staat op het nieuws. Jullie drinken daarna samen een pint.", { f: 12 }] },
  { l: "Op hotel gaan", t: "koel", a: ["Rust. Op zondag ben je de enige met een hartslag onder de zestig.", { perf: .06 }] },
  { l: "Je buurman op de eretribune zetten", p: .7, a: ["Jullie winnen. Hij moet een week jouw sjaal dragen.", { f: 9, team: .3 }], b: ["Jullie verliezen. Je verhuist bijna.", { f: -5 }] }] },
{ id: "f_promoted", s: "f", k: "Op het veld", w: "moment", t: "Bekermatch in een dorp", x: "Een vierdeklasser, 2.000 toeschouwers, een koe naast het veld. Hun keeper is de slager.", o: [
  { l: "Spelen alsof het een finale is", t: "werker", a: ["6-0. Na afloop blijf je twee uur handtekeningen geven.", { f: 8, c: 7 }] },
  { l: "Het rustig aan doen", p: .6, a: ["2-0 en geen schrammen.", { b: 4 }], b: ["De slager pakt alles. Het dorp viert drie dagen feest.", { f: -13, c: -10 }] },
  { l: "Na de match van shirt ruilen met de slager", a: ["Hij stuurt je elke kerst een rollade.", { f: 14, b: 1 }] }] },
{ id: "f_formation", s: "f", k: "Coach", w: "pre", if: S => S.pos !== "gk" && S.age >= 22, t: "De ploeg rond jou", x: "{coach} tekent een nieuw systeem op een bierviltje. Alles loopt via jou. Als jij faalt, faalt alles.", o: [
  { l: "“Doen.”", p: S => .35 + (S.abil - 68) / 60, t: "leider", a: ["Het bierviltje hangt later in het clubmuseum.", { perf: .13, f: 7, c: 6 }], b: ["Iedere tegenstander zet twee man op jou. {coach} gooit het viltje weg.", { perf: -.09, c: -6 }] },
  { l: "Een vrije rol naast {mate} vragen", a: ["Twee dreigingen in plaats van één.", { team: .9, r: 7 }] },
  { l: "Liever het oude systeem", a: ["Hij vouwt het viltje op en steekt het in zijn zak. Voor later.", { c: -3 }] }] },
{ id: "f_natcap", s: "f", k: "Nationale ploeg", w: "mid", once: 1, if: S => S.caps > 25 && S.age >= 26, t: "Aanvoerder van je land", x: "De bondscoach geeft je de band. Je oma heeft het volkslied op haar koelkast gehangen, voor het geval je de tekst vergeet.", o: [
  { l: "Uit volle borst meezingen", a: ["Vals, luid en met tranen. Het land is verkocht.", { f: 17, perf: .04 }] },
  { l: "De band om de beurt dragen", a: ["Elke match een andere speler. Niemand deed dat ooit.", { f: 7, r: 9 }] },
  { l: "Bedanken: er is iemand beter voor", a: ["De nieuwe aanvoerder is 34 en belt je om te zeggen dat hij dit nooit vergeet.", { f: 4, perf: .03 }] }] },
{ id: "f_wall", s: "f", k: "Op het veld", w: "moment", if: S => S.pos !== "gk", t: "Een ingestudeerde vrije trap", x: "Maandenlang geoefend: drie man lopen over de bal, één struikelt expres, jij schiet. Het staat 0-0 in de topper.", o: [
  { l: "Uitvoeren", p: S => .3 + (S.abil - 66) / 110, t: "koel", a: ["Alles klopt. Zelfs de struikelpartij. De commentator vindt geen woorden.", { goal: 1, f: 19, c: 9 }], b: ["De struikelaar struikelt echt, en neemt twee anderen mee.", { f: 3, r: 7 }] },
  { l: "Gewoon voorzetten", p: .5, a: ["{mate} kopt hem binnen.", { assist: 1, r: 6 }], b: ["Weggewerkt.", { c: -2 }] }] },
{ id: "f_gktalk", s: "f", k: "Kleedkamer", w: "winter", if: S => S.pos === "gk", t: "Nummer twee", x: "Je reservekeeper traint al drie jaar perfect en speelde nog geen minuut. Zijn zoontje vraagt je waarom.", o: [
  { l: "{coach} vragen om hem een match te geven", a: ["Hij houdt de nul. Jij staat als eerste op het veld.", { r: 18, c: 4, f: 5 }] },
  { l: "Uitleggen dat papa je beter maakt", a: ["Het is waar. De vader hoort het ook.", { r: 11 }] },
  { l: "Harder trainen dan ooit", t: "werker", a: ["Hij maakt jou beter, en omgekeerd.", { a: .7, perf: .03 }] }] },

// ---------- alleen NBA
{ id: "b_rookhaze", s: "b", k: "Kleedkamer", w: "pre", if: S => S.seasons.length === 0, t: "Rookieplichten", x: "{mate} geeft je een roze rugzak. Je moet hem het hele seizoen dragen, ook in het vliegtuig, ook op tv.", o: [
  { l: "Hem met trots dragen", t: "flair", a: ["In november verkoopt de fanshop ze. Jij krijgt een percentage.", { r: 11, f: 9 }] },
  { l: "Er elke dag iets lekkers in stoppen voor de groep", a: ["Niemand lacht nog met de rugzak. Iedereen kijkt ernaar.", { r: 16 }] },
  { l: "Weigeren", p: .35, a: ["Hij kijkt je aan, en knikt dan. “Goed. Ruggengraat.”", { r: 6, perf: .03 }], b: ["De volgende dag zijn je autobanden plat. Alle vier.", { r: -12 }] }] },
{ id: "b_christmas", s: "b", k: "Op het veld", w: "moment", if: S => S.abil > 76, t: "Kerstmis, prime time", x: "De hele wereld kijkt. Je familie wilde je vandaag liever thuis. Je hebt groene schoenen aan.", o: [
  { l: "De show stelen", p: S => .35 + (S.abil - 76) / 50, t: "flair", a: ["42 punten, op kerstdag. De groene schoenen staan nu in een museum.", { f: 20, fame: 5 }], b: ["Zeven balverliezen in prime time.", { f: -8 }] },
  { l: "Na de match meteen naar huis vliegen", a: ["Om twee uur 's nachts steken jullie de kaarsen opnieuw aan.", { perf: .05, b: -2 }] },
  { l: "De hele ploeg bij jou thuis uitnodigen", a: ["Negen nationaliteiten, één verbrande kalkoen.", { r: 15 }] }] },
{ id: "b_zone", s: "b", k: "Coach", w: "mid", if: S => S.abil > 74, t: "Ze zetten drie man op jou", x: "Elke ploeg verdedigt je nu met een dubbele of driedubbele dekking. {coach} vraagt wat jij ziet.", o: [
  { l: "“Ik zie {mate} vrijstaan.”", p: .7, a: ["Hij krijgt elke avond zes open schoten en maakt er vier.", { team: 1.5, r: 9 }], b: ["{mate} staat vrij om een reden.", { team: -.3, r: 3 }] },
  { l: "“Ik zie drie man te weinig.”", p: S => .3 + (S.abil - 76) / 50, t: "flair", a: ["Je scoort door alles heen. Ze proberen vier.", { perf: .12, f: 8 }], b: ["Je schiet elf keer mis en er komt geen twaalfde.", { perf: -.08, c: -5 }] },
  { l: "Zonder bal leren spelen", t: "werker", a: ["Je loopt je man zes keer per aanval kwijt.", { a: .8, b: -3 }] }] },
{ id: "b_franchise", s: "b", k: "Club", w: "winter", once: 1, if: S => S.seasons.length > 3, t: "Verhuist de ploeg?", x: "De eigenaar dreigt om de ploeg naar een andere stad te verhuizen als er geen nieuwe arena komt. De fans vragen jou om iets te zeggen.", o: [
  { l: "Meelopen in de betoging", a: ["Twintigduizend mensen en jij op de eerste rij. De ploeg blijft.", { f: 25, c: -5, flag: "loyal" }] },
  { l: "Achter de schermen bemiddelen", p: .6, t: "koel", a: ["Jij, de burgemeester en de eigenaar in een pizzeria. Het wordt geregeld.", { f: 10, c: 7 }], b: ["De eigenaar betaalt de pizza en belooft niets.", { f: -4 }] },
  { l: "“Ik ben maar een speler.”", a: ["De stad had op meer gehoopt.", { f: -14 }] }] },
{ id: "b_jersey", s: "b", k: "Je verhaal", w: "pre", once: 1, if: S => S.age >= 32, t: "De hoogste rij", x: "Voor de match zit je alleen op de hoogste rij van de arena. Een poetsvrouw vraagt of je verloren bent.", o: [
  { l: "Met haar praten", a: ["Ze werkt hier al dertig jaar en zag elke ster komen en gaan. “Jij groette altijd”, zegt ze.", { perf: .05, f: 4 }] },
  { l: "Haar helpen", a: ["Jullie doen samen vak 312. {coach} zoekt je overal.", { r: 7, c: -2, f: 6 }] },
  { l: "Nog even blijven zitten", t: "koel", a: ["Je prent alles in je hoofd. De klok, de ringen, de geur van popcorn.", { perf: .07 }] }] }
);

// ---------- de avond voor een finale. Uitkomst: [tekst, verschil op de winstkans]
const PRELUDES = [
  { t: "De nacht voor de finale", x: "Halfdrie. Je ligt wakker in een hotelkamer en hoort iemand in de gang lopen.", o: [
    { l: "Gaan kijken", a: ["Het was {young}. Jullie praatten tot vier uur, en hij speelt vandaag zonder angst.", .05] },
    { l: "In bed blijven en ademen", t: "koel", p: .6, a: ["Je viel toch in slaap, en je benen voelen licht.", .07], b: ["Je zag elk uur op de klok. Je benen voelen zwaar.", -.05] },
    { l: "De finale duizend keer in je hoofd spelen", p: .5, a: ["Alles wat nu gebeurt, heb je vannacht al gezien.", .09], b: ["Je hebt hem vannacht ook duizend keer verloren.", -.07] }] },
  { t: "{coach} twijfelt", x: "Twee uur voor de finale. Hij toont je twee opstellingen: het plan dat jullie hier bracht, of een verrassing.", o: [
    { l: "Het vertrouwde plan", a: ["Iedereen weet wat hij moet doen.", .04] },
    { l: "De verrassing", p: .5, t: "flair", a: ["Na tien minuten kijkt hun bank naar elkaar. Dit hadden ze niet verwacht.", .11], b: ["Na tien minuten kijken jullie naar elkaar. Dit hadden jullie niet geoefend.", -.09] },
    { l: "“Wat zegt je buik?”", a: ["Hij lacht, scheurt één blad door en lijkt ineens tien jaar jonger.", .05] }] },
  { t: "{mate} is ziek", x: "Koorts, 39 graden. Hij wil spelen. De dokter zegt dat jij het mag zeggen, want naar jou luistert hij.", o: [
    { l: "“Jij speelt. Dit is jouw finale ook.”", p: .5, a: ["Hij loopt zich leeg. Niemand ziet dat hij ziek is.", .09], b: ["Na twintig minuten moet hij eruit, en jullie zijn een wissel kwijt.", -.08] },
    { l: "“Blijf naast mij op de bank zitten tot het nodig is.”", a: ["Hij schreeuwt zijn stem kapot vanaf de bank.", .04] },
    { l: "{young} laten starten", p: .6, t: "leider", a: ["Hij speelt alsof niemand hem heeft verteld dat het een finale is.", .08], b: ["Zijn handen trillen bij de aftrap.", -.05] }] },
  { t: "De speech", x: "De deur gaat dicht. Achter de muur hoor je het publiek al. Iedereen kijkt naar jou.", o: [
    { l: "Foto's van hun families laten ophangen", a: ["Het is heel stil als jullie naar buiten gaan. Goed stil.", .07] },
    { l: "“Niemand gelooft in ons.”", p: .6, t: "leider", a: ["De deur vliegt bijna uit zijn scharnieren.", .09], b: ["Eén speler fluistert: “Mijn moeder wel.” Iedereen lacht, de spanning is weg. De scherpte ook.", -.02] },
    { l: "Niets zeggen en opstaan", t: "koel", a: ["Ze staan één voor één ook op.", .05] }] },
  { ko: 1, t: "De beker staat in de gang", x: "Jullie moeten er vlak langs lopen. Bijgeloof zegt: niet kijken, en zeker niet aanraken.", o: [
    { l: "Recht voor je kijken", a: ["Je ziet hem straks wel.", .03] },
    { l: "Hem aanraken", p: .5, t: "flair", a: ["Hij voelt koud, en van jou.", .09], b: ["Een official tikt je op de vingers. Iedereen heeft het gezien.", -.06] },
    { l: "{young} een duwtje geven zodat hij kijkt", a: ["Hij wordt bleek en moet dan lachen. Het ijs is gebroken.", .05] }] },
  { t: "Een berichtje van {rival}", x: "Het eerste in maanden. “Ik kijk vanavond.” Meer staat er niet.", o: [
    { l: "“Kijk goed.”", t: "flair", p: .6, a: ["Je weet voor wie je dit ook een beetje doet.", .08], b: ["Je denkt er te veel aan, ook aan de aftrap.", -.04] },
    { l: "Je telefoon in je schoen stoppen", a: ["Je hoofd is leeg. Precies leeg genoeg.", .05] },
    { l: "“Kom dan naar de kleedkamer, na afloop.”", a: ["Hij stuurt een duim. Het scheelt iets, al weet je niet wat.", .05] }] },
  { t: "Je lichaam zegt iets", x: "Bij de opwarming trekt je kuit samen. De fysio kijkt je vragend aan.", o: [
    { l: "“Niets aan de hand.”", p: .5, a: ["Na vijf minuten ben je het vergeten.", .07], b: ["Na vijf minuten voel je niets anders meer.", -.1] },
    { l: "Laten intapen en anders spelen", t: "werker", a: ["Je loopt minder en staat beter.", .03] },
    { l: "Het de ploeg zeggen", a: ["Ze lopen elk tien procent meer. Voor jou.", .06] }] },
  { t: "Oude bekenden in hun ploeg", x: "Hun sterkste man speelde vroeger met jou. Je kent zijn zwakte. Hij de jouwe ook.", o: [
    { l: "Alles aan {coach} vertellen", p: .65, a: ["Ze dwingen hem de hele wedstrijd naar zijn slechte kant.", .08], b: ["Hij rekende erop, en doet net het omgekeerde.", -.05] },
    { l: "Je eigen zwakte veranderen", t: "werker", p: .6, a: ["Hij wacht op een beweging die niet komt.", .09], b: ["Je doet iets wat je niet kunt, op de verkeerde avond.", -.06] },
    { l: "Hem voor de aftrap omhelzen", a: ["Wat er ook gebeurt, dit is al mooi.", .03] }] },
  { s: "f", t: "De spelersbus staat vast", x: "Supporters blokkeren de straat. Nog veertig minuten tot de aftrap en je ziet het stadion al liggen.", o: [
    { l: "Uitstappen en lopen", p: .7, t: "flair", a: ["Door een haag van vuur en gezang. Je hebt nog nooit zo graag willen spelen.", .1], b: ["Je komt aan zonder scheenbeschermers en met één schoen.", -.05] },
    { l: "De muziek harder zetten", a: ["De bus schudt. Jullie zijn al opgewarmd.", .05] }] },
  { s: "b", t: "Shootaround", x: "Een lege arena, tien uur 's ochtends. Je mist twaalf keer na elkaar vanaf je beste plek.", o: [
    { l: "Blijven tot er tien na elkaar raak zijn", t: "werker", p: .6, a: ["Om één uur stuurt de conciërge je naar huis. Tien op tien.", .08], b: ["Je armen voelen al moe, en het moet nog beginnen.", -.05] },
    { l: "Stoppen: de missers zijn op", t: "koel", a: ["Je hebt ze allemaal vanochtend gebruikt.", .05] }] }
];

// ---------- extra finales. ko = knock-out, t_ = titelwedstrijd in de competitie (geen beker, geen verlenging, geen strafschoppen)
FINALS.att.push(
  { x: "Verlenging. Iedereen heeft kramp, behalve hun jongste verdediger. Hij staat tegenover jou.", o: [
    { l: "Hem nog één keer laten lopen", d: cool, as: 1, w: "Je stopt, hij niet. Jouw pass is genoeg.", v: "Hij loopt alles dicht, ook de laatste minuut." },
    { l: "Alles op één sprint zetten", d: show, g: 1, w: "Je bent hem voorbij voor hij het weet. Schot, lat, binnen.", v: "Halfweg schiet de kramp in je kuit." },
    { l: "Het publiek opzwepen", d: lead, w: "Het lawaai duwt jullie naar voren, tot de bal erin ligt.", v: "Het lawaai verstomt als zij scoren." }] },
  { x: "Je staat 2-0 voor na een halfuur. Dan maken zij er in vijf minuten twee.", o: [
    { l: "De bal opeisen en vertragen", d: cool, w: "Je haalt het tempo eruit. Zij worden ongeduldig, en dan slaat {mate} toe.", v: "Je verliest de bal op het verkeerde moment. 2-3." },
    { l: "Meteen terugslaan", d: show, g: 1, w: "Van de aftrap recht naar hun doel. 3-2, na elf seconden.", v: "Je staat met vijf man voorin. Zij ook." },
    { l: "Iedereen bij elkaar roepen", d: lead, w: "Tien hoofden, één cirkel. Daarna gaat er geen bal meer in.", v: "De cirkel is mooi. De derde goal ook." }] },
  { x: "De videoref bekijkt jouw doelpunt. Drie minuten wachten. Dan: afgekeurd, om een teen.", o: [
    { l: "Lachen en doorgaan", d: cool, g: 1, w: "Zeven minuten later maak je hem opnieuw, met je teen.", v: "De lach verdwijnt. De kansen ook." },
    { l: "De woede gebruiken", d: show, g: 1, w: "Een schot dat niemand kan nakijken. Te snel.", v: "Geel, en daarna alleen nog haast." },
    { l: "De ploeg kalmeren", d: lead, w: "“Dan maken we er nog een.” {mate} maakt hem.", v: "Ze knikken, maar je ziet dat ze het niet geloven." }] },
  { x: "Jullie spelen al een uur met tien. Hun doelpunt hangt in de lucht, maar jij bent nog fris.", o: [
    { l: "Alleen voorin blijven", d: show, g: 1, w: "Eén lange bal, jij tegen drie. Drie was te weinig.", v: "De lange bal komt nooit." },
    { l: "Als extra verdediger spelen", d: lead, w: "Je blokt alles. In de strafschoppen zijn zij kapot, jullie niet.", v: "Je houdt het vol tot minuut 88." },
    { l: "Vrije trappen uitlokken", d: cool, as: 1, w: "De derde vrije trap valt op het hoofd van {mate}.", v: "De scheidsrechter heeft je door." }] },
  { x: "Je begon op de bank. In minuut 70 kijkt {coach} je aan: “Jij wilde dit toch?”", o: [
    { l: "Meteen de eerste bal opeisen", d: show, g: 1, w: "Eerste balcontact: goal. Ze vragen je er nog dagelijks naar.", v: "Eerste balcontact: buitenspel. Het tweede ook." },
    { l: "Eerst kijken waar de ruimte ligt", d: cool, as: 1, w: "Achter hun linksback. Je speelt hem er drie keer in, de derde is raak.", v: "Als je het ziet, is het afgelopen." }] },
  { x: "Minuut 118. Een vrije trap op twintig meter. {mate} en jij staan allebei klaar.", o: [
    { l: "Zelf schieten, over de muur", d: show, g: 1, w: "De keeper springt niet eens.", v: "De muur springt hoger dan je dacht." },
    { l: "Onder de muur door", d: cool, g: 1, w: "Iedereen springt, de bal niet.", v: "Iemand lag achter de muur. Natuurlijk lag er iemand achter de muur." },
    { l: "{mate} laten schieten", d: lead, as: 1, w: "Jij loopt over de bal, hij krult hem binnen.", v: "Hij raakt de paal. Je hoort het geluid nog jaren." }] });
FINALS.df.push(
  { x: "Hun ster is je al twee keer voorbijgegaan. Het staat nog 0-0. {coach} vraagt of je hulp nodig hebt.", o: [
    { l: "“Nee.”", d: show, w: "De derde keer neem je hem de bal af en kijk je hem na. Hij wisselt van kant.", v: "De derde keer is hij weer voorbij." },
    { l: "“Ja, een man erbij.”", d: lead, w: "Samen sluiten jullie hem op. {mate} scoort aan de andere kant.", v: "Hij trekt twee man naar zich toe, en iemand anders staat vrij." },
    { l: "Hem dieper opvangen", d: cool, w: "Hij krijgt de bal, maar nooit meer de ruimte.", v: "Hij schiet dan maar van ver. Raak." }] },
  { x: "De strafschoppen. Je nam er nog nooit een. De lijst is op en jij staat er nog.", o: [
    { l: "Hard en hoog", d: show, w: "In de kruising. Een verdediger beslist de finale.", v: "Hoog is te hoog." },
    { l: "Laag, zonder te kijken", d: cool, w: "Via de binnenkant van de paal. Je knieën geven het op, van geluk.", v: "De keeper ligt er al." }] },
  { x: "Je hebt een hoofdwond en er zit een tulband om. Nog twintig minuten, één doelpunt voor.", o: [
    { l: "Elke kopbal blijven nemen", d: cool, w: "Het verband is rood, de beker is van jullie.", v: "Bij de laatste zie je twee ballen. Je kiest de verkeerde." },
    { l: "De lijn dirigeren", d: lead, w: "Je wijst, roept en houdt alles dicht zonder één duel.", v: "Eén man hoort je niet." },
    { l: "Zelf naar voren met de bal", d: show, g: 1, w: "Ze laten je lopen, wie pakt er een man met een tulband af? 2-0.", v: "Halfweg verlies je de bal, en achter jou ligt alles open." }] });
FINALS.gk.push(
  { x: "0-0, minuut 90. Een vrije trap op twintig meter en zes man die je zicht belemmeren.", o: [
    { l: "De muur één man breder zetten", d: lead, w: "De bal slaat op het laatste hoofd. In de verlenging scoort {mate}.", v: "De bal gaat net naast dat hoofd, en net naast jou." },
    { l: "Gokken op de verre hoek", d: show, w: "Je vliegt, en hij komt. Volledig gestrekt.", v: "De korte hoek." },
    { l: "Wachten tot je hem ziet", d: cool, w: "Je ziet hem laat, maar op tijd.", v: "Je ziet hem te laat." }] },
  { x: "Je hebt net een fout gemaakt: 1-1. Het publiek achter je doel laat het je weten.", o: [
    { l: "Naar hen zwaaien", d: show, w: "Ze lachen, en daarna pak je alles. De rest is geschiedenis.", v: "Ze lachen bij de volgende ook." },
    { l: "Het wissen en opnieuw beginnen", d: cool, w: "Vanaf dan begint er voor jou een nieuwe match, en die win je met 1-0.", v: "Je denkt nog aan de vorige bal als de volgende komt." },
    { l: "Je verdedigers om steun vragen", d: lead, w: "Ze gooien zich voor alles. {mate} maakt het af.", v: "Ze proberen het. Het schot gaat door drie benen." }] },
  { x: "Hun spits loopt alleen op je af, met nog dertig seconden te spelen.", o: [
    { l: "Groot maken en wachten", d: cool, w: "Hij kiest te laat. De bal raakt je elleboog en vliegt over.", v: "Hij wacht langer dan jij." },
    { l: "Op zijn voeten duiken", d: show, w: "Bal. Schone bal. Je houdt hem vast alsof hij van glas is.", v: "Hij wipt hem over je heen." }] });
const TABLE = [ // titelwedstrijden voor veldspelers
  { x: "Laatste speeldag. Wie wint, is kampioen. Na een uur staat het 1-1 en een gelijkspel is niet genoeg.", o: [
    { l: "Elke bal diep vragen", d: show, g: 1, w: "De zevende bal is de goede. Kampioen, na een heel seizoen en één sprint.", v: "Je blijft lopen, de bal blijft steken. Zij vieren op jullie veld." },
    { l: "Het spel verplaatsen tot er een gat valt", d: cool, as: 1, w: "Links, rechts, links. {mate} staat vrij en de titel is binnen.", v: "Het gat valt aan de verkeerde kant." },
    { l: "De ploeg tien meter hoger zetten", d: lead, w: "Ze geraken hun helft niet meer af. De 2-1 moest wel vallen.", v: "Eén lange bal over jullie heen, en een heel seizoen is weg." }] },
  { x: "Een punt volstaat voor de titel. Jullie staan 1-0 voor en er is nog een kwartier te spelen.", o: [
    { l: "Voor de tweede gaan", d: show, g: 1, w: "2-0. De invallers staan al met confetti in hun haar.", v: "Jullie lopen twee keer in de counter. Van titel naar tweede plaats in negen minuten." },
    { l: "De bal in de ploeg houden", d: cool, w: "Achtenveertig passes na elkaar. Het publiek telt mee.", v: "De negenenveertigste is te kort." },
    { l: "Achteraan de gaten dichten", d: lead, w: "Het is lelijk, het is lang en het is genoeg.", v: "Lelijk, lang, en dan toch twee tegen." }] },
  { x: "Op een ander veld staat de concurrent voor. Iemand op de tribune heeft een radio, en het nieuws gaat als een golf door het stadion.", o: [
    { l: "“Kijk niet naar boven. Speel.”", d: lead, w: "Jullie winnen. Vier minuten later verliest de ander zijn voorsprong. Dan mag iedereen kijken.", v: "Jullie winnen, zij ook. Tweede, met meer punten dan ooit." },
    { l: "Zelf naar de stand vragen", d: cool, w: "“Nog één goal nodig.” Goed, dan maak je er één.", v: "Je weet nu precies hoeveel je tekortkomt." },
    { l: "Alles naar voren gooien", d: show, g: 1, w: "Jouw doelpunt is het doelpunt dat de titel beslist. Ze tonen het elk jaar.", v: "Jullie hebben er twee nodig, en maken er één." }] },
  { x: "Het regent al twee dagen en het veld is een moeras. De titel hangt af van wie het minst uitglijdt.", o: [
    { l: "Alles in de lucht spelen", d: lead, as: 1, w: "Een lange trap, een kopbal, modder tot aan je oren. Kampioen.", v: "De wind speelt met hen mee." },
    { l: "Van ver schieten", d: show, g: 1, w: "De bal stuit in een plas en schiet onder de keeper door.", v: "De bal stuit in een plas en blijft liggen." },
    { l: "Wachten op hun fout", d: cool, w: "Hun laatste man glijdt uit. Jij niet.", v: "Iemand glijdt uit. Een van jullie." }] },
  { x: "De titel kan vandaag al, op het veld van de grootste rivaal. Zij zouden er een erehaag voor moeten maken.", o: [
    { l: "Het publiek stil spelen", d: cool, w: "Na een halfuur hoor je alleen nog jullie eigen bank. De erehaag komt er.", v: "Zij spelen de match van hun leven, gewoon om jullie dit niet te gunnen." },
    { l: "Hen uitdagen", d: show, g: 1, w: "Je scoort en gaat op de middenstip zitten. Ze vergeven het je nooit.", v: "Ze worden er beter van. Veel beter." },
    { l: "De jongsten beschermen", d: lead, w: "Je staat bij elk duel naast {young}. Hij maakt de winnende.", v: "Het wordt te ruig, en jullie gaan eraan ten onder." }] },
  { x: "Minuut 93. Gelijkspel, en jullie móéten winnen. Jullie keeper trapt de laatste bal naar voren.", o: [
    { l: "Het duel in de lucht winnen en doorkoppen", d: lead, as: 1, w: "{mate} loopt erachteraan en tikt hem binnen. Mensen vallen van de tribune van blijdschap.", v: "Doorgekopt naar niemand. Het is stil." },
    { l: "Wachten op de tweede bal", d: cool, g: 1, w: "Hij valt precies waar jij staat. Eén aanname, één schot, één titel.", v: "Hij valt drie meter verder." },
    { l: "Hem uit de lucht op doel nemen", d: show, g: 1, w: "Een volley uit een droom. De commentator roept alleen nog klanken.", v: "Je raakt hem vol. Recht op de keeper." }] }];
FINALS.t_att = TABLE;
FINALS.t_df = [
  { x: "Laatste speeldag. Een gelijkspel is genoeg voor de titel, en het staat 0-0. Hun hele ploeg trekt ten aanval.", o: [
    { l: "Hoog blijven verdedigen", d: show, w: "Zij staan elf keer buitenspel. Elf keer steek jij je arm op. Kampioen.", v: "De twaalfde keer niet." },
    { l: "Diep zakken en alles wegwerken", d: cool, w: "Je kopt, trapt en blokt tot de scheidsrechter fluit. Je sjaal is al klaar.", v: "Minuut 91, een afgeweken schot. Tweede." },
    { l: "De hele lijn bij naam roepen", d: lead, w: "Vier man bewegen als één. Ze komen er niet door.", v: "Eén naam te laat." }] },
  { x: "Jullie moeten winnen, maar het staat nog gelijk. {coach} vraagt of jij als extra spits wilt spelen.", o: [
    { l: "“Eindelijk.”", d: show, g: 1, w: "Een verdediger schiet zijn ploeg naar de titel. Je wilt nooit meer terug.", v: "Je staat in de weg van {mate}, twee keer." },
    { l: "Van achteruit de lange bal geven", d: cool, as: 1, w: "Zestig meter, op de borst van {mate}. Goal, titel.", v: "Zestig meter, en hun keeper plukt hem." },
    { l: "“Nee, maar ik dek alles af.”", d: lead, w: "Jij speelt één tegen drie, zodat zij vrijuit kunnen gaan. Het wordt 1-0.", v: "Eén tegen drie is te veel." }] },
  { x: "De titel ligt klaar, maar hun topschutter heeft er dit seizoen al dertig gemaakt. Vandaag staat hij naast jou.", o: [
    { l: "Hem vanaf minuut één laten voelen dat je er bent", d: show, w: "Na tien minuten kijkt hij eerst waar jij staat, en dan pas waar de bal is.", v: "Nummer eenendertig, en tweeëndertig." },
    { l: "De passlijn naar hem dichtzetten", d: cool, w: "Hij raakt negen ballen. Jullie worden kampioen.", v: "Hij heeft er maar één nodig." }] }];
FINALS.t_gk = [
  { x: "Laatste speeldag. Een gelijkspel volstaat voor de titel. Hun aanvoerder schiet in minuut 89 van heel dichtbij.", o: [
    { l: "Op je reflex vertrouwen", d: cool, w: "Je hand is er voor je het weet. Een seizoen gered in een halve seconde.", v: "Je hand is er net niet." },
    { l: "Hem de hoek laten kiezen die jij wilt", d: show, w: "Je laat rechts open. Hij trapt erin, jij ook.", v: "Je laat rechts open. Hij bedankt je." },
    { l: "{mate} op de lijn zetten", d: lead, w: "Jij raakt hem, {mate} werkt hem weg. Jullie gillen in elkaars gezicht.", v: "Van {mate} springt hij binnen." }] },
  { x: "Jullie moeten winnen en het staat gelijk. In minuut 94 heb jij de bal in je handen. Iedereen kijkt naar jou.", o: [
    { l: "Een snelle worp naar de flank", d: cool, as: 1, w: "Vier passes later ligt hij erin. De titel begon in jouw handen.", v: "De worp wordt onderschept." },
    { l: "De verste trap van je leven", d: show, as: 1, w: "Eén keer stuiten, {mate}, goal. Je loopt honderd meter om hem te vieren.", v: "De bal zeilt tot bij hun keeper. Hij valt erop en blijft liggen." },
    { l: "Iedereen naar voren sturen", d: lead, w: "Chaos, zeven man, een been. Kampioen.", v: "Chaos, zeven man, en niemand raakt hem." }] },
  { x: "1-0 voor. Jouw vingers zijn gekneusd en de titel is nog twintig minuten ver.", o: [
    { l: "Alles wegstompen", d: cool, w: "Geen enkele bal geklemd, geen enkele binnen.", v: "Eén stomp belandt op een voet van hen." },
    { l: "Je verdedigers vooraf vertellen wat je niet kunt", d: lead, w: "Ze laten geen schot meer toe. Na afloop heffen ze jou eerst op.", v: "Ze laten één schot toe." }] }];
FINALS.b.push(
  { x: "Nog veertig seconden, gelijke stand. Hun beste verdediger heeft vijf fouten en staat op jou.", o: [
    { l: "Hem aanvallen", d: show, w: "Fluitsignaal. Hij is eruit en jij raakt ze allebei.", v: "Geen fluitsignaal. Hij staat te juichen." },
    { l: "Hem wegtrekken voor {mate}", d: lead, w: "De hele zone ligt open. {mate} dunkt met twee handen.", v: "{mate} ziet de opening een tel te laat." },
    { l: "De klok leegspelen", d: cool, w: "Met één seconde te gaan valt je schot. Zij hebben geen tijd meer.", v: "De klok is leeg, de ring ook. In de verlenging zijn jullie op." }] },
  { x: "{mate} ligt geblesseerd in de kleedkamer. Nog één kwart. Zonder hem is jullie aanval alleen jij.", o: [
    { l: "Het hele kwart op het veld blijven", d: show, w: "19 punten in twaalf minuten. Daarna kun je drie dagen niet stappen.", v: "In minuut tien zijn je schoten te kort." },
    { l: "De bank vertrouwen geven", d: lead, w: "De negende man raakt vier driepunters. Zijn naam kent niemand meer, behalve hier.", v: "De negende man raakt er geen." },
    { l: "Het tempo uit de match halen", d: cool, w: "Een kwart van elf tegen negen. Lelijk en gewonnen.", v: "Het wordt elf tegen vijftien." }] },
  { x: "Je staat op de vrijworplijn. Nul seconden, één punt achter, twee worpen. Achter de ring zwaait iemand met een levensgrote foto van je moeder.", o: [
    { l: "Je gewone ritueel: drie keer botsen", d: cool, w: "Raak. En raak. Je moeder heeft de foto later gevraagd.", v: "De eerste raak, de tweede rolt eruit. In de verlenging loopt het mis." },
    { l: "Lachen naar de foto", d: show, w: "Twee keer swish, met een glimlach.", v: "Je lacht, en mist." },
    { l: "Naar {mate} kijken", d: lead, w: "Hij knikt. Meer had je niet nodig.", v: "Hij kijkt weg. Je ziet het net." }] },
  { x: "Jullie geven een voorsprong van twintig punten uit handen. De arena is één muur van geluid en {coach} heeft geen time-out meer.", o: [
    { l: "Zelf de bal naar voren brengen", d: cool, w: "Je loopt. Gewoon, rustig, en iedereen wordt weer rustig.", v: "Je wordt opgesloten bij de middellijn." },
    { l: "Een driepunter van heel ver", d: show, w: "Recht erin. De muur van geluid valt om.", v: "Lucht. De muur wordt hoger." },
    { l: "Iedereen vastpakken en één zin zeggen", d: lead, w: "Niemand wil zeggen welke zin. Jullie winnen met zes.", v: "Ze horen je niet boven het lawaai uit." }] },
  { x: "Hun ster heeft er al 47. Nog twee minuten en twee punten verschil.", o: [
    { l: "“Ik neem hem.”", d: show, w: "Hij scoort niet meer. Jij wel, twee keer.", v: "Hij eindigt op 54." },
    { l: "Hem dubbelen en de rest laten schieten", d: lead, w: "Hun vijfde man krijgt de wijdopen kans, en denkt te lang na.", v: "Hun vijfde man raakt zijn enige schot van de avond." },
    { l: "Hem moe maken aan de andere kant", d: cool, w: "Je laat hem door zes blocks lopen. Zijn laatste schot valt te kort.", v: "Hij is nooit moe. Dat wist iedereen." }] });
if (typeof module !== "undefined") module.exports = { EVENTS, FINALS, PRELUDES };
