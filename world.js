/* De wereld rond jou: spelers van andere ploegen, standen, prijzen en transfers. Staat los van je eigen lot:
   deze dobbelsteen heeft een eigen zaad, zodat de carrière zelf er niet door verandert.
   Speler in S.pl = [naam, positie, geboortejaar, niveau, club, basis] ; basis (NBA) = [niveau, punten, rebounds, assists] */
if (typeof require !== "undefined" && typeof window === "undefined") Object.assign(globalThis, require("./players.js"));
let W_ = null;
const wr = () => { let t = W_.ws = (W_.ws + 0x6D2B79F5) | 0; t = Math.imul(t ^ t >>> 15, 1 | t); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const wn = (m, s) => m + s * Math.sqrt(-2 * Math.log(Math.max(1e-9, wr()))) * Math.cos(6.28318 * wr());
const wp = a => a[Math.floor(wr() * a.length)];
const FIRST = { nl: "Daan Sem Lars Bram Milan Finn Jesse Thijs Ruben Noah", be: "Arthur Lucas Mathis Jules Victor Louis Senne Wout Ilias Rayan", en: "Harry Jack Alfie Callum Reece Tyler Ethan Mason Lewis Jayden", es: "Álvaro Diego Hugo Iker Marcos Pablo Sergio Adrián Unai Rubén", it: "Lorenzo Matteo Andrea Davide Riccardo Tommaso Edoardo Simone Filippo Nicolò", de: "Lukas Jonas Felix Leon Maximilian Niklas Paul Tim Moritz Jannik", fr: "Enzo Théo Mathéo Yanis Ibrahim Moussa Hugo Kylian Rayan Nolan", pt: "João Tiago Rafael Gabriel Gustavo Matheus Pedro Bruno Diogo Vinícius", tr: "Emre Kerem Arda Yusuf Mert Burak Cenk Ozan Efe Berkay", sa: "Abdullah Fahad Khalid Nasser Saud Turki Yazeed Hassan Majed Ali", us: "Jalen Marcus Tyrese Cameron Isaiah Malik Jordan Trey Xavier Darius" };
const LAST = { nl: "de Vries,Bakker,Visser,Smit,Mulder,van Dam,Hendriks,Kuipers,Post,Schouten", be: "Peeters,Claes,Wouters,Lambert,Dupont,De Smet,Mertens,Goossens,Benali,Mbayo", en: "Bennett,Walsh,Carter,Hughes,Osborne,Pearce,Barnes,Coleman,Whitmore,Adebayo", es: "Navarro,Ortega,Molina,Castro,Ibarra,Serrano,Vidal,Campos,Rojas,Herrera", it: "Ricci,Gallo,Conti,Marchetti,Ferri,Rinaldi,Lombardi,Costa,Bianchi,Moretti", de: "Becker,Hoffmann,Schäfer,Koch,Vogel,Brandt,Krüger,Lorenz,Yıldırım,Wagner", fr: "Diallo,Traoré,Lefèvre,Moreau,Garnier,Camara,Rousseau,Koné,Fontaine,Benali", pt: "Silva,Santos,Oliveira,Ferreira,Carvalho,Lima,Rocha,Moreira,Teixeira,Barbosa", tr: "Yılmaz,Demir,Şahin,Aydın,Kaya,Çelik,Arslan,Koç,Özdemir,Polat", sa: "Al-Dosari,Al-Shehri,Al-Ghamdi,Al-Harbi,Al-Qahtani,Al-Otaibi,Al-Mutairi,Al-Zahrani,Al-Amri,Al-Bishi", us: "Brooks,Hayes,Coleman,Bryant,Foster,Greene,Whitaker,Sanders,Ellison,Banks" };
const TONGUE = { ENG: "en", ESP: "es", ITA: "it", GER: "de", FRA: "fr", BEL: "be", NED: "nl", POR: "pt", TUR: "tr", KSA: "sa", USA: "us", BRA: "pt", ARG: "es" };
const newName = lg => { const t = lg && wr() < .75 ? TONGUE[lg] : lg ? wp(Object.values(TONGUE)) : wr() < .8 ? "us" : wp(["fr", "de", "es", "tr", "it"]); return `${wp(FIRST[t].split(" "))} ${wp(LAST[t].split(","))}`; };
const NEWB = { pg: [8, 2.6, 4.6], sg: [9.5, 2.8, 2.2], sf: [9, 4.2, 1.8], pf: [8.5, 5.6, 1.4], c: [8, 7, 1.2] };

function worldStart(S) { // ook voor carrières die voor deze versie begonnen zijn
  W_ = S; S.ws = (S.seed ^ 0x5bd1e995) | 0; S.league = {}; S.hist = []; S.news = [];
  const F = S.sport === "f", T = F ? CLUBS : TEAMS;
  for (const n in T) if (!S.world[n]) S.world[n] = { s: T[n].s, base: T[n].s, rank: Object.values(T).filter(c => c.lg === T[n].lg && c.s > T[n].s).length + 1 };
  S.pl = [];
  for (const row of (F ? PLAYERS_F : PLAYERS_B).split("\n")) { const [club, ...ps] = row.split("|");
    for (const p of ps) { const [n, pos, y, l, ...b] = p.split(","); S.pl.push([n, pos, +y + (+y > 40 ? 1900 : 2000), +l, club, ...(F ? [] : [[+l, ...b.map(Number)]])]); } }
  for (let y = 2026; y < S.year; y++) worldSummer(S, y + 1);
}
function worldSummer(S, year) {
  W_ = S; const F = S.sport === "f"; S.news = []; const out = [];
  for (const p of S.pl) {
    const a = year - p[2], gk = p[1] === "gk" ? 3 : 0;
    const g = a < 22 ? wn(1.3, 1.2) : a < 26 ? wn(.5, 1) : a < 30 + gk ? wn(0, .8) : -wn(.7 + (a - 30 - gk) * .22, .6);
    p[3] += g > 0 ? g * clamp(((F ? 95 : 98) - p[3]) / 9, 0, 1) : g; // hoe dichter bij de top, hoe trager het gaat
    p[3] = Math.round(clamp(p[3], 50, F ? 95 : 98) * 10) / 10;
    if (a > 41 || (a > 33 + gk && wr() < (a - 33 - gk) * .11) || (a > 27 && p[3] < S.world[p[4]].s - (F ? 9 : 14))) {
      if (a > 33 && p[3] >= (F ? 79 : 80)) out.push([p[3], p[0], p[4], null]);
      const s = F ? S.world[p[4]].s : 74, l = Math.round(clamp(wn(s - 4, 3) + (!F && wr() < .13 ? 7 + wr() * 7 : 0), 55, 87)), pos = p[1];
      p[0] = newName(F ? CLUBS[p[4]].lg : null); p[2] = year - 18 - Math.floor(wr() * 4); p[3] = l;
      if (!F) p[5] = [l, ...NEWB[pos].map(x => Math.round(x * (.8 + wr() * .5) * 10) / 10)];
    }
  }
  // transfers: twee spelers op dezelfde positie wisselen van club, zo blijft elke kern compleet
  const moved = new Set(), swap = (a, b) => { S.news.push([a[3], a[0], a[4], b[4]]); if (!F) S.news.push([b[3], b[0], b[4], a[4]]); [a[4], b[4]] = [b[4], a[4]]; moved.add(a); moved.add(b); };
  if (F) {
    const clubs = Object.keys(CLUBS).filter(c => LEAGUES[CLUBS[c].lg].cl);
    for (const a of S.pl.slice().sort((x, y) => y[3] - x[3]).slice(0, 700)) {
      if (moved.has(a) || wr() > .1) continue;
      const age = year - a[2], from = S.world[a[4]].s, to = wp(age > 31 && wr() < .5 ? Object.keys(CLUBS).filter(c => ["KSA", "USA", "TUR"].includes(CLUBS[c].lg)) : clubs.filter(c => S.world[c].s >= Math.max(a[3] - 5, from - 4) && S.world[c].s <= a[3] + 6)); if (!to || to === a[4]) continue;
      const b = S.pl.filter(p => p[4] === to && p[1] === a[1]).sort((x, y) => x[3] - y[3])[0]; if (b && b[3] < a[3] && !moved.has(b)) swap(a, b);
    }
  } else for (let i = 0; i < 90; i++) { const x = wp(S.pl), y = wp(S.pl); if (x[1] === y[1] && x[4] !== y[4] && Math.abs(x[3] - y[3]) <= 5 && !moved.has(x) && !moved.has(y)) x[3] > y[3] ? swap(x, y) : swap(y, x); }
  const top = (l, n) => l.sort((a, b) => b[0] - a[0]).slice(0, n).map(x => x.slice(1)); S.news = [...top(S.news, 12), ...top(out, 6)]; S.newsYear = year;
}
// eindstand: list = [[club, kracht], ...] van sterk naar zwak -> [club, gewonnen, gelijk, verloren]
const gamesOf = L => (L.size > 20 ? 34 : (L.size - 1) * 2);
function standings(S, L, list) {
  W_ = S; const G = gamesOf(L), avg = list.reduce((a, b) => a + b[1], 0) / list.length; let last = 999;
  return list.map(([c, r]) => { const pts = Math.min(last, Math.round(G * clamp(1.37 + (r - avg) * .085, .38, 2.62))); last = pts;
    let d = Math.round(G * .23 + wn(0, 1.6)); d = clamp(d, 1, Math.min(pts, 14)); while ((pts - d) % 3 || (pts - d) / 3 + d > G) d += (pts - d) % 3 ? ((pts - d) % 3 === 2 ? -1 : 1) : -3;
    d = Math.max(d, pts % 3); const w = Math.max(0, (pts - d) / 3); return [c, w, d, G - w - d]; });
}
const ptsOf = r => r[1] * 3 + r[2];
const wpick = (list, w) => { const ws = list.map(w); let r = wr() * ws.reduce((a, b) => a + b, 0); return list[ws.findIndex(x => (r -= x) <= 0)] || list[0]; };

function worldClose(S) { // na elk seizoen: topschutters, prijzen en geschiedenis
  W_ = S; const n = S.now, won = k => n.trophies.includes(k), h = { y: S.year };
  if (S.sport === "f") {
    const cand = [];
    if (!n.tables) { n.tables = {}; for (const lg in LEAGUES) n.tables[lg] = standings(S, LEAGUES[lg], Object.values(CLUBS).filter(c => c.lg === lg).sort((a, b) => S.world[a.n].rank - S.world[b.n].rank).map(c => [c.n, S.world[c.n].s])); }
    for (const lg in LEAGUES) {
      const L = LEAGUES[lg], G = gamesOf(L), mine = lg === S.lg, rows = [];
      const max = mine && S.pos !== "gk" ? Math.round(n.goals * .72) : 0, top = mine && n.awards.includes(`Topscorer ${L.n}`), maxA = mine ? Math.round(n.assists * .75) : 0;
      for (const p of S.pl) { if (CLUBS[p[4]].lg !== lg) continue;
        const R = RATE[p[1]], q = .128 * Math.exp((p[3] + (79 - L.low) * .35 - 60) / 18.5) * 1.05 * clamp(wn(1, .17), .45, 1.5), ap = G * clamp(wn(.84, .12), .2, 1);
        rows.push([p[0], p[4], Math.round(ap * Math.min(q * R[0], 1.05)), Math.round(ap * Math.min(q * R[1], .5)), p[1], p[3]]); }
      if (top) for (const r of rows) if (r[2] >= max) r[2] = Math.max(0, max - 1 - Math.floor(wr() * 3));
      rows.sort((a, b) => b[2] - a[2] || b[5] - a[5]);
      if (mine && !top && max >= rows[0][2]) rows[0][2] = max + 1;
      if (mine) rows.push([S.name, S.club, max, maxA, S.pos, Math.round(S.abil), 1]);
      const rank = c => S.world[c].rank, best = rows.filter(r => !r[6]).sort((a, b) => val(b) - val(a))[0];
      function val(r) { return (r[5] - L.low) * 1.05 + (r[2] + r[3] * .65) * .55 + (r[4] === "df" || r[4] === "gk" ? 6 : 0) + (rank(r[1]) === 1 ? 6 : rank(r[1]) <= 3 ? 2 : 0); }
      const poty = mine && n.awards.some(a => a === "Gouden Schoen" || a === `Speler van het jaar ${L.n}`) ? [S.name, S.club, 1] : [best[0], best[1]];
      const cut = (i) => rows.slice().sort((a, b) => b[i] - a[i] || b[5] - a[5]).slice(0, 10).map(r => [r[0], r[1], r[i], ...(r[6] ? [1] : [])]);
      S.league[lg] = { t: n.tables[lg], g: cut(2), a: cut(3), p: poty };
      for (const r of rows) if (!r[6] && r[5] > 80 && L.cl) cand.push([r[0], r[1], (r[5] - 80) * 2 + ({ st: .62, wg: .74, mf: 1.05 }[r[4]] || 0) * (r[2] * 1.3 + r[3] * .85) * .8 + ({ df: 13, gk: 12 }[r[4]] || 0) + (rank(r[1]) === 1 ? 4 : 0) + (L.cl >= 4 ? 0 : -9)]);
    }
    const inCl = Object.keys(S.world).filter(c => c !== S.club && LEAGUES[CLUBS[c].lg].cl && S.world[c].rank <= LEAGUES[CLUBS[c].lg].cl);
    h.cl = won("Champions League") ? S.club : n.euro === "cl" && n.er === 4 ? n.euroOpp : wpick(inCl, c => Math.exp((S.world[c].s - 85) / 2.4));
    for (const c of cand) if (c[1] === h.cl) c[2] += 9;
    h.bdo = podium(cand, n.bdo, S); h.t = {}; for (const lg in LEAGUES) h.t[lg] = S.league[lg].t[0][0];
    h.g = S.league[S.lg].g[0].slice(0, 3);
  } else {
    const rows = S.pl.map(p => { const [l, a, b, c] = p[5], f = Math.exp((p[3] - l) / 17), hurt = wr() < .12, nz = wn(1, .06); return [p[0], p[4], r1(Math.min(35, a * f * nz)), r1(Math.min(15, b * (1 + (f - 1) * .6) * wn(1, .06))), r1(Math.min(12.5, c * (1 + (f - 1) * .6) * wn(1, .07))), hurt ? 30 + Math.floor(wr() * 25) : 62 + Math.floor(wr() * 20), p[3]]; }).filter(r => r[5] >= 58);
    const mine = n.apps >= 58 ? [S.name, S.club, r1(n.ppg), r1(n.rpg), r1(n.apg), n.apps, S.abil, 1] : null;
    if (mine) { rows.sort((a, b) => b[2] - a[2]);
      if (n.awards.includes("Topscorer NBA")) rows.forEach((r, i) => { if (r[2] >= mine[2]) r[2] = r1(mine[2] - .3 - i * .2); }); else if (n.apps >= 60 && rows[0][2] <= mine[2]) rows[0][2] = r1(mine[2] + .3); }
    const cand = rows.map(r => [r[0], r[1], (r[2] + r[3] * .7 + r[4] * .9) * 1.05 + (S.world[r[1]].w - 41) * .28 + (r[6] - 85) * .45]);
    if (mine) rows.push(mine);
    const cut = i => rows.slice().sort((a, b) => b[i] - a[i]).slice(0, 10).map(r => [r[0], r[1], r[i], ...(r[7] ? [1] : [])]);
    S.league.NBA = { t: Object.keys(TEAMS).map(t => [t, S.world[t].w]).sort((a, b) => b[1] - a[1] || S.world[a[0]].rank - S.world[b[0]].rank), g: cut(2), r: cut(3), a: cut(4) };
    h.t = { NBA: won("NBA-titel") ? S.club : n.round === 3 && n.lost ? n.oppN : wpick(Object.keys(TEAMS).filter(t => t !== S.club && S.world[t].rank <= 8), t => Math.exp((S.world[t].w - 50) / 5)) };
    h.bdo = podium(cand, n.bdo, S); h.g = S.league.NBA.g[0].slice(0, 3);
  }
  S.hist.push(h); delete n.tables;
}
const r1 = x => Math.round(x * 10) / 10;
function podium(cand, rank, S) { // de top 5, met jou op je eigen plaats
  const l = cand.sort((a, b) => b[2] - a[2]).slice(0, 5).map(c => [c[0], c[1]]);
  if (rank && rank <= 5) { l.splice(rank - 1, 0, [S.name, S.club, 1]); l.length = 5; }
  return l;
}
if (typeof module !== "undefined") module.exports = { worldStart, worldSummer, worldClose, standings, ptsOf, wr };
