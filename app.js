/* De schermen. De spelregels staan in sim.js. */
(() => {
const $ = s => document.querySelector(s), app = $("#app"), sheet = $("#sheet");
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem("legende-" + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem("legende-" + k, JSON.stringify(v)); } catch { /* geen opslag: spelen gaat gewoon door */ } } };
let S = store.get("spel", null), hall = store.get("eregalerij", []), view = "home", tab = "score", all = false;
let form = { sport: "f", name: "", num: 10, nat: "be", pos: "st", trait: "koel", adv: false, ownPot: false, ownStart: false, pot: 85, start: 65 };
let cv = { lg: null, tab: "stand", club: null }; // wat er open staat in het competitiescherm

// ---------- tekenen
const lum = h => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(h.slice(i, i + 2), 16) / 255; return v <= .04 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
const on = c => ratio(c, "#ffffff") > ratio(c, "#15181b") ? "#ffffff" : "#15181b";
const colours = c => `--c:${c.a};--on:${on(c.a)}`;
let uid = 0;
function shirt(sport, c, name, num) {
  const id = "s" + uid++, f = sport === "f";
  const body = f ? "M70 18Q100 32 130 18L160 31L194 80L165 99L154 84L155 204Q100 212 45 204L46 84L35 99L6 80L40 31Z" : "M60 12L82 12Q100 36 118 12L140 12Q137 62 160 86L161 206Q100 214 39 206L40 86Q63 62 60 12Z";
  const rects = (n, w, step, x0, v) => Array.from({ length: n }, (_, i) => v ? `<rect x="0" y="${x0 + i * step}" width="200" height="${w}"/>` : `<rect x="${x0 + i * step}" y="0" width="${w}" height="215"/>`).join("");
  const pat = { s: rects(5, 14, 28, 37), h: rects(5, 21, 42, 14, true), v: '<rect x="100" y="0" width="100" height="215"/>', b: '<rect x="76" y="0" width="48" height="215"/>', x: '<path d="M20 20L62 8L190 175L160 215Z"/>', m: f ? '<path d="M0 0H47L45 104H0ZM200 0H153L155 104H200Z"/>' : "" }[c.pat] || "";
  const ink = ratio(c.a, c.b) > 2.6 && !"sh".includes(c.pat) ? c.b : on(c.a), out = "shvbx".includes(c.pat) ? c.a : "none";
  const txt = ratio(c.a, ink) > 2.6 ? ink : on(c.a), n = (name || "").trim().split(/\s+/).pop().toUpperCase().slice(0, 12), size = Math.min(19, 125 / Math.max(5, n.length));
  const trim = c.pat === "p" ? (f ? `<path d="M6 80L35 99L40 91L12 73ZM194 80L165 99L160 91L188 73Z" fill="${c.b}"/>` : `<path d="M39 206Q100 214 161 206V194Q100 202 39 194Z" fill="${c.b}"/>`) : "";
  return `<svg viewBox="0 0 200 215" aria-hidden="true"><defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs><g clip-path="url(#${id})"><path d="${body}" fill="${c.a}"/><g fill="${c.b}">${pat}</g>${trim}
<path d="M128 0Q150 110 136 215H200V0Z" opacity=".13"/><path d="M62 120Q58 170 66 215H74Q64 170 70 118Z" opacity=".1"/><path d="${f ? "M46 84L40 31L52 60L54 120Z" : "M40 86Q66 60 60 12L70 12Q74 64 50 92Z"}" fill="#fff" opacity=".16"/></g>
<path d="${body}" fill="none" stroke="#808080" stroke-opacity=".5" stroke-width="1.5"/><path d="${f ? "M70 18Q100 32 130 18" : "M82 12Q100 36 118 12"}" fill="none" stroke="${c.b}" stroke-width="5"/>
<g fill="${txt}" stroke="${out}" stroke-width="7" stroke-linejoin="round" paint-order="stroke" text-anchor="middle" font-family="Avenir Next Condensed,Roboto Condensed,sans-serif-condensed,Arial Narrow,sans-serif" font-weight="700"><text x="100" y="66" font-size="${size}">${esc(n)}</text><text x="100" y="${f ? 150 : 152}" font-size="86">${esc(num ?? "")}</text></g></svg>`;
}
const CUP = '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M8 3h14v8q0 7-7 8-7-1-7-8z" fill="var(--gold)"/><path d="M17 3h5v8q0 6-5 8z" opacity=".18"/><path d="M8 6H4q0 7 5 8M22 6h4q0 7-5 8" fill="none" stroke="var(--gold)" stroke-width="2"/><path d="M13.500 18h3v5h-3zM9 23h12v4H9z" fill="var(--gold)"/></svg>';
const MEDAL = '<svg viewBox="0 0 30 30" aria-hidden="true"><path d="M8 2h6l3 9h-6zM22 2h-6l-3 9h6z" fill="var(--soft)"/><circle cx="15" cy="19" r="8.500" fill="var(--gold)"/><path d="M15 10.500a8.500 8.500 0 0 1 0 17 11 11 0 0 0 0-17z" opacity=".18"/></svg>';

// ---------- hulp
const nf = (x, d = 0) => Number(x).toLocaleString("nl-BE", { minimumFractionDigits: d, maximumFractionDigits: d });
const cash = m => `${S && S.sport === "b" ? "$" : "€"} ${m >= 1 ? nf(m, m < 10 ? 1 : 0) + " miljoen" : nf(Math.max(1, m * 1000)) + ".000"}`;
const club = n => CLUBS[n] || TEAMS[n] || ROUTES[n];
const colour = () => S.card && S.card.club ? club(S.card.club) : S.club ? club(S.club) : { a: "#15181b", b: "#ffffff", pat: "p" };
const group = list => { const m = new Map(); for (const x of list) { if (!m.has(x.n)) m.set(x.n, []); m.get(x.n).push(x); } return [...m.entries()].sort((a, b) => weight(b[1][0].k) - weight(a[1][0].k) || b[1].length - a[1].length); };
const weight = k => ({ wc: 20, cl: 18, bdo: 20, mvp: 20, natc: 15, league: 14, oly: 13, fmvp: 15, n1: 10, el: 10, dpoy: 11, wcb: 9, xi: 9, poty: 11, top: 12, bdo3: 12, league2: 8, cup: 6 })[k] || 3;
const prizes = (list, icon) => `<ul class="prizes">${group(list).map(([n, x]) => `<li>${icon}<span>${esc(n)}<small>${x.map(t => t.y + 1).join(", ")}</small></span><span class="n">${x.length}×</span></li>`).join("")}</ul>`;
const save = () => store.set("spel", S);

