/* De simulatie. Alles zit in één toestand S (gewone JSON), zodat een carrière altijd bewaard kan worden.
   next(S) zet de volgende kaart in S.card, choose(S, i) verwerkt een keuze. Het scherm toont alleen S.card. */
if (typeof require !== "undefined" && typeof window === "undefined") Object.assign(globalThis, require("./data.js"), require("./events.js"), require("./world.js")), require("./drama.js"), Object.assign(globalThis, require("./stories.js")), Object.assign(globalThis, require("./deals.js"));

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const logi = x => 1 / (1 + Math.exp(-x));
let S_ = null; // de toestand waarvoor we dobbelen
const rnd = () => { // vast zaad in de toestand: herladen verandert het lot niet
  let t = S_.seed = (S_.seed + 0x6D2B79F5) | 0;
  t = Math.imul(t ^ t >>> 15, 1 | t); t ^= t + Math.imul(t ^ t >>> 7, 61 | t);
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const norm = (m = 0, s = 1) => m + s * Math.sqrt(-2 * Math.log(Math.max(1e-9, rnd()))) * Math.cos(6.28318 * rnd());
const pick = a => a[Math.floor(rnd() * a.length)];
const chance = p => rnd() < p;
const ONCE = ["baby", "captain", "statue", "agent", "legendcall", "kid", "analyst", "owner", "saudi", "record", "docu", "home", "big3", "painkiller", "loadm", "superteam"];

const isF = S => S.sport === "f";
const clubOf = (S, n = S.club) => (isF(S) ? CLUBS : TEAMS)[n] || ROUTES[n];
const strOf = (S, n) => S.world[n].s;
const seasonName = y => `${y}-${String((y + 1) % 100).padStart(2, "0")}`;
const nationOf = S => (isF(S) ? NATIONS : HOOP_NATIONS).find(n => n.id === S.nat);
const fill = (S, t) => t.replace(/\{(\w+)\}/g, (_, k) => k === "club" ? S.club : k === "loan" ? (S.now && S.now.loanTo) : k === "opp" ? S.now.opp : k === "bid" ? S.now.bid : k === "to" ? S.pend.club : S.names[k] || "");

if (typeof window === "undefined") globalThis.clamp = clamp;

// pot en start zijn optioneel: zonder die twee beslist het toeval
function create({ sport, name, num, nat, pos, trait, seed, pot, start }) {
  const S = { v: 1, sport, name, num, nat, pos, trait, seed: seed | 0, year: 2026, age: sport === "f" ? 17 : 18,
    abil: 0, pot: 0, coach: 55, room: 50, fans: 45, body: 88, fame: 5, money: 0, wage: 0, contract: 3,
    club: null, clubYears: 0, loan: null, lg: null, share: .3, rate: 70, lastWin: 41, caps: 0, nt: { apps: 0, goals: 0, assists: 0 },
    flags: {}, used: {}, names: {}, world: {}, seasons: [], trophies: [], awards: [], moments: [], queue: [], card: null, now: null };
  S_ = S;
  for (let i = 0; i < 8; i++) rnd();
  if (isF(S)) { S.abil = norm(61, 2); S.pot = clamp(74 + 17 * Math.pow(rnd(), 1.5) + norm(0, 1.5), 72, 95); }
  else { S.pot = clamp(73 + 20 * Math.pow(rnd(), 1.5) + norm(0, 1.5), 72, 96); S.abil = norm(65, 2) + (S.pot - 80) * .25; }
  if (pot) { S.pot = pot; S.abil = Math.min(S.abil, pot - 2); }
  if (start) { S.abil = start; S.pot = Math.max(S.pot, pot ? start : start + 3); }
  S.own = !!(pot || start);
  if (trait === "werker") { S.body = 95; }
  if (trait === "flair") S.fans = 55;
  if (trait === "leider") S.room = 62;
  const T = isF(S) ? CLUBS : TEAMS;
  for (const n in T) S.world[n] = { s: T[n].s, base: T[n].s, rank: 0 };
  if (isF(S)) for (const lg in LEAGUES) Object.values(CLUBS).filter(c => c.lg === lg).sort((a, b) => b.s - a.s).forEach((c, i) => S.world[c.n].rank = i + 1);
  for (const k in NAMES) S.names[k] = pick(NAMES[k]);
  upgrade(S); worldStart(S);
  S.card = isF(S) ? academyCard(S) : routeCard(S);
  return S;
}
function academyCard(S) {
  if (S.abil >= 67) { // wie zelf een hoog startniveau koos, krijgt clubs op dat niveau
    const got = []; for (const [i, d] of [9, 4, -2].entries()) { const near = Object.values(CLUBS).filter(c => LEAGUES[c.lg].cl && !got.includes(c.n)).map(c => [c.n, Math.abs(c.s - S.abil - d) - (c.lg === nationOf(S).home ? 2 : 0) + rnd() * 2]).sort((a, b) => a[1] - b[1]); got[i] = near[0][0]; }
    return { type: "start", kind: "Eerste contract", title: "Heel Europa kijkt mee", text: `Je bent zeventien en je speelt al als een prof. ${S.names.agent} heeft de telefoon op stil gezet en drie voorstellen overgehouden.`,
      o: got.map((n, i) => ({ club: n, l: n, sub: `${LEAGUES[CLUBS[n].lg].n}. ${["De lat ligt hoog, je begint achteraan in de rij.", "Je krijgt kansen, maar moet ze pakken.", "Je speelt meteen."][i]}` })) };
  }
  const home = Object.values(CLUBS).filter(c => c.lg === nationOf(S).home).sort((a, b) => b.s - a.s);
  const third = Math.ceil(home.length / 3), top = pick(home.slice(0, Math.min(3, third + 1))), mid = pick(home.slice(third + 1, third * 2 + 1)), low = pick(home.slice(third * 2 + 1).length ? home.slice(third * 2 + 1) : home.slice(-1));
  const names = [...new Set([top, mid, low].map(c => c.n))];
  return { type: "start", kind: "Eerste contract", title: "Drie clubs willen je", text: `Je bent zeventien en de scouts kennen je naam. ${S.names.agent} heeft voorstellen op tafel gelegd.`,
    o: names.map((n, i) => ({ club: n, l: n, sub: ["Veel prijzen, veel concurrentie. Spelen wordt moeilijk.", "Een goede jeugdwerking en een coach die durft.", "Kleiner, maar je speelt sneller bij de grote jongens."][i] || "" })) };
}
function routeCard(S) {
  return { type: "start", kind: "Voor de NBA", title: "Waar speel je je laatste jaar?", text: "Over een jaar is de NBA-draft. Elke ploeg wil weten of je er klaar voor bent.",
    o: [{ club: "Duke", l: "Duke", sub: "Elke match op tv. Je draftpositie kan alle kanten op." }, { club: "Kentucky", l: "Kentucky", sub: "Een ploeg vol talent. Je leert delen." },
      { club: "Gonzaga", l: "Gonzaga", sub: "Rust, structuur en veel speeltijd." }, { club: "Real Madrid Baloncesto", l: "Real Madrid", sub: "Tegen volwassen mannen in de EuroLeague. Hard, maar leerrijk." }] };
}

// ---------- gevolgen
const LABEL = { c: "Coach", r: "Groep", f: "Fans", b: "Fysiek" };
function apply(S, fx) {
  const d = [], n = S.now;
  if (fx.deal) sign(S, S.pend); // eerst verhuizen, dan pas de gevolgen bij de nieuwe club
  if (fx.nodeal) { S.contract = Math.max(1, S.contract); d.push(["De transfer gaat niet door", -1, 1]); }
  if (fx.move) moveNow(S, d);
  if (fx.raise) { const v = Math.round(S.wage * fx.raise * 100) / 100; S.wage = isF(S) ? v : Math.min(v, 75); d.push([`Loon ${fx.raise > 1 ? "+" : "−"}${Math.round(Math.abs(fx.raise - 1) * 100)}%`, fx.raise > 1 ? 1 : -1, 1]); }
  if (fx.con) { S.contract = fx.con; d.push([`Contract tot ${S.year + fx.con}`, fx.con > 1 ? 1 : -1, 1]); }
  if (fx.gone) { S.flags.gone = S.year; d.push(["Je moet weg in de zomer", -1, 1]); }
  if (fx.leave) { S.flags[isF(S) ? "wantout" : "trade"] = S.year; delete S.flags.loyal; d.push(["Op zoek naar een nieuwe ploeg", -1, 1]); }
  if (fx.club) { const w = S.world[S.club]; w.s = clamp(w.s + fx.club, 60, 94); w.base = clamp(w.base + fx.club * .7, 60, 94); S.share = share(S); d.push([`${S.club} wordt ${fx.club > 0 ? "sterker" : "zwakker"}`, fx.club, 1]); }
  if (fx.loss) { const v = S.money * fx.loss; S.money -= v; if (v >= .01) d.push(["Geld", -v]); }
  if (fx.natban) { S.flags.natban = S.year + fx.natban - 1; d.push([`${fx.natban} jaar geen nationale ploeg`, -1, 1]); }
  if (fx.unflag) delete S.flags[fx.unflag];
  if (fx.newagent) S.names.agent = pick(NAMES.agent.filter(x => x !== S.names.agent));
  if (fx.noclause) S.clause = 0;
  if (fx.arc) S.arc[fx.arc[0]] = fx.arc[1];
  if (fx.quit) S.flags.quit = S.year;
  if (fx.susp) { n.out = clamp(n.out + fx.susp, 0, .95); n.susp = true; d.push([fx.susp > .85 ? "Het hele seizoen aan de kant" : `${Math.max(2, Math.round(fx.susp * 42))} weken niet spelen`, -1, 1]); }
  const meter = (k, prop) => { if (!fx[k]) return; let v = fx[k]; if (k === "r" && S.trait === "leider" && v > 0) v *= 1.25; if (k === "f" && S.trait === "flair" && v > 0) v *= 1.25;
    v = Math.round(v); S[prop] = clamp(S[prop] + v, 0, 100); d.push([LABEL[k], v]); };
  meter("c", "coach"); meter("r", "room"); meter("f", "fans"); meter("b", "body");
  if (fx.a) { S.abil += fx.a; d.push(["Niveau", fx.a]); }
  if (fx.p) { S.pot = clamp(S.pot + fx.p, 60, 99); d.push(["Groeikansen", fx.p]); }
  if (fx.w) { const v = Math.round(S.wage * fx.w * 100) / 100; S.money = Math.max(0, S.money + v); if (v > 0) S.earned += v; if (Math.abs(v) >= .01) d.push(["Geld", v]); }
  if (fx.perf) { n.perf += fx.perf; d.push(["Vorm", fx.perf]); }
  if (fx.team) { n.team += fx.team; d.push(["Ploeg", fx.team]); }
  if (fx.team2) S.flags.draftpick = fx.team2;
  if (fx.fame) S.fame = clamp(S.fame + fx.fame, 0, 100);
  if (fx.f > 9) S.fame = clamp(S.fame + 1.5, 0, 100);
  if (fx.out) { n.out = clamp(n.out + fx.out, 0, .95); d.push(["Seizoen gemist", -fx.out]); }
  if (fx.goal) n.xg += fx.goal;
  if (fx.assist) n.xa += fx.assist;
  if (fx.flag) S.flags[fx.flag] = S.year;
  if (fx.trophy) trophy(S, fx.trophy, "small");
  if (fx.loan) { S.loan = S.club; S.keep = { coach: S.coach, room: S.room, fans: S.fans, years: S.clubYears }; join(S, n.loanTo); n.club = S.club; n.euro = euroOf(S); }
  return d;
}
function join(S, n) {
  S.club = n; S.clubYears = 0; S.lg = isF(S) ? CLUBS[n].lg : null;
  S.coach = 58; S.room = S.trait === "leider" ? 58 : 50; S.fans = clamp(45 + S.fame * .2, 0, 75);
  S.names.coach = pick(NAMES.coach.filter(x => x !== S.names.coach)); S.names.mate = pick(NAMES.mate.filter(x => x !== S.names.mate));
  for (const f in S.flags) if (f.startsWith("c_") || ["mentor", "friend", "cap", "loyal", "newcoach", "gone", "wantout", "trade"].includes(f)) delete S.flags[f]; // wat bij een club hoort, blijft daar
  if (S.now) S.now.moved = true;
  S.rate = strOf(S, n); S.share = share(S);
}
// meteen van club veranderen, midden in het seizoen of op de laatste transferdag
function moveNow(S, d) {
  const n = S.now, from = S.club, F = isF(S), sum = !!S.pend, fee = F && S.contract > 0 ? Math.min(S.clause || 230, neat(valueOf(S) * (.95 + rnd() * .5))) : 0;
  if (F) { S.wage = Math.max(S.wage, wageF(S, CLUBS[n.bid].lg)); S.contract = S.age > 31 ? 2 : 4; }
  S.contract = Math.max(1, S.contract); join(S, n.bid); d.push([`Transfer naar ${n.bid}`, 1, 1]);
  S.clause = S.bonus = 0; S.popt = false; if (fee) d.push([`Transfersom ${eur(S, fee)}`, 1, 1]); moved(S, from, fee, F ? (fee ? "som" : "vrij") : "trade");
  if (sum) { S.justMoved = true; return; }
  n.club = S.club; if (F) n.euro = euroOf(S); n.notes.push(`Tijdens het seizoen van ${from} naar ${S.club}`);
}
// clubs die in het verhaal passen: up = sterker, rival = directe concurrent, down = kleiner, home = je eigen land
function bids(S, kind) {
  const F = isF(S), me = S.world[S.club], s = me.s, T = F ? CLUBS : TEAMS, my = T[S.club];
  let l = Object.keys(T).filter(n => n !== S.club && !(S.pend && S.pend.club === n)).map(n => [n, S.world[n].s, T[n]]);
  if (F) l = l.filter(x => S.abil >= x[1] - 7 && LEAGUES[x[2].lg].cl);
  if (kind === "up") l = l.filter(x => x[1] > s + (F ? 1.5 : 3)).sort((a, b) => b[1] - a[1]).slice(0, F ? 12 : 8);
  else if (kind === "rival") l = l.filter(x => (F ? x[2].lg === S.lg : x[2].conf === my.conf) && x[1] > s - 5).sort((a, b) => Math.abs(a[1] - s) - Math.abs(b[1] - s)).slice(0, 3);
  else if (kind === "down") l = l.filter(x => x[1] < s - 2 && x[1] > s - 11);
  else if (kind === "home") l = S.lg === nationOf(S).home ? [] : Object.values(CLUBS).filter(c => c.lg === nationOf(S).home && S.abil >= S.world[c.n].s - 7).sort((a, b) => S.world[b.n].s - S.world[a.n].s).slice(0, 5).map(c => [c.n]);
  return l.map(x => x[0]);
}
const share = S => {
  const s = S.world[S.club].s;
  if (isF(S)) return clamp(.55 + (S.abil - (s - 5)) * .055 + (S.coach - 50) * .007, .06, .95);
  return clamp(.62 + (S.abil - (75 + (s - 77) * .25)) * .034 + (S.coach - 50) * .005, .12, .98);
};
const trophy = (S, n, k) => { S.now.trophies.push(n); S.trophies.push({ n, k, y: S.year, c: k === "nat" ? nationOf(S).n : S.club }); };
const award = (S, n, k) => { S.now.awards.push(n); S.awards.push({ n, k, y: S.year }); };

// ---------- seizoen
const euroOf = S => { const L = LEAGUES[S.lg], r = S.world[S.club].rank; return L.cont ? (r <= 4 ? "cont" : null) : r <= L.cl ? "cl" : r <= L.cl + L.el ? "el" : r <= L.cl + L.el + L.ec ? "ecl" : null; };
function startSeason(S) {
  S.now = { club: S.club, perf: 0, team: 0, out: 0, xg: 0, xa: 0, trophies: [], awards: [], notes: [], ...S.carry, moved: S.justMoved || false, newCoach: false, euro: null, opp: "" };
  S.justMoved = false; S.carry = null;
  if (S.flags.draftpick && !isF(S)) { S.now.team += S.flags.draftpick; delete S.flags.draftpick; }
  if (!S.now.moved && (S.flags.newcoach || S.coach < 18 || chance(.17))) {
    delete S.flags.newcoach; S.now.newCoach = true; S.names.coach = pick(NAMES.coach.filter(x => x !== S.names.coach)); S.coach = 52;
  }
  moneyYear(S); S.share = share(S);
  S.now.a0 = S.abil;
  if (isF(S)) {
    S.now.euro = euroOf(S);
    if (S.share < .42 && S.age <= 22 && !S.loan) {
      const c = Object.values(CLUBS).filter(c => c.n !== S.club && LEAGUES[c.lg].cl && S.world[c.n].s <= S.abil + 5 && S.world[c.n].s >= S.abil - 3);
      const low = Object.values(CLUBS).filter(c => c.n !== S.club && LEAGUES[c.lg].cl).sort((a, b) => S.world[a.n].s - S.world[b.n].s).slice(0, 8);
      S.now.loanTo = pick(c.length ? c : low).n;
    }
    S.queue = ["pre", "mid", "winter", "moment", "run", "title", "cup", "euro", "nation", "close", "dev", "summer"];
  } else S.queue = ["pre", "mid", "winter", "moment", "run", "po", "nation", "close", "dev", "summer"];
}
const shuffled = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }; // de plaats van een knop verklapt niets
function eventCard(S, w) {
  const ok = EVENTS.filter(e => e.w === w && (!e.s || e.s === S.sport) && (!e.need || (S.flags[e.need] && S.flags[e.need] < S.year + (e.soon ? 1 : 0))) && (!e.if || e.if(S))
    && !(S.used[e.id] && (e.once || ONCE.includes(e.id) || S.year - S.used[e.id] < (e.big ? 6 : 4)))
    && !(e.sour && !e.need && S.sour && S.year - S.sour < 5) && !((e.own || e.bid) && S.loan) && !(e.stay && (S.contract <= 0 || S.nostay)) && !(e.bid && (S.now.moved && w !== "sign" || !bids(S, e.bid).length)));
  if (!ok.length || (ok.every(e => S.used[e.id]) && chance(.6))) return; // liever niets dan steeds hetzelfde
  const forced = ok.find(e => e.need || e.id === "newcoach" || (e.id === "loan" && !S.used.loan));
  let e = forced;
  if (!e) { const w8 = ok.map(e => (S.used[e.id] ? .25 : 1) * (e.u || 1) * (e.sour ? .5 : 1) * (e.big ? 1.3 : 1) * (e.if ? 1.5 : 1)); let r = rnd() * w8.reduce((a, b) => a + b, 0); e = ok.find((_, i) => (r -= w8[i]) <= 0) || ok[0]; }
  S.used[e.id] = S.year;
  if (e.need) delete S.flags[e.need];
  if (e.sour) S.sour = S.year;
  if (e.bid) S.now.bid = pick(bids(S, e.bid));
  S.card = { type: "event", id: e.id, big: !!e.big, kind: e.k, title: fill(S, e.t), text: fill(S, e.x), o: shuffled(e.o.map((o, i) => ({ l: fill(S, o.l), i }))) };
}
function chooseEvent(S, i) {
  const e = EVENTS.find(e => e.id === S.card.id), o = e.o[S.card.o[i].i];
  let p = o.p === undefined ? 1 : typeof o.p === "function" ? o.p(S) : o.p;
  if (o.t && o.t === S.trait) p += .2;
  const good = o.p === undefined || chance(clamp(p, .05, .95)), [text, fx] = good ? o.a : o.b;
  const kind = S.card.kind, title = S.card.title, t = fill(S, text), club = S.club, chose = fill(S, o.l);
  const deltas = apply(S, fx);
  if (S.pend) { S.carry = { perf: fx.perf || 0, team: fx.team || 0, out: (fx.out || 0) + (fx.susp || 0) }; S.pend = null; }
  const big = Math.abs(fx.f || 0) + Math.abs(fx.r || 0) + Math.abs(fx.c || 0) + Math.abs((fx.a || 0) * 10) + ((fx.out || 0) + (fx.susp || 0)) * 50 + (fx.move || fx.gone || fx.nodeal || fx.natban || fx.quit ? 25 : 0) + (fx.loss || 0) * 40 + Math.abs(fx.club || 0) * 5;
  if ((big >= 20 && !S.moments.some(m => m.t === title)) || ["baby", "statue"].includes(e.id)) S.moments.push({ at: S.log.length, y: S.year, c: club, t: title, x: t, w: big });
  S.log.push({ y: S.year, c: club, k: kind, t: title, s: S.card.text, q: chose, x: t, w: Math.min(big, 75) + (kind === "Je verhaal" ? 16 : 0), bad: !!(fx.gone || fx.susp > .1 || fx.c < -15 || fx.r < -15) });
  S.card = { type: "outcome", kind, title, text: t, chose, good: o.p === undefined ? null : good, deltas };
}
function decider(S, stake, step, p, extra) {
  const base = isF(S) ? (S.pos === "gk" ? "gk" : S.pos === "df" ? "df" : "att") : "b", g = step === "title" ? "t_" + base : base, set = FINALS[g]; // een titelmatch is geen bekermatch: geen verlenging of strafschoppen
  let seen = S.fin[g] || []; if (seen.length >= set.length) seen = seen.slice(-1); const k = pick(set.map((_, i) => i).filter(i => !seen.includes(i))); S.fin[g] = [...seen, k];
  const c = { type: "decider", g, k, step, p: clamp(p, .15, .82), kind: stake, title: S.now.opp ? `${extra && extra.nat ? nationOf(S).n : isF(S) ? S.club : clubOf(S).nick} – ${S.now.opp}` : stake, text: fill(S, set[k].x), o: shuffled(set[k].o.map((o, i) => ({ l: fill(S, o.l), i }))), extra };
  S.card = c; if (!chance(.6)) return;
  const noCup = step === "title" || (step === "po" && S.now.round < 3); let pk; do pk = Math.floor(rnd() * PRELUDES.length); while (pk === S.lastPre || PRELUDES[pk].ko && noCup || PRELUDES[pk].s && PRELUDES[pk].s !== S.sport); S.lastPre = pk; const P = PRELUDES[pk];
  S.card = { type: "prelude", pk, kind: stake, title: word(c, fill(S, P.t)), text: word(c, fill(S, P.x)), o: shuffled(P.o.map((o, i) => ({ l: word(c, fill(S, o.l)), i }))), dec: c };
}
const word = (c, t) => c.step === "title" ? t.replace(/finale/g, "titelmatch") : c.kind.includes("wedstrijd 7") ? t.replace(/finale/g, "beslissende wedstrijd") : t;
function choosePrelude(S, i) { // wat je vooraf doet, telt mee in de wedstrijd
  const c = S.card.dec, o = PRELUDES[S.card.pk].o[S.card.o[i].i], good = o.p === undefined || chance(o.p + (o.t === S.trait ? .2 : 0)), [text, d] = good ? o.a : o.b;
  c.p = clamp(c.p + d, .12, .88); c.lead = word(c, fill(S, text)); S.card = c;
}
function chooseDecider(S, i) {
  const c = S.card, o = FINALS[c.g][c.k].o[c.o[i].i], win = chance(clamp(c.p + o.d(S), .1, .9));
  if (win) { if (o.g) S.now.xg += 1; if (o.as) S.now.xa += 1; }
  const deltas = apply(S, win ? { f: 9, r: 5, c: 4, fame: 4 } : { f: -3 });
  const text = fill(S, win ? o.w : o.v);
  S.moments.push({ at: S.log.length, y: S.year, c: c.extra && c.extra.nat ? nationOf(S).n : S.club, t: `${c.kind}: ${win ? "gewonnen" : "verloren"}`, k: S.now.opp ? `Tegen ${S.now.opp}` : "Finale", s: c.text, q: fill(S, o.l), x: text, w: (win ? 36 : 26) + ({ euro: 26, nation: 34, po: c.kind.includes("Finals") ? 30 : 4, title: 18 }[c.step] || 0) });
  S.now.dec = { step: c.step, win };
  S.card = { type: "outcome", kind: c.kind, title: win ? "Gewonnen" : "Verloren", text, chose: fill(S, o.l), good: win, deltas, big: true };
  STEPS[c.step](S, win, c.extra);
}

