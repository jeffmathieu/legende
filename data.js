// Clubs, landen en legendes. Clubregel: naam|sterkte|kleur 1|kleur 2|patroon
// Patronen: p effen, m mouwen, s strepen, h banen, v helften, b middenbaan, x sjerp
const LEAGUES = {
  ENG: { n: "Premier League", land: "Engeland", size: 20, cl: 5, el: 2, ec: 1, pay: 1.5, top: 26, cup: "FA Cup", low: 77, clubs: `
Arsenal|91|e30613|ffffff|m
Manchester City|90|6caddf|1c2c5b|p
Liverpool|88|c8102e|f6eb61|p
Chelsea|86|034694|ffffff|p
Manchester United|86|da291c|fbe122|p
Aston Villa|84|670e36|95bfe5|m
Newcastle United|83|ffffff|16181b|s
Tottenham Hotspur|82|ffffff|132257|p
Brighton|81|0057b8|ffffff|s
Bournemouth|81|da291c|16181b|s
Nottingham Forest|80|dd0000|ffffff|p
Crystal Palace|80|1b458f|c4122e|v
Everton|80|003399|ffffff|p
Fulham|79|ffffff|16181b|p
Brentford|79|e30613|ffffff|s
Sunderland|78|eb172b|ffffff|s
Leeds United|77|ffffff|1d428a|p
Coventry City|76|6cb4ee|ffffff|p
Hull City|75|f5a12d|16181b|s
Ipswich Town|75|1a4fa3|ffffff|m` },
  ESP: { n: "La Liga", land: "Spanje", size: 20, cl: 5, el: 2, ec: 1, pay: 1.1, top: 27, cup: "Copa del Rey", low: 74, clubs: `
FC Barcelona|91|004d98|a50044|s
Real Madrid|90|ffffff|b8963e|p
Atlético Madrid|86|cb3524|ffffff|s
Villarreal|82|ffe667|005187|p
Athletic Club|81|ee2523|ffffff|s
Real Betis|81|0bb363|ffffff|s
Real Sociedad|80|0067b1|ffffff|s
Valencia|78|ffffff|16181b|p
Sevilla|78|ffffff|d4021d|p
Celta de Vigo|78|8ac3ee|e5254e|p
Osasuna|76|d91a21|0a346f|p
Rayo Vallecano|76|ffffff|e53027|x
Espanyol|76|007fc8|ffffff|s
Getafe|75|005999|ffffff|p
Alavés|75|0761af|ffffff|s
Racing Santander|74|ffffff|1a8a4a|p
Deportivo|74|2a6ec6|ffffff|s
Levante|73|1b4fa0|a8123a|s
Elche|73|ffffff|0f7a3d|b
Málaga|72|6fb7e9|ffffff|s` },
  ITA: { n: "Serie A", land: "Italië", size: 20, cl: 4, el: 2, ec: 1, pay: .9, top: 24, cup: "Coppa Italia", low: 73, clubs: `
Inter|88|0068a8|16181b|s
Napoli|86|12a0d7|ffffff|p
AC Milan|85|fb090b|16181b|s
Juventus|85|ffffff|16181b|s
AS Roma|83|8e1f2f|f0bc42|p
Atalanta|82|1e71b8|16181b|s
Como|82|1f5fa8|ffffff|p
Bologna|80|a21c26|1a2f48|s
Lazio|80|87d8f7|ffffff|p
Fiorentina|79|592c82|ffffff|p
Torino|76|8a1e03|ffffff|p
Udinese|76|ffffff|16181b|s
Genoa|75|ad1919|002039|v
Cagliari|74|b01028|002350|v
Sassuolo|75|0fa653|16181b|s
Parma|74|ffffff|16181b|x
Lecce|73|ffe000|d01c2e|s
Monza|72|d8121a|ffffff|p
Venezia|72|16181b|f08030|p
Frosinone|72|ffd900|1c4fa0|p` },
  GER: { n: "Bundesliga", land: "Duitsland", size: 18, cl: 4, el: 2, ec: 1, pay: .95, top: 28, cup: "DFB-Pokal", low: 73, clubs: `
Bayern München|92|dc052d|ffffff|p
Borussia Dortmund|85|fde100|16181b|m
RB Leipzig|83|ffffff|dd0741|m
Bayer Leverkusen|83|e32221|16181b|p
VfB Stuttgart|81|ffffff|e32219|h
Eintracht Frankfurt|80|16181b|e1000f|s
Hoffenheim|79|1961b5|ffffff|p
SC Freiburg|79|e2001a|ffffff|p
Borussia Mönchengladbach|76|ffffff|16181b|p
Mainz 05|76|c3141e|ffffff|p
Werder Bremen|76|1d9053|ffffff|p
FC Köln|75|ffffff|ed1c24|p
Union Berlin|75|eb1923|ffffff|p
Schalke 04|74|004d9d|ffffff|p
Hamburger SV|75|ffffff|1a4fa3|p
Augsburg|75|ffffff|ba3733|p
Elversberg|72|ffffff|16181b|p
Paderborn|71|1553a0|16181b|h` },
  FRA: { n: "Ligue 1", land: "Frankrijk", size: 18, cl: 4, el: 1, ec: 1, pay: .7, top: 24, cup: "Coupe de France", low: 71, clubs: `
Paris Saint-Germain|92|004170|da291c|b
Olympique Marseille|82|ffffff|2faee0|p
Olympique Lyon|81|ffffff|1b3f94|p
AS Monaco|81|e51b22|ffffff|x
Lille|80|e01e13|20325f|p
RC Lens|80|ec1c24|ffe400|s
Strasbourg|79|009fe3|ffffff|p
Stade Rennais|78|e13327|16181b|v
Nice|77|e2001a|16181b|s
Toulouse|76|6e4b9e|ffffff|p
Brest|75|ed1c24|ffffff|p
Paris FC|77|1b2a5c|7fb2e5|p
Lorient|75|f47b20|16181b|p
Auxerre|73|ffffff|2060b0|p
Angers|72|16181b|ffffff|s
Le Havre|71|6db3e8|12284c|p
Troyes|70|1b57b0|ffffff|p
Le Mans|69|d62b11|ffd500|s` },
  BEL: { n: "Jupiler Pro League", land: "België", size: 18, cl: 2, el: 1, ec: 2, pay: .38, top: 21, cup: "Beker van België", low: 62, clubs: `
Club Brugge|78|0a7bc1|16181b|s
Union Saint-Gilloise|77|ffd500|1b4f9c|p
KRC Genk|73|1f4a9b|ffffff|p
Anderlecht|73|4f2d84|ffffff|p
AA Gent|72|1059a5|ffffff|p
Royal Antwerp|71|d4121b|ffffff|p
Standard Luik|69|e2001a|ffffff|p
KV Mechelen|68|ffdd00|d8121a|s
Sint-Truiden|68|ffe100|1c3f94|p
Charleroi|67|16181b|ffffff|s
OH Leuven|66|ffffff|1a7a3d|p
Westerlo|66|ffde00|12458c|p
Cercle Brugge|65|0b8a42|16181b|s
KV Kortrijk|63|d8121a|ffffff|p
KSK Beveren|63|ffe100|1553a0|p
Zulte Waregem|64|7a1020|3a9a4a|p
La Louvière|62|12804a|ffffff|p
Lommel SK|62|1f8a3c|ffffff|p` },
  NED: { n: "Eredivisie", land: "Nederland", size: 18, cl: 3, el: 1, ec: 2, pay: .42, top: 24, cup: "KNVB-beker", low: 63, clubs: `
PSV|80|ed1c24|ffffff|s
Feyenoord|78|e2001a|ffffff|v
Ajax|77|ffffff|d2122e|b
FC Twente|73|e30613|ffffff|p
AZ|73|e1001a|ffffff|p
FC Utrecht|72|e30613|ffffff|x
NEC|71|007a3d|e30613|b
sc Heerenveen|69|0067b1|ffffff|s
FC Groningen|69|00954c|ffffff|b
Sparta Rotterdam|67|ffffff|e2001a|s
Go Ahead Eagles|67|e30613|ffd500|p
PEC Zwolle|65|0057a8|ffffff|p
Fortuna Sittard|65|ffe100|138a45|p
Excelsior|63|e30613|16181b|v
Telstar|63|ffffff|d2122e|p
SC Cambuur|62|ffe100|1553a0|p
Willem II|62|ffffff|1b3f94|s
ADO Den Haag|61|1a7a45|ffd500|s` },
  POR: { n: "Primeira Liga", land: "Portugal", size: 18, cl: 2, el: 2, ec: 1, pay: .45, top: 25, cup: "Taça de Portugal", low: 65, clubs: `
Sporting CP|83|008057|ffffff|h
FC Porto|82|00428c|ffffff|s
Benfica|82|e83030|ffffff|p
SC Braga|77|dc0000|ffffff|m
Vitória Guimarães|72|ffffff|16181b|p
Famalicão|70|ffffff|1c4b9c|p
Santa Clara|69|d8121a|ffffff|p
Gil Vicente|69|d8121a|1b3f94|p
Moreirense|68|1a8a4a|ffffff|s
Estoril|67|ffe000|1b4fa0|p
Rio Ave|67|1a8a4a|ffffff|s
Arouca|67|ffe000|1b3f94|p
Casa Pia|66|16181b|ffffff|p
Estrela da Amadora|65|d8121a|1a8a4a|s
Alverca|65|d8121a|1b3f94|p
Nacional|64|ffffff|16181b|s
Marítimo|64|1a8a4a|d8121a|s
Académico de Viseu|63|16181b|ffffff|p` },
  TUR: { n: "Süper Lig", land: "Turkije", size: 18, cl: 2, el: 1, ec: 1, pay: .9, top: 24, cup: "Turkse beker", low: 66, clubs: `
Galatasaray|83|a90432|fdb912|v
Fenerbahçe|81|163962|ffed00|s
Beşiktaş|77|ffffff|16181b|s
Trabzonspor|76|7a1f3d|5fb3e0|s
Başakşehir|74|f26522|14284b|p
Samsunspor|72|d8121a|ffffff|p
Göztepe|71|ffe000|d8121a|s
Alanyaspor|69|f28c28|1a8a4a|p
Konyaspor|69|1a8a4a|ffffff|p
Rizespor|69|1a8a4a|1b4fa0|s
Kasımpaşa|68|1b3f94|ffffff|p
Kocaelispor|68|1a8a4a|16181b|s
Gaziantep|67|d8121a|16181b|s
Eyüpspor|66|7a4fa0|ffe000|p
Gençlerbirliği|66|d8121a|16181b|v
Amedspor|66|d8121a|1a8a4a|s
Çorum FK|64|d8121a|16181b|p
Erzurumspor|64|2a6ec6|ffffff|s` },
  KSA: { n: "Saudi Pro League", land: "Saoedi-Arabië", size: 18, cl: 0, el: 0, ec: 0, cont: "Aziatische Champions League", contStr: 76, pay: 4.5, top: 27, cup: "King's Cup", low: 64, clubs: `
Al-Hilal|82|1b4fa0|ffffff|p
Al-Nassr|80|fdd017|1b3f8b|p
Al-Ahli|80|0a7a43|ffffff|p
Al-Ittihad|78|16181b|ffd200|s
Al-Qadsiah|78|d8121a|ffd200|p
Neom SC|73|259eee|ffffff|p
Al-Ettifaq|72|1a8a4a|d8121a|p
Al-Shabab|72|ffffff|16181b|s
Al-Diriyah|71|5a2d81|ffffff|p
Al-Taawoun|69|ffd200|1b3f94|p
Al-Khaleej|67|ffd200|1a8a4a|p
Al-Fateh|66|1b8ac4|1a8a4a|p
Al-Fayha|66|f28c28|1b3f94|p
Al-Kholood|66|1a8a4a|d8121a|p
Al-Riyadh|64|d8121a|16181b|s
Al-Hazem|63|ffd200|b01028|p
Al-Faisaly|63|70111c|ffffff|p
Abha|62|8ec5ea|0d47a1|p` },
  USA: { n: "Major League Soccer", land: "de VS", size: 30, cl: 0, el: 0, ec: 0, cont: "CONCACAF Champions Cup", contStr: 73, pay: .9, top: 25, cup: "US Open Cup", low: 66, clubs: `
Inter Miami|77|f7b5cd|16181b|p
Los Angeles FC|74|16181b|c39e6d|p
LA Galaxy|71|ffffff|00245d|x
Seattle Sounders|73|5d9741|005595|p
New York City FC|71|6cace4|041e42|p
Atlanta United|70|80000a|16181b|s
Vancouver Whitecaps|73|ffffff|12284c|p
Nashville SC|73|ece83a|1f1646|p
FC Cincinnati|73|003087|fe5000|p
Columbus Crew|72|fedd00|16181b|p
Philadelphia Union|72|051f31|e0d0a6|b
Chicago Fire|72|c8102e|7ccdef|p
San Diego FC|72|f0eee8|f89e1a|p
Orlando City|71|60269e|f0d283|p
Charlotte FC|71|0085ca|ffffff|p
Minnesota United|71|585958|9bcde4|p
Portland Timbers|70|2c5234|c99700|p
Red Bull New York|70|ffffff|ba0c2f|p
Austin FC|69|00b140|16181b|s
FC Dallas|69|c6093b|001f5b|h
Houston Dynamo|69|ff6b00|101820|p
Real Salt Lake|69|a32035|daa900|p
San Jose Earthquakes|69|003da6|16181b|p
New England Revolution|69|022166|ce0e2d|p
Colorado Rapids|68|8a2432|8ab7e9|p
St. Louis City|68|ec1458|001544|p
Toronto FC|68|aa182c|ffffff|p
CF Montréal|67|003da6|16181b|s
Sporting Kansas City|67|a7c6ed|0a2240|p
D.C. United|67|16181b|d61018|p` },
  BRA: { n: "Brasileirão", land: "Brazilië", size: 20, cl: 0, el: 0, ec: 0, cont: "Copa Libertadores", contStr: 77, pay: .4, top: 20, cup: "Copa do Brasil", low: 70, clubs: `
Flamengo|81|c4161c|16181b|h
Palmeiras|81|006437|ffffff|p
Botafogo|77|16181b|ffffff|s
Fluminense|76|8a1538|006f42|s
São Paulo|76|ffffff|e2001a|h
Corinthians|76|ffffff|16181b|p
Santos|74|ffffff|16181b|p
Grêmio|74|0d80bf|16181b|s
Cruzeiro|78|1553b0|ffffff|p
Bahia|76|ffffff|1553b0|p
Atlético Mineiro|76|16181b|ffffff|s
Internacional|74|d8121a|ffffff|p
Vasco da Gama|74|16181b|ffffff|x
Red Bull Bragantino|74|ffffff|d8121a|p
Athletico Paranaense|73|d8121a|16181b|s
Mirassol|72|ffe000|1a8a4a|p
Vitória|71|d8121a|16181b|h
Coritiba|70|ffffff|12804a|h
Remo|68|14284b|ffffff|p
Chapecoense|67|12804a|ffffff|p` },
  ARG: { n: "Argentijnse Liga Profesional", land: "Argentinië", size: 30, cl: 0, el: 0, ec: 0, cont: "Copa Libertadores", contStr: 77, pay: .28, top: 19, cup: "Copa Argentina", low: 66, clubs: `
River Plate|78|ffffff|e2001a|x
Boca Juniors|76|103f79|f3b229|p
Racing Club|75|75c5f0|ffffff|s
Rosario Central|73|1c3f94|ffd500|s
Estudiantes|72|e2001a|ffffff|s
Independiente|71|d8121a|ffffff|p
Vélez Sarsfield|73|ffffff|1b4fa0|p
Lanús|72|8a1538|ffffff|p
Argentinos Juniors|71|d8121a|ffffff|x
Talleres|71|14284b|ffffff|s
San Lorenzo|70|1b3f94|d8121a|s
Belgrano|69|6fb7e9|ffffff|p
Defensa y Justicia|69|ffe000|1a8a4a|p
Huracán|69|ffffff|d8121a|p
Independiente Rivadavia|69|1b3f94|ffffff|p
Instituto|68|d8121a|ffffff|s
Newell's Old Boys|68|d8121a|16181b|v
Platense|68|ffffff|6a3a20|h
Tigre|68|1b3f94|d8121a|h
Gimnasia La Plata|68|ffffff|14284b|h
Unión|68|d8121a|ffffff|s
Banfield|67|1a8a4a|ffffff|s
Barracas Central|67|d8121a|ffffff|s
Atlético Tucumán|67|75c5f0|ffffff|s
Central Córdoba|66|16181b|ffffff|s
Sarmiento|65|1a8a4a|ffffff|p
Deportivo Riestra|65|16181b|ffffff|p
Gimnasia Mendoza|65|16181b|ffffff|s
Aldosivi|64|ffe000|1a8a4a|s
Estudiantes Río Cuarto|64|8ec5ea|ffffff|s` }
};

