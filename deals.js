/* Contracten, transfersommen, onderhandelingen en wat je met je geld doet.
   Zomer: S.card "offers" -> (fee) je club en de andere club over de transfersom -> (terms) jij en de club over je contract -> tekenen.
   S.deal is het gesprek dat loopt, S.market de voorstellen om naar terug te keren. Bedragen zijn in miljoenen. */
const eur = (S, m) => `${S.sport === "b" ? "$" : "€"} ${m >= 1 ? m.toLocaleString("nl-BE", { maximumFractionDigits: m < 10 ? 1 : 0 }) + " miljoen" : Math.max(1, Math.round(m * 1000)) + ".000"}`;
const neat = m => m >= 20 ? Math.round(m) : m >= 1 ? Math.round(m * 10) / 10 : Math.round(m * 1000) / 1000;
function valueOf(S, left = S.contract) { // marktwaarde, alleen voetbal
  const a = S.age, age = a <= 21 ? 1.4 : a <= 26 ? 1.2 : a <= 28 ? 1 : a === 29 ? .8 : a === 30 ? .65 : a === 31 ? .5 : a === 32 ? .36 : .2;
  return neat(clamp(1.3 * Math.exp((S.abil - 62) * .158), .2, 190) * age * (S.pos === "gk" ? .7 : 1) * (.65 + LEAGUES[S.lg].pay * .28) * (left <= 1 ? .6 : left === 2 ? .82 : 1));
}
const upgrade = S => { // carrières uit een vorige versie
  S.log ??= []; S.transfers ??= []; S.things ??= {}; S.staff ??= {}; S.inv ??= {}; S.arc ??= {}; S.fin ??= {}; S.earned ??= S.money;
  for (const k in NAMES) if (!S.names[k]) S.names[k] = pick(NAMES[k]);
};

// ---------- transfersom
function startDeal(S, o) {
  const free = S.contract <= 0 || !!o.stay, F = isF(S), D = S.deal = { club: o.club, stay: !!o.stay, free, role: o.role, wage: o.wage, years: o.years, left: 3, asked: {}, msg: "" };
  if (F && !free) {
    const v = valueOf(S); D.bid = o.fee || neat(v * .9); D.ask = neat(Math.max(D.bid * 1.08, v * (1.1 + rnd() * .45)));
    if (S.clause && S.clause <= D.bid * 1.3) { D.fee = S.clause; D.msg = `${o.club} betaalt je afkoopsom van ${eur(S, S.clause)}. ${S.club} kan je niet meer tegenhouden.`; return terms(S); }
    if (S.nostay) { D.fee = D.bid; D.msg = `${S.club} wil je kwijt en aanvaardt het eerste bod: ${eur(S, D.bid)}.`; return terms(S); }
    D.round = 0; return feeCard(S);
  }
  terms(S);
}
function feeCard(S) {
  const D = S.deal, last = S.contract === 1;
  S.card = { type: "deal", phase: "fee", club: null, kind: "Transfersom", title: D.round ? "Ze zijn er nog niet uit" : `${S.club} zegt niet zomaar ja`,
    text: D.msg || `Je contract loopt nog ${S.contract} jaar, dus ${D.club} moet voor je betalen. De clubs liggen nog ${eur(S, D.ask - D.bid)} uit elkaar.`,
    rows: [[`${D.club} biedt`, eur(S, D.bid)], [`${S.club} vraagt`, eur(S, D.ask)], ["Je marktwaarde", eur(S, valueOf(S))], ["Je contract", `nog ${S.contract} jaar`]],
    o: [{ act: "wait", l: "De clubs laten praten", sub: "Rustig, maar het kan mislukken" }, ...(D.asked.req ? [] : [{ act: "req", l: "Een transferverzoek indienen", sub: "Meer kans, maar de fans nemen het je kwalijk" }]), ...(D.asked.cut ? [] : [{ act: "cut", l: "Je tekengeld laten vallen", sub: `${D.club} kan dat geld dan aan je club geven` }]),
      { act: "back", l: last ? "Blijven en je contract laten aflopen" : "Het hier laten", sub: last ? "Volgende zomer ben je gratis en kies je zelf" : "Terug naar de andere voorstellen" }] };
}
function chooseFee(S, act) {
  const D = S.deal;
  if (act === "back") { if (S.contract === 1) { S.deal = S.market = null; S.card = null; return note(S, "Contract", "Je laat je contract aflopen", `${D.club} bood ${eur(S, D.bid)}. Je bleef, om een jaar later gratis te kunnen kiezen.`, 22); } return market(S, D.club, `Je gaat niet verder met ${D.club}.`); }
  D.asked[act] = 1; let p = .32 + (D.bid / D.ask - .6) * 1.1 + (S.contract === 1 ? .2 : 0);
  if (act === "req") { p += .28; S.fans = clamp(S.fans - 10, 0, 100); S.coach = clamp(S.coach - 6, 0, 100); D.req = 1; }
  if (act === "cut") { p += .22; D.nosign = 1; }
  if (chance(clamp(p, .1, .93)) || (D.round >= 1 && !others(S, D.club))) { D.fee = neat(D.bid + (D.ask - D.bid) * (.35 + rnd() * .5)); D.msg = `Akkoord: ${D.club} betaalt ${eur(S, D.fee)}. Nu is het jouw beurt om te onderhandelen.`; return terms(S); }
  if (++D.round > 1) return market(S, D.club, `${D.club} wil niet meer betalen en haakt af.`);
  D.bid = neat(D.bid * 1.1); D.ask = neat(Math.max(D.bid * 1.04, D.ask * .96)); D.msg = `Geen akkoord. ${D.club} legt er nog iets bij, en dat is hun laatste bod.`; feeCard(S);
}