const oppName = (S, lg, s) => { // een tegenstander van ongeveer die sterkte
  const c = Object.values(CLUBS).filter(c => c.n !== S.club && (lg ? c.lg === lg : LEAGUES[c.lg].cl));
  c.sort((a, b) => Math.abs(S.world[a.n].s - s) - Math.abs(S.world[b.n].s - s)); return pick(c.slice(0, 6)).n;
};
const INJ = ["Enkelblessure", "Hamstringblessure", "Kuitblessure", "Rugklachten", "Liesblessure", "Kneeblessure"];
function run(S) {
  const n = S.now;
  if (chance(.12 + (100 - S.body) * .004 + Math.max(0, S.age - 30) * .015)) {
    const sev = chance(.12) ? .35 + rnd() * .4 : .05 + rnd() * .15; n.out = clamp(n.out + sev, 0, .95); n.notes.push(`${pick(INJ)}, ${Math.max(2, Math.round(sev * 42))} weken out`);
    if (sev > .35) { S.abil -= 1; S.body = clamp(S.body - 8, 0, 100); }
  }
  S.share = share(S);
  n.play = S.share * (1 - n.out);
  isF(S) ? runF(S) : runB(S);
}
const RATE = (typeof window === "undefined" ? globalThis : {}).RATE = { st: [1, .22], wg: [.66, .42], mf: [.3, .42], df: [.09, .1], gk: [0, .008] };
function runF(S) {
  const n = S.now, L = LEAGUES[S.lg], W = S.world;
  const base = W[S.club].s;
  S.rate = base + (S.abil - base) * .17 * n.play * 1.4 + (S.room - 50) * .025 + n.team;
  // eindstand in elke competitie, met naamloze ploegen onderin
  for (const lg in LEAGUES) {
    const l = LEAGUES[lg], list = Object.values(CLUBS).filter(c => c.lg === lg).map(c => [c.n, (c.n === S.club ? S.rate : W[c.n].s) + norm(0, 2.6)]);
    for (let i = list.length; i < l.size; i++) list.push([null, l.low - 2 + norm(0, 3)]);
    list.sort((a, b) => b[1] - a[1]);
    if (lg === S.lg) { const i = list.findIndex(x => x[0] === S.club), safe = l.size - 3; if (i > safe) { const [x] = list.splice(i, 1); x[1] = list[safe][1]; list.splice(safe, 0, x); } } // jouw ploeg degradeert nooit
    (n.tables ??= {})[lg] = standings(S, l, list);
    list.forEach(([c], i) => { if (c) W[c].rank = i + 1; });
    if (lg === S.lg) { const me = list.findIndex(x => x[0] === S.club); n.rank = me + 1;
      n.margin = me === 0 ? list[0][1] - list[1][1] : list[0][1] - list[me][1]; n.second = me === 0 ? list[1][0] : list[0][0]; n.secondB = list[1][0]; }
  }
  // beker
  let cup = 1; const pc = opp => logi((S.rate - opp) / 5.5);
  while (cup < 5 && chance(pc(L.low + [-8, -4, 1, 4, 7][cup - 1] + norm(0, 2)))) cup++;
  n.cup = cup; n.cupText = ["", "vroeg uitgeschakeld", "achtste finale", "kwartfinale", "halve finale", "finale"][cup];
  // Europa
  if (n.euro) {
    const E = { cl: [79, 83, 86, 88], el: [72, 75, 78, 80], ecl: [66, 69, 72, 75] }[n.euro] || [0, 1, 2, 3].map(i => L.contStr - 7 + i * 2.5);
    let r = 0; while (r < 4 && chance(logi((S.rate - E[r]) / 5.5))) r++;
    n.er = r; n.euroStr = E[3]; n.euroName = { cl: "Champions League", el: "Europa League", ecl: "Conference League" }[n.euro] || L.cont;
    n.euroText = ["groepsfase", "achtste finale", "kwartfinale", "halve finale", "finale"][r];
  }
  // cijfers
  const games = (Math.min(L.size, 20) - 1) * 2 + cup + (n.euro ? 7 + n.er * 2 : 0);
  n.apps = Math.max(1, Math.round(games * clamp(n.play * 1.08, 0, .97)));
  const lvl = S.abil + (79 - L.low) * .35 + (S.rate - base) * .3;
  const form = clamp(norm(1, .13) + n.perf, .6, 1.5) * (S.trait === "flair" ? 1.05 : 1), q = .128 * Math.exp((lvl - 60) / 18.5) * (.62 + .5 * n.play), [g, a] = RATE[S.pos];
  n.goals = Math.round(n.apps * Math.min(q * g * form, 1.15)); n.assists = Math.round(n.apps * Math.min(q * a * form, .55));
  if (S.pos === "gk") { n.clean = Math.round(n.apps * clamp(.27 + (S.rate - L.low - 7) * .012 + (S.abil - 78) * .006 + n.perf * .4, .1, .62)); }
  n.form = form; n.mark = clamp(6.1 + (S.abil - (L.low + 1)) * .055 + (form - 1) * 2.4, 5, 9.2);
}
function runB(S) {
  const n = S.now, W = S.world, base = W[S.club].s;
  S.rate = base + Math.max(-3, (S.abil - 78) * .36) * n.play + (S.room - 50) * .035 + n.team;
  const all = Object.keys(TEAMS).map(t => [t, Math.round(clamp(41 + ((t === S.club ? S.rate : W[t].s) - 79.5) * 2.1 + norm(0, 4), 12, 71))]);
  for (const cf of ["E", "W"]) all.filter(([t]) => TEAMS[t].conf === cf).sort((a, b) => b[1] - a[1]).forEach(([t, w], i) => { W[t].rank = i + 1; W[t].w = w; });
  n.wins = W[S.club].w; n.seed = n.rank = W[S.club].rank; S.lastWin = n.wins;
  n.apps = Math.max(1, Math.round(82 * (1 - n.out) * (.9 + rnd() * .1)));
  n.min = 10 + 27 * clamp(S.share, 0, 1) - Math.max(0, S.age - 34) * 1;
  const form = clamp(norm(1, .07) + n.perf * .7, .75, 1.3), x = S.abil - 60, P = S.pos;
  const p36 = (7.5 + x * .45 + Math.max(0, S.abil - 80) * .32) * { pg: .97, sg: 1.06, sf: 1.03, pf: .98, c: .93 }[P] * (S.trait === "flair" ? 1.05 : 1);
  n.ppg = p36 * n.min / 36 * form; n.rpg = { pg: 4.4, sg: 4.4, sf: 6.6, pf: 9.2, c: 12 }[P] * (.7 + x / 85) * n.min / 36 * norm(1, .06);
  n.apg = { pg: 8.6, sg: 4.8, sf: 4.6, pf: 3.4, c: 3.2 }[P] * (.5 + x / 55) * n.min / 36 * norm(1, .08);
  n.pts = Math.round(n.ppg * n.apps); n.reb = Math.round(n.rpg * n.apps); n.ast = Math.round(n.apg * n.apps);
  n.form = form; n.round = 0; n.poText = "geen play-offs";
  if (n.seed <= 6 || (n.seed <= 10 && chance([.8, .7, .3, .2][n.seed - 7]))) { n.inPo = true; n.poText = "eerste ronde"; }
}
const PO = ["Eerste ronde", "Conference semifinals", "Conference finals", "NBA Finals"];