// ---------- schermen
function home() {
  const live = S && !S.done;
  app.className = hall.length ? "" : "first"; return `<div class="hero"><svg class="lines" viewBox="0 0 375 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="none" stroke="#fff" stroke-width="4" opacity=".22"><path d="M0 330H375"/><circle cx="187" cy="330" r="105"/></g><circle cx="187" cy="330" r="6" fill="#fff" opacity=".22"/></svg><h1>Legende</h1><p>Eén carrière. Jij beslist, op en naast het veld.</p><div class="pair">${shirt("f", { a: "#e02b20", b: "#ffffff", pat: "p" }, "Jij", 10)}${shirt("b", { a: "#f6c521", b: "#4b2a86", pat: "p" }, "Jij", 23)}</div></div>
  <div class="pad"><div class="home">${live ? `<button class="btn" data-a="play">Verder met ${esc(S.name)}, ${S.age} jaar</button>` : ""}
  <button class="${live ? "opt" : "btn"}" data-a="new" data-v="f">Voetbalcarrière starten</button><button class="${live ? "opt" : "btn"}" data-a="new" data-v="b">NBA-carrière starten</button>${S && S.done ? `<button class="btn plain" data-a="play">Laatste eindoverzicht bekijken</button>` : ""}</div>
  ${hall.length ? `<h2>Jouw eregalerij</h2><ol class="rank">${hall.map((h, i) => `<li><span class="num">${i + 1}</span><span>${esc(h.name)}<br><span class="sub small">${esc(h.pos)}, ${esc(h.line)}</span></span><span class="num">${nf(h.score, 1)}</span></li>`).join("")}</ol>` : ""}</div>`;
}
function setup() {
  const F = form.sport === "f", nats = F ? NATIONS : HOOP_NATIONS;
  return `<div class="band" style="--c:${F ? "#14794a" : "#d9702b"};--on:${F ? "#fff" : "#15181b"}"><div class="bar"><span>${F ? "Voetbal" : "NBA"}</span><button data-a="home">Terug</button></div><div class="who"><div><h1>Wie word jij?</h1><p>${F ? "17 jaar, eerste contract op komst" : "18 jaar, nog één jaar tot de draft"}</p></div><div id="preview">${preview()}</div></div></div>
  <div class="pad"><div class="pickers"><div class="two"><div><label for="name">Naam</label><input class="field" id="name" maxlength="24" autocomplete="off" autocapitalize="words" enterkeyhint="done" value="${esc(form.name)}" placeholder="Voor- en achternaam"></div><div><label for="num">Nummer</label><input class="field" id="num" inputmode="numeric" maxlength="2" autocomplete="off" value="${esc(form.num)}"></div></div>
  <div><label for="nat">Land</label><select class="field" id="nat">${nats.map(n => `<option value="${n.id}"${n.id === form.nat ? " selected" : ""}>${n.n}</option>`).join("")}</select></div>
  <fieldset><legend>Positie</legend><div class="pills">${Object.entries(POS[form.sport]).map(([k, v]) => `<button data-a="pos" data-v="${k}" aria-pressed="${form.pos === k}">${v}</button>`).join("")}</div></fieldset>
  <fieldset><legend>Karakter</legend><div class="pills">${Object.entries(TRAITS).map(([k, [n, d]]) => `<button data-a="trait" data-v="${k}" aria-pressed="${form.trait === k}">${n}<small>${d}</small></button>`).join("")}</div></fieldset>
  <details class="adv"${form.adv ? " open" : ""}><summary>Potentieel en startniveau<small>Optioneel. Anders beslist het toeval.</small></summary>
  ${slider("pot", "Potentieel", "Hoe goed je ooit kunt worden")}${slider("start", "Startniveau", `Hoe goed je bent op je ${F ? "zeventiende" : "achttiende"}`)}<p class="sub small">Halen wat erin zit, hangt nog altijd af van je keuzes, je speelminuten en je lichaam. In je eregalerij staat erbij dat je zelf je startpunt koos.</p></details></div>
  <div class="foot stick"><button class="btn" data-a="begin">Begin je carrière</button></div></div>`;
}
const RANGE = { f: { pot: [65, 99], start: [50, 85] }, b: { pot: [68, 99], start: [58, 88] } };
const REF = { f: [[94, "Lamine Yamal"], [91, "Harry Kane"], [88, "Bukayo Saka"], [84, "Kevin De Bruyne"], [81, "Nicolo Tresoldi"], [78, "Hans Vanaken"]], b: [[98, "Nikola Jokić"], [95, "Victor Wembanyama"], [92, "Jamal Murray"], [87, "Bam Adebayo"], [82, "De'Aaron Fox"], [76, "Tobias Harris"]] };
const levelText = v => { const w = v >= 95 ? "een van de besten ooit" : v >= 90 ? "wereldtop" : v >= 85 ? "wereldster" : v >= 80 ? "topspeler" : v >= 74 ? "sterke prof" : v >= 67 ? "degelijke prof" : "talent in wording";
  const [d, n] = REF[form.sport].map(([l, n]) => [Math.abs(l - v), n]).sort((a, b) => a[0] - b[0])[0]; return `${w}${d <= 1 ? `, zoals ${n} nu` : ""}`; };