// ---------- jouw contract
function terms(S) {
  const D = S.deal, F = isF(S);
  if (!D.ready) { D.ready = 1; const free = D.free && !D.stay; if (free && F) D.wage = D.wage * 1.15;
    D.sign = D.nosign ? 0 : neat(D.wage * (free ? .6 : D.stay ? .15 : .2)); D.bonus = neat(D.wage * .08); D.wage = neat(D.wage); D.clause = 0; if (!F) D.wage = Math.min(D.wage, 70); }
  const a = D.asked, rows = [["Rol", D.role], ["Loon per jaar", eur(S, D.wage)], ["Looptijd", `${D.years} jaar, tot ${S.year + D.years}`], ["Tekengeld", D.sign ? eur(S, D.sign) : "geen"], ["Bonus per prijs", eur(S, D.bonus)]];
  if (F) rows.push(["Afkoopsom", D.clause ? eur(S, D.clause) : "niet vastgelegd"]); else rows.push(["Laatste jaar", D.opt ? "jij beslist" : "ligt vast"], ["Trade", D.ntc ? "alleen als jij ja zegt" : "altijd mogelijk"]);
  const o = [{ act: "sign", l: "Tekenen", sub: D.stay ? `Je blijft bij ${D.club}` : `Je wordt speler van ${D.club}` }];
  if (D.left > 0) {
    if ((a.wage || 0) < 3) o.push({ act: "wage", l: "Meer loon vragen", sub: `${eur(S, neat(D.wage * 1.12))} per jaar` });
    if (!a.bonus) o.push({ act: "bonus", l: "Meer tekengeld en bonussen", sub: "Je rekent op prijzen" });
    if (F && !a.clause) o.push({ act: "clause", l: "Een afkoopsom laten opnemen", sub: `Voor ${eur(S, neat(valueOf(S, 3) * 1.35))} mag je altijd weg` });
    if (!F && !a.opt && D.years > 1) o.push({ act: "opt", l: "Zelf over het laatste jaar beslissen", sub: "Een spelersoptie: blijven of de markt op" });
    if (!F && !a.ntc && S.abil > 82) o.push({ act: "ntc", l: "Een no-tradeclausule vragen", sub: "Niemand kan je nog ruilen" });
    if (!a.years && D.years < 5 && S.age < 32) o.push({ act: "longer", l: "Een jaar langer", sub: "Zekerheid, en een hogere transfersom later" });
    if (!a.years && D.years > 1) o.push({ act: "shorter", l: "Een jaar korter", sub: "Sneller vrij om te kiezen" });
  }
  if (others(S, D.club)) o.push({ act: "back", l: "Van tafel gaan", sub: "Terug naar de andere voorstellen" });
  S.card = { type: "deal", phase: "terms", club: D.club, kind: D.stay ? "Nieuw contract" : D.free ? "Transfervrij" : "Jouw contract", title: D.left <= 0 ? "Het laatste voorstel" : a.any ? "Ze schuiven een nieuw blad naar je toe" : `Het voorstel van ${D.club}`, text: D.msg || (D.free && !D.stay && F ? "Er is geen transfersom, dus een deel van dat geld gaat naar jou." : `${S.names.agent} leest het twee keer na. Jij mag reageren.`), rows, left: D.left, o };
}
const SAY = { wage: ["Ze zuchten, rekenen en geven toe.", "Ze leggen de pen neer. Dit is te veel."], bonus: ["“Als je wint, betalen we graag.”", "“Eerst winnen, dan praten.”"], clause: ["De afkoopsom staat erin.", "“Wij verkopen geen spelers met een prijskaartje.”"], opt: ["Het laatste jaar is jouw beslissing.", "Ze willen zekerheid en weigeren."], ntc: ["Je kunt niet meer geruild worden tegen je zin.", "“Dat geven we alleen aan legendes.”"], longer: ["Een extra jaar, met de groeten van de voorzitter.", "Zo ver vooruit willen ze niet kijken."], shorter: ["Een jaar minder. Ze begrijpen de boodschap.", "Ze willen je langer vastleggen."] };
function chooseTerms(S, act) {
  const D = S.deal, a = D.asked;
  if (act === "sign") return seal(S);
  if (act === "back") return market(S, D.club, D.stay ? `Je praat voorlopig niet verder met ${D.club}.` : `Je staat op en geeft ${D.club} een hand.`);
  const n = a.wage || 0, lev = S.fame / 400 + (D.free ? .08 : 0) + (S.trait === "koel" ? .1 : 0);
  const p = { wage: .6 - n * .17, bonus: .68, clause: D.stay ? .45 : .58, opt: .55, ntc: .25 + Math.max(0, S.abil - 85) * .06, longer: .72, shorter: .72 }[act] + lev, ok = chance(clamp(p, .08, .92));
  a[act === "longer" || act === "shorter" ? "years" : act] = act === "wage" ? n + 1 : 1; a.any = 1; D.msg = SAY[act][ok ? 0 : 1];
  if (ok) { if (act === "wage") D.wage = isF(S) ? neat(D.wage * 1.12) : Math.min(70, neat(D.wage * 1.12)); if (act === "bonus") { D.sign = D.nosign ? 0 : neat(D.sign * 1.5); D.bonus = neat(D.bonus * 1.8); } if (act === "clause") D.clause = neat(valueOf(S, 3) * 1.35); if (act === "opt") D.opt = 1; if (act === "ntc") D.ntc = 1; if (act === "longer") D.years++; if (act === "shorter") D.years--; }
  else if (--D.left <= 0) D.msg += " “Dit is het. Graag of niet.”";
  terms(S);
}
const others = (S, n) => S.market && S.market.o.some(x => !x.stop && !(x.club === n && (!x.stay || x.renew)));
function market(S, drop, msg) { const m = S.market; m.o = m.o.filter(x => x.stop || !(x.club === drop && (!x.stay || x.renew))); S.deal = null; S.card = { ...m, title: "Wat nu?", text: msg }; }
function seal(S) {
  const D = S.deal; S.deal = S.market = S.card = null;
  if (D.stay) { ink(S, D); return note(S, "Contract", `Nieuw contract bij ${D.club}`, `Je tekent tot ${S.year + D.years} voor ${eur(S, D.wage)} per jaar.`, 18); }
  if (chance(.25)) { S.pend = D; eventCard(S, "sign"); if (S.card) return; S.pend = null; } // soms loopt de transfer nog mis
  sign(S, D);
}
function ink(S, D) { S.wage = D.wage; S.contract = Math.max(1, D.years); S.bonus = D.bonus || 0; S.clause = D.clause || 0; S.popt = !!D.opt; if (D.sign) { S.money += D.sign; S.earned += D.sign; } if (D.clause) S.flags.c_clause = S.year; else delete S.flags.c_clause; if (D.ntc) S.flags.loyal = S.year; }
function sign(S, D) { const from = S.club, fee = D.fee || 0, kind = D.trade ? "trade" : fee ? "som" : "vrij"; join(S, D.club); S.justMoved = true; D.trade ? (S.wage = D.wage, S.contract = Math.max(1, D.years)) : ink(S, D); moved(S, from, fee, kind); }
const HOW = { som: (S, f) => `voor ${eur(S, f)}`, vrij: () => "transfervrij", trade: () => "via een trade" };
function moved(S, from, fee, kind) { S.transfers.push({ y: S.year, from, to: S.club, fee, kind }); note(S, "Transfer", `Van ${from} naar ${S.club}`, `Je vertrekt ${HOW[kind](S, fee)}${S.wage ? ` en verdient er ${eur(S, S.wage)} per jaar` : ""}.`, 30); }
function note(S, k, t, x, w, q) { S.log.push({ y: S.year, c: S.club, k, t, x, w, q }); }