// Continentaal toernooi: c = eerste jaar, elke 4 jaar
const NATIONS = [
  ["be", "België", 84, "BEL", "EK", 2028], ["nl", "Nederland", 87, "NED", "EK", 2028],
  ["ar", "Argentinië", 91, "ARG", "Copa América", 2028], ["br", "Brazilië", 88, "BRA", "Copa América", 2028],
  ["co", "Colombia", 83, "BRA", "Copa América", 2028], ["dk", "Denemarken", 81, "NED", "EK", 2028],
  ["de", "Duitsland", 87, "GER", "EK", 2028], ["en", "Engeland", 90, "ENG", "EK", 2028],
  ["fr", "Frankrijk", 92, "FRA", "EK", 2028], ["gh", "Ghana", 76, "BEL", "Afrika Cup", 2028],
  ["it", "Italië", 84, "ITA", "EK", 2028], ["jp", "Japan", 82, "BEL", "Azië Cup", 2027],
  ["hr", "Kroatië", 83, "ITA", "EK", 2028], ["ma", "Marokko", 85, "FRA", "Afrika Cup", 2028],
  ["ng", "Nigeria", 80, "BEL", "Afrika Cup", 2028], ["no", "Noorwegen", 84, "NED", "EK", 2028],
  ["pt", "Portugal", 88, "POR", "EK", 2028], ["sn", "Senegal", 82, "FRA", "Afrika Cup", 2028],
  ["es", "Spanje", 92, "ESP", "EK", 2028], ["tr", "Turkije", 83, "TUR", "EK", 2028],
  ["us", "Verenigde Staten", 80, "USA", "Gold Cup", 2027]
].map(([id, n, s, home, cont, c]) => ({ id, n, s, home, cont, c }));