const limits = k => { const [a, b] = RANGE[form.sport][k]; form[k] = Math.max(a, Math.min(b, +form[k])); return [a, b]; };
function slider(k, title, sub) {
  const own = form[k === "pot" ? "ownPot" : "ownStart"], [a, b] = limits(k);
  return `<fieldset><legend>${title}<small>${sub}</small></legend><div class="pills"><button data-a="own" data-v="${k}0" aria-pressed="${!own}">Verrassing</button><button data-a="own" data-v="${k}1" aria-pressed="${own}">Zelf kiezen</button></div>${own ? `<div class="slide"><output class="num" id="${k}-n" for="${k}">${form[k]}</output><input type="range" id="${k}" min="${a}" max="${b}" value="${form[k]}" aria-label="${title}" aria-describedby="${k}-t"><span class="sub small" id="${k}-t">${levelText(form[k])}</span></div>` : ""}</fieldset>`;
}
const preview = () => shirt(form.sport, form.sport === "f" ? { a: "#ffffff", b: "#15181b", pat: "p" } : { a: "#ffffff", b: "#15181b", pat: "p" }, form.name || "Jouw naam", form.num);
function band() {
  const c = colour(), n = S.card && S.card.club || S.club;
  return `<div class="band" style="${colours(c)}"><div class="bar"><span>${S.club ? seasonName(S.year) : `${S.age} jaar`}</span><span class="acts"><button data-a="comp">Competitie</button><button data-a="money">Geld</button><button data-a="menu">Overzicht</button></span></div>
  <div class="who"><div><h1>${esc(S.name)}</h1><p>${esc(n || nationOf(S).n)}${S.loan ? " (uitgeleend)" : ""}</p><p>${POS[S.sport][S.pos]}, ${S.age} jaar</p></div>${shirt(S.sport, c, S.name, S.num)}</div></div>
  ${S.club ? `<div class="meters">${[["Niveau", S.abil, 45], ["Coach", S.coach], ["Groep", S.room], ["Fans", S.fans], ["Fysiek", S.body]].map(([l, v, b]) => `<div class="${!b && v < 30 ? "low" : ""}" style="--v:${b ? Math.max(4, (v - b) / (99 - b) * 100) : v}%"><b>${Math.round(v)}</b>${l}<i></i></div>`).join("")}</div>` : ""}`;
}
function chip([l, v, own]) {
  const up = v > 0, t = own ? esc(l) : l === "Geld" ? `${up ? "+" : "−"} ${cash(Math.abs(v))}` : l === "Niveau" || l === "Groeikansen" || l === "Vorm" || l === "Ploeg" ? `${l} ${up ? "omhoog" : "omlaag"}` : l === "Seizoen gemist" ? `${Math.max(2, Math.round(-v * 42))} weken aan de kant` : `${l} ${up ? "+" : "−"}${Math.abs(v)}`;
  return `<li class="${up ? "up" : "down"}">${t}</li>`;
}
const optClub = (o, i) => `<div class="${CLUBS[o.club] || TEAMS[o.club] ? "offer" : ""}"><button class="opt club" data-a="pick" data-v="${i}">${shirt(S.sport, club(o.club), "", S.num)}<span>${esc(o.l)}${o.tag ? ` (${esc(o.tag.toLowerCase())})` : o.stay ? " (blijven)" : ""}<small>${esc(o.sub)}</small>${o.fee ? `<small class="fee">Bod aan je club: ${cash(o.fee)}</small>` : o.free ? '<small class="fee">Transfervrij: geen transfersom</small>' : ""}${o.role ? `<small class="wage"><span>${o.role}</span><span>${cash(o.wage)}/jaar</span><span>${o.years} jaar</span></small>` : ""}</span></button>${CLUBS[o.club] || TEAMS[o.club] ? `<button class="info" data-a="cinfo" data-v="${esc(o.club)}" aria-label="Info over ${esc(o.club)}">Info</button>` : ""}</div>`;
const listing = rows => `<ul class="list">${rows.map(([a, b]) => `<li><span>${esc(a)}</span><span>${esc(b)}</span></li>`).join("")}</ul>`;
function play() {
  const c = S.card; if (c.type === "end") return ending();
  let h = "", cls = "";
  const head = `<p class="kind">${esc(c.kind)}${c.type === "event" && c.big ? '<span class="heavy">Grote gevolgen</span>' : ""}</p><h1>${esc(c.title)}</h1>`;
  const plain = c.o && `<div class="opts">${c.o.map((o, i) => o.club ? optClub(o, i) : `<button class="opt" data-a="pick" data-v="${i}">${esc(o.l)}${o.sub ? `<small>${esc(o.sub)}</small>` : ""}</button>`).join("")}</div>`;
  const go = '<div class="foot"><button class="btn" data-a="next">Verder</button></div>';
  if (c.type === "decider") h = `<div class="stage">${head}${c.lead ? `<p class="lead">${esc(c.lead)}</p>` : ""}<p class="text">${esc(c.text)}</p></div>${plain}`;
  else if (c.type === "deal") h = `${head}<p class="text">${esc(c.text)}</p>${listing(c.rows)}${c.phase === "terms" ? `<p class="patience" role="img" aria-label="Geduld van de club: ${c.left} van 3">Geduld van de club ${[1, 2, 3].map(i => `<i class="${i <= c.left ? "on" : ""}"></i>`).join("")}</p>` : ""}${plain}`;
  else if (c.type === "outcome") { cls = c.big ? (c.good ? "won" : "lost") : ""; h = `${head}<p class="chose">${esc(c.chose)}</p><p class="text">${esc(c.text)}</p>${c.deltas.length ? `<ul class="chips">${c.deltas.map(chip).join("")}</ul>` : ""}${go}`; }
  else if (c.type === "season") h = `${head}${season(c)}${go}`;
  else h = `${head}<p class="text">${esc(c.text)}</p>${plain || go}`;
  return `${band()}<div class="pad in ${cls}">${h}</div>`;
}
const stat = (v, l) => `<div><span class="num${String(v).length > 5 ? " long" : ""}">${v}</span><span>${l}</span></div>`;
function season(c) {
  const r = c.rec, F = S.sport === "f", rows = [];
  const st = F ? stat(r.apps, "wedstrijden") + (S.pos === "gk" ? stat(r.clean, "keer de nul") + stat(nf(c.mark, 1), "gemiddeld cijfer") : stat(r.goals, "goals") + stat(r.assists, "assists")) : stat(nf(r.ppg, 1), "punten") + stat(nf(r.rpg, 1), "rebounds") + stat(nf(r.apg, 1), "assists");
  if (F) { rows.push([LEAGUES[r.lg].n, `${r.rank}e`]); rows.push([c.cupName, c.cup]); if (c.euro) rows.push(c.euro); if (S.pos !== "gk") rows.push(["Gemiddeld cijfer", nf(c.mark, 1)]); if (c.caps) rows.push(["Interlands", S.pos === "gk" ? c.caps : `${c.caps}, ${c.ng} ${c.ng === 1 ? "goal" : "goals"}`]); if (c.bdo) rows.push(["Ballon d'Or", `${c.bdo}e`]); }
  else { rows.push(["Wedstrijden", r.apps], ["Balans", `${r.wins}-${82 - r.wins}, ${r.rank}e in ${TEAMS[r.club].conf === "E" ? "het oosten" : "het westen"}`], ["Play-offs", c.nat && !r.po ? "" : r.po]); if (c.bdo && c.bdo < 16) rows.push(["MVP-stemming", `${c.bdo}e`]); }
  if (c.nat) rows.push(["Toernooi", c.nat]); c.notes.forEach(n => rows.push(["Opmerking", n]));
  const p = [...r.tr.map(n => [n, CUP]), ...r.aw.map(n => [n, MEDAL])];
  return `<div class="stats">${st}</div>${p.length ? `<ul class="prizes">${p.map(([n, i]) => `<li>${i}<span>${esc(n)}</span></li>`).join("")}</ul>` : ""}<ul class="list">${rows.map(([a, b]) => `<li><span>${esc(a)}</span><span>${esc(b)}</span></li>`).join("")}</ul>${around(r)}`;
}