// ---------- geld
/* year = kost per jaar, price = eenmalig. fx eenmalig en each elk jaar: b fysiek, r groep, f fans, c coach, a niveau, p potentieel, perf vorm. end = zin in het eindoverzicht */
const GOODS = [
  { id: "cook", cat: "Team rond jou", n: "Kok aan huis", d: "Elk jaar fitter", year: .12, each: { b: 4 } },
  { id: "physio", cat: "Team rond jou", n: "Eigen kinesist", d: "Veel fitter, minder kans op blessures", year: .35, each: { b: 8 } },
  { id: "mind", cat: "Team rond jou", n: "Mentale coach", d: "Betere vorm, elk seizoen", year: .25, each: { perf: .025 } },
  { id: "analyst", cat: "Team rond jou", n: "Persoonlijke analist", d: "Je niveau stijgt elk jaar een beetje", year: .6, each: { a: .25 } },
  { id: "skill", cat: "Team rond jou", n: "Techniektrainer", d: "Tot je 27e groeit je plafond mee", year: .3, each: { p: .35 }, max: 27 },
  { id: "parents", cat: "Leven", n: "Huis voor je ouders", d: "Je vader kiest de tuin", price: .6, fx: { perf: .04 }, end: "Je ouders wonen in het huis dat je voor hen kocht." },
  { id: "car", cat: "Leven", n: "Oude sportwagen", d: "De kleedkamer wil allemaal een ritje", price: .3, fx: { r: 6 }, end: "De oude sportwagen start nog altijd niet als het regent." },
  { id: "sea", cat: "Leven", n: "Huis aan zee", d: "Elke zomer beter uitgerust", price: 2.5, each: { b: 3 }, end: "Elke zomer zit je huis aan zee vol familie." },
  { id: "villa", cat: "Leven", n: "Villa met trainingsveld", d: "Elk jaar fitter en een beetje beter", price: 7, each: { b: 2, a: .12 }, end: "Op het veldje achter je villa speelt nu de buurt." },
  { id: "horse", cat: "Leven", n: "Racepaard", d: "Het kan prijzen winnen, of gewoon eten", price: .8, end: "Je paard won één koers. Je vertelt erover alsof het er twintig waren." },
  { id: "yacht", cat: "Leven", n: "Jacht", d: "De hele ploeg mag mee", price: 18, fx: { r: 14, f: -3 }, end: "Het jacht ligt meestal stil. Dat is ook de bedoeling." },
  { id: "safe", cat: "Investeren", n: "Vastgoed", d: "Groeit traag, daalt zelden", inv: [.05, .025] },
  { id: "fund", cat: "Investeren", n: "Wereldwijd fonds", d: "Groeit sneller, met mindere jaren", inv: [.075, .11] },
  { id: "start", cat: "Investeren", n: "Jonge bedrijven", d: "Hoog risico: kan verdubbelen of halveren", inv: [.13, .42] },
  { id: "label", cat: "Investeren", n: "Eigen kledingmerk", d: "Brengt elk jaar geld op, meer als je bekend bent", price: 3, end: "Je kledingmerk heeft winkels in negen landen." },
  { id: "pitch", cat: "Iets terugdoen", n: "Pleintje in je geboortestad", d: "Met jouw naam op de muur", price: .4, fx: { f: 8 }, end: "Op het pleintje in je geboortestad staat elke avond licht aan." },
  { id: "study", cat: "Iets terugdoen", n: "Studiebeurzen", d: "Voor talenten die het net niet halen", price: 1.2, fx: { f: 5, r: 5 }, end: "Dankzij jouw beurzen zijn er 84 mensen afgestudeerd." },
  { id: "found", cat: "Iets terugdoen", n: "Eigen stichting", d: "De fans waarderen het, elk jaar opnieuw", price: 4, each: { f: 3 }, end: "Je stichting draagt je naam en overleeft je records." },
  { id: "academy", cat: "Iets terugdoen", n: "Jeugdacademie", d: "Ooit breekt er iemand door", price: 9, fx: { f: 10 }, end: "Uit je academie kwamen al drie profs. Ze noemen je nog altijd “coach”." },
  { id: "wing", cat: "Iets terugdoen", n: "Vleugel voor het kinderziekenhuis", d: "Je zet er je naam liever niet op", price: 16, fx: { f: 15 }, end: "In het kinderziekenhuis staat een hele vleugel die niemand aan jou linkt. Zo wilde je het." }
];
const costOf = (S, g) => neat((g.price || g.year || 0) * (S.sport === "b" ? 4 : 1));
const worth = S => S.money + Object.values(S.inv).reduce((a, b) => a + b, 0);
function buy(S, id) {
  const g = GOODS.find(x => x.id === id), c = costOf(S, g); if (S.done) return false;
  if (g.year) { if (S.staff[id]) delete S.staff[id]; else if (S.money >= c) S.staff[id] = S.year; else return false; return true; }
  if (g.inv || S.things[id] || S.money < c) return false;
  S.money -= c; S.things[id] = S.year; perk(S, g.fx || {}); note(S, g.cat === "Iets terugdoen" ? "Iets terugdoen" : "Geld", g.n, g.cat === "Iets terugdoen" ? `Je maakt ${eur(S, c)} vrij. ${g.d}.` : `Je betaalt ${eur(S, c)}. ${g.d}.`, g.cat === "Iets terugdoen" ? 24 : 12);
  return true;
}
function invest(S, id, part) { // part van je vrije geld, of -1 om alles terug te halen
  if (S.done) return; if (part < 0) { S.money += S.inv[id] || 0; delete S.inv[id]; return; } const v = S.money * part; if (v < .001) return; S.money -= v; S.inv[id] = (S.inv[id] || 0) + v;
}
function perk(S, fx) { for (const [k, v] of Object.entries(fx)) { if (k === "perf") { if (S.now && S.queue.includes("run")) S.now.perf += v; else S.carry = { ...S.carry, perf: ((S.carry && S.carry.perf) || 0) + v }; } else if (k === "a") S.abil = Math.min(99, S.abil + v); else if (k === "p") S.pot = Math.min(99, S.pot + v); else { const m = { b: "body", r: "room", f: "fans", c: "coach" }[k]; S[m] = clamp(S[m] + v, 0, 100); } } }
function moneyYear(S) { // bij de start van elk seizoen
  const n = S.now;
  for (const g of GOODS) {
    if (g.year && S.staff[g.id]) { const c = costOf(S, g); if (S.money < c) { delete S.staff[g.id]; n.notes.push(`${g.n}: niet meer te betalen`); continue; } S.money -= c; }
    if (g.each && (S.staff[g.id] || S.things[g.id]) && !(g.max && S.age > g.max) && !(g.each.a && S.age > 33)) { const { perf, ...rest } = g.each; if (perf) n.perf += perf; perk(S, rest); }
    if (g.inv && S.inv[g.id]) { const was = S.inv[g.id], up = was * clamp(norm(g.inv[0], g.inv[1]), -.55, 1.1); S.inv[g.id] = was + up; n.notes.push(`${g.n}: ${up < 0 ? "−" : "+"} ${eur(S, Math.abs(up))}`); }
  }
  if (S.things.label) { const v = neat((.15 + S.fame / 70) * (isF(S) ? 1 : 4)); S.money += v; S.earned += v; n.notes.push(`Kledingmerk: + ${eur(S, v)}`); }
  if (S.things.horse && chance(.12)) { const v = .4 * (isF(S) ? 1 : 4); S.money += v; n.notes.push(`Je paard wint een koers: + ${eur(S, v)}`); }
  if (S.things.academy && !S.flags.acad && S.year - S.things.academy >= 5) { S.flags.acad = S.year; note(S, "Iets terugdoen", "De eerste prof uit je academie", "Hij debuteert op zijn zeventiende en draagt jouw oude rugnummer.", 26); n.notes.push("De eerste prof uit je academie debuteert"); }
}