const STEPS = {
  winter: S => { if (chance(.7) || EVENTS.some(e => e.w === "winter" && e.need && S.flags[e.need])) eventCard(S, "winter"); },
  pre: S => eventCard(S, "pre"), mid: S => eventCard(S, "mid"), moment: S => eventCard(S, "moment"), run,
  title(S, win) {
    const n = S.now, L = LEAGUES[S.lg];
    if (win === undefined) {
      if (n.rank > 2 || n.margin > 1.3 || n.out > .8 || S.share < .3) { if (n.rank === 1) trophy(S, L.n, "league" + (L.pay >= .7 && L.cl >= 4 ? "" : "2")); return; }
      n.opp = n.second || "de achtervolger"; return decider(S, `Titelwedstrijd ${L.n}`, "title", .5 + (S.rate - (S.world[n.second] ? S.world[n.second].s : L.low)) / 60);
    }
    const o = n.second && S.world[n.second]; n.rank = S.world[S.club].rank = win ? 1 : 2; if (o) o.rank = win ? 2 : 1;
    if (n.tables) { const t = n.tables[S.lg]; t[win ? 0 : 1][0] = S.club; t[win ? 1 : 0][0] = n.second; }
    if (win) trophy(S, L.n, "league" + (L.pay >= .7 && L.cl >= 4 ? "" : "2"));
  },
  cup(S, win) {
    const n = S.now, L = LEAGUES[S.lg];
    if (win === undefined) {
      if (n.cup < 5) return; n.opp = oppName(S, S.lg, L.low + 9);
      const p = logi((S.rate - S.world[n.opp].s) / 6);
      if (n.out > .8 || S.share < .3) { if (chance(p)) { trophy(S, L.cup, "cup"); n.cupText = "gewonnen"; } return; }
      return decider(S, `Finale ${L.cup}`, "cup", p);
    }
    if (win) { trophy(S, L.cup, "cup"); n.cupText = "gewonnen"; }
  },
  euro(S, win) {
    const n = S.now, k = n.euro === "cont" ? "cont" : n.euro;
    if (win === undefined) {
      if (!n.euro || n.er < 4) return;
      n.opp = n.euro === "cont" ? oppName(S, S.lg === "KSA" ? "KSA" : S.lg === "USA" ? "USA" : S.lg === "BRA" ? "ARG" : "BRA", n.euroStr) : oppName(S, null, n.euroStr);
      n.euroOpp = n.opp;
      const p = logi((S.rate - S.world[n.opp].s) / 6);
      if (n.out > .8 || S.share < .3) { if (chance(p)) { trophy(S, n.euroName, k); n.euroText = "gewonnen"; } return; }
      return decider(S, `Finale ${n.euroName}`, "euro", p);
    }
    if (win) { trophy(S, n.euroName, k); n.euroText = "gewonnen"; }
  },
  po(S, win) { // play-offs, ronde per ronde; de Finals en soms een game 7 beslis je zelf
    const n = S.now; if (!n.inPo) return;
    const won = () => { n.round++; if (n.round === 4) { n.poText = "kampioen"; trophy(S, "NBA-titel", "league"); } };
    if (win !== undefined) { if (!win) { n.lost = true; return; } won(); }
    while (n.round < 4 && !n.lost) {
      n.poText = PO[n.round].replace(/^E/, "e");
      const me = TEAMS[S.club].conf, pool = Object.keys(TEAMS).filter(t => t !== S.club && (n.round < 3 ? TEAMS[t].conf === me : TEAMS[t].conf !== me)).sort((a, b) => S.world[b].w - S.world[a].w);
      const o = pick([pool.slice(3, 8), pool.slice(1, 5), pool.slice(0, 3), pool.slice(0, 3)][n.round]);
      n.opp = TEAMS[o].nick; n.oppN = o; const p = logi((S.rate - S.world[o].s - 1.6) / 3.8);
      if (n.out < .7 && S.share > .35 && (n.round === 3 ? chance(clamp(p * 1.4, .3, .9)) : !n.g7 && p > .2 && chance(.3))) {
        if (n.round < 3) n.g7 = true;
        return decider(S, n.round === 3 ? "NBA Finals, wedstrijd 7" : `${PO[n.round]}, wedstrijd 7`, "po", n.round === 3 ? clamp(p, .18, .72) : p);
      }
      if (chance(n.round === 3 ? p * .8 : p)) won(); else n.lost = true;
    }
  },
  nation(S, win, extra) {
    const n = S.now, N = nationOf(S), y = S.year + 1, F = isF(S);
    const level = F ? N.s - 6 : N.s - 7, banned = S.flags.natban >= S.year, called = S.abil >= level && n.out < .6 && !banned;
    if (win !== undefined) { if (win) { trophy(S, extra.name, extra.k); n.natText = `${extra.name}: gewonnen`; } else n.natText = `${extra.name}: zilver`; return; }
    if (F && called) { const c = 5 + Math.floor(rnd() * 5), q = .12 * Math.exp((S.abil - 60) / 19); n.caps = c; n.ng = 0; for (let i = 0; i < c; i++) { if (chance(q * RATE[S.pos][0])) n.ng++; if (chance(q * RATE[S.pos][1])) S.nt.assists++; }
      if (!S.caps) { n.notes.push(`Eerste interland voor ${N.n}`); S.moments.push({ at: S.log.length, y: S.year, c: N.n, t: "Debuut voor je land", x: `Je speelt je eerste interland voor ${N.n}.`, w: 45 }); }
      S.caps += c; S.nt.apps += c; S.nt.goals += n.ng; }
    let name = null, k = null;
    if (F) { if (y >= 2030 && (y - 2030) % 4 === 0) { name = "WK"; k = "wc"; } else if ((y - N.c) % 4 === 0 && y >= N.c) { name = N.cont; k = "natc"; } }
    else if (y % 4 === 0) { name = "Olympische Spelen"; k = "oly"; } else if (y % 4 === 3) { name = "WK basketbal"; k = "wcb"; }
    if (!name) return;
    if (!called) { n.natText = S.abil >= level ? `${name} ${banned ? "gemist na de breuk met de bond" : n.susp ? "gemist door je schorsing" : "gemist door blessure"}` : null; return; }
    const cont = F && k === "natc", weak = ["Afrika Cup", "Azië Cup", "Gold Cup"].includes(N.cont), me = N.s + (S.abil - 82) * (F ? .15 : .4);
    const opp = F ? (cont ? (weak ? [68, 74, 78, 81] : [74, 81, 85, 88]) : [74, 81, 86, 89]) : [74, 82, 86, 90];
    let r = 0; while (r < 4 && chance(logi((me - opp[r] + 1) / (F ? 5.5 : 4.5)))) r++;
    if (r < 4) { n.natText = `${name}: ${["groepsfase", "achtste finale", "kwartfinale", "halve finale"][r]}`; return; }
    n.opp = pick((F ? NATIONS : HOOP_NATIONS).filter(x => x.id !== N.id && x.s >= (cont && weak ? 75 : 84) && (!cont || x.cont === N.cont)).map(x => x.n).concat(cont && weak ? ["Mexico", "Egypte"].slice(N.cont === "Gold Cup" ? 0 : 1, N.cont === "Gold Cup" ? 1 : N.cont === "Azië Cup" ? 1 : 2) : [])) || "Zuid-Korea";
    decider(S, `Finale ${name}`, "nation", logi((me - opp[3] + 1.5) / 5.5), { nat: 1, name, k });
  },
  close(S) {
    const n = S.now;
    n.xg = Math.min(n.xg, 5);
    if (isF(S)) { n.goals += n.xg; n.assists += n.xa; awardsF(S); } else awardsB(S);
    worldClose(S);
    n.wage = S.wage; const prize = (S.bonus || 0) * (n.trophies.length + n.awards.length); S.money += S.wage + prize; S.earned += S.wage + prize; if (prize) n.notes.push(`Bonussen uit je contract: ${eur(S, prize)}`);
    const rec = { y: S.year, age: S.age, club: S.club, loan: !!S.loan, rank: n.rank, apps: n.apps, abil: Math.round(S.abil), tr: n.trophies, aw: n.awards };
    if (isF(S)) Object.assign(rec, { goals: n.goals, assists: n.assists, clean: n.clean || 0, lg: S.lg }); else Object.assign(rec, { pts: n.pts, reb: n.reb, ast: n.ast, ppg: +n.ppg.toFixed(1), rpg: +n.rpg.toFixed(1), apg: +n.apg.toFixed(1), wins: n.wins, po: n.poText });
  S.seasons.push(rec);
    S.fame = clamp(S.fame * .88 + Math.max(0, S.abil - 66) * .42 * (.4 + n.play) + n.trophies.length * 2 + n.awards.length * 2.5, 0, 100);
    S.card = { type: "season", kind: `Seizoen ${seasonName(S.year)}`, title: rec.h = headline(S), rec, notes: n.notes, cup: n.cupText, cupName: isF(S) ? LEAGUES[S.lg].cup : null, euro: n.euro ? [n.euroName, n.euroText] : null, nat: n.natText, caps: n.caps, ng: n.ng, bdo: n.bdo, mark: n.mark ? +n.mark.toFixed(1) : null };
  },
  dev(S) {
    const n = S.now, F = isF(S), played = n.play, before = S.abil, a = S.age;
    const work = S.trait === "werker" ? 1.12 : 1, peak = F ? (S.pos === "gk" ? 33 : 30) : 31;
    if (a < 29) { const k = a <= 19 ? .25 : a <= 22 ? .235 : a <= 25 ? .2 : .13; S.abil += Math.max(0, S.pot - S.abil) * k * (.5 + .75 * played) * work * clamp(norm(1, .22), .4, 1.6); }
    if (a >= 24 && S.abil < S.pot - 6) S.pot -= .4;
    if (a > peak) S.abil -= (.5 + (a - peak) * .33) * (S.flags.fit ? .7 : 1) * (S.trait === "werker" ? .85 : 1) * (1.25 - S.body / 260) * clamp(norm(1, .3), .3, 1.8);
    S.abil = clamp(S.abil, 50, 99);
    S.body = clamp(S.body + 7 - Math.max(0, a - 27) * 1.1 - played * 4, 15, 100);
    S.coach += (55 - S.coach) * .15 + ((n.mark || 6.8) - 6.8) * 3; S.room += (54 - S.room) * .15 + n.trophies.length * 2; S.fans += (52 - S.fans) * .12 + n.trophies.length * 3 + n.awards.length;
    for (const k of ["coach", "room", "fans"]) S[k] = clamp(Math.round(S[k]), 0, 100);
    S.grow = S.abil - before; S.age++; S.year++; S.contract--; S.clubYears++;
    const T = F ? CLUBS : TEAMS;
    for (const c in T) { const w = S.world[c]; w.s = clamp(w.s + norm(0, F ? 1.1 : 2.8) + (F ? (w.base - w.s) * .12 : (79.5 - w.s) * .14), F ? 60 : 65, F ? 94 : 92); }
    worldSummer(S, S.year);
    if (S.loan) { const home = S.loan, k = S.keep; S.loan = null; S.club = home; S.lg = CLUBS[home].lg; S.coach = clamp(k.coach + Math.round(played * 20) - 4, 0, 100); S.room = k.room; S.fans = k.fans; S.clubYears = k.years + 1; S.back = true; }
    S.share = share(S);
  },
  summer(S) { summer(S); }
};