const HOOP_NATIONS = [["us", "Verenigde Staten", 95], ["au", "Australië", 84], ["be", "België", 74], ["ca", "Canada", 88], ["de", "Duitsland", 87], ["fr", "Frankrijk", 89],
  ["gr", "Griekenland", 84], ["it", "Italië", 80], ["lt", "Litouwen", 82], ["nl", "Nederland", 70], ["ng", "Nigeria", 76], ["rs", "Servië", 89], ["si", "Slovenië", 82], ["es", "Spanje", 84], ["tr", "Turkije", 84]
].map(([id, n, s]) => ({ id, n, s }));

// naam|bijnaam|sterkte|conference|kleur 1|kleur 2
const NBA = `
Atlanta Hawks|Hawks|80|E|e03a3e|fdb927
Boston Celtics|Celtics|86|E|007a33|ffffff
Brooklyn Nets|Nets|71|E|16181b|ffffff
Charlotte Hornets|Hornets|78|E|00788c|1d1160
Chicago Bulls|Bulls|74|E|ce1141|16181b
Cleveland Cavaliers|Cavaliers|83|E|860038|fdbb30
Detroit Pistons|Pistons|84|E|1d42ba|c8102e
Indiana Pacers|Pacers|79|E|002d62|fdbb30
Miami Heat|Heat|84|E|98002e|f9a01b
Milwaukee Bucks|Bucks|69|E|00471b|eee1c6
New York Knicks|Knicks|88|E|006bb6|f58426
Orlando Magic|Magic|81|E|0077c0|ffffff
Philadelphia 76ers|76ers|85|E|006bb6|ed174c
Toronto Raptors|Raptors|80|E|ce1141|16181b
Washington Wizards|Wizards|73|E|002b5c|e31837
Dallas Mavericks|Mavericks|78|W|00538c|b8c4ca
Denver Nuggets|Nuggets|86|W|0e2240|fec524
Golden State Warriors|Warriors|79|W|1d428a|ffc72c
Houston Rockets|Rockets|85|W|ce1141|ffffff
LA Clippers|Clippers|77|W|c8102e|1d428a
Los Angeles Lakers|Lakers|82|W|fdb927|552583
Memphis Grizzlies|Grizzlies|73|W|5d76a9|12173f
Minnesota Timberwolves|Timberwolves|83|W|0c2340|78be20
New Orleans Pelicans|Pelicans|73|W|0c2340|c8a769
Oklahoma City Thunder|Thunder|90|W|007ac1|ef3b24
Phoenix Suns|Suns|79|W|1d1160|e56020
Portland Trail Blazers|Trail Blazers|78|W|e03a3e|16181b
Sacramento Kings|Kings|66|W|5a2d81|ffffff
San Antonio Spurs|Spurs|91|W|16181b|c4ced4
Utah Jazz|Jazz|75|W|3e2680|f9a01b`;