// ---------- na de carrière
function retire(S) {
  const F = isF(S), w = worth(S), first = S.seasons.find(x => !x.loan), home = first ? first.club : S.club, o = [];
  if (w >= (F ? 60 : 500)) o.push({ id: "own", l: F ? `${home} kopen` : `Mede-eigenaar worden van de ${TEAMS[home].nick}`, sub: "Je hebt het geld. En je hebt een plan." });
  if (w >= (F ? 4 : 20) && !S.things.academy) o.push({ id: "school", l: "Een academie openen", sub: "Voor kinderen die op jou lijken" });
  o.push({ id: "coach", l: "Trainer worden", sub: S.flags.trainer ? "Je hebt je diploma al" : "Eerst nog naar de les" }, { id: "tv", l: "Analist op tv", sub: S.flags.tv ? "Ze kennen je er al" : "Meningen heb je genoeg" }, { id: "quiet", l: "Verdwijnen uit de schijnwerpers", sub: "Een tuin, een hond, geen wekker" });
  S.queue = []; S.pend = S.deal = S.market = null; S.home = home;
  S.card = { type: "after", kind: "Na het laatste fluitsignaal", title: "Wat ga je nu doen?", text: `De kleedkamer is leeg en je schoenen hangen aan een haak. ${S.names.agent} vraagt wat je plannen zijn.`, o };
}
function chooseAfter(S, i) {
  const id = S.card.o[i].id; S.after = { own: `Je kocht ${S.home === S.club ? "je club" : `je eerste club, ${S.home}`}. Op de eerste dag verlaagde je de prijs van de jeugdabonnementen.`, school: "Je opende een academie. Op de gevel staat geen naam, alleen: “Blijf oefenen.”", coach: S.flags.trainer ? "Een week later stond je al op het trainingsveld, nu met een fluitje." : "Je haalde je trainersdiploma, op de eerste rij en met veel vragen.", tv: "Vanaf de herfst zit je elke zondag in de studio. Je bent streng, maar je hebt meestal gelijk.", quiet: "Je verdween uit beeld. Soms ziet iemand je op een pleintje, als de zon laag staat." }[id];
  if (id === "own" && !isF(S)) S.after = `Je werd mede-eigenaar van de ${TEAMS[S.home].nick}. Je zit niet in de loge, maar achter de bank.`;
  end(S);
}