// ---------- prijzen
function awardsF(S) {
  const n = S.now, L = LEAGUES[S.lg], big = L.cl >= 4, lgGoals = n.goals * .72, contr = n.goals + n.assists * .65, C = c => n.trophies.includes(c);
  if (["st", "wg", "mf"].includes(S.pos) && lgGoals > norm(L.top, 3.5)) award(S, `Topscorer ${L.n}`, big ? "top" : "top2");
  const value = { st: contr * .62, wg: contr * .74, mf: contr * 1.05, df: 13 + (n.goals + n.assists) * .5, gk: 12 + n.clean * .35 }[S.pos] * clamp(n.play * 1.3, .2, 1);
  const lead = (S.abil - L.low) * 1.05 + value * .55 + (n.rank === 1 ? 6 : n.rank <= 3 ? 2 : 0) + (S.fans - 50) * .05;
  if (n.play > .5 && lead > norm(33, 3.5)) award(S, S.lg === "BEL" ? "Gouden Schoen" : `Speler van het jaar ${L.n}`, big ? "poty" : "poty2");
  if (L.cl) {
    let sc = (S.abil - 80) * 2 + value * .8 + (C("Champions League") ? 9 : 0) + (C(L.n) ? 4 : 0) + (C("WK") ? 11 : 0) + (C("EK") || C("Copa América") ? 7 : 0) + (S.fans - 50) * .06 + (big ? 0 : -9);
    if (S.flags.doping) sc -= 10; if (n.play < .45) sc = 0;
    if (S.pos === "gk") sc -= 4;
    if (sc > 21) { let rank = 1; for (let i = 0; i < 29; i++) if (norm(54 - 9.5 * Math.log(i + 1), 4) > sc) rank++; n.bdo = rank;
      if (rank === 1) { award(S, "Ballon d'Or", "bdo"); S.moments.push({ at: S.log.length, y: S.year, c: S.club, t: "Ballon d'Or", x: "De beste speler ter wereld. In Parijs houd je de gouden bal vast.", w: 100 }); }
      else if (rank <= 3) award(S, `${rank}e in de Ballon d'Or`, "bdo3");
      if (rank <= 9) award(S, "FIFPRO World 11", "xi"); }
    if (S.age <= 21 && n.play > .5 && S.abil + value * .3 > norm(90, 3) && !S.awards.some(a => a.k === "young")) award(S, "Golden Boy", "young");
    if (S.pos === "gk" && S.abil > norm(91.5, 1.6) && n.play > .6) award(S, "Trofee Jasjin", "gk");
  }
  if (C("WK") && S.abil + value * .2 > norm(99, 3)) award(S, "Beste speler van het WK", "wcmvp");
}
function awardsB(S) {
  const n = S.now, ok = n.apps >= 60, v = n.ppg + n.rpg * .7 + n.apg * .9, first = S.seasons.length === 0, has = k => S.awards.some(a => a.k === k), last = S.seasons[S.seasons.length - 1];
  if (first && v > norm(18, 2.5)) award(S, "Rookie of the Year", "roy");
  if (n.apps > 40 && v + (n.wins - 41) * .12 + (S.fans - 50) * .06 > norm(32.5, 2)) award(S, "All-Star", "as");
  if (ok) {
    const s = v * 1.05 + (n.wins - 41) * .28 + (S.abil - 85) * .45 + (S.flags.doping ? -8 : 0);
    let rank = 1; for (let i = 0; i < 20; i++) if (norm(51.3 - 6 * Math.log(i + 1), 2.4) > s) rank++; n.bdo = rank;
    if (rank === 1) { award(S, "MVP", "mvp"); S.moments.push({ at: S.log.length, y: S.year, c: S.club, t: "MVP van de NBA", x: "De beste basketbalspeler ter wereld, zwart op wit.", w: 100 }); }
    if (rank <= 5) award(S, "All-NBA First Team", "n1"); else if (rank <= 10) award(S, "All-NBA Second Team", "n2"); else if (rank <= 15) award(S, "All-NBA Third Team", "n3");
    if (n.ppg > norm(32.6, 1)) award(S, "Topscorer NBA", "top");
    const d = (S.abil - 80) * .5 + ({ c: 4.5, pf: 3, sf: 2, sg: 1, pg: 0 })[S.pos] + (S.flags.stopper && S.year - S.flags.stopper < 3 ? 5 : 0) + (n.wins - 41) * .06;
    if (d > norm(13.2, 1.5)) award(S, "Verdediger van het jaar", "dpoy"); else if (d > 9.5) award(S, "All-Defensive Team", "def");
    if (last && n.ppg - last.ppg > norm(6.8, 1) && S.age < 27 && !has("mip") && n.ppg > 18) award(S, "Most Improved Player", "mip");
    if ((S.flags.sixth === S.year || S.share < .6) && n.ppg > norm(17, 1.5)) award(S, "Zesde man van het jaar", "six");
  }
  if (n.poText === "kampioen" && S.abil > norm(87, 2)) award(S, "Finals MVP", "fmvp");
}
function headline(S) {
  const n = S.now, t = n.trophies, a = n.awards;
  if (t.includes("WK")) return "Wereldkampioen";
  if (a.includes("Ballon d'Or")) return "De beste van de wereld";
  if (a.includes("MVP")) return "Most Valuable Player";
  if (isF(S) && t.length >= 3) return "Een historisch seizoen";
  if (t.includes("Champions League")) return "Kampioen van Europa";
  if (t.includes("NBA-titel")) return "NBA-kampioen";
  if (isF(S) && n.rank === 1) return "Landskampioen";
  if (t.length) return `Winnaar ${t[0]}`;
  if (n.out > .45 && n.susp) return "Een seizoen aan de zijlijn";
  if (n.out > .45) return "Een seizoen in de lappenmand";
  if (S.seasons.length === 1) return n.play > .5 && n.form > 1 ? "Een debuut om te onthouden" : "De eerste stappen";
  if (n.play < .3) return "Vooral op de bank";
  if (n.form > 1.13) return "In de vorm van je leven";
  if (n.form < .87) return "Een moeizaam jaar";
  if (isF(S)) return n.rank <= 3 ? "Net naast de titel" : n.rank >= LEAGUES[S.lg].size - 4 ? "Overleven tot de laatste speeldag" : "Een degelijk seizoen";
  return n.wins < 28 ? "Veel verliezen, veel leren" : n.round === 3 ? "Eén reeks te kort" : n.inPo ? "Uit in de play-offs" : "Geen play-offs dit jaar";
}

