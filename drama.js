/* Transferdrama, contractruzies en andere situaties met grote gevolgen. Zelfde vorm als events.js, met dit erbij:
   w: ook winter (januari) en sign (na het kiezen van een nieuwe club; {to} = die club).
   big: kan je carrière omgooien. once: één keer per carrière. u: kans om gekozen te worden (gewoon 1). own: niet tijdens een uitleenbeurt. soon: vlag telt al in hetzelfde seizoen.
   bid: up, rival, down of home; zoekt een passende club voor {bid}. stay: alleen als je bij je oude club kunt blijven.
   Gevolgen: move meteen naar {bid}, raise loon maal, con contractjaren vanaf nu, gone moet weg in de zomer, leave wil weg, susp geschorst (deel van het seizoen),
   loss deel van je geld kwijt, club sterkte van je club, natban jaren geen nationale ploeg, unflag vlag wissen, newagent, quit stoppen, deal / nodeal de transfer gaat wel of niet door.
   Vlaggen met c_ horen bij je club en verdwijnen als je vertrekt. */
if (typeof require !== "undefined" && typeof window === "undefined") Object.assign(globalThis, require("./events.js"));
const vet = S => S.age >= 28, att = S => ["st", "wg", "mf"].includes(S.pos);
EVENTS.push(
// ---------- transferdrama, voetbal
{ id: "deadline", s: "f", k: "Transfer", w: "pre", big: 1, bid: "up", u: 1.4, if: S => S.clubYears >= 1 && S.contract > 1, t: "Deadline day, 21.40 uur", x: "Nog twee uur en twintig minuten. {bid} legt een recordbod op tafel, {club} zegt nee en er staat een auto klaar op je oprit.", o: [
  { l: "Instappen en je transfer afdwingen", p: .5, a: ["Om 23.58 uur komt de laatste handtekening binnen. Je tekent met een pen van het tankstation.", { move: 1, raise: 1.25, f: 6 }], b: ["Het laatste document komt vier minuten te laat aan. Morgen moet je gewoon weer trainen bij {club}.", { f: -24, c: -14, r: -8, flag: "c_late" }] },
  { l: "Blijven, als je loon omhooggaat", p: .6, t: "koel", a: ["Om 23.30 uur ligt er een nieuw contract op je keukentafel.", { raise: 1.4, con: 4, f: 4 }], b: ["“We laten ons niet chanteren.” De auto is intussen ook weg.", { c: -8, f: -6 }] },
  { l: "De chauffeur naar huis sturen", a: ["Je zet je telefoon uit. De volgende ochtend hangt er een spandoek aan het trainingscentrum.", { f: 14, c: 6 }] }] },
{ id: "late2", s: "f", k: "Fans", w: "mid", need: "c_late", soon: 1, t: "Je eerste thuismatch na de mislukte transfer", x: "Het hele stadion weet dat je weg wilde. Bij de opwarming draaien ze je hun rug toe.", o: [
  { l: "Een microfoon vragen en je excuses maken", p: .6, t: "leider", a: ["Het is even stil. Dan begint één vak te klappen, en daarna de rest.", { f: 25, r: 5 }], b: ["Je komt niet boven het gefluit uit.", { f: -4 }] },
  { l: "Met je voeten antwoorden", p: S => .3 + (S.abil - 65) / 80, a: ["Man van de match. Ze vergeven je sneller dan ze zelf hadden gedacht.", { f: 17, perf: .08 }], b: ["Elke fout wordt gevierd, door je eigen supporters.", { f: -8, perf: -.06 }] },
  { l: "Laten weten dat je in de zomer weg bent", a: ["Duidelijkheid, dat wel. Je zit nu vaker op de bank.", { leave: 1, c: -14, f: -10 }] }] },
{ id: "strike", u: 0.7, s: "f", k: "Transfer", w: "pre", big: 1, bid: "up", if: S => S.contract > 1 && S.clubYears >= 1 && S.age < 32, t: "Niet opdagen", x: "{bid} wil je, maar {club} vraagt het dubbele. {agent} stelt voor dat je maandag gewoon niet op training verschijnt.", o: [
  { l: "Staken tot ze je laten gaan", p: .5, a: ["Na negen dagen geven ze op. Je vertrekt langs de achterdeur, met een vuilniszak vol schoenen.", { move: 1, raise: 1.3, f: -8, fame: 4 }], b: ["{club} houdt voet bij stuk. Je traint apart, tussen de kegels van de jeugd.", { susp: .4, f: -28, r: -12, c: -20, gone: 1 }] },
  { l: "Open zeggen dat je weg wilt, en wel trainen", p: .45, t: "leider", a: ["Ze waarderen je eerlijkheid en verkopen je voor een redelijke prijs.", { move: 1, raise: 1.1 }], b: ["Je blijft. Iedereen weet nu dat je liever ergens anders was.", { f: -11, leave: 1 }] },
  { l: "Nog een jaar blijven, als je dan mag gaan", a: ["De voorzitter geeft je zijn hand en zijn woord. Er staat niets op papier.", { c: 6, r: 4, flag: "c_promise" }] }] },
{ id: "promise2", s: "f", k: "Transfer", w: "pre", big: 1, need: "c_promise", bid: "up", t: "De belofte", x: "Een jaar geleden beloofde de voorzitter dat je mocht vertrekken. Nu belt {bid}, en hij herinnert zich van dat gesprek ineens niets meer.", o: [
  { l: "De opname van dat gesprek laten horen", p: .65, t: "koel", a: ["Hij wordt bleek, dan rood, en dan tekent hij.", { move: 1, raise: 1.35 }], b: ["Je hoort vooral het geluid van een koffiemachine. En nu weet hij dat je hem opnam.", { c: -14, r: -5, leave: 1 }] },
  { l: "Een advocaat inschakelen", p: .5, a: ["Jullie treffen een regeling: volgende zomer ben je vrij om te gaan.", { con: 1, w: -.05, perf: .04 }], b: ["Twaalf zittingen, nul resultaat. De club wil je alleen nog kwijt.", { w: -.3, c: -12, gone: 1 }] },
  { l: "Je laten overtuigen met een topcontract", a: ["Je hebt geen woord gekregen, wel een nul erbij.", { raise: 1.5, con: 4, f: 8 }] }] },
{ id: "judas", s: "f", k: "Transfer", w: "pre", big: 1, bid: "rival", if: S => S.clubYears >= 2 && S.share > .5, t: "De ondenkbare transfer", x: "{bid} betaalt alles wat {club} vraagt. Een rechtstreekse concurrent. Niemand heeft die overstap ooit zonder kleerscheuren gemaakt.", o: [
  { l: "Tekenen bij {bid}", a: ["Je shirt brandt voor het stadion en op je oude parking hangt een pop met jouw nummer. Je nieuwe loon helpt een beetje.", { move: 1, raise: 1.5, fame: 8, flag: "judas" }] },
  { l: "Weigeren en het bod openbaar maken", a: ["Ze zingen je naam nu ook in minuut één, zonder reden.", { f: 26, r: 6, flag: "loyal" }] },
  { l: "Het bod aan je eigen club tonen", p: .55, t: "koel", a: ["Paniek op de bestuursverdieping. Je krijgt wat je vraagt.", { raise: 1.45, con: 5 }], b: ["De voorzitter laat het gesprek zelf lekken, met jou als huurling.", { f: -20, c: -7 }] }] },
{ id: "judas2", s: "f", k: "Fans", w: "moment", big: 1, need: "judas", soon: 1, t: "Terug naar het stadion waar je de verrader bent", x: "De spelersbus rijdt door een haag van middelvingers. Er vliegen muntjes, aanstekers en één bevroren vis.", o: [
  { l: "Elke bal opeisen", p: S => .35 + (S.abil - 70) / 80, t: "koel", a: ["Beste man op het veld. Je nieuwe supporters hebben er die avond een lied bij.", { f: 24, perf: .1, r: 6 }], b: ["Je speelt je slechtste match in jaren, en zeventigduizend mensen genieten ervan.", { f: -12, perf: -.08 }] },
  { l: "Je handen vouwen naar je oude vak", p: .5, a: ["Een klein deel klapt terug. Het is een begin.", { f: 4, r: 3 }], b: ["Nu is iedereen boos: het oude vak én het nieuwe.", { f: -15 }] },
  { l: "Buikgriep hebben", a: ["Niemand gelooft het. Je nieuwe ploegmaats het minst.", { r: -14, c: -10, f: -10 }] }] },
{ id: "clause", s: "f", k: "Contract", w: "pre", own: 1, if: S => S.contract > 1 && S.abil > 70, t: "De kleine lettertjes", x: "De club wil je contract openbreken. {agent} schuift drie versies naar je toe. Het verschil zit in artikel 14: de afkoopsom.", o: [
  { l: "Een lage afkoopsom, iets meer loon", a: ["Voor een topclub ben je nu een koopje. Dat was de bedoeling.", { raise: 1.1, flag: "c_clause" }] },
  { l: "Een torenhoge afkoopsom, veel meer loon", a: ["Vijf jaar, veel geld en een slot op de deur.", { raise: 1.45, con: 5, f: 5 }] },
  { l: "Alles laten zoals het is", a: ["Je houdt je handen vrij.", { c: -3 }] }] },
{ id: "clause2", s: "f", k: "Transfer", w: "pre", big: 1, need: "c_clause", bid: "up", t: "Iemand heeft je clausule betaald", x: "Een koerier van {bid} brengt een cheque naar het kantoor van de bond. {club} kan niets meer doen. Alleen jij nog.", o: [
  { l: "Naar {bid}", a: ["Je hebt een uur om je kast leeg te maken. {mate} helpt dragen en zegt niet veel.", { move: 1, raise: 1.3 }] },
  { l: "Blijven, zonder clausule en met een beter contract", a: ["Je staat op het balkon van het stadion met een sjaal boven je hoofd.", { raise: 1.4, con: 5, f: 22, flag: "loyal" }] },
  { l: "Ze tegen elkaar laten opbieden", p: .45, t: "koel", a: ["Na vier rondes haakt {club} af. {bid} betaalt je bijna het dubbele.", { move: 1, raise: 1.85, f: -5 }], b: ["{bid} trekt de cheque terug, {club} het voorstel. Je zit alleen in een vergaderzaal.", { c: -12, f: -16, r: -5 }] }] },
{ id: "twosign", s: "f", k: "Contract", w: "pre", big: 1, once: 1, bid: "up", if: S => S.age >= 20, t: "Twee handtekeningen", x: "{agent} liet je vorige maand “iets kleins” tekenen. Het blijkt een contract bij {bid}. Je hebt er ook nog een bij {club}.", o: [
  { l: "Volhouden dat het contract bij {bid} geldt", p: .5, a: ["De bond geeft je gelijk. Je bent nu speler van {bid}, en berucht.", { move: 1, raise: 1.45, f: -6, fame: 5 }], b: ["De bond verklaart alles ongeldig en schorst je vier maanden.", { susp: .35, f: -16, c: -12, w: -.3 }] },
  { l: "Alles opbiechten en {agent} ontslaan", a: ["Het kost je een schadevergoeding. Je houdt er wel een goede nachtrust aan over.", { w: -.35, c: 9, f: 5, newagent: 1 }] },
  { l: "De twee clubs het laten uitvechten", p: .5, a: ["Ze worden het eens: je blijft, met een beter loon en een extra jaar.", { raise: 1.3, con: 4 }], b: ["Het sleept maanden aan. Jij speelt met je hoofd in de rechtszaal.", { perf: -.12, r: -6, f: -8 }] }] },
{ id: "jan_up", s: "f", k: "Transfer", w: "winter", big: 1, bid: "up", if: S => S.share > .5, t: "Een telefoontje in januari", x: "Bij {bid} ligt hun ster voor maanden in de lappenmand. Ze willen jou, deze week nog. {club} staat midden in een spannend seizoen.", o: [
  { l: "Meteen gaan", a: ["Op dinsdag neem je afscheid in de parking, op zaterdag speel je al.", { move: 1, raise: 1.2 }] },
  { l: "Afspreken voor de zomer", p: .7, a: ["Een geheim met zes mensen. Het blijft bijna geheim.", { leave: 1, w: .2 }], b: ["Een makelaar in de nieuwe stad kan zijn mond niet houden. Het staat in de krant.", { leave: 1, f: -18, r: -7 }] },
  { l: "“Ik maak dit hier af.”", a: ["De kleedkamer hoort het van {coach} en klopt op de tafels.", { r: 14, f: 9, c: 7 }] }] },
{ id: "jan_down", s: "f", k: "Transfer", w: "winter", big: 1, bid: "down", if: S => fringe(S) && S.age > 20, t: "Overtollig", x: "Je leest op een site dat je “mag vertrekken”. {bid} is kleiner, maar hun coach heeft je vanochtend al drie keer gebeld.", o: [
  { l: "Naar {bid}, om te spelen", a: ["Een kleedkamer zonder verwarming en een plaats in de basis. Je hebt in jaren niet zo gelachen.", { move: 1, c: 14, f: 8, perf: .06 }] },
  { l: "Blijven en je plek terugveroveren", p: .35, t: "werker", a: ["In maart valt er iemand uit. Je speelt en je gaat er niet meer uit.", { c: 20, perf: .1, f: 9 }], b: ["De winter duurt lang op een bank.", { c: -5, perf: -.05 }] },
  { l: "Blijven zitten voor het geld", a: ["Je contract is je contract. De fans noemen je naam met een zucht.", { w: .15, f: -14, r: -6 }] }] },
{ id: "homecall", s: "f", k: "Transfer", w: "winter", big: 1, bid: "home", if: S => S.age >= 28, t: "Thuis wacht iemand", x: "De voorzitter van {bid} zit in je keuken. Hij kan maar de helft van je loon betalen. Hij heeft wel foto's bij van jou als tienjarige, met hun sjaal om.", o: [
  { l: "Naar huis gaan", a: ["Veertigduizend mensen voor een training. Je moeder huilt, je vader doet alsof hij niet huilt.", { move: 1, raise: .5, f: 28, r: 9, perf: .05 }] },
  { l: "“Over een paar jaar.”", a: ["Hij knikt. De foto's laat hij liggen.", { perf: .02 }] },
  { l: "De jeugdwerking sponsoren", a: ["Je komt niet, maar er ligt nu wel een nieuw veld.", { w: -.15, f: 8 }] }] },
{ id: "swapme", s: "f", k: "Transfer", w: "winter", big: 1, bid: "rival", if: S => S.share < .7 && S.clubYears >= 1, t: "Wisselgeld", x: "{club} wil een speler van {bid} en biedt jou aan als deel van de betaling. Je hoort het van de materiaalman.", o: [
  { l: "Meewerken", a: ["Een ruil als bij voetbalplaatjes. Bij {bid} beginnen ze gelukkig met een schone lei.", { move: 1, raise: 1.1 }] },
  { l: "Weigeren: zonder jouw handtekening geen ruil", p: .6, a: ["De deal springt af. {coach} heeft ineens veel tijd voor je.", { c: 6, f: 10 }], b: ["De deal springt af, en iedereen geeft jou de schuld.", { c: -14, r: -6 }] },
  { l: "Alleen gaan voor een flinke premie", p: .5, t: "koel", a: ["Ze zijn te ver om nog terug te kunnen. Ze betalen.", { move: 1, raise: 1.25, w: .8 }], b: ["Ze ruilen iemand anders. Jij mag blijven, zonder dat iemand daar blij mee is.", { c: -10 }] }] },

// ---------- transferdrama, NBA
{ id: "deadline_b", s: "b", k: "Transfer", w: "winter", big: 1, bid: "up", u: 1.3, if: S => S.clubYears >= 1, t: "Trade deadline, nog twee minuten", x: "{agent} fluistert dat jouw naam in een pakket naar {bid} zit. Eén telefoontje van jou kan het nog doen kantelen.", o: [
  { l: "“Doe het.”", a: ["Je zit nog in je trainingspak als het nieuws op tv verschijnt. {mate} omhelst je naast de koelkast.", { move: 1, perf: .04 }] },
  { l: "De general manager bellen en pleiten", p: .55, t: "leider", a: ["Hij hangt op, belt terug en zegt: “Jij gaat nergens heen.”", { c: 9, f: 14, r: 6 }], b: ["Voicemail. Dertig seconden later ben je geruild.", { move: 1, perf: -.05 }] },
  { l: "Je telefoon uitzetten en gaan trainen", p: .5, a: ["Het pakket valt uit elkaar door een medisch dossier. Niet het jouwe.", { perf: .05 }], b: ["Als je je telefoon aanzet, heb je 214 berichten en een nieuwe werkgever.", { move: 1 }] }] },
{ id: "salarydump", s: "b", k: "Transfer", w: "winter", big: 1, bid: "down", if: S => S.clubYears >= 1 && !S.flags.loyal, t: "Jouw contract is het probleem", x: "{club} moet onder de luxetaks geraken. De oplossing heet {bid}, en jij bent de oplossing van {club}.", o: [
  { l: "Loon inleveren om te mogen blijven", a: ["Je naam gaat over de stad als die van iemand die geld weigert.", { raise: .7, f: 25, r: 11, flag: "loyal" }] },
  { l: "Naar {bid} gaan en er de baas zijn", a: ["Slechte ploeg, lege stoelen, en elke bal is voor jou.", { move: 1, c: 15, perf: .1 }] },
  { l: "Weigeren je te melden", p: .35, a: ["{bid} haakt af. Je blijft, en je hebt gewonnen. Min of meer.", { c: -9, f: -8 }], b: ["Geruild én geschorst, een zeldzame combinatie.", { move: 1, susp: .15, f: -14, w: -.1 }] }] },
{ id: "matetrade", s: "b", k: "Kleedkamer", w: "winter", t: "{mate} is weg", x: "Tijdens de vlucht zien jullie het allemaal tegelijk op jullie telefoon. {mate} zit op rij zes en is geen ploegmaat meer.", o: [
  { l: "De club er publiek op aanspreken", p: .45, a: ["Het bestuur schrikt en haalt binnen een week versterking.", { team: 1.8, r: 9, f: 5 }], b: ["“Spelers spelen.” Je krijgt een boete en een koele handdruk.", { c: -10, w: -.02, r: 7 }] },
  { l: "Het hele vliegtuig laten applaudisseren", a: ["{mate} loopt met rode ogen door het gangpad. Dit onthoudt iedereen.", { r: 13 }] },
  { l: "Zelf ook een trade eisen", a: ["Twee sterren weg is één te veel. De stad is woedend.", { leave: 1, f: -17, c: -8 }] }] },
{ id: "buyout", s: "b", k: "Contract", w: "winter", big: 1, bid: "up", if: S => S.age >= 30 && S.world[S.club].s < 80, t: "De buy-out", x: "{club} wil de jeugd laten spelen en biedt aan je contract af te kopen. {bid} jaagt op de titel en heeft nog één plek, tegen het minimumloon.", o: [
  { l: "Je geld laten liggen en voor de ring gaan", a: ["Je levert miljoenen in voor een kans. Je knieën vinden het ook spannend.", { move: 1, raise: .4, perf: .06, r: 6 }] },
  { l: "Blijven en de jongens opleiden", a: ["Vijftig nederlagen. Drie van hen worden later all-star en noemen jou.", { r: 17, f: 12, c: 9 }] },
  { l: "Hoog spel: alles uitbetaald én vrij zijn", p: .4, t: "koel", a: ["Het lukt. Je agent laat het contract inkaderen.", { move: 1, w: .4 }], b: ["Ze sturen je naar huis, met behoud van loon en zonder shirt.", { susp: .4, f: -8, gone: 1 }] }] },
{ id: "ntc", s: "b", k: "Contract", w: "pre", own: 1, if: S => star(S) && S.contract <= 2, t: "Wat wil je echt?", x: "De club wil nu al verlengen. {agent} zegt dat je maar één ding kunt eisen: geld, zekerheid of vrijheid.", o: [
  { l: "Geld: het maximum, vier jaar", a: ["Je loonbriefje past niet meer op één regel.", { raise: 1.25, con: 4 }] },
  { l: "Zekerheid: niemand mag je nog ruilen", a: ["Iets minder loon, maar je koopt eindelijk een huis in plaats van te huren.", { raise: .95, con: 4, f: 10, flag: "loyal" }] },
  { l: "Vrijheid: een contract van één jaar", a: ["Elke zomer is nu een onderhandeling. De club slaapt slecht.", { raise: 1.1, con: 1, c: -5, perf: .05 }] }] },
{ id: "holdout", s: "b", k: "Contract", w: "pre", big: 1, own: 1, if: S => key(S) && S.contract <= 2 && S.seasons.length > 1, t: "Training camp zonder jou", x: "Je bent onderbetaald en iedereen weet het. {agent} wil dat je thuisblijft tot er een nieuw contract ligt.", o: [
  { l: "Wegblijven tot ze betalen", p: .5, t: "koel", a: ["Na elf dagen landt de eigenaar met zijn privéjet in jouw stad.", { raise: 1.45, con: 4, c: -5 }], b: ["Ze beginnen gewoon zonder jou. Je mist weken, geld en veel sympathie.", { susp: .2, w: -.2, c: -14, f: -15, r: -8 }] },
  { l: "Een redelijke verlenging tekenen", a: ["Geen record, wel rust.", { raise: 1.15, con: 4, r: 5, c: 5 }] },
  { l: "Je contract laten aflopen en op jezelf gokken", p: .6, a: ["Je speelt alsof er iemand meeschrijft. Er schrijft ook iemand mee.", { con: 1, perf: .13 }], b: ["Je denkt bij elk schot aan je volgende contract. Dat zie je.", { con: 1, perf: -.1 }] }] },

// ---------- contractruzies
{ id: "lowball", k: "Contract", w: "pre", big: 1, own: 1, u: 1.4, if: S => S.contract <= 1 && S.share > .5 && S.seasons.length > 0, t: "Een beledigend voorstel", x: "Je zit in je laatste jaar. Het voorstel van {club} is lager dan wat {mate} verdient, en die speelt amper.", o: [
  { l: "Het voorstel op tafel laten liggen en naar de pers", p: .5, t: "flair", a: ["De fans dreigen hun abonnement op te zeggen. Een dag later ligt er een heel ander papier.", { raise: 1.7, con: 4, c: -4 }], b: ["De club zet je weg als een geldwolf. De onderhandelingen zijn voorbij.", { f: -18, c: -8, r: -4, gone: 1 }] },
  { l: "Tekenen, want je houdt van deze club", a: ["Je laat geld liggen. In het stadion hangt voortaan een vlag met je gezicht.", { raise: 1.1, con: 4, f: 18, flag: "loyal" }] },
  { l: "Je contract laten aflopen", a: ["Vanaf nu ben je een speler die vertrekt. Je speelt wel vrijuit.", { con: 1, f: -10, perf: .07 }] }] },
{ id: "paygap", k: "Contract", w: "mid", own: 1, if: S => key(S) && S.contract > 1, t: "De loonlijst ligt op straat", x: "Een krant publiceert wat iedereen verdient. {mate} krijgt het dubbele van jou. Aan tafel kijkt iedereen naar zijn bord.", o: [
  { l: "Meteen gelijke behandeling eisen", p: .5, a: ["De club wil geen ruzie en past je contract aan.", { raise: 1.45, r: -4 }], b: ["“Na het seizoen.” Dat zeiden ze vorig jaar ook.", { c: -7, perf: -.04 }] },
  { l: "Er een grap over maken", t: "flair", p: .75, a: ["“{mate} betaalt vanavond.” Hij betaalt ook echt.", { r: 14 }], b: ["{mate} vindt het niet grappig.", { r: -8 }] },
  { l: "{agent} in stilte laten werken", a: ["Drie maanden later krijg je opslag. Niemand schrijft erover.", { raise: 1.15 }] }] },
{ id: "bonusbench", k: "Contract", w: "winter", big: 1, own: 1, if: S => S.share > .45, t: "Nog één wedstrijd tot je bonus", x: "Bij je volgende wedstrijd moet de club je een fortuin betalen. En kijk, je staat ineens drie weken op rij niet op het wedstrijdblad.", o: [
  { l: "De spelersvakbond inschakelen", p: .6, a: ["Ze moeten betalen, met rente. {coach} geeft toe dat het niet zijn idee was.", { w: 1.1, f: 6 }], b: ["De club bewijst dat je “niet fit” was. Je bent nu officieel een lastige.", { c: -13, susp: .1, gone: 1 }] },
  { l: "Afzien van je bonus om te spelen", a: ["Je tekent een blad en staat zondag weer op het veld.", { c: 12, f: 11, r: 5 }] },
  { l: "Er de helft van maken", p: .8, a: ["Iedereen redt zijn gezicht.", { w: .5, c: 3 }], b: ["Ze beloven het. Je wacht er nog altijd op.", { c: -4, perf: -.02 }] }] },
{ id: "unpaid", s: "f", k: "Contract", w: "mid", big: 1, own: 1, u: .8, if: S => S.world[S.club].rank > 5 && S.seasons.length > 0, t: "Het loon komt niet", x: "Voor de derde maand op rij is er niets gestort. De wasvrouw en de terreinman zijn er erger aan toe dan jij.", o: [
  { l: "Een staking leiden", p: .55, t: "leider", a: ["Eén training zonder spelers, met alle camera's erbij. Op vrijdag is iedereen betaald.", { r: 18, f: 8, w: .05 }], b: ["De sponsor haakt af. Nu is er helemaal geen geld meer.", { club: -3.5, r: 5, c: -8 }] },
  { l: "Het personeel uit eigen zak betalen", a: ["Je zegt er niets over. De wasvrouw wel.", { loss: .15, w: -.2, r: 16, f: 20, flag: "loyal" }] },
  { l: "Je contract laten ontbinden", a: ["Je hebt het recht. Na dit seizoen ben je vrij.", { gone: 1, con: 1, f: -7 }] }] },
{ id: "bankrupt", s: "f", k: "Club", w: "winter", big: 1, once: 1, bid: "rival", u: .7, if: S => S.world[S.club].rank > 6, t: "De curator", x: "{club} is bankroet. In de gang plakt iemand stickers op de meubels. {bid} kan je morgen al overnemen.", o: [
  { l: "Morgen vertrekken naar {bid}", a: ["Je bent weg voor de sticker op jouw kast droog is.", { move: 1 }] },
  { l: "Blijven voor half geld", a: ["Jullie spelen met jeugdspelers en geleende shirts. Het stadion zit nog nooit zo vol.", { raise: .5, club: -4, f: 30, r: 15, flag: "loyal" }] },
  { l: "Je eigen spaargeld in de club steken", p: .5, a: ["Je redt de club. Er is een tribune naar je genoemd, en er komen investeerders.", { loss: .45, club: 3, f: 35, r: 18, flag: "loyal" }], b: ["Het geld verdwijnt in een put die dieper was dan iemand zei.", { loss: .5, club: -5, f: 18 }] }] },
{ id: "oil", k: "Club", w: "pre", big: 1, once: 1, own: 1, u: .7, if: S => S.seasons.length > 2, t: "Onbeperkt geld", x: "Een steenrijke familie koopt {club}. Ze willen binnen drie jaar alles winnen en leggen een lijst met sterren op tafel. Op jouw positie staan er twee.", o: [
  { l: "De strijd aangaan", p: S => .35 + (S.abil - 72) / 50, t: "werker", a: ["De sterren komen, en jij blijft staan. Dit wordt iets groots.", { club: 5, c: 9, perf: .05 }], b: ["De sterren komen, en jij zit ernaast. In een heel mooie stoel, dat wel.", { club: 5, c: -20 }] },
  { l: "Eerst een nieuw contract eisen", p: .6, a: ["Geld speelt geen rol, zeggen ze. Dat merk je.", { club: 4, raise: 1.7, con: 4 }], b: ["Voor dat bedrag kopen ze liever iemand anders.", { club: 4, c: -10, gone: 1 }] },
  { l: "Openlijk vragen waar dat geld vandaan komt", a: ["Een groot deel van de fans steunt je. De nieuwe eigenaars onthouden je naam.", { club: 4, f: 15, c: -12, leave: 1 }] }] },
{ id: "weight", k: "Contract", w: "pre", own: 1, if: S => S.age > 22, t: "De gewichtsclausule", x: "In je contract staat een streefgewicht. Na de vakantie sta je op de weegschaal, met de hele staf erbij. Drie kilo te veel.", o: [
  { l: "De boete betalen en trainen", a: ["In oktober ben je scherper dan ooit.", { w: -.04, b: 9 }] },
  { l: "“Dat is spier.”", p: .4, t: "flair", a: ["De dokter meet het na. Het is echt spier.", { r: 8, c: 3 }], b: ["De dokter meet het na.", { c: -8, r: 3 }] },
  { l: "Een crashdieet", p: .4, a: ["Het lukt, vraag niet hoe.", { c: 6, b: -3 }], b: ["Je valt flauw op training.", { b: -11, out: .05 }] }] },

// ---------- na het kiezen van een nieuwe club
{ id: "s_medical", k: "Transfer", w: "sign", big: 1, stay: 1, t: "De medische keuring", x: "Alles is rond met {to}. Dan houdt de clubarts een scan van je knie tegen het licht, en hij kijkt iets te lang.", o: [
  { l: "Alles vertellen over je oude blessure", p: .72, a: ["Ze waarderen het. Je loon zakt een beetje, je aanzien stijgt.", { deal: 1, raise: .9, c: 10 }], b: ["Ze durven het niet aan. Je rijdt terug naar je oude club, die je kast al had leeggemaakt.", { nodeal: 1, f: -12, r: -4 }] },
  { l: "Zeggen dat je nergens last van hebt", p: .6, a: ["Hij haalt zijn schouders op en zet een stempel.", { deal: 1 }], b: ["Ze vinden je oude dossier. De transfer springt af en iedereen weet waarom.", { nodeal: 1, f: -15, c: -7 }] },
  { l: "Voorstellen dat ze je per wedstrijd betalen", a: ["Minder vast loon. Je bent wel binnen, en met iets te bewijzen.", { deal: 1, raise: .75, perf: .06 }] }] },
{ id: "s_hijack", s: "f", k: "Transfer", w: "sign", big: 1, bid: "up", u: 1.3, t: "Kaping op de luchthaven", x: "Je staat aan de gate, op weg naar {to}. Je telefoon gaat: {bid} wil je, nu, en er wacht een ander vliegtuig.", o: [
  { l: "Van gate wisselen", a: ["Bij {to} staan ze met bloemen te wachten op iemand die nooit landt.", { move: 1, raise: 1.1, fame: 5, c: -4 }] },
  { l: "Je woord houden", a: ["De voorzitter van {to} hoort er later van. Hij vergeet het nooit.", { deal: 1, c: 14, f: 9 }] },
  { l: "{to} laten weten dat er een ander bod is", p: .6, t: "koel", a: ["Voor je instapt, is je loon al verhoogd.", { deal: 1, raise: 1.35, c: -3 }], b: ["Ze tekenen met tegenzin, en onder de oude voorwaarden.", { deal: 1, c: -13, f: -5 }] }] },
{ id: "s_changed", k: "Contract", w: "sign", stay: 1, t: "Dit is niet wat we hebben afgesproken", x: "De camera's staan klaar bij {to}. Je leest het contract nog één keer na. Het loon is lager en niemand kijkt je aan.", o: [
  { l: "Toch tekenen", a: ["Je lacht op de foto. Je kaken doen er pijn van.", { deal: 1, raise: .8 }] },
  { l: "Je pen neerleggen", p: .6, t: "koel", a: ["“Een typfout”, zegt de directeur. Tien minuten later klopt alles.", { deal: 1, raise: 1.08 }], b: ["De typfout blijft staan. Jij vertrekt, en je oude club neemt je schoorvoetend terug.", { nodeal: 1, f: -8, c: -4 }] }] },
{ id: "s_number", k: "Transfer", w: "sign", t: "Jouw nummer is bezet", x: "Bij {to} draagt de aanvoerder al twaalf jaar jouw rugnummer.", o: [
  { l: "Hem een horloge aanbieden", p: .5, a: ["Hij lacht, neemt het horloge en geeft je zijn zegen.", { deal: 1, w: -.03, r: 7 }], b: ["Hij neemt het horloge en houdt het nummer.", { deal: 1, w: -.03, r: 5 }] },
  { l: "Een ander nummer dragen op training", a: ["Hij merkt het. Voor de eerste match ligt zijn oude shirt op jouw stoel.", { deal: 1, r: 12, c: 4 }] },
  { l: "Het laten opnemen in je contract", a: ["Je hebt het nummer. Je hebt geen vriend.", { deal: 1, r: -14, f: 3 }] }] },
{ id: "s_goodbye", k: "Transfer", w: "sign", t: "Afscheid nemen", x: "Alles is getekend bij {to}. Nu moet je het nog vertellen aan de mensen die jaren je naam hebben gezongen.", o: [
  { l: "Een pagina kopen in de krant", a: ["Eén zin: “Dank u, voor alles.” Ook bij {to} vinden ze het klasse.", { deal: 1, w: -.03, f: 9 }] },
  { l: "Een filmpje met muziek", a: ["Drie minuten slow motion. Iets te veel slow motion.", { deal: 1, f: 4 }] },
  { l: "Gewoon vertrekken", a: ["Je kijkt niet om. Bij {to} hou je je hoofd bij het spel.", { deal: 1, perf: .04, f: -3 }] }] },

// ---------- oorlog met de coach
{ id: "himorme", k: "Coach", w: "mid", big: 1, own: 1, u: 1.6, if: S => S.coach < 42 && S.seasons.length > 0, t: "Hij of ik", x: "Je praat al weken niet meer met {coach}. Vandaag heeft hij je kast laten verhuizen naar de jeugdafdeling.", o: [
  { l: "Het bestuur laten kiezen: hij of jij", p: S => S.share > .6 ? .55 : .25, t: "leider", a: ["De volgende ochtend is zijn naamplaatje van de deur. Sommige ploegmaats durven je nu niet meer tegen te spreken.", { r: -8, perf: .07, flag: "newcoach", c: 10 }], b: ["Ze kiezen hem. Jij traint tot de zomer met de junioren.", { susp: .35, c: -25, f: -8, gone: 1 }] },
  { l: "Bij de junioren trainen en niets zeggen", a: ["Na vijf weken staat {coach} aan het hek te kijken. Hij knikt.", { susp: .1, c: 24, r: 8 }] },
  { l: "Alles vertellen in een interview", p: .4, t: "flair", a: ["De fans kiezen jouw kant en er hangt een spandoek tegen de coach.", { f: 18, c: -14, leave: 1 }], b: ["Contractbreuk, zegt de club. Je betaalt een recordboete.", { w: -.4, c: -20, r: -6, gone: 1 }] }] },
{ id: "mutiny", k: "Kleedkamer", w: "mid", big: 1, if: S => S.age > 20, t: "De muiterij", x: "{mate} heeft de halve ploeg in zijn garage verzameld. Het plan: slecht spelen tot {coach} weg is. Ze wachten op jouw antwoord.", o: [
  { l: "Meedoen", p: .5, a: ["Vier nederlagen later is er een nieuwe coach. Niemand spreekt er ooit nog over.", { r: 14, team: -1, flag: "newcoach" }], b: ["Iemand praat. Jouw naam staat als eerste op de lijst.", { c: -28, f: -20, w: -.15, susp: .08 }] },
  { l: "Opstaan en zeggen dat dit niet kan", p: .55, t: "leider", a: ["Eén voor één gaan ze weer zitten. Die avond win je iets wat geen beker is.", { r: 16, c: 9, team: 1 }], b: ["Ze gaan door zonder jou, en je eet een maand alleen.", { r: -20, c: 6 }] },
  { l: "{coach} waarschuwen", a: ["Hij zet drie spelers uit de selectie. Hij vertrouwt je blind. De rest nooit meer.", { c: 26, r: -26, team: -.4 }] }] },
{ id: "mole", k: "Kleedkamer", w: "mid", own: 1, t: "De mol", x: "Een journalist kent elke opstelling een dag op voorhand. {coach} kijkt de kleedkamer rond en zijn blik blijft bij jou hangen.", o: [
  { l: "Een val zetten met een valse opstelling", p: .6, t: "koel", a: ["De valse ploeg staat 's avonds online. Alleen de assistent had ze gekregen.", { c: 20, r: 9 }], b: ["De val werkt, maar het spoor leidt naar {mate}. Niemand is blij.", { r: -9, c: 5 }] },
  { l: "Je telefoon op tafel leggen", a: ["“Kijk maar.” Niemand kijkt, maar iedereen heeft het gezien.", { c: 8, r: 3 }] },
  { l: "Niets zeggen", p: .5, a: ["Het waait over.", {}], b: ["Zwijgen wordt schuldig genoemd. Je vliegt uit de basis.", { c: -17, r: -8, f: -4 }] }] },
{ id: "bottle", k: "Coach", w: "moment", t: "Een fles tegen de muur", x: "Rust, jullie staan zwaar achter. {coach} schreeuwt, jij schreeuwt terug, en er vliegt een drinkfles vlak langs je hoofd.", o: [
  { l: "De fles oprapen en er een slok uit nemen", t: "koel", p: .65, a: ["Iemand begint te lachen, dan iedereen. Jullie winnen nog.", { r: 13, c: 8, team: .5 }], b: ["Hij vat het op als spot.", { c: -9, r: 3 }] },
  { l: "Naar buiten lopen", a: ["Je zit in je auto als de tweede helft begint.", { c: -20, r: -9, f: -8, susp: .04 }] },
  { l: "Hem gelijk geven", a: ["Hij was vooral boos op zichzelf, zegt hij later.", { c: 11, r: -2 }] }] },
{ id: "sickcoach", k: "Coach", w: "winter", once: 1, if: S => S.age >= 25 && S.coach > 45, t: "{coach} is ziek", x: "Hij vertelt het eerst aan jou. Drie maanden behandeling. Hij wil dat jij de groep samenhoudt tot hij terug is.", o: [
  { l: "Het op je nemen", p: .75, t: "leider", a: ["Je leidt trainingen, houdt speeches en slaapt weinig. In het voorjaar staat hij weer langs de lijn.", { c: 25, r: 15, team: 1, b: -5 }], b: ["Je doet alles tegelijk en niets goed. Hij is je toch dankbaar.", { c: 15, r: -4, perf: -.08 }] },
  { l: "Het samen met de assistent dragen", a: ["Verstandig verdeeld.", { c: 11, r: 5 }] },
  { l: "Eerlijk zeggen dat het te veel is", a: ["Hij begrijpt het. Je bezoekt hem elke week.", { c: 4, perf: .03 }] }] },
{ id: "late3", k: "Coach", w: "winter", if: S => S.age < 28, t: "Voor de derde keer te laat", x: "De slagboom, de file, de wekker. {coach} staat met zijn armen gekruist op de parking.", o: [
  { l: "De boete betalen en trakteren", a: ["Koffiekoeken voor veertig man.", { w: -.01, r: 8, c: -2 }] },
  { l: "Een excuus verzinnen", p: .35, t: "flair", a: ["Een ontsnapte pony. Hij gelooft het. Het was zelfs bijna waar.", { r: 9 }], b: ["Hij heeft net nog met je buurman gebeld.", { c: -12 }] },
  { l: "Een maand lang als eerste komen", t: "werker", a: ["Je leert de terreinman kennen, en hoe stil een veld kan zijn.", { c: 11, a: .4 }] }] },

// ---------- kleedkamer
{ id: "punch", u: 0.7, k: "Kleedkamer", w: "winter", big: 1, if: S => S.seasons.length > 0, t: "Een vuistslag op training", x: "Een duel te veel. {mate} haalt uit en raakt je vol op je kaak. Iemand heeft het gefilmd.", o: [
  { l: "Terugslaan", p: .3, a: ["Drie dagen niemand die iets zegt. Dan geven jullie elkaar een hand, en het is klaar.", { r: 9, c: -5 }], b: ["Jullie worden allebei geschorst. De video heeft veertig miljoen kijkers.", { susp: .18, r: -13, f: -12, c: -9 }] },
  { l: "Hem voor de camera's vergeven", t: "leider", p: .8, a: ["Hij barst in tranen uit. De ploeg was nog nooit zo hecht.", { r: 22, f: 12, team: .8 }], b: ["Hij noemt het “theater”.", { r: -5, f: 6 }] },
  { l: "Eisen dat hij vertrekt", a: ["De club kiest jou. {mate} is weg, en met hem een goede speler en veel vrienden.", { r: -17, club: -1.5, c: 3 }] }] },
{ id: "chatleak", k: "Kleedkamer", w: "mid", big: 1, if: S => S.fame > 15, t: "De groepschat ligt op straat", x: "Drie jaar aan berichten staan online. Jij noemde {coach} een “verdwaalde turnleraar” en de fans “klanten”.", o: [
  { l: "Iedereen persoonlijk opbellen", p: .65, t: "leider", a: ["Veertig telefoontjes. {coach} heeft intussen een fluitje om zijn nek hangen en vindt het zelf ook grappig.", { c: 7, r: 9, f: -4 }], b: ["Niet iedereen neemt op.", { c: -13, f: -10 }] },
  { l: "Beweren dat het vervalst is", p: .3, a: ["Een expert twijfelt. Dat is genoeg.", { f: 2 }], b: ["{mate} heeft al bevestigd dat het echt is.", { f: -22, c: -16, r: -7 }] },
  { l: "Een shirt met “klant” erop dragen", t: "flair", p: .5, a: ["De fans kopen er dertigduizend. Je bent weer hun held.", { f: 19, w: .08, c: -5 }], b: ["Te vroeg. Veel te vroeg.", { f: -19 }] }] },
{ id: "capstrip", k: "Kleedkamer", w: "winter", big: 1, if: S => S.flags.cap && S.clubYears >= 1, t: "De band op tafel", x: "Na een slechte reeks wil {coach} een nieuwe aanvoerder. Hij legt jouw band tussen jullie in en zwijgt.", o: [
  { l: "Hem zelf aan {young} geven", a: ["Je doet hem de band om voor de hele groep. Nooit had je meer gezag dan die dag.", { r: 19, c: 14, f: 6, unflag: "cap" }] },
  { l: "Er in de kleedkamer over laten stemmen", p: .6, t: "leider", a: ["Eenentwintig stemmen voor jou, één blanco. Dat was jijzelf.", { r: 14, c: -4 }], b: ["Je verliest met twee stemmen. Dat doet meer pijn dan een nederlaag.", { r: -16, perf: -.07, unflag: "cap" }] },
  { l: "De band pakken en vertrekken", a: ["Hij ligt nog altijd in je nachtkastje. Jij bent geen aanvoerder meer.", { c: -19, r: -9, leave: 1, unflag: "cap" }] }] },
{ id: "rumour", k: "Kleedkamer", w: "winter", big: 1, once: 1, if: S => S.age > 20, t: "Het gerucht", x: "Volgens een roddelsite heb je iets met de ex van {mate}. Het klopt half: jullie gingen één keer iets drinken.", o: [
  { l: "Het hem meteen zelf vertellen", p: .65, a: ["Hij is een week stil. Daarna vraagt hij of jullie gelukkig zijn.", { r: 5 }], b: ["Hij wil niet meer naast je spelen, en hij heeft veel vrienden.", { r: -20, team: -.7 }] },
  { l: "Alles ontkennen", p: .4, a: ["Een nieuw schandaal duwt het jouwe van de voorpagina.", {}], b: ["Er is een foto. Er is altijd een foto.", { r: -26, f: -7, team: -1 }] },
  { l: "Kiezen voor de liefde", a: ["De sfeer in de ploeg is om te snijden. Thuis was je nooit gelukkiger.", { r: -15, perf: .1, leave: 1 }] }] },
{ id: "thief", k: "Kleedkamer", w: "winter", t: "Er verdwijnt geld", x: "Horloges, cash, een ring. Je ziet {young} met een tas de kleedkamer uit glippen terwijl iedereen op het veld staat.", o: [
  { l: "Hem apart nemen", p: .7, t: "leider", a: ["Zijn broer heeft schulden. Alles komt terug, en jij regelt hulp.", { r: 9, flag: "mentor" }], b: ["Hij ontkent en vertelt rond dat jij hem beschuldigt.", { r: -9 }] },
  { l: "Het melden", a: ["Hij wordt ontslagen. Het stelen stopt.", { c: 7, r: -3 }] },
  { l: "Zeggen dat je niets hebt gezien", a: ["Volgende week is jouw horloge weg.", { w: -.02, r: -2 }] }] },
{ id: "winterstage", k: "Kleedkamer", w: "winter", t: "Vier dagen in de zon", x: "De ploeg vliegt naar een warm land om te herstellen. {mate} heeft een quad gehuurd. Meerdere quads.", o: [
  { l: "Meerijden", p: .6, t: "flair", a: ["Zand in al je schoenen en een groep die weer lacht.", { r: 13, b: 2 }], b: ["Een duin was hoger dan hij leek.", { out: .12, b: -9, c: -11, r: 5 }] },
  { l: "Extra trainen op het strand", t: "werker", a: ["Om zeven uur 's ochtends ben je niet alleen: {coach} loopt ook.", { c: 8, a: .5 }] },
  { l: "Slapen", a: ["Elf uur per nacht. Een wonder.", { b: 13 }] }] },
{ id: "secretgift", k: "Kleedkamer", w: "winter", t: "Lootjes trekken", x: "Kerstfeest. Je hebt de naam van {coach} getrokken. Het budget is twintig euro.", o: [
  { l: "Een ingekaderde foto van zijn slechtste wissel", p: .55, t: "flair", a: ["Hij hangt hem in zijn kantoor.", { c: 9, r: 9 }], b: ["Het blijft een lang diner.", { c: -10, r: 4 }] },
  { l: "Een goede fles wijn", a: ["Duurder dan twintig euro. Hij zegt er niets over.", { c: 5 }] },
  { l: "Ruilen met {mate}", a: ["Nu heb je de kok. Je eet de rest van het seizoen als een koning.", { b: 7, r: 2 }] }] },

// ---------- media en fans
{ id: "bio", k: "Media", w: "pre", big: 1, once: 1, if: S => vet(S) && S.fame > 35, t: "Je levensverhaal", x: "Een uitgever betaalt een fortuin voor je biografie. Er is één voorwaarde: het hoofdstuk over ruzies moet namen bevatten.", o: [
  { l: "Alles vertellen, met naam en toenaam", a: ["Een bestseller in elf talen. In drie kleedkamers ben je niet meer welkom, ook niet in je eigen.", { w: 1.5, f: 9, r: -28, c: -14, fame: 8 }] },
  { l: "Alleen je eigen fouten opschrijven", a: ["Het verkoopt minder. Mensen sturen je er jaren later nog brieven over.", { w: .3, f: 15, r: 7 }] },
  { l: "Geen boek", a: ["Sommige dingen horen in de kleedkamer.", { r: 8 }] }] },
{ id: "drive", u: 0.5, k: "Privé", w: "winter", big: 1, once: 1, if: S => S.age > 18, t: "Halfdrie 's nachts", x: "Je hebt gedronken en je bent moe. Je auto staat voor de deur, een taxi laat veertig minuten op zich wachten.", o: [
  { l: "Wachten op de taxi", a: ["Je valt in slaap tegen een vuilnisbak. De beste beslissing van je seizoen.", { b: -1, r: 2 }] },
  { l: "Zelf rijden, het is maar tien minuten", p: .35, a: ["Je haalt het. De volgende ochtend schrik je pas echt.", { perf: -.02 }], b: ["Een lantaarnpaal, blauwe lichten en een foto van je gezicht. Niemand is gewond. Je contract wel.", { susp: .28, f: -28, c: -16, w: -.35, natban: 1, gone: 1 }] },
  { l: "Je oude trainer uit bed bellen", a: ["Hij komt in pyjama. Hij zegt de hele rit niets, en dat was genoeg.", { perf: .03 }] }] },
{ id: "fake", k: "Media", w: "winter", once: 1, if: S => S.fame > 30, t: "Dat ben jij niet", x: "In een nagemaakte video beledig je de supporters van {club}. Je stem, je gezicht, tien miljoen kijkers in een uur.", o: [
  { l: "Meteen live gaan", p: .65, a: ["Je speelt de video af en wijst de fout aan: je draagt nooit een horloge rechts.", { f: 14 }], b: ["Mensen denken nu dat de livestream ook nep is.", { f: -12 }] },
  { l: "De club laten antwoorden", a: ["Een persbericht van vier alinea's. De helft gelooft het.", { f: -6 }] },
  { l: "De makers voor de rechter slepen", p: .5, a: ["Je wint, en er komt een wet met jouw naam.", { f: 11, w: .2, fame: 4 }], b: ["Ze zitten op een eiland zonder rechtbank.", { w: -.08, f: -4 }] }] },
{ id: "hotmic", k: "Media", w: "winter", t: "De microfoon stond nog aan", x: "“Met deze ploeg winnen we nooit iets.” Je dacht dat de uitzending voorbij was.", o: [
  { l: "Erbij blijven", p: .4, t: "leider", a: ["Het bestuur schrikt wakker en gaat de markt op.", { team: 1.8, f: 9, r: -8 }], b: ["De ploeg speelt sindsdien vooral voor zichzelf.", { r: -20, team: -.8 }] },
  { l: "Excuses in de kleedkamer", a: ["Een pijnlijk kwartier. Daarna is het uitgepraat.", { r: -3, c: 2 }] },
  { l: "“Ik had het over een videospel”", p: .3, t: "flair", a: ["Het is zo'n slechte leugen dat iedereen moet lachen.", { r: 7, f: 8 }], b: ["Het is een slechte leugen.", { r: -11, f: -7 }] }] },
{ id: "pitchfan", k: "Fans", w: "moment", if: S => S.fame > 20, t: "Een kind op het veld", x: "Een jongen van acht ontsnapt aan de stewards en sprint met een stift jouw kant op. Het spel ligt stil.", o: [
  { l: "Je shirt tekenen en het hem geven", a: ["Hij wordt met een ererondje naar zijn plaats gebracht.", { f: 15 }] },
  { l: "Hem de bal laten trappen", t: "flair", p: .8, a: ["Hij scoort. Het hele stadion juicht. Het telt niet, maar toch.", { f: 21, c: -2 }], b: ["Hij struikelt en huilt, en jij staat erbij.", { f: 2 }] },
  { l: "De stewards wenken", a: ["Volgens het boekje. Het publiek joelt.", { f: -7 }] }] },

// ---------- geld en privé
{ id: "fraud", u: 0.5, k: "Geld", w: "pre", big: 1, once: 1, if: S => S.money > 6 && S.age >= 22, t: "Je rekening is bijna leeg", x: "De bank belt. Al jaren sluist {agent} geld naar een firma op een eiland waar je nog nooit van had gehoord.", o: [
  { l: "Naar de politie", p: .55, a: ["Ze vinden een groot deel terug. {agent} vind je in de gevangenis.", { loss: .15, perf: -.03, newagent: 1 }], b: ["Het onderzoek duurt jaren. Het geld is weg.", { loss: .45, perf: -.08, newagent: 1 }] },
  { l: "In stilte een regeling treffen", a: ["Je krijgt meer dan de helft terug en zwijgt erover.", { loss: .35, newagent: 1 }] },
  { l: "Je verhaal vertellen aan jonge spelers", t: "leider", a: ["Je bent een derde kwijt. Honderden talenten lezen voortaan wat ze tekenen.", { loss: .35, f: 20, r: 14, newagent: 1 }] }] },
{ id: "tax", u: 0.5, k: "Geld", w: "winter", big: 1, once: 1, if: S => S.money > 10, t: "Twee mannen met een map", x: "De belastingdienst heeft vragen over je beeldrechten. Volgens hun map ben je iets vergeten. Iets groots.", o: [
  { l: "Meteen betalen", a: ["Duur, pijnlijk en voorbij.", { loss: .22 }] },
  { l: "Een proces aangaan", p: .45, t: "koel", a: ["De rechter geeft je op bijna alles gelijk.", { loss: .04 }], b: ["Schuldig. Een voorwaardelijke straf en elke dag camera's voor je deur.", { loss: .35, f: -18, perf: -.09 }] },
  { l: "De schuld op {agent} schuiven", p: .5, a: ["Het klopt nog ook.", { loss: .1, newagent: 1 }], b: ["{agent} heeft elke mail bewaard.", { loss: .4, f: -14, newagent: 1 }] }] },
{ id: "bribe", u: 0.5, k: "Privé", w: "mid", big: 1, once: 1, if: S => S.age > 19 && S.seasons.length > 1, t: "Een envelop onder je ruitenwisser", x: "Een oude bekende vraagt iets kleins: één domme fout in de eerste tien minuten. Er wordt op gewed. In de envelop zit een jaarloon.", o: [
  { l: "De envelop naar de bond brengen", a: ["Een heel netwerk wordt opgerold. Je krijgt een tijdlang bewaking, en veel respect.", { f: 13, c: 10, perf: -.02 }] },
  { l: "De envelop verbranden en zwijgen", p: .6, a: ["Je hoort er nooit meer iets van.", {}], b: ["Een jaar later duikt je naam op in een dossier: je had het moeten melden.", { susp: .15, f: -12 }] },
  { l: "De fout maken", a: ["Niemand merkt iets. Alleen jij hoort jezelf niet meer juichen.", { w: 1, perf: -.05, flag: "fixed" }] }] },
{ id: "bribe2", k: "Privé", w: "mid", big: 1, need: "fixed", t: "Ze zijn terug", x: "Dezelfde man, een andere auto. Hij wil nu geen fout. Hij wil dat jullie verliezen. En hij heeft foto's van de vorige keer.", o: [
  { l: "Alles opbiechten bij de bond", a: ["Een halfjaar schorsing. Je slaapt voor het eerst in maanden door.", { susp: .5, f: -20, loss: .1, r: -8, flag: "scandal" }] },
  { l: "Hem afkopen", p: .5, a: ["Hij neemt het geld en verdwijnt. Hoop je.", { loss: .35 }], b: ["Hij neemt het geld en verkoopt de foto's ook nog aan een krant.", { loss: .35, susp: .7, f: -35, c: -25, natban: 4, gone: 1, flag: "scandal" }] },
  { l: "Doen wat hij vraagt", p: .25, a: ["Jullie verliezen. Je kijkt een week lang niemand aan.", { w: 1.2, perf: -.12, r: -8, flag: "fixed" }], b: ["Jullie worden allebei opgepakt, op de parking.", { susp: .95, f: -45, c: -30, r: -25, loss: .4, natban: 6, gone: 1, flag: "scandal" }] }] },
{ id: "divorce", u: 0.6, k: "Privé", w: "winter", big: 1, once: 1, if: S => S.age >= 27 && S.flags.baby, t: "De koffers in de gang", x: "Je bent tweehonderd dagen per jaar weg. Je partner zegt rustig dat het zo niet langer gaat.", o: [
  { l: "Een maand vrij nemen om het te redden", p: .65, a: ["Lange wandelingen en veel zwijgen, en dan toch praten. Jullie blijven samen.", { susp: .12, perf: .09, c: -5 }], b: ["Jullie hebben het geprobeerd. Dat weten jullie allebei.", { susp: .12, loss: .3, perf: -.03 }] },
  { l: "Uit elkaar gaan, zonder ruzie", a: ["Een deel van alles, en om de week je dochter. Je went eraan.", { loss: .25, perf: -.04 }] },
  { l: "Beloven dat het beter wordt", p: .35, a: ["Deze keer hou je je eraan.", { perf: .05 }], b: ["Een advocaat aan de telefoon, midden in de voorbereiding op een topper.", { loss: .4, perf: -.12, f: -3 }] }] },
{ id: "father", u: 0.7, k: "Privé", w: "winter", big: 1, once: 1, if: S => S.age >= 22, t: "Je vader", x: "Je zus belt. Het ziekenhuis geeft hem nog een paar maanden. Jij woont ver weg en het seizoen is halfweg.", o: [
  { l: "Naar huis gaan, tot het einde", a: ["Jullie kijken samen naar oude wedstrijden. Je mist er twintig nieuwe en je hebt van geen enkele spijt.", { susp: .3, r: 10, f: 9, a: .4 }] },
  { l: "Heen en weer reizen", a: ["Je speelt, je vliegt, je zit naast zijn bed. Je lichaam betaalt de rekening.", { b: -16, perf: -.04, f: 8, r: 8 }] },
  { l: "Blijven spelen, omdat hij dat wil", p: .5, t: "koel", a: ["Hij ziet je op tv de match van je leven spelen. Die avond belt hij, trots als nooit.", { perf: .14, f: 8 }], b: ["Je bent te laat voor het afscheid.", { perf: -.14 }] }] },
{ id: "heart", k: "Lichaam", w: "pre", big: 1, once: 1, u: .15, if: S => S.age >= 27, t: "Iets op het hartfilmpje", x: "De dokter draait het scherm naar je toe. Je kunt een ingreep laten doen, of stoppen. Gewoon doorspelen raadt niemand je aan.", o: [
  { l: "De ingreep, en een lang herstel", p: .85, a: ["Acht maanden later loop je onder een staande ovatie het veld op.", { out: .75, b: -6, f: 25, r: 12 }], b: ["Het lukt, maar je wordt nooit meer helemaal de oude.", { out: .9, b: -15, a: -3, f: 20 }] },
  { l: "Tekenen op eigen risico en doorspelen", p: .7, a: ["Er gebeurt niets. Je denkt er wel elke wedstrijd aan.", { perf: -.03, b: -5 }], b: ["Je zakt in elkaar op het veld. Ze redden je. Het seizoen is voorbij.", { out: .95, b: -30, a: -4, f: 14 }] },
  { l: "Je carrière hier beëindigen", a: ["Je legt je schoenen op de middenstip. Er wordt tien minuten geklapt.", { quit: 1, f: 20 }] }] },
{ id: "burglary", k: "Privé", w: "winter", if: S => S.wage > 1, t: "Inbraak tijdens de wedstrijd", x: "Terwijl jij speelde, liep iemand door je huis. Je medailles zijn weg, en ook het gevoel dat het jouw huis is.", o: [
  { l: "Verhuizen", a: ["Een kleiner huis, dichter bij de club. Je slaapt weer.", { w: -.15, perf: .03 }] },
  { l: "Een beloning uitloven voor de medailles", p: .5, a: ["Een visser vindt ze in een kanaal. Er hangt wier aan.", { f: 9, w: -.03 }], b: ["Je krijgt 300 tips en één medaille die niet van jou is.", { w: -.02, f: 2 }] },
  { l: "Doen alsof het je niets doet", a: ["Het doet je iets.", { perf: -.05 }] }] },
{ id: "brand", k: "Geld", w: "winter", once: 1, if: S => S.fame > 40, t: "Je eigen merk", x: "Je kunt je sponsor verlaten en zelf een sportmerk beginnen. {agent} heeft een spreadsheet en zweethanden.", o: [
  { l: "Alles op je eigen merk", p: .4, t: "flair", a: ["Binnen drie jaar dragen kinderen in Seoul jouw logo.", { w: 3, f: 11, fame: 6 }], b: ["Er staat een loods vol schoenen, allemaal linker.", { loss: .35, perf: -.04 }] },
  { l: "Je sponsor een aandeel vragen", p: .7, a: ["Je verdient voortaan aan elk paar.", { w: .8 }], b: ["Ze lachen vriendelijk en bieden je een petje.", { w: .1 }] },
  { l: "Je bent sporter, geen verkoper", a: ["Je gaat gewoon trainen.", { a: .3, c: 3 }] }] },

// ---------- nationale ploeg
{ id: "natrow", s: "f", k: "Nationale ploeg", w: "winter", big: 1, once: 1, if: S => S.caps > 3 && !(S.flags.natban >= S.year), t: "Ruzie met de bondscoach", x: "Voor de camera's zegt hij dat je “niet genoeg afziet voor je land”. Je hoort het in de auto.", o: [
  { l: "Bedanken voor de nationale ploeg", a: ["Vier jaar lang geen interlands. Je lichaam is er blij mee, je land niet.", { natban: 4, b: 14, perf: .05, f: -9 }] },
  { l: "Naar hem toe rijden", p: .7, t: "leider", a: ["Drie uur, zes koffies. Je vertrekt als zijn vaste waarde.", { perf: .04, f: 7 }], b: ["Hij laat je een halfuur wachten en roept je dan een jaar niet op.", { natban: 1, perf: -.03 }] },
  { l: "Antwoorden met een foto van je enkels", t: "flair", p: .5, a: ["Blauw, geel en paars. Niemand twijfelt nog.", { f: 13 }], b: ["Hij schrapt je voor twee jaar.", { natban: 2, f: 3 }] }] },
{ id: "natbonus", s: "f", k: "Nationale ploeg", w: "mid", if: S => S.caps > 10, t: "Premies voor het toernooi", x: "De bond wil de vrouwenploeg minder premie betalen dan jullie. Hun aanvoerder belt jou persoonlijk.", o: [
  { l: "Voorstellen om alles samen te leggen", t: "leider", p: .75, a: ["Voortaan krijgt iedereen hetzelfde. Andere landen volgen.", { f: 14, w: -.03, fame: 4 }], b: ["Je eigen ploegmaats stemmen het weg.", { r: -8, f: 6 }] },
  { l: "Haar steunen in een interview", a: ["Het helpt. Niet genoeg, maar het helpt.", { f: 6 }] },
  { l: "Je er niet mee moeien", a: ["Ze bedankt je voor je eerlijkheid.", { f: -7 }] }] },

// ---------- op het veld, voetbal
{ id: "headbutt", u: 0.6, s: "f", k: "Op het veld", w: "moment", big: 1, if: S => S.pos !== "gk", t: "Wat hij over je moeder zei", x: "Hun verdediger fluistert het bij elke hoekschop opnieuw. De scheidsrechter hoort niets. Jij wel.", o: [
  { l: "Hem een kopstoot geven", a: ["Rood, acht weken schorsing en een beeld dat nooit meer verdwijnt. Je moeder is stiekem trots.", { susp: .2, c: -15, f: -5, r: -4, fame: 4 }] },
  { l: "Hem uitlachen en voorbijlopen", t: "koel", p: .6, a: ["Hij verliest zijn hoofd en krijgt zelf rood.", { f: 11, team: .4, perf: .03 }], b: ["Hij blijft het zeggen. Je speelt een onzichtbare match.", { perf: -.04 }] },
  { l: "Naar de vierde official stappen", a: ["Hij krijgt weken later een schorsing. Vandaag lost het niets op.", { c: 4 }] }] },
{ id: "hands", s: "f", k: "Op het veld", w: "moment", if: att, t: "Met de hand", x: "De bal gaat binnen via jouw onderarm. Niemand zag het en de videoref ligt eruit. De scheidsrechter wijst naar het midden.", o: [
  { l: "Het zelf zeggen", a: ["Het doelpunt gaat weg, de wedstrijd ook. Tegenstanders geven je na afloop een hand.", { f: 9, c: -9, r: -4, fame: 3 }] },
  { l: "Juichen", p: .55, a: ["Gewonnen. 's Avonds zie je de herhaling liever niet.", { goal: 1, team: .4 }], b: ["Eén camera had het wel gezien. Je wordt achteraf geschorst.", { goal: 1, susp: .06, f: -16 }] }] },
{ id: "tackle", u: 0.6, s: "f", k: "Op het veld", w: "moment", big: 1, if: S => S.pos !== "gk", t: "Je hoorde het kraken", x: "Een te late tackle. Hun jongste speler blijft liggen en iedereen draait zich weg. Geel, meer niet.", o: [
  { l: "Naar het ziekenhuis rijden", a: ["Hij is achttien en maakt er een grapje over. Een jaar later speelt hij weer, en hij stuurt je een filmpje.", { f: 10, r: 6, perf: -.03 }] },
  { l: "Een bericht sturen", p: .5, a: ["Hij antwoordt met een duim.", { f: 1 }], b: ["Zijn vader antwoordt. In een krant.", { f: -11, perf: -.04 }] },
  { l: "“Dat hoort bij de sport”", a: ["De bond bekijkt de beelden opnieuw en is het daar niet mee eens.", { susp: .14, f: -18, c: -3 }] }] },
{ id: "snow", s: "f", k: "Op het veld", w: "moment", t: "Een oranje bal", x: "Het sneeuwt zo hard dat je de overkant niet ziet. De scheidsrechter vraagt beide ploegen of ze willen spelen.", o: [
  { l: "Spelen", p: .55, t: "werker", a: ["Een wedstrijd zoals op het pleintje. Jullie winnen 4-3.", { f: 13, r: 7, team: .4 }], b: ["Je glijdt uit en verdraait je knie.", { out: .1, b: -7 }] },
  { l: "Uitstellen", a: ["De fans hebben zes uur gereden. Een deel gooit met sneeuwballen.", { f: -7, b: 5 }] }] },
{ id: "gkblunder", s: "f", k: "Op het veld", w: "moment", big: 1, if: S => S.pos === "gk", t: "De blunder", x: "Een simpele terugspeelbal rolt onder je voet door, in je eigen doel. Je hoort eerst stilte en dan gelach.", o: [
  { l: "Rechtstaan en de bal opeisen", p: .6, t: "koel", a: ["Je pakt daarna alles, ook wat niet kan. Ze zingen je naam.", { f: 16, r: 9, perf: .07 }], b: ["Tien minuten later gebeurt het bijna opnieuw. Je plek staat op het spel.", { c: -18, perf: -.09 }] },
  { l: "Je laten vervangen", a: ["Je reservekeeper speelt sterk. Hij speelt ook de week erna.", { c: -15, r: -4, f: -7 }] },
  { l: "Er na de match om lachen op tv", p: .55, t: "flair", a: ["“Mooi doelpunt, verkeerde kant.” Het land ligt in een deuk.", { f: 18 }], b: ["De fans hadden zes uur gereden. Ze lachen niet.", { f: -15, c: -6 }] }] },
{ id: "lights", k: "Op het veld", w: "moment", t: "Het licht valt uit", x: "Halverwege de wedstrijd wordt alles zwart. Vijfentwintig minuten wachten en niemand weet wat te doen.", o: [
  { l: "Met het publiek zingen", t: "flair", a: ["Duizenden telefoonlampjes gaan aan. Niemand herinnert zich later de uitslag.", { f: 13 }] },
  { l: "De ploeg warm houden", t: "werker", p: .7, a: ["Als het licht aangaat, zijn jullie klaar en zij niet.", { team: .5, c: 7 }], b: ["Iemand botst in het donker tegen een doelpaal. Jij.", { b: -6, r: 5 }] },
  { l: "In de kleedkamer blijven", a: ["Je valt in slaap. {mate} heeft een foto.", { r: 4, b: 2 }] }] },

// ---------- op het veld, NBA
{ id: "malice", u: 0.6, s: "b", k: "Op het veld", w: "moment", big: 1, if: S => S.seasons.length > 0, t: "Bier in je gezicht", x: "Een man op rij drie gooit zijn beker leeg over je hoofd en roept iets over je familie. Hij staat vijf meter van je vandaan.", o: [
  { l: "De tribune in", a: ["Je bent er in vier stappen. De beelden worden nog twintig jaar getoond en de liga maakt van jou een voorbeeld.", { susp: .45, f: -14, w: -.4, c: -12, r: 4, fame: 6 }] },
  { l: "De scheidsrechter erbij halen", a: ["Hij wordt buitengezet en krijgt levenslang. De arena geeft je een ovatie.", { f: 10, c: 6 }] },
  { l: "Het van je gezicht likken en verder spelen", p: S => .4 + (S.abil - 72) / 70, t: "koel", a: ["Je scoort de volgende zeventien punten.", { f: 22, perf: .08 }], b: ["Je handen trillen nog in het vierde kwart.", { perf: -.05, f: 4 }] }] },
{ id: "undercut", s: "b", k: "Op het veld", w: "moment", if: S => S.abil > 74, t: "Hij zette zijn voet onder je", x: "Je landt na een schot op de voet van je verdediger. Je enkel houdt het net. Hij lacht.", o: [
  { l: "Hem de volgende keer terugpakken", p: .4, a: ["Een harde, eerlijke screen. Hij lacht niet meer.", { r: 11, f: 6 }], b: ["Flagrant foul en een schorsing.", { susp: .06, c: -7, w: -.02 }] },
  { l: "Over hem heen dunken", p: S => .3 + (S.abil - 74) / 50, t: "flair", a: ["Hij hangt nu als poster op tienerkamers. Onderaan.", { f: 21, fame: 4 }], b: ["Bal op de ring, jij op de grond.", { b: -6 }] },
  { l: "Je enkel laten verzorgen", a: ["Twee matchen rust. Verstandig.", { out: .03, b: 6 }] }] },
{ id: "rookieduel", s: "b", k: "Op het veld", w: "moment", if: vet, t: "Het joch van negentien", x: "De nieuwe sensatie groeide op met jouw poster. Voor de sprongbal fluistert hij: “Jouw tijd is voorbij.”", o: [
  { l: "Hem de hele avond zelf verdedigen", p: S => .3 + (S.abil - 76) / 50, t: "werker", a: ["Drie op achttien. Na afloop vraagt hij je shirt.", { f: 17, c: 8, perf: .05 }], b: ["Hij maakt er 44. Hij vraagt je shirt toch, dat is nog erger.", { f: -8, b: -5 }] },
  { l: "“Dat dacht ik ook, op mijn negentiende.”", t: "koel", a: ["Hij moet lachen. De match is gewoon goed.", { f: 7 }] },
  { l: "Hem na de match raad geven", a: ["Hij noemt je jaren later in zijn Hall of Fame-speech.", { f: 11, r: 5, fame: 3 }] }] }
);
if (typeof module !== "undefined") module.exports = { EVENTS };