// ---------- competitie: standen, spelers, ploegen
const dot = c => `<i class="dot" style="--a:${club(c).a};--b:${club(c).b}"></i>`;
const lgOf = n => CLUBS[n] ? CLUBS[n].lg : "NBA";
const tableRow = (r, i) => `<li class="${r[0] === S.club ? "me" : ""}"><button data-a="cclub" data-v="${esc(r[0])}"><span class="num">${i + 1}</span>${dot(r[0])}<span>${esc(r[0])}</span>${r.slice(1).map(x => `<span class="n">${x}</span>`).join("")}</button></li>`;
const people = (rows, unit = "") => `<ol class="ppl">${rows.map((r, i) => `<li class="${r[3] || r[2] === 1 && r.length === 3 ? "me" : ""}"><span class="num">${i + 1}</span>${dot(r[1])}<span>${esc(r[0])}<small>${esc(r[1])}</small></span>${typeof r[2] === "number" && !(r.length === 3 && unit === "-") ? `<span class="num">${unit === "-" ? "" : nf(r[2], S.sport === "b" && r[2] % 1 ? 1 : 0)}</span>` : ""}</li>`).join("")}</ol>`;
const splitF = L => L.t.map(r => [r[0], r[1], r[2], r[3], r[1] * 3 + r[2]]);
const confT = (L, cf) => L.t.filter(r => TEAMS[r[0]].conf === cf).map(r => [r[0], r[1], 82 - r[1]]);
const HEAD = { f: "<span>W</span><span>G</span><span>V</span><span>Ptn</span>", b: "<span>W</span><span>V</span>" };
const tableHtml = rows => `<div class="tbl ${S.sport}"><div class="hd"><span></span><span></span><span>Ploeg</span>${HEAD[S.sport]}</div><ol>${rows.map(([r, i]) => tableRow(r, i)).join("")}</ol></div>`;
function around(r) { // op het seizoensscherm: jouw stukje van de stand en de topschutters
  const F = S.sport === "f", L = S.league && S.league[F ? r.lg : "NBA"]; if (!L) return "";
  const rows = (F ? splitF(L) : confT(L, TEAMS[r.club].conf)).map((x, i) => [x, i]), me = rows.findIndex(x => x[0][0] === r.club), from = Math.max(0, Math.min(me - 2, rows.length - 5)), h = S.hist[S.hist.length - 1];
  return `<h2>${F ? "De stand" : TEAMS[r.club].conf === "E" ? "Het oosten" : "Het westen"}</h2>${tableHtml(rows.filter((_, i) => i === 0 || i >= from && i < from + 5))}
  <h2>${F ? "Topschutters" : "Topscorers"}</h2>${people(L.g.slice(0, 3))}${h && h.bdo[0] ? `<ul class="list">${F ? `<li><span>Champions League</span><span>${esc(h.cl)}</span></li>` : `<li><span>NBA-kampioen</span><span>${esc(h.t.NBA)}</span></li>`}<li><span>${F ? "Ballon d'Or" : "MVP"}</span><span>${esc(h.bdo[0][0])}</span></li></ul>` : ""}
  <button class="opt more" data-a="comp">Bekijk de hele competitie</button>`;
}
function comp() {
  const F = S.sport === "f", lg = F ? cv.lg : "NBA", L = S.league[lg], inLg = n => lgOf(n) === lg, last = S.hist[S.hist.length - 1];
  if (cv.club) return clubInfo(cv.club);
  const tabs = [["stand", "Stand"], ["spelers", "Spelers"], ["ere", "Erelijst"], ["markt", "Transfers"]]; let h = "";
  if (cv.tab === "stand") {
    if (!L) { const list = Object.keys(S.world).filter(inLg).sort((a, b) => S.world[b].s - S.world[a].s); h = `<p class="sub">Nog geen stand. Zo sterk zijn de ploegen nu:</p><div class="tbl s"><ol>${list.map((n, i) => tableRow([n, Math.round(S.world[n].s)], i)).join("")}</ol></div>`; }
    else if (F) { const l = LEAGUES[lg], sp = (a, n) => n < 1 ? null : n === 1 ? `${a}` : `${a}–${a + n - 1}`, z = l.cont ? [[sp(1, 4), l.cont]] : [[sp(1, l.cl), "Champions League"], [sp(l.cl + 1, l.el), "Europa League"], [sp(l.cl + l.el + 1, l.ec), "Conference League"]];
      h = `${tableHtml(splitF(L).map((r, i) => [r, i]))}<p class="sub small">${z.filter(x => x[0]).map(([a, b]) => `Plaats ${a}: ${b}`).join(". ")}.</p>`; }
    else h = ["E", "W"].map(cf => `<h3>${cf === "E" ? "Oosten" : "Westen"}</h3>${tableHtml(confT(L, cf).map((r, i) => [r, i]))}`).join("");
  } else if (cv.tab === "spelers") {
    const best = S.pl.filter(p => inLg(p[4])).map(p => [p[0], p[4], Math.round(p[3])]); if (S.club && inLg(S.club)) best.push([S.name, S.club, Math.round(S.abil), 1]);
    const b10 = best.sort((a, b) => b[2] - a[2]).slice(0, 10);
    h = (L ? (F ? [["Meeste goals", L.g], ["Meeste assists", L.a]] : [["Punten per wedstrijd", L.g], ["Rebounds", L.r], ["Assists", L.a]]).map(([t, r]) => `<h3>${t}</h3>${people(r)}`).join("") : "") + `<h3>Hoogste niveau nu</h3>${people(b10)}`;
  } else if (cv.tab === "ere") {
    h = !last ? '<p class="sub">Na je eerste seizoen zie je hier wie alles won.</p>' : `<h3>${F ? "Ballon d'Or" : "MVP-stemming"} ${last.y + 1}</h3>${people(last.bdo.map(x => [x[0], x[1], x[2] ? 1 : null]), "-")}<h3>Kampioenen</h3><ul class="years">${S.hist.slice().reverse().map(x => `<li><b>${seasonName(x.y)}</b><span>${F ? `${esc(LEAGUES[lg].n)}: ` : ""}<strong>${esc(x.t[lg])}</strong>${F ? `<br>Champions League: <strong>${esc(x.cl)}</strong>` : ""}<br>${F ? "Ballon d'Or" : "MVP"}: ${esc((x.bdo[0] || ["niemand"])[0])}</span></li>`).join("")}</ul>`;
  } else { const list = l => `<ul class="years">${l.map(([n, a, b]) => `<li>${dot(b || a)}<span><strong>${esc(n)}</strong><br>${b ? `${esc(a)} naar ${esc(b)}` : esc(a)}</span></li>`).join("")}</ul>`, go = S.news.filter(x => x[2]), bye = S.news.filter(x => !x[2]);
    h = S.news.length ? `<h3>${F ? "Grootste transfers" : "Grootste trades"}, zomer ${S.newsYear}</h3>${F ? '<p class="sub small">In alle competities samen.</p>' : ""}${list(go)}${bye.length ? `<h3>Gestopt met spelen</h3>${list(bye)}` : ""}` : '<p class="sub">De eerste transferzomer moet nog komen.</p>'; }
  return `<div class="top"><h2>${F ? "Competitie" : "NBA"}${last ? ` ${seasonName(last.y)}` : ""}</h2><button data-a="close">Sluiten</button></div>
  ${F ? `<select class="field" id="cl-lg" aria-label="Kies een competitie">${Object.entries(LEAGUES).map(([k, l]) => `<option value="${k}"${k === lg ? " selected" : ""}>${l.n} (${l.land})</option>`).join("")}</select>` : ""}
  <div class="tabs">${tabs.map(([k, l]) => `<button data-a="ctab" data-v="${k}" aria-pressed="${cv.tab === k}">${l}</button>`).join("")}</div>${h}${SOURCE}`;
}
const SOURCE = '<p class="sub small src">De spelers aan het begin komen uit de echte selecties van december 2026 (bron: ESPN). Hun niveau is onze eigen inschatting. Alles wat daarna gebeurt, is verzonnen.</p>';
function clubInfo(n) {
  const F = S.sport === "f", c = club(n), w = S.world[n], lg = lgOf(n), L = S.league[lg], i = L ? L.t.filter(r => F || TEAMS[r[0]].conf === c.conf).findIndex(r => r[0] === n) : -1;
  const squad = S.pl.filter(p => p[4] === n).map(p => [p[0], p[1], S.year - p[2], Math.round(p[3])]); if (S.club === n) squad.push([S.name, S.pos, S.age, Math.round(S.abil), 1]);
  squad.sort((a, b) => b[3] - a[3]); const titles = S.hist.filter(h => h.t[lg] === n), cls = S.hist.filter(h => h.cl === n), all = Object.keys(S.world).filter(x => lgOf(x) === lg).sort((a, b) => S.world[b].s - S.world[a].s).indexOf(n) + 1;
  const rows = [[F ? "Competitie" : "Conference", F ? `${LEAGUES[lg].n}` : c.conf === "E" ? "Oosten" : "Westen"], ["Sterkte", `${Math.round(w.s)}, ${all}e van ${F ? LEAGUES[lg].size : 30}`]];
  if (i >= 0) { const r = L.t.find(r => r[0] === n); rows.push(["Laatste seizoen", `${i + 1}e, ${F ? `${r[1] * 3 + r[2]} punten` : `${r[1]}-${82 - r[1]}`}`]); }
  if (titles.length) rows.push([F ? "Landstitels" : "NBA-titels", titles.map(h => h.y + 1).join(", ")]); if (cls.length) rows.push(["Champions League", cls.map(h => h.y + 1).join(", ")]);
  if (S.club === n) rows.push(["Coach", S.names.coach]);
  return `<div class="top"><button data-a="cback">${cv.direct ? "Terug naar het spel" : "Terug naar de competitie"}</button></div><div class="cl">${shirt(S.sport, c, "", "")}<h2>${esc(n)}</h2></div>
  <ul class="list">${rows.map(([a, b]) => `<li><span>${a}</span><span>${esc(b)}</span></li>`).join("")}</ul><h3>Sleutelspelers</h3><ol class="ppl sq">${squad.map(p => `<li class="${p[4] ? "me" : ""}"><span>${esc(p[0])}<small>${POS[S.sport][p[1]]}, ${p[2]} jaar</small></span><span class="num">${p[3]}</span></li>`).join("")}</ol>${SOURCE}`;
}
function showComp(keep) { const y = sheet.scrollTop; sheet.innerHTML = `<div style="${colours(colour())}">${comp()}</div>`; if (!sheet.open) sheet.showModal(); sheet.scrollTop = keep ? y : 0; }
function table() {
  const F = S.sport === "f", gk = S.pos === "gk";
  return `<table><thead><tr><th>Seizoen</th>${(F ? ["Duels", gk ? "Nul" : "Goals", "Ass."] : ["Ptn", "Reb", "Ass."]).map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${S.seasons.map(r => `<tr><td>${seasonName(r.y)}<small>${esc(r.club)}${r.loan ? " (huur)" : ""}</small></td>${(F ? [r.apps, gk ? r.clean : r.goals, r.assists] : [nf(r.ppg, 1), nf(r.rpg, 1), nf(r.apg, 1)]).map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
}
function totalsHtml() {
  const t = totals(S), n = Math.max(1, t.apps);
  return `<div class="stats">${S.sport === "f" ? stat(nf(t.apps), "wedstrijden") + (S.pos === "gk" ? stat(nf(t.clean), "keer de nul") + stat(nf(S.caps), "interlands") : stat(nf(t.goals), "goals") + stat(nf(t.assists), "assists")) : stat(nf(t.pts), `punten (${nf(t.pts / n, 1)})`) + stat(nf(t.reb), `rebounds (${nf(t.reb / n, 1)})`) + stat(nf(t.ast), `assists (${nf(t.ast / n, 1)})`)}${stat(S.trophies.length, "trofeeën")}${stat(S.awards.length, "individueel")}${stat(S.sport === "f" && S.pos !== "gk" ? S.caps : S.sport === "b" ? nf(t.apps) : S.seasons.length, S.sport === "f" && S.pos !== "gk" ? "interlands" : S.sport === "b" ? "wedstrijden" : "seizoenen")}</div>`;
}
function rankHtml() {
  const list = ranking(S, tab), me = list.findIndex(x => x.me), d = tab === "score" ? 1 : 0;
  const show = list.map((x, i) => all || i < 3 || Math.abs(i - me) <= 3); let gap = false;
  return list.map((x, i) => { if (!show[i]) { const g = gap ? "" : '<li class="gap">…</li>'; gap = true; return g; } gap = false; return `<li class="${x.me ? "me" : ""}"><span class="num">${x.r}</span><span>${esc(x.n)}</span><span class="num">${nf(x.v, d)}</span></li>`; }).join("");
}
function ending() {
  const c = S.card, t = totals(S), F = S.sport === "f", gk = S.pos === "gk";
  const val = r => F ? (gk ? r.clean : r.goals) : r.ppg, max = Math.max(1, ...S.seasons.map(val));
  const stints = []; for (const r of S.seasons) { const l = stints[stints.length - 1]; if (l && l.club === r.club) { l.to = r.y + 1; l.v += F ? (gk ? r.clean : r.goals) : r.pts; } else stints.push({ club: r.club, from: r.y, to: r.y + 1, v: F ? (gk ? r.clean : r.goals) : r.pts, loan: r.loan }); }
  const tabs = F ? [["score", "Legendescore"], ["goals", "Goals"], ["cl", "Champions Leagues"], ["bdo", "Ballons d'Or"]] : [["score", "Legendescore"], ["pts", "Punten"], ["reb", "Rebounds"], ["ast", "Assists"], ["rings", "Titels"], ["mvp", "MVP's"]];
  const best = stints.reduce((a, b) => b.to - b.from > a.to - a.from ? b : a, stints[0] || { club: S.club }), col = club(best.club);
  return `<div class="band" style="${colours(col)}"><div class="bar"><span>${S.seasons.length ? `${S.seasons[0].y}–${S.year}` : S.year}</span><button data-a="home">Menu</button></div><div class="who"><div><h1>${esc(c.title)}</h1><p>${esc(S.name)}</p><p>${POS[S.sport][S.pos]}, ${esc(nationOf(S).n)}</p></div>${shirt(S.sport, col, S.name, S.num)}</div></div>
  <div class="pad" style="${colours(col)}"><div class="score"><span class="num">${nf(c.score, 1)}</span><span class="sub">legendescore<br>op 100</span></div><p class="text">${esc(c.text)}</p>${totalsHtml()}
  <h2>Het verhaal van ${esc(S.name)}</h2><div id="story">${storyHtml()}</div>
  <h2>Je plaats tussen de groten</h2><div class="tabs">${tabs.map(([k, l]) => `<button data-a="tab" data-v="${k}" aria-pressed="${tab === k}">${l}</button>`).join("")}</div><ol class="rank" id="rank">${rankHtml()}</ol><button class="btn plain" data-a="all">${all ? "Toon minder" : "Toon de hele lijst"}</button>
  <p class="sub small">De legendescore van echte spelers is onze eigen inschatting. ${F ? "Hun goals (club en land) zijn bij benadering" : "De cijfers van spelers die nog actief zijn, zijn bij benadering"}, stand eind 2026.</p>
  <h2>Trofeeën</h2>${S.trophies.length ? prizes(S.trophies, CUP) : '<p class="sub">De kast bleef leeg.</p>'}
  <h2>Individuele prijzen</h2>${S.awards.length ? prizes(S.awards, MEDAL) : '<p class="sub">Geen. Je was een ploegspeler.</p>'}
  <h2>Je shirts</h2><div class="rail" tabindex="0" role="group" aria-label="Shirts per club">${stints.map(s => `<div>${shirt(S.sport, club(s.club), S.name, S.num)}<b>${esc(s.club)}</b>${s.from}–${s.to}${s.loan ? ", huur" : ""}<br>${nf(s.v)} ${F ? (gk ? "keer de nul" : "goals") : "punten"}</div>`).join("")}</div>
  <h2>${F ? (gk ? "Keer de nul per seizoen" : "Goals per seizoen") : "Punten per wedstrijd"}</h2><div class="bars">${S.seasons.map(r => `<div><span>${seasonName(r.y)}</span><i style="--w:${val(r) / max * 100}%;--k:${club(r.club).a}"><b>${nf(val(r), F ? 0 : 1)}</b></i></div>`).join("")}</div>
  ${wealthHtml()}
  <h2>Alles op een rij</h2>${table()}
  <div class="foot"><button class="btn" data-a="new" data-v="${S.sport}">Nieuwe carrière</button><button class="btn plain" data-a="share">Resultaat kopiëren</button></div></div>`;
}
// ---------- je verhaal, per club of per jaar
let storyBy = "club", mtab = "verhaal";
const moment = (m, year) => `<li><b>${year ? esc(m.k || "Hoogtepunt") : seasonName(m.y)}</b><h4>${esc(m.t)}</h4>${m.s ? `<p>${esc(m.s)}</p>` : ""}${m.q ? `<p class="q">Jij koos: ${esc(m.q)}</p>` : ""}<p>${esc(m.x)}</p></li>`;
const won = l => l.length ? `<p class="won-list">${[...new Set(l.map(t => t.n))].map(n => { const k = l.filter(t => t.n === n).length; return esc(k > 1 ? `${k}× ${n}` : n); }).join(", ")}</p>` : "";
function pickBest(items, n) { // de zwaarste momenten, maar niet vier keer dezelfde bekerfinale
  const seen = {}, top = new Set(items.slice().sort((a, b) => (b.w || 0) - (a.w || 0)).filter(m => { const k = m.t.split(":")[0]; return (seen[k] = (seen[k] || 0) + 1) <= 1; }).slice(0, n)); return [items.filter(m => top.has(m)), items.filter(m => !top.has(m))]; }
function storyHtml() {
  upgrade(S); const F = S.sport === "f", gk = S.pos === "gk", ch = story(S);
  const tabs = `<div class="tabs">${[["club", "Per club"], ["jaar", "Per jaar"]].map(([k, l]) => `<button data-a="storyby" data-v="${k}" aria-pressed="${storyBy === k}">${l}</button>`).join("")}</div>`;
  const rest = (l, year) => l.length ? `<details><summary>Nog ${l.length} ${l.length === 1 ? "moment" : "momenten"}</summary><ol class="beats">${l.map(m => moment(m, year)).join("")}</ol></details>` : "";
  if (!ch.length) return '<p class="sub">Je verhaal begint bij je eerste contract.</p>';
  if (storyBy === "club") return tabs + ch.map((c, i) => { const [top, more] = pickBest(c.items, 5);
    return `<section class="chapter" style="${colours(club(c.club))}"><header>${shirt(S.sport, club(c.club), S.name, S.num)}<div><p>Hoofdstuk ${i + 1}, ${c.live ? `vanaf ${c.from}` : `${c.from}–${c.to}`}</p><h3>${esc(c.title)}</h3><p>${esc(c.club)}${c.loan ? " (huur)" : ""}</p></div></header>
    <p>${esc(c.intro)}${c.seasons.length ? ` ${esc(c.line)}.` : ""}</p>${won(c.tr)}${won(c.aw)}<ol class="beats">${top.map(m => moment(m)).join("")}</ol>${rest(more)}${c.outro ? `<p class="outro">${esc(c.outro)}</p>` : ""}</section>`; }).join("") + (S.done ? closing() : "");
  const all = ch.flatMap(c => c.items);
  return tabs + S.seasons.map((r, i) => { const items = all.filter(m => i === 0 ? m.y <= r.y : i === S.seasons.length - 1 && S.done ? m.y >= r.y : m.y === r.y), [top, more] = pickBest(items, 3);
    return `<section class="chapter year" style="${colours(club(r.club))}"><header><div><p>${seasonName(r.y)}, ${r.age} jaar, ${esc(r.club)}${r.loan ? " (huur)" : ""}</p><h3>${esc(r.h || (r.tr.length ? `Winnaar ${r.tr[0]}` : "Een seizoen"))}</h3></div></header>
    <p>${F ? `${r.apps} wedstrijden, ${gk ? `${r.clean} keer de nul` : `${count(r.goals, "goal")}, ${count(r.assists, "assist")}`}, ${r.rank}e in de stand` : `${nf(r.ppg, 1)} punten, ${nf(r.rpg, 1)} rebounds, ${nf(r.apg, 1)} assists, ${r.wins} zeges`}.</p>${won([...r.tr, ...r.aw].map(n => ({ n })))}<ol class="beats">${top.map(m => moment(m, 1)).join("")}</ol>${rest(more, 1)}</section>`; }).join("") + (S.done ? closing() : "");
}
const closing = () => { const e = epilogue(S); return e.length ? `<section class="closing"><h3>En daarna</h3>${e.map(x => `<p>${esc(x)}</p>`).join("")}</section>` : ""; };
function wealthHtml() {
  upgrade(S); const own = GOODS.filter(g => S.things[g.id]), fees = S.transfers.filter(t => t.fee), rows = [["Verdiend in je carrière", cash(S.earned)], ["Vermogen", cash(worth(S))]];
  if (fees.length) rows.push(["Alle transfersommen samen", cash(fees.reduce((a, t) => a + t.fee, 0))]);
  return `<h2>Wat je opbouwde</h2>${listing(rows)}${own.length ? `<ul class="owned">${own.map(g => `<li>${esc(g.n)} <span>${S.things[g.id]}</span></li>`).join("")}</ul>` : ""}${S.transfers.length ? `<h2>Je transfers</h2>${transfersHtml()}` : ""}`;
}
const transfersHtml = () => `<ul class="years">${S.transfers.map(t => `<li><b>${t.y}</b><span>${esc(t.from)} naar <strong>${esc(t.to)}</strong><br>${t.fee ? cash(t.fee) : t.kind === "trade" ? "trade" : "transfervrij"}</span></li>`).join("")}</ul>`;
function contractHtml() {
  if (!S.club) return '<p class="sub">Je hebt nog geen contract.</p>'; const F = S.sport === "f", y = Math.max(1, S.contract), rows = [["Club", S.club], ["Loon per jaar", cash(S.wage)], ["Loopt tot", `${S.year + y} (nog ${y} jaar)`], ["Bonus per prijs", S.bonus ? cash(S.bonus) : "geen"]];
  if (F) rows.push(["Afkoopsom", S.clause ? cash(S.clause) : "niet vastgelegd"], ["Marktwaarde", cash(valueOf(S))]); else rows.push(["Laatste jaar", S.popt ? "jij beslist" : "ligt vast"], ["Trade", S.flags.loyal ? "alleen als jij ja zegt" : "altijd mogelijk"]);
  rows.push(["Coach", S.names.coach], ["Agent", S.names.agent]);
  return `${listing(rows)}<p class="sub small">${F ? "Heb je nog een contract, dan moet een nieuwe club een transfersom betalen. Loopt het af, dan vertrek je gratis en kun je zelf meer vragen." : "In de NBA kun je geruild worden, tenzij je een no-tradeclausule hebt. Loopt je contract af, dan kies je zelf."}</p>${S.transfers.length ? `<h3>Je transfers</h3>${transfersHtml()}` : ""}`;
}
function menu(keep) {
  upgrade(S); const y = sheet.scrollTop, tabs = [["verhaal", "Verhaal"], ["cijfers", "Cijfers"], ["contract", "Contract"]];
  const h = mtab === "verhaal" ? `<div id="story">${storyHtml()}</div>` : mtab === "contract" ? contractHtml() : `${S.seasons.length ? totalsHtml() : '<p class="sub">Je eerste seizoen moet nog beginnen.</p>'}${S.trophies.length ? `<h3>Trofeeën</h3>${prizes(S.trophies, CUP)}` : ""}${S.awards.length ? `<h3>Individuele prijzen</h3>${prizes(S.awards, MEDAL)}` : ""}${S.seasons.length ? `<h3>Seizoenen</h3>${table()}` : ""}`;
  sheet.innerHTML = `<div style="${colours(colour())}"><div class="top"><h2>${esc(S.name)}, ${S.age} jaar</h2><button data-a="close">Sluiten</button></div><div class="tabs">${tabs.map(([k, l]) => `<button data-a="mtab" data-v="${k}" aria-pressed="${mtab === k}">${l}</button>`).join("")}</div>${h}
  <div class="foot"><button class="btn" data-a="close">Terug naar het spel</button><button class="btn plain" data-a="home">Naar het menu (blijft bewaard)</button>${S.seasons.length && S.card.type !== "after" ? '<button class="btn plain down" data-a="stop">Carrière nu beëindigen</button>' : ""}</div></div>`;
  if (!sheet.open) sheet.showModal(); sheet.scrollTop = keep === true ? y : 0;
}
// ---------- geld
let said = "";
function money(keep) {
  upgrade(S); const y = sheet.scrollTop, inv = Object.values(S.inv).reduce((a, b) => a + b, 0), staff = GOODS.filter(g => g.year && S.staff[g.id]).reduce((a, g) => a + costOf(S, g), 0);
  const item = g => { const c = costOf(S, g), has = S.things[g.id] || S.staff[g.id], can = S.money >= c;
    if (g.inv) { const v = S.inv[g.id] || 0; return `<li class="inv"><div><b>${g.n}</b><small>${g.d}</small>${v ? `<small class="now">Nu ${cash(v)}</small>` : ""}</div><div class="acts2"><button data-a="put" data-v="${g.id}:.25"${S.money < .01 ? " disabled" : ""} aria-label="Kwart van je geld in ${g.n}">+ 25%</button><button data-a="put" data-v="${g.id}:.5"${S.money < .01 ? " disabled" : ""} aria-label="Helft van je geld in ${g.n}">+ 50%</button>${v ? `<button data-a="put" data-v="${g.id}:-1" aria-label="${g.n} verkopen">Verkopen</button>` : ""}</div></li>`; }
    return `<li><div><b>${g.n}</b><small>${g.d}</small></div>${S.things[g.id] ? `<span class="got">Sinds ${S.things[g.id]}</span>` : `<button data-a="buy" data-v="${g.id}"${!has && !can ? " disabled" : ""}>${has ? "Stopzetten" : `${cash(c)}${g.year ? "<small>per jaar</small>" : ""}`}</button>`}</li>`; };
  sheet.innerHTML = `<div style="${colours(colour())}"><div class="top"><h2>Je geld</h2><button data-a="close">Sluiten</button></div><div class="purse"><div><span class="num">${cash(S.money)}</span><small>vrij te besteden</small></div>${inv ? `<div><span class="num">${cash(inv)}</span><small>geïnvesteerd</small></div>` : ""}</div>
  <p class="sub small" aria-live="polite">${said ? esc(said) : `Je verdient ${cash(S.wage)} per jaar${staff ? ` en betaalt ${cash(staff)} aan je team` : ""}. Je loon komt erbij aan het einde van elk seizoen.`}</p>
  ${[...new Set(GOODS.map(g => g.cat))].map(c => `<h3>${c}</h3><ul class="shop">${GOODS.filter(g => g.cat === c).map(item).join("")}</ul>`).join("")}</div>`;
  said = ""; if (!sheet.open) sheet.showModal(); sheet.scrollTop = keep === true ? y : 0;
}
function finish() { // één keer in de eregalerij
  if (!S.done || S.saved) return; S.saved = true; const t = totals(S);
  hall.push({ name: S.name, pos: POS[S.sport][S.pos], score: S.card.score, line: S.sport === "f" ? (S.pos === "gk" ? `${t.clean} keer de nul` : `${t.goals} goals`) + `, ${t.trophies} trofeeën${S.own ? ", eigen startpunt" : ""}` : `${nf(t.pts)} punten, ${t.count("league")} titels${S.own ? ", eigen startpunt" : ""}` });
  hall.sort((a, b) => b.score - a.score); hall = hall.slice(0, 20); store.set("eregalerij", hall); tab = "score"; all = false;
}
function render(top = true) {
  if (view !== "home" && view !== "setup" && !S) view = "home";
  app.className = "";
  app.innerHTML = view === "home" ? home() : view === "setup" ? setup() : play();
  if (top) scrollTo(0, 0);
}
function share(btn) {
  const t = totals(S), r = ranking(S).find(x => x.me).r, F = S.sport === "f";
  const text = `${S.name}, ${S.card.title.toLowerCase()} (${nf(S.card.score, 1)}/100)\n${F ? (S.pos === "gk" ? `${t.clean} keer de nul` : `${t.goals} goals, ${t.assists} assists`) : `${nf(t.pts)} punten, ${nf(t.reb)} rebounds, ${nf(t.ast)} assists`}\n${t.trophies} trofeeën, ${S.awards.length} individuele prijzen\nPlaats ${r} tussen de legendes. Kun jij beter?`;
  const ok = () => btn.textContent = "Gekopieerd", no = () => btn.textContent = "Kopiëren lukt hier niet";
  try { navigator.clipboard.writeText(text).then(ok, no); } catch { no(); }
}
let confirmStop = false;
const act = {
  home() { if (sheet.open) sheet.close(); view = "home"; render(); }, play() { view = "play"; render(); },
  new(v) { if (form.sport !== v || view !== "setup") { form.sport = v; form.pos = v === "f" ? "st" : "pg"; if (!(v === "f" ? NATIONS : HOOP_NATIONS).some(n => n.id === form.nat)) form.nat = "be"; } view = "setup"; render(); },
  pos(v) { form.pos = v; render(false); }, trait(v) { form.trait = v; render(false); },
  begin() { if (S && !S.done && !confirmStop) { confirmStop = true; const b = $("[data-a=begin]"); b.textContent = `Dit wist de carrière van ${S.name}. Toch beginnen?`; return; }
    confirmStop = false; S = create({ ...form, pot: form.ownPot ? form.pot : 0, start: form.ownStart ? form.start : 0, name: form.name.trim() || "Alex Peeters", num: form.num === "" ? 10 : form.num, seed: (Math.random() * 2 ** 31) | 0 }); save(); view = "play"; render(); },
  own(v) { const k = v.slice(0, -1); form[k === "pot" ? "ownPot" : "ownStart"] = v.endsWith("1"); fit(k); render(false); },
  comp() { const l = S.card && S.card.type === "season" && S.card.rec.lg; cv = { lg: l || S.lg || nationOf(S).home, tab: "stand", club: null }; showComp(); },
  ctab(v) { cv.tab = v; showComp(); }, cclub(v) { cv.y = sheet.open ? sheet.scrollTop : 0; if (!sheet.open) { cv = { lg: lgOf(v), tab: "stand", club: v, direct: true }; } else cv.club = v; showComp(); },
  cinfo(v) { cv = { lg: lgOf(v), tab: "stand", club: v, direct: true }; showComp(); }, cback() { if (cv.direct) return sheet.close(); const y = cv.y || 0; cv.club = null; showComp(); sheet.scrollTop = y; },
  pick(v) { choose(S, +v); finish(); save(); render(); }, next() { next(S); finish(); save(); render(); },
  menu() { menu(); }, mtab(v) { mtab = v; menu(); }, storyby(v) { storyBy = v; if (sheet.open) menu(true); else $("#story").innerHTML = storyHtml(); },
  money() { money(); }, buy(v) { const g = GOODS.find(x => x.id === v), had = S.staff[v]; if (buy(S, v)) said = had ? `${g.n}: stopgezet.` : g.year ? `${g.n} begint volgend seizoen.` : `${g.n}: geregeld.`; save(); render(false); money(true); },
  put(v) { const [id, p] = v.split(":"); invest(S, id, +p); said = +p < 0 ? "Verkocht. Het geld staat op je rekening." : "Geïnvesteerd. Na elk seizoen zie je wat het opbrengt."; save(); money(true); },
  close() { sheet.close(); }, tab(v) { tab = v; render(false); }, all() { all = !all; render(false); }, share(v, b) { share(b); },
  stop(v, b) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = "Zeker? Dit kan niet ongedaan gemaakt worden"; return; } sheet.close(); retire(S); save(); render(); }
};
// het startniveau kan nooit boven het potentieel liggen: de andere schuif volgt
function fit(k) { if (!(form.ownPot && form.ownStart) || form.start <= form.pot) return; if (k === "pot") form.start = form.pot; else form.pot = form.start; }
sheet.addEventListener("change", e => { if (e.target.id === "cl-lg") { cv.lg = e.target.value; showComp(); $("#cl-lg").focus(); } });
app.addEventListener("toggle", e => { if (e.target.matches(".adv")) form.adv = e.target.open; }, true);
document.addEventListener("click", e => { if (e.target === sheet) return sheet.close(); const b = e.target.closest("[data-a]"); if (b) act[b.dataset.a](b.dataset.v, b); });
app.addEventListener("input", e => { const t = e.target;
  if (t.type === "range") { form[t.id] = +t.value; fit(t.id); for (const k of ["pot", "start"]) if ($("#" + k)) { $("#" + k).value = form[k]; $(`#${k}-n`).textContent = form[k]; $(`#${k}-t`).textContent = levelText(form[k]); } return; }
  if (t.id === "num") t.value = t.value.replace(/\D/g, ""); if (t.id in form) { form[t.id] = t.id === "num" && t.value !== "" ? +t.value : t.value; const p = $("#preview"); if (p) p.innerHTML = preview(); } });
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(() => ({ S, form, view }));
const boot = d => { if (d && d.form) { S = d.S || S; form = d.form; view = d.view; } if (S && !S.done && !S.pl) { worldStart(S); save(); } if (S) load(S); render(); }; // oude carrières krijgen de competitie erbij
if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data);
if ("serviceWorker" in navigator) { try { navigator.serviceWorker.register("sw.js").catch(() => {}); } catch { /* geen offline versie op deze plek */ } }
})();