// ---------- zomer
const wageF = (S, lg) => .13 * Math.exp((S.abil - 60) / 7.2) * LEAGUES[lg].pay * (.8 + S.fame / 250) * (S.age > 32 ? .75 : 1);
const wageB = S => clamp(S.abil < 74 ? 2.5 + Math.max(0, S.abil - 66) * .7 : 8 + (S.abil - 74) * 3.6, 2.5, 68) * (S.age > 34 ? .6 : 1);
const roleOf = s => s > .8 ? "Onbetwiste basisspeler" : s > .6 ? "Basisspeler" : s > .4 ? "Rotatie" : "Vooral op de bank";
function offer(S, n, wage, years, extra) {
  const keep = S.club, c = S.coach, F = isF(S); S.club = n; if (n !== keep) S.coach = 58; const s = share(S); S.club = keep; S.coach = c;
  const w = S.world[n]; let sub;
  if (F) { const L = LEAGUES[CLUBS[n].lg]; sub = `${L.n}, vorig jaar ${w.rank}e`; const r = w.rank; sub += L.cont ? "" : r <= L.cl ? " · Champions League" : r <= L.cl + L.el ? " · Europa League" : r <= L.cl + L.el + L.ec ? " · Conference League" : ""; }
  else sub = `Vorig seizoen ${w.w || 41} zeges · ${w.s > 86 ? "titelkandidaat" : w.s > 80 ? "play-offploeg" : w.s > 75 ? "in opbouw" : "zwakke ploeg"}`;
  return { club: n, l: n, sub, role: roleOf(s), wage: Math.round(wage * 100) / 100, years, ...extra };
}
function summer(S) {
  const F = isF(S), n = S.now, o = [], back = S.back; S.back = false;
  const low = F ? 60 : 68, forced = S.age >= (S.pos === "gk" ? 43 : 41) || (S.age >= 33 && S.abil < low);
  if (forced) { S.card = { type: "offers", kind: "Zomer " + S.year, title: "Je lichaam beslist", text: "De telefoon van je agent blijft stil en je knieën zijn het daarmee eens. Dit was het.", o: [{ stop: 1, l: "Afscheid nemen", sub: "Naar je eindoverzicht" }] }; return; }
  const old = S.age >= 33, want = F && S.flags.wantout >= S.year - 1, end = S.contract <= 0, gone = !!S.flags.gone, bad = gone || S.coach < 22 || (F && S.share < .16);
  delete S.flags.gone; S.nostay = gone; if (gone && !F && !end) S.flags.trade = S.year;
  const trade = !F && !end && (S.flags.trade || (S.clubYears >= 2 && !S.flags.loyal && chance(S.coach < 30 ? .3 : .04)));
  let title, text;
  if (F) {
    const go = end || want || bad || S.contract === 1 || S.flags.saudi || chance(.28);
    if (!go && !old) return;
    if (go) {
      const cand = Object.values(CLUBS).filter(c => c.n !== S.club).map(c => { const s = S.world[c.n].s, gap = S.abil - (s - 5); let w = gap > -5 && gap < 13 ? Math.exp(-Math.abs(gap - 1) / 4) : 0;
        w *= LEAGUES[c.lg].cl >= 4 ? 1.5 : LEAGUES[c.lg].cl ? 1 : .35; if (c.lg === S.lg) w *= 1.5; if (c.lg === "KSA") w = S.fame > 40 && S.age > 26 ? .25 : 0; if (["BRA", "ARG"].includes(c.lg) && S.lg !== c.lg) w *= nationOf(S).home === c.lg && S.age > 31 ? 5 : .1; if (c.lg === "USA") w = S.age > 30 ? .5 : w * .3;
        if (old && c.lg === nationOf(S).home) w *= 3; return [c.n, w]; }).filter(x => x[1] > .001);
      const k = clamp(Math.round(1 + n.play * 1.6 + (n.form > 1.08 ? 1 : 0) + (want ? 1 : 0)), 1, 4), got = [];
      if (S.flags.saudi) { got.push(pick(["Al-Hilal", "Al-Nassr", "Al-Ahli", "Al-Ittihad"].filter(x => x !== S.club))); delete S.flags.saudi; }
      for (let j = 0; j < 20 && got.length < k && cand.length; j++) { let r = rnd() * cand.reduce((a, b) => a + b[1], 0), i = cand.findIndex(x => (r -= x[1]) <= 0); if (i < 0) i = 0; if (!got.includes(cand[i][0])) got.push(cand[i][0]); cand.splice(i, 1); }
      if (!got.length) got.push(...Object.values(CLUBS).filter(c => c.n !== S.club && LEAGUES[c.lg].cl).sort((a, b) => S.world[a.n].s - S.world[b.n].s).slice(0, 2).map(c => c.n));
      got.forEach(g => o.push(offer(S, g, wageF(S, CLUBS[g].lg) * (.95 + rnd() * .3), S.age > 31 ? 1 + (S.age < 34) : 3 + Math.floor(rnd() * 3), S.contract > 0 ? { fee: neat(valueOf(S) * (gone ? .55 + rnd() * .2 : .78 + rnd() * .34)) } : { free: 1 })));
    }
    const canStay = !gone && !(end && bad);
    const own = (w, y, x) => o.unshift(offer(S, S.club, w, y, { stay: 1, ...x }));
    if (canStay && (end || S.contract <= 2) && !bad) own(Math.max(S.wage * (S.age > 31 ? .75 : 1.03), wageF(S, S.lg)), S.age > 32 ? 1 : S.age > 29 ? 2 : 4, { renew: 1, tag: "nieuw contract" });
    if (canStay && !end) own(S.wage, S.contract, { tag: S.contract === 1 ? "contract laten aflopen" : "blijven" });
    if (!o.length) own(Math.max(S.wage * .6, wageF(S, S.lg) * .8), 1, { renew: 1, tag: "nieuw contract" });
    title = end ? "Je bent transfervrij" : S.contract === 1 && !bad ? "Nog één jaar contract" : bad ? "De club zoekt een oplossing" : go ? "Er is interesse" : "Nog een jaar?";
    text = back ? `Je uitleenbeurt zit erop en je bent terug bij ${S.club}. ${S.names.agent} belt.` : gone ? `Er is te veel gebeurd bij ${S.club}. ${S.names.agent} heeft rondgebeld.` : bad ? `Coach ${S.names.coach} rekent niet meer op je. ${S.names.agent} heeft rondgebeld.` : go ? `${S.names.agent} legt de voorstellen naast elkaar. Waar speel je volgend seizoen?` : "Je lichaam herstelt trager dan vroeger. Ga je door?";
    if (end && canStay) text = `Je contract is afgelopen. Wie jou wil, hoeft geen transfersom te betalen, en dus kun jij meer vragen.`;
    else if (S.contract === 1 && !bad && go) text = `Verlengen, nu verkopen, of je contract laten aflopen en volgend jaar gratis vertrekken? ${S.names.agent} wil het deze week weten.`;
    if (!canStay && !gone) text += ` ${S.club} biedt je geen nieuw contract aan.`;
  } else {
    const opt = S.contract === 1 && S.popt, ext = S.contract === 1 && !S.popt && S.coach > 40 && !gone;
    if (!end && !trade && !old && !opt && !ext && !(S.flags.superteam >= S.year - 1 && S.contract <= 1)) return;
    const T = Object.keys(TEAMS).filter(t => t !== S.club);
    if (trade) {
      const asked = !!S.flags.trade; delete S.flags.trade;
      const got = []; while (got.length < (asked ? 3 : 1)) { const t = pick(T); if (!got.includes(t)) got.push(t); }
      got.forEach(g => o.push(offer(S, g, S.wage, S.contract, { trade: 1 })));
      title = asked ? "Je trade is rond" : "Je bent geruild";
      text = asked ? "Drie ploegen hebben een pakket klaar. Je mag je voorkeur doorgeven." : `Je leest het op je telefoon, tussen twee trainingen in. ${clubOf(S).nick} heeft je geruild. Zo gaat dat in de NBA.`;
    } else if (end || S.flags.superteam) {
      const best = T.slice().sort((a, b) => S.world[b].s - S.world[a].s), got = [];
      if (S.flags.superteam) got.push(best[Math.floor(rnd() * 2)]);
      if (S.abil > 78) got.push(best[2 + Math.floor(rnd() * 5)]);
      while (got.length < 3) { const t = pick(T); if (!got.includes(t)) got.push(t); }
      [...new Set(got)].forEach((g, i) => o.push(offer(S, g, wageB(S) * (S.world[g].s > 85 ? .85 : 1), S.age > 33 ? 1 + Math.round(rnd()) : 3 + Math.round(rnd()), S.flags.superteam && i === 0 ? { tag: "De superploeg" } : {})));
      if (S.coach > 20 && !gone) o.unshift(offer(S, S.club, end ? wageB(S) * 1.12 : S.wage, end ? (S.age > 33 ? 1 : 4) : S.contract, { stay: 1, ...(end ? { renew: 1, tag: "nieuw contract" } : {}) }));
      title = end ? "Free agency" : "De superploeg belt"; text = end ? `Om middernacht gaat de markt open. ${S.names.agent} heeft drie telefoons.` : "Het plan van in februari wordt ineens echt.";
      delete S.flags.superteam;
    } else if (opt) { o.push(offer(S, S.club, S.wage, 1, { stay: 1, tag: "optie opnemen" }), { optout: 1, l: "Uit je contract stappen", sub: "Je wordt meteen free agent en alle ploegen mogen bieden" }); title = "Jouw spelersoptie"; text = `Het laatste jaar van je contract is jouw beslissing. ${S.names.agent} denkt dat je op de markt ${eur(S, wageB(S))} per jaar kunt krijgen.`;
    } else { o.push(offer(S, S.club, S.wage, S.contract, { stay: 1, ...(ext ? { tag: "contract laten aflopen" } : {}) })); if (ext) o.push(offer(S, S.club, Math.max(S.wage * (S.age > 33 ? .8 : 1), wageB(S)), S.age > 33 ? 1 : 4, { stay: 1, renew: 1, tag: "nieuw contract" }));
      title = ext ? "Nu verlengen of afwachten?" : "Nog een jaar?"; text = ext ? "Je hebt nog één jaar contract. Je kunt nu tekenen, of volgende zomer de markt op." : "Je lichaam herstelt trager dan vroeger. Ga je door?"; }
  }
  if (old) o.push({ stop: 1, l: "Stoppen met spelen", sub: "Naar je eindoverzicht" });
  delete S.flags.wantout;
  S.card = { type: "offers", kind: "Zomer " + S.year, title, text, o };
}
function chooseOffer(S, i) {
  const o = S.card.o[i];
  if (o.stop) return retire(S);
  if (o.optout) { S.contract = 0; S.popt = false; return summer(S); }
  if (o.stay && !o.renew) { S.contract = Math.max(1, S.contract); S.card = S.market = null; return; }
  if (o.trade) { S.card = null; return sign(S, { ...o, trade: 1 }); }
  S.market = S.card; startDeal(S, o);
}
function chooseStart(S, i) {
  const o = S.card.o[i];
  if (isF(S)) { join(S, o.club); S.coach = i === 0 ? 45 : i === 1 ? 58 : 66; S.wage = .06 * LEAGUES[S.lg].pay * (i === 0 ? 1.5 : 1); S.contract = 3; S.card = null; return; }
  if (o.club && !S.route) { // laatste jaar voor de draft
    S.route = o.club; S.stock = norm(0, 1);
    const fx = { "Duke": [norm(.3, 1.6), .5], "Kentucky": [norm(.3, 1), .8], "Gonzaga": [.6, .7], "Real Madrid Baloncesto": [0, 1.6] }[o.club]; S.stock += fx[0]; S.abil += fx[1];
    S.card = { type: "start", kind: "Voor de NBA", title: o.club.startsWith("Real") ? "De Final Four" : "March Madness", club: o.club, text: "Laatste minuut, gelijke stand. Op de tribune zitten scouts van alle dertig NBA-ploegen.",
      o: [{ l: "Zelf het laatste schot nemen", sub: "Raak en je bent een topkeuze" }, { l: "De juiste pass geven", sub: "Scouts houden van slimme spelers" }, { l: "Hun ster verdedigen", sub: "Je toont dat je meer kunt dan scoren" }] };
    return;
  }
  if (S.route && !S.drafted) {
    const win = i === 0 ? chance(.45) : true; S.stock += i === 0 ? (win ? 2.2 : -.9) : i === 1 ? .6 : .5;
    const value = (S.pot - 82) * .4 + (S.abil - 66) * .3 + S.stock, no = clamp(Math.round(16 * Math.exp(-value * .42)), 1, 45);
    const order = Object.keys(TEAMS).sort((a, b) => S.world[a].s - S.world[b].s + norm(0, 3)), team = order[(no - 1) % 30]; S.drafted = no;
    S.world[team].w = 30; join(S, team); S.age = 19; S.year = 2027; worldSummer(S, 2027); S.abil += 1.5;
    S.wage = no <= 30 ? Math.max(2.4, 13.5 * Math.exp(-(no - 1) * .075)) : 1.4; S.contract = no <= 30 ? 4 : 2;
    S.card = { type: "draft", kind: "NBA-draft 2027", title: `Met pick ${no} kiezen de ${TEAMS[team].nick}…`, club: team, text: `${i === 0 ? (win ? "Je schot in de laatste seconde werd miljoenen keer bekeken. " : "Je laatste schot was mis, maar je durfde het te nemen. ") : i === 1 ? "Je assist besliste de match. " : "Je hield hun ster van het scorebord. "}${no <= 5 ? `Een hele stad kijkt naar jou.` : no <= 14 ? "Een loterijkeuze, met ruimte om te groeien." : no <= 30 ? "Eerste ronde. Je moet je plek nog verdienen." : "Tweede ronde. Niemand rekent op je. Mooi."}`, pick: no };
    S.moments.push({ at: S.log.length, y: 2026, c: team, t: `Draft: pick ${no}`, x: `De ${team} kiezen je in de NBA-draft van 2027.`, w: 50 });
  }
}