const CLUBS = {};
for (const [lg, L] of Object.entries(LEAGUES)) for (const row of L.clubs.trim().split("\n")) {
  const [n, s, a, b, pat] = row.split("|");
  CLUBS[n] = { n, s: +s, lg, a: "#" + a, b: "#" + b, pat };
}
const TEAMS = {};
for (const row of NBA.trim().split("\n")) {
  const [n, nick, s, conf, a, b] = row.split("|");
  TEAMS[n] = { n, nick, s: +s, conf, a: "#" + a, b: "#" + b, pat: "p" };
}
// Haltes voor de NBA-draft
const ROUTES = {
  "Duke": { n: "Duke", a: "#00539b", b: "#ffffff", pat: "p" },
  "Kentucky": { n: "Kentucky", a: "#0033a0", b: "#ffffff", pat: "p" },
  "Gonzaga": { n: "Gonzaga", a: "#041e42", b: "#c8102e", pat: "p" },
  "Real Madrid Baloncesto": { n: "Real Madrid Baloncesto", a: "#ffffff", b: "#b8963e", pat: "p" }
};

const POS = {
  f: { st: "Spits", wg: "Vleugelaanvaller", mf: "Middenvelder", df: "Verdediger", gk: "Keeper" },
  b: { pg: "Point guard", sg: "Shooting guard", sf: "Small forward", pf: "Power forward", c: "Center" }
};
const TRAITS = {
  werker: ["Werkpaard", "Groeit sneller en blijft langer fit"],
  flair: ["Showman", "Geliefd bij fans, maakt meer punten en goals"],
  leider: ["Leider", "Krijgt de kleedkamer mee"],
  koel: ["IJskoud", "Op zijn best als het erop aankomt"]
};
const NAMES = {
  coach: ["Van Aerde", "Moretti", "Lindqvist", "Okafor", "Brandt", "Delcourt", "Ferreira", "Hughes", "Kovač", "Serrano", "Whitfield", "De Graaf", "Tessier", "Novak"],
  mate: ["Mendy", "Rojas", "Ilić", "Carter", "Bakker", "Santoro", "Diallo", "Hansen", "Peeters", "Moreira", "Walker", "Yılmaz", "Coleman", "Adeyemi"],
  agent: ["Bruno Costa", "Rachel Stein", "Marc Willems", "Dana Pierce", "Sofia Lenz"],
  rival: ["Milan Derks", "Andre Whitlock", "Sami Nouri", "Viktor Halden", "Dario Keller", "Eli Bastin"],
  mentor: ["Roger Claes", "Walter Price", "Etienne Marchal", "Gus Holloway", "Henk Vermeer"],
  journo: ["Nora Vance", "Felix Aerts", "Ingrid Solberg", "Tomas Reyes"],
  young: ["Junior Amani", "Tim Verbeke", "Leo Marques", "Jaylen Brooks", "Noah Fischer", "Kofi Mensah"]
};