// ---------- je verhaal, per club
const count = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
function story(S) {
  const F = isF(S), ch = [], items = [...S.moments.filter(m => !S.log.some(l => m.y === l.y && m.t === l.t)).map(m => ({ ...m, i: (m.at ?? 0) - .5 })), ...S.log.map((m, i) => ({ ...m, i }))].sort((a, b) => a.y - b.y || a.i - b.i);
  for (const r of S.seasons) { const l = ch[ch.length - 1]; if (l && l.club === r.club && l.loan === r.loan) l.seasons.push(r); else ch.push({ club: r.club, loan: r.loan, seasons: [r] }); }
  const live = !S.done && S.club && (!ch.length || ch[ch.length - 1].club !== S.club); if (live) ch.push({ club: S.club, loan: !!S.loan, seasons: [], live: 1, from: S.year });
  const used = new Set();
  ch.forEach((c, i) => {
    const s = c.seasons, nx = ch[i + 1]; c.from = s.length ? s[0].y : c.from; c.to = s.length ? s[s.length - 1].y + 1 : c.from; const end = nx ? (nx.seasons[0] || nx).y ?? nx.from : 9999;
    c.items = items.filter(m => (i === 0 || m.y >= c.from) && m.y < end); const sum = k => s.reduce((a, b) => a + (b[k] || 0), 0);
    c.tr = S.trophies.filter(t => t.y >= c.from && t.y < end); c.aw = S.awards.filter(t => t.y >= c.from && t.y < end);
    c.line = `${s.length} ${s.length === 1 ? "seizoen" : "seizoenen"}, ${F ? (S.pos === "gk" ? `${sum("clean")} keer de nul` : `${count(sum("goals"), "goal")}, ${count(sum("assists"), "assist")}`) : `${sum("pts").toLocaleString("nl-BE")} punten`}, ${c.tr.length} ${c.tr.length === 1 ? "prijs" : "prijzen"}`;
    const big = c.tr.some(t => ["cl", "wc"].includes(t.k) || (!F && t.k === "league")), bad = c.items.some(m => m.bad), back = ch.slice(0, i).some(x => x.club === c.club), up = s.length > 1 ? s[s.length - 1].abil - s[0].abil : 0, age = s.length ? s[s.length - 1].age : S.age;
    const names = [c.live && "Een nieuw begin", back && "De terugkeer", c.loan && "Een jaar op proef", i === 0 && !c.live && "Waar het begon", s.length >= 9 && "Een leven in één shirt", big && "De gouden jaren", !nx && age >= 32 && "De laatste dans", bad && "Ruzie en rook", up >= 6 && "De doorbraak", c.tr.length >= 3 && "De jaren met de bekers", s.length >= 5 && "Een tweede thuis", age >= 31 && "De ervaren kracht", s.length === 1 && "Een korte stop", c.tr.length && "Winnen went niet", up >= 2 && "Beter worden", "Zoeken naar meer", "Een ander shirt", "Het volgende hoofdstuk", "Weer een verhuis", "Tussen twee treinen", "Nog een stad erbij"].filter(Boolean);
    c.title = names.find(n => !used.has(n)) || `Hoofdstuk ${i + 1}`; used.add(c.title);
    const t = S.transfers.find(t => t.to === c.club && t.y === c.from), o = nx && S.transfers.find(t => t.from === c.club && t.y === (nx.from ?? (nx.seasons[0] || {}).y)), a0 = s.length ? s[0].age : S.age;
    c.intro = i === 0 ? `Je was ${a0} toen je hier begon.` : c.loan ? `Je kwam op huurbasis, om eindelijk elke week te spelen.` : t ? `Je kwam op je ${a0}e, ${HOW[t.kind](S, t.fee)}.` : back && ch[i - 1].loan ? "Je kwam terug van je uitleenbeurt." : `Je kwam op je ${a0}e.`;
    c.outro = !nx ? (S.done ? "Hier eindigde het." : "") : nx.loan ? `Je werd een jaar uitgeleend aan ${nx.club}.` : o ? `In ${o.y} vertrok je ${HOW[o.kind](S, o.fee)} naar ${nx.club}.` : `In ${nx.seasons[0] ? nx.seasons[0].y : nx.from} trok je naar ${nx.club}.`;
  });
  return ch;
}
function epilogue(S) { // losse draden uit het verhaal
  const p = [], c = k => [...S.trophies, ...S.awards].some(x => x.k === k), F = isF(S), R = S.names.rival, M = S.names.mentor;
  const g = S.arc.goal; if (g) { const won = g === "top" ? c(F ? "cl" : "league") : g === "best" ? c(F ? "bdo" : "mvp") : new Set(S.seasons.filter(x => !x.loan).map(x => x.club)).size <= 2; const w = { top: F ? "de Champions League winnen" : "een ring winnen", best: "de beste ter wereld worden", home: "trouw blijven aan één club" }[g]; p.push(`Als tiener schreef je op een blaadje: “${w}”. ${won ? "Het blaadje hangt nu ingekaderd in de gang." : "Het blaadje zit nog altijd in je portefeuille. Je hebt er vrede mee."}`); }
  if (S.arc.riv) p.push(S.arc.riv === "vriend" ? `${R}, met wie je als kind elke bal betwistte, stuurt je een foto van jullie twee op je twaalfde. “Zonder jou was ik nooit zo goed geworden.”` : S.arc.riv === "vijand" ? `Van ${R} komt één bericht, zonder aanhef: “Saai zonder jou.” Je leest het drie keer.` : `${R} zit op de tribune bij je laatste wedstrijd. Jullie knikken naar elkaar. Dat is genoeg.`);
  if (S.arc.men) p.push(S.arc.men === "dank" ? `Je laatste shirt geef je aan de familie van ${M}, de eerste trainer die in je geloofde.` : `Je denkt nog vaak aan ${M}, en aan het telefoontje dat je had moeten doen.`);
  const end = GOODS.filter(g => g.end && S.things[g.id]).sort((a, b) => (b.cat === "Iets terugdoen") - (a.cat === "Iets terugdoen") || (b.price || 0) - (a.price || 0)).slice(0, 2); end.forEach(g => p.push(g.end));
  return p;
}
if (typeof module !== "undefined") module.exports = { eur, neat, valueOf, upgrade, startDeal, chooseFee, chooseTerms, sign, ink, moved, note, GOODS, costOf, worth, buy, invest, moneyYear, retire, chooseAfter, story, epilogue };