// ---------- einde
function totals(S) {
  const t = { apps: 0, goals: 0, assists: 0, clean: 0, pts: 0, reb: 0, ast: 0 };
  for (const s of S.seasons) for (const k in t) t[k] += s[k] || 0;
  t.club = { goals: t.goals, assists: t.assists, apps: t.apps };
  if (isF(S)) { t.goals += S.nt.goals; t.assists += S.nt.assists; t.apps += S.nt.apps; }
  t.trophies = S.trophies.length; t.count = k => [...S.trophies, ...S.awards].filter(x => x.k === k).length;
  return t;
}
function legacy(S) {
  const t = totals(S), c = t.count, peak = Math.max(60, ...S.seasons.map(s => s.abil)); let raw;
  if (isF(S)) {
    const g = { st: .04, wg: .045, mf: .06, df: .1, gk: 0 }[S.pos], a = { st: .03, wg: .035, mf: .05, df: .08, gk: 0 }[S.pos];
    raw = t.goals * g + t.assists * a + (S.pos === "gk" ? t.clean * .055 : 0) + (S.pos === "df" || S.pos === "gk" ? t.apps * .016 : 0) + c("league") * 1.6 + c("league2") * .7 + c("cup") * .5 + c("cl") * 4.5 + c("el") * 1.6 + c("ecl") * 1 + c("cont") * 1 + c("wc") * 9 + c("natc") * 5
      + c("bdo") * 8 + c("bdo3") * 2.5 + c("xi") * 1.4 + c("top") * 1.2 + c("poty") * 1.4 + c("top2") * .5 + c("poty2") * .6 + c("gk") * 3 + c("young") * 1 + c("wcmvp") * 3 + Math.max(0, peak - 72) * .75;
    raw = 100 * (1 - Math.exp(-raw / 50));
  } else {
    raw = t.pts * .001 + t.reb * .0006 + t.ast * .0012 + c("league") * 5.5 + c("mvp") * 8 + c("fmvp") * 4 + c("n1") * 1.7 + c("n2") * 1.1 + c("n3") * .7 + c("as") * .8 + c("dpoy") * 3 + c("def") * .5 + c("top") * 1.5 + c("oly") * 2 + c("wcb") * 1.2 + c("roy") * 1 + c("six") * .8 + c("mip") * .6 + Math.max(0, peak - 74) * .7;
    raw = 100 * (1 - Math.exp(-raw / 56));
  }
  if (S.flags.doping) raw *= .88; if (S.flags.scandal) raw *= .9;
  return Math.round(clamp(raw, 1, 99) * 10) / 10;
}
function ranking(S, key = "score") {
  const t = totals(S), c = t.count, me = isF(S) ? { score: legacy(S), goals: t.goals, cl: c("cl"), bdo: c("bdo") } : { score: legacy(S), pts: t.pts, reb: t.reb, ast: t.ast, rings: c("league"), mvp: c("mvp") };
  const list = [...(isF(S) ? LEGENDS_F : LEGENDS_B), { n: S.name, me: true, ...me }].sort((a, b) => b[key] - a[key] || (a.me ? -1 : b.me ? 1 : b.score - a.score));
  let r = 0; list.forEach((x, i) => { if (i === 0 || list[i - 1][key] !== x[key]) r = i + 1; x = list[i] = { ...x, r, v: x[key] }; });
  return list;
}
function verdict(S) {
  const s = legacy(S), clubs = new Set(S.seasons.filter(x => !x.loan).map(x => x.club)).size;
  const title = s >= 93 ? "De allergrootste" : s >= 86 ? "Een levende legende" : s >= 77 ? "Een van de groten" : s >= 66 ? "Wereldster" : s >= 52 ? "Topspeler" : s >= 38 ? "Gewaardeerde prof" : s >= 24 ? "Vaste waarde" : "Een korte droom";
  const by = {}; S.seasons.forEach(x => by[x.club] = (by[x.club] || 0) + 1);
  const [home, yrs] = Object.entries(by).sort((a, b) => b[1] - a[1])[0] || [S.club, 0];
  const p = [];
  if (clubs === 1 && S.seasons.length > 7) p.push(`${S.seasons.length} seizoenen, één shirt. ${home} hangt je nummer ${S.num} in de nok.`);
  else if (clubs >= 7) p.push(`${clubs} clubs in ${S.seasons.length} seizoenen. Je kent elke luchthaven van binnen.`);
  else p.push(`Je speelde ${S.seasons.length} seizoenen, waarvan ${yrs} bij ${home}. Daar zingen ze je naam nog.`);
  const tr = S.trophies.length; p.push(tr === 0 ? "Een grote prijs kwam er nooit, en dat blijft het gespreksonderwerp op elk familiefeest." : tr < 4 ? `Je won ${tr === 1 ? "één prijs" : tr + " prijzen"}, en je weet van elke minuut nog waar je stond.` : `Je prijzenkast telt ${tr} trofeeën.`);
  if (S.flags.doping) p.push("Achter je naam staat voor altijd een sterretje door je dopingschorsing.");
  if (S.flags.scandal) p.push("En over dat omkoopschandaal zal altijd iemand beginnen.");
  if (S.flags.quit) p.push("Je stopte zelf, voor je hart het besliste.");
  if (S.after) p.push(S.after);
  return { title, text: p.join(" ") };
}
function end(S) { S.done = true; S.pend = S.deal = S.market = null; S.queue = []; S.card = { type: "end", ...verdict(S), score: legacy(S) }; }