/* Echte spelers. score = onze eigen inschatting (0-100). De andere cijfers zijn officiële doelpunten en prijzen, afgerond waar bronnen verschillen, stand eind 2026.
   voetbal: naam, score, goals, Champions Leagues/Europacups I, Ballons d'Or */
const LEGENDS_F = [
  ["Lionel Messi", 98, 936, 4, 8], ["Pelé", 96, 760, 0, 0], ["Cristiano Ronaldo", 96, 985, 5, 5], ["Diego Maradona", 95, 345, 0, 0],
  ["Johan Cruijff", 93, 400, 3, 3], ["Franz Beckenbauer", 91, 110, 3, 2], ["Zinédine Zidane", 90, 156, 1, 1], ["Ronaldo Nazário", 90, 414, 0, 2],
  ["Marco van Basten", 86, 300, 2, 3], ["Paolo Maldini", 86, 40, 5, 0], ["Xavi", 85, 118, 4, 0], ["Andrés Iniesta", 85, 93, 4, 0],
  ["Ronaldinho", 84, 300, 1, 1], ["Kylian Mbappé", 83, 430, 0, 0], ["Luka Modrić", 84, 140, 6, 1], ["Robert Lewandowski", 83, 780, 1, 0], ["Thierry Henry", 82, 411, 1, 0],
  ["Gianluigi Buffon", 82, 0, 0, 0], ["Manuel Neuer", 82, 0, 2, 0], ["Harry Kane", 80, 520, 0, 1], ["Kevin De Bruyne", 78, 200, 1, 0], ["Zlatan Ibrahimović", 78, 573, 0, 0],
  ["Wayne Rooney", 75, 366, 1, 0], ["Eden Hazard", 73, 200, 1, 0], ["Thibaut Courtois", 74, 0, 2, 0], ["Robin van Persie", 70, 327, 0, 0], ["Vincent Kompany", 67, 30, 0, 0],
  ["Romelu Lukaku", 64, 400, 0, 0], ["Klaas-Jan Huntelaar", 60, 430, 0, 0], ["Jan Vertonghen", 58, 60, 0, 0], ["Dries Mertens", 57, 260, 0, 0], ["Dirk Kuyt", 54, 300, 0, 0],
  ["Marouane Fellaini", 48, 110, 0, 0], ["Wesley Sonck", 40, 190, 0, 0]
].map(([n, score, goals, cl, bdo]) => ({ n, score, goals, cl, bdo }));
/* NBA: naam, score, punten, rebounds, assists, titels, MVP's (reguliere seizoen) */
const LEGENDS_B = [
  ["Michael Jordan", 98, 32292, 6672, 5633, 6, 5], ["LeBron James", 97, 43606, 12100, 12000, 4, 4], ["Kareem Abdul-Jabbar", 95, 38387, 17440, 5660, 6, 6],
  ["Bill Russell", 92, 14522, 21620, 4100, 11, 5], ["Magic Johnson", 92, 17707, 6559, 10141, 5, 3], ["Wilt Chamberlain", 91, 31419, 23924, 4643, 2, 4],
  ["Tim Duncan", 90, 26496, 15091, 4225, 5, 2], ["Larry Bird", 90, 21791, 8974, 5695, 3, 3], ["Kobe Bryant", 90, 33643, 7047, 6306, 5, 1], ["Shaquille O'Neal", 89, 28596, 13099, 3026, 4, 1],
  ["Stephen Curry", 89, 26600, 5000, 6700, 4, 2], ["Hakeem Olajuwon", 87, 26946, 13748, 3058, 2, 1], ["Kevin Durant", 86, 32900, 8300, 5200, 2, 1],
  ["Dirk Nowitzki", 82, 31560, 11489, 3651, 1, 1], ["Kevin Garnett", 81, 26071, 14662, 5445, 1, 1], ["Karl Malone", 81, 36928, 14968, 5248, 0, 2],
  ["Dwyane Wade", 77, 23165, 4933, 5701, 3, 0], ["James Harden", 77, 29500, 6700, 9000, 0, 1], ["Chris Paul", 77, 23000, 5700, 12552, 0, 0], ["John Stockton", 76, 19711, 4051, 15806, 0, 0],
  ["Allen Iverson", 74, 24368, 3394, 5624, 0, 1], ["Jason Kidd", 73, 17529, 8725, 12091, 1, 0], ["Ray Allen", 70, 24505, 5272, 4361, 2, 0], ["Tony Parker", 67, 19473, 3400, 7036, 4, 0],
  ["Carmelo Anthony", 69, 28289, 7808, 3422, 0, 0], ["Vince Carter", 62, 25728, 6606, 4714, 0, 0], ["Manu Ginóbili", 65, 14043, 3697, 4001, 4, 0], ["Andre Iguodala", 55, 13968, 6047, 5147, 4, 0],
  ["Joe Johnson", 50, 20407, 5001, 4917, 0, 0], ["Boris Diaw", 38, 8900, 4600, 3500, 1, 0]
].map(([n, score, pts, reb, ast, rings, mvp]) => ({ n, score, pts, reb, ast, rings, mvp }));
if (typeof module !== "undefined") module.exports = { LEAGUES, NATIONS, HOOP_NATIONS, CLUBS, TEAMS, ROUTES, POS, TRAITS, NAMES, LEGENDS_F, LEGENDS_B };