function next(S) {
  S_ = S; upgrade(S); if (S.done) return S;
  S.card = null; if (S.flags.quit && !S.after) { retire(S); return S; }
  for (let i = 0; i < 60 && !S.card; i++) { if (!S.queue.length) startSeason(S); STEPS[S.queue.shift()](S); }
  return S;
}
const load = S => { S_ = S; upgrade(S); }; // na het openen van een bewaarde carrière
function choose(S, i) {
  S_ = S; upgrade(S); const t = S.card.type;
  if (t === "event") chooseEvent(S, i); else if (t === "decider") chooseDecider(S, i); else if (t === "prelude") choosePrelude(S, i); else if (t === "deal") { const a = S.card.o[i].act; S.card.phase === "fee" ? chooseFee(S, a) : chooseTerms(S, a); } else if (t === "after") chooseAfter(S, i); else if (t === "offers") chooseOffer(S, i); else if (t === "start") chooseStart(S, i);
  if (!S.card) next(S);
  return S;
}
if (typeof window === "undefined") Object.assign(globalThis, { rnd, norm, pick, chance, isF, clubOf, nationOf, join, eventCard, end, summer });
if (typeof module !== "undefined") module.exports = { retire, buy, invest, story, epilogue, GOODS, valueOf, worth, worldStart, create, next, choose, totals, legacy, ranking, verdict, end, seasonName, nationOf, clubOf };
