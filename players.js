// Gemaakt door make-players.mjs. Bron: selecties en cijfers van ESPN, december 2026. Het niveau is onze eigen inschatting.
// club|naam,positie,geboortejaar,niveau (NBA ook punten, rebounds, assists)
const PLAYERS_F = `Bournemouth|Evanilson,st,99,83|Marcus Tavernier,mf,99,82|James Hill,df,2,80|Justin Kluivert,st,99,80|Djordje Petrovic,gk,99,79|António Silva,df,3,79|Tyler Adams,mf,99,78
Arsenal|Declan Rice,mf,99,89|Gabriel Magalhães,df,97,89|William Saliba,df,1,89|David Raya,gk,95,88|Bukayo Saka,wg,1,88|Martin Ødegaard,mf,98,87|Bruno Guimarães,mf,97,87|Viktor Gyökeres,wg,98,86
Aston Villa|Johan Manzambi,mf,5,84|Nicolas Jackson,st,1,84|Alysson,st,6,84|Amadou Onana,mf,1,82|Zion Suzuki,gk,2,82|Victor Lindelöf,df,94,82|Ian Maatsen,df,2,81
Brentford|Igor Thiago,st,1,83|Keane Lewis-Potter,st,1,80|Vitaly Janelt,mf,98,79|Kristoffer Ajer,df,98,78|Michael Kayode,df,4,77|Kevin Schade,mf,1,77|Caoimhín Kelleher,gk,98,76
Brighton|Pascal Gross,mf,91,83|Diego Gómez,mf,3,82|Maxim De Cuyper,df,0,81|Charalambos Kostoulas,st,7,81|Bart Verbruggen,gk,2,79|Luka Vušković,df,7,79|Georginio Rutter,wg,2,78
Chelsea|Cole Palmer,mf,2,88|Moisés Caicedo,mf,1,88|Morgan Rogers,mf,2,86|João Pedro,st,1,86|Emiliano Martínez,gk,92,85|Estêvão,wg,7,85|Levi Colwill,df,3,84|Josh Acheampong,df,6,83
Coventry City|Jack Rudoni,mf,1,77|Carl Rushworth,gk,1,76|Brandon Thomas-Asante,wg,98,76|Milan van Ewijk,df,0,75|Ethan Pinnock,df,93,74|Tatsuhiro Sakamoto,mf,96,74|Taiwo Awoniyi,st,97,73
Crystal Palace|Yéremy Pino,mf,2,81|Daichi Kamada,mf,96,80|Chris Richards,df,0,79|Tyrick Mitchell,df,99,79|Jørgen Strand Larsen,st,0,79|Jean-Philippe Mateta,st,97,78|Dean Henderson,gk,97,77
Everton|Thierno Barry,st,2,82|Kiernan Dewsbury-Hall,mf,98,80|Jordan Pickford,gk,94,79|Vitaliy Mykolenko,df,99,79|James Tarkowski,df,92,78|James Garner,mf,1,78|Tyrique George,st,6,77
Fulham|Bernd Leno,gk,92,79|Alex Iwobi,st,96,79|Josh King,mf,7,78|Sander Berge,mf,98,78|Rodrigo Muniz,st,1,78|Calvin Bassey,df,99,77|Antonee Robinson,df,97,76
Hull City|Oliver McBurnie,st,96,77|Mohamed Belloumi,st,2,76|Semi Ajayi,df,93,74|Regan Slater,mf,99,74|Konstantinos Tzolakis,gk,2,73|John Egan,df,92,73|Matt Crooks,mf,94,72
Ipswich Town|Leif Davis,df,99,76|Julio Enciso,mf,4,75|Emersonn,st,4,75|Dara O'Shea,df,99,74|Florentino,mf,99,73|Fatawu Issahaku,wg,4,73|Christian Walton,gk,95,72
Leeds United|Dominic Calvert-Lewin,st,97,79|Tarik Muharemovic,df,3,77|James Trafford,gk,2,76|Jayden Bogle,df,0,76|Ethan Ampadu,mf,0,75|Noah Okafor,st,0,75|Ao Tanaka,mf,98,74
Liverpool|Dominik Szoboszlai,mf,0,88|Florian Wirtz,mf,3,87|Alexander Isak,st,99,87|Ryan Gravenberch,mf,2,87|Bradley Barcola,wg,2,86|Alisson Becker,gk,92,86|Virgil van Dijk,df,91,86|Jérémy Jacquet,df,5,84
Manchester City|Erling Haaland,st,0,93|Gianluigi Donnarumma,gk,99,90|Rayan Cherki,mf,3,87|Enzo Fernández,mf,1,87|Jérémy Doku,wg,2,87|Joško Gvardiol,df,2,86|Marc Guéhi,df,0,86|Phil Foden,mf,0,85
Manchester United|Bruno Fernandes,mf,94,88|Bryan Mbeumo,st,99,85|Matheus Cunha,st,99,85|Senne Lammens,gk,2,84|Diogo Dalot,df,99,84|Youri Tielemans,mf,97,84|Harry Maguire,df,93,83
Newcastle United|Harvey Barnes,mf,97,84|Lewis Hall,df,4,83|Jacob Murphy,mf,95,83|Malick Thiaw,df,1,82|Lukás Hornícek,gk,2,81|Yoane Wissa,st,96,81|William Osula,wg,3,80
Nottingham Forest|Morgan Gibbs-White,mf,0,81|Dan Ndoye,st,0,80|Liam Delap,st,3,80|Xaver Schlager,mf,97,79|Matz Sels,gk,92,78|Neco Williams,df,1,78|Murillo,df,2,77
Sunderland|Trai Hume,df,2,79|Nordi Mukiele,df,97,78|Robin Roefs,gk,3,77|Enzo Le Fée,mf,0,77|Noah Sadiki,mf,4,76|Nilson Angulo,st,3,76|Wilson Isidor,st,0,76
Tottenham Hotspur|Sandro Tonali,mf,0,86|Micky van de Ven,df,1,85|Omar Marmoush,st,99,85|Jan Paul van Hecke,df,0,82|Mohammed Kudus,mf,0,82|Antonín Kinsky,gk,3,80|Dominic Solanke,st,97,79
Alavés|Lucas Boyé,st,96,77|Ángel Pérez,df,2,75|Toni Martínez,st,97,75|Nahuel Tenaglia,df,96,74|Antonio Sivera,gk,96,73|Pablo Ibáñez,mf,98,73|Antonio Blanco,mf,0,72
Athletic Club|Nico Williams,wg,2,85|Unai Simón,gk,97,85|Álex Berenguer,st,95,83|Oihan Sancet,mf,0,81|Aymeric Laporte,df,94,80|Yuri Berchiche,df,90,79|Robert Navarro,mf,2,79
Atlético Madrid|Julián Álvarez,st,0,88|Jan Oblak,gk,93,86|Cristian Romero,df,98,85|Alejandro Grimaldo,df,95,84|Álex Baena,mf,1,84|Lee Kang-In,mf,1,84|Giuliano Simeone,st,2,84
FC Barcelona|Lamine Yamal,wg,7,94|Raphinha,wg,96,91|Pedri,mf,2,91|Rodri,mf,96,89|Fermín López,mf,3,87|Joan García,gk,1,87|Pau Cubarsí,df,7,87|Jules Koundé,df,98,86|Frenkie de Jong,mf,97,86|Anthony Gordon,wg,1,85
Celta de Vigo|Andrei Radu,gk,97,78|Ilaix Moriba,mf,3,78|Ferran Jutglà,st,99,78|Pablo Durán,st,1,77|Javi Rueda,df,2,76|Hugo Álvarez,mf,3,76|Javi Rodríguez,df,3,75
Deportivo|Pierre-Emerick Aubameyang,st,89,76|Mario Soriano Carreno,mf,2,74|Bil Nsongo,st,4,74|Giacomo Quagliata,df,0,73|Leo Román,gk,0,72|Lorenzo Amatucci,mf,4,72|José María Giménez,df,95,71
Elche|Fer Niño,st,0,74|Germán Valera,st,2,73|Víctor Chust,df,0,72|Buba Sangaré,df,7,72|Matías Dituro,gk,87,71|Gonzalo Villar,mf,98,71|Javier Morcillo,mf,6,70
Espanyol|Roberto Fernández,st,2,78|Javi Hernandez,mf,4,76|Omar El Hilali,df,3,75|Edu Expósito,mf,96,75|Roger Hinojo,df,5,74|Bryan Zaragoza,wg,1,74|Ángel Fortuño,gk,1,73
Getafe|Martín Satriano,st,1,76|Enes Ünal,st,97,75|David Soria,gk,93,74|Ramón Terrats,mf,0,74|Andrés García,df,3,73|Johan Mojica,df,92,73|Nemanja Gudelj,mf,91,72
Levante|Roger Brugué,mf,96,74|Iván Romero,st,1,73|Adrián de la Fuente,df,99,72|Jon Ander Olasagasti,mf,0,72|Mathew Ryan,gk,92,71|Nacho Pérez,df,8,71|Petar Ratkov,st,3,71
Málaga|Adrián Niño,st,4,74|Alfonso Herrero,gk,94,72|Ángel Recio,df,3,71|David Larrubia,wg,2,71|Carlos Dotor,mf,1,70|Pablo Martínez,mf,98,70|Rafa Garrido,df,4,69
Osasuna|Ante Budimir,st,91,78|Alejandro Catena,df,94,76|Jon Moncayola,mf,98,75|Rubén García,mf,93,75|Enzo Boyomo,df,1,74|Moi Gómez,wg,94,74|Sergio Herrera,gk,93,73
Racing Santander|Yassir Zabiri,st,5,78|Sergio Canales,mf,91,75|Iñigo Vicente,wg,98,74|Julen Agirrezabala,gk,0,73|Jorge Salinas,df,7,72|Iván Martín,mf,99,72|Pablo Ramon,df,1,71
Rayo Vallecano|Sergio Camello,st,1,78|Jorge de Frutos,st,97,77|Álvaro García,mf,92,76|Adrià Pedrosa,df,98,75|Unai López,mf,95,75|Andrei Ratiu,df,98,74|Emil Audero,gk,97,73
Real Betis|Isco,mf,92,82|Abde Ezzalzouli,st,1,81|Cucho Hernández,st,99,81|Álvaro Valles,gk,97,80|Héctor Bellerín,df,95,79|Marc Bartra,df,91,79|Pablo Fornals,mf,96,79
Real Madrid|Kylian Mbappé,st,98,93|Jude Bellingham,mf,3,90|Federico Valverde,mf,98,89|Vinícius Júnior,wg,0,89|Thibaut Courtois,gk,92,89|Arda Güler,mf,5,87|Yan Diomande,wg,6,86|Bernardo Silva,mf,94,84|Endrick,st,6,84|Dean Huijsen,df,5,84|Ibrahima Konaté,df,99,84
Real Sociedad|Mikel Oyarzabal,wg,97,85|Luka Sucic,mf,2,81|Carlos Soler,mf,97,80|Jon Martín,df,6,79|Orri Óskarsson,st,4,79|Álex Remiro,gk,95,78|Jon Aramburu,df,2,77
Sevilla|Juan Iglesias,df,98,78|Youssouf Fofana,mf,99,78|Felix Correia,st,1,78|Enrique Salas,df,2,77|Isaac Romero,st,0,77|Lucien Agoumé,mf,2,76|Odisseas Vlachodimos,gk,94,75
Valencia|Javi Guerra,mf,3,78|Arnaut Danjuma,st,97,78|Stole Dimitrievski,gk,93,77|Pepelu,mf,98,77|José Gayà,df,95,76|César Tárrega,df,2,76|Umar Sadiq,st,97,76
Villarreal|Georges Mikautadze,st,0,84|Alberto Moleiro,mf,3,83|Pape Gueye,mf,99,82|Ayoze Pérez,wg,93,81|Alex Freeman,df,4,80|Carlos Romero,df,1,80|Péter Gulácsi,gk,90,79
AC Milan|Mike Maignan,gk,95,86|Christian Pulisic,mf,98,85|Gonçalo Ramos,st,1,84|Diego Moreira,st,4,84|Koni De Winter,df,2,83|Luka Modrić,mf,85,82|Mario Gila,df,0,82
AS Roma|Donyell Malen,st,99,84|Rodrigo Mora,mf,7,84|Bryan Cristante,mf,95,83|Paulo Dybala,wg,93,82|Mario Hermoso,df,95,82|Wesley,df,3,81|Mile Svilar,gk,99,80
Atalanta|Nikola Krstovic,st,0,84|Charles De Ketelaere,st,1,83|Nicola Zalewski,mf,2,82|Eljif Elmas,mf,99,82|Davide Zappacosta,df,92,80|Giorgio Scalvini,df,3,80|Marco Carnesecchi,gk,0,79
Bologna|Tommaso Pobega,mf,99,81|Nicolò Cambiaghi,wg,0,80|Federico Bernardeschi,st,94,80|Juan Miranda,df,0,79|Nadir Zortea,df,99,78|Lewis Ferguson,mf,99,78|Łukasz Skorupski,gk,91,77
Cagliari|Daniel Maldini,st,1,75|Michel Adopo,mf,0,74|Elia Caprile,gk,1,73|Alessandro Romano,mf,6,73|Zé Pedro,df,97,72|Paul Mendy,wg,7,72|Adam Obert,df,2,71
Como|Nico Paz,mf,4,86|Tasos Douvikas,st,99,84|Jacobo Ramón,df,5,82|Yan Couto,df,2,81|Lucas Da Cunha,mf,1,81|Jean Butez,gk,95,80|Assane Diao,st,5,80
Fiorentina|Franco Mastantuono,wg,7,81|Mateo Pellegrino,st,1,80|Álex Jiménez,df,5,79|Radu Dragusin,df,2,78|David de Gea,gk,90,77|Cher Ndour,mf,4,77|Nicolò Fagioli,mf,1,76
Frosinone|Romano Schmid,mf,0,73|Giacomo Calo,mf,97,73|Antonio Raimondo,st,4,73|Farès Ghedjemis,wg,2,72|Anthony Oyono,df,1,70|Gabriele Bracaglia,df,3,70|Lorenzo Palmisani,gk,4,69
Genoa|Vitinha,st,0,91|Milutin Osmajic,st,99,76|Mikael Ellertsson,mf,2,75|Johan Vásquez,df,98,74|Justin Bijlow,gk,98,73|Alessandro Marcandalli,df,2,73|Morten Frendrup,mf,1,72
Inter|Lautaro Martínez,st,97,88|Alessandro Bastoni,df,99,87|Marcus Thuram,st,97,86|Nicolò Barella,mf,97,86|Federico Dimarco,df,97,86|Josep Martínez,gk,98,84|Andy Diouf,mf,3,84
Juventus|Kenan Yıldız,st,5,86|Bremer,df,97,85|Guglielmo Vicario,gk,96,84|Weston McKennie,mf,98,84|Randal Kolo Muani,st,98,84|Douglas Luiz,mf,98,83|Pierre Kalulu,df,0,82
Lazio|Tijjani Noslin,st,99,82|Mattia Zaccagni,mf,95,81|Gustav Isaksen,st,1,81|Davide Frattesi,mf,99,80|Romano Floriani,df,3,78|Nuno Tavares,df,0,78|Christos Mandas,gk,1,77
Lecce|Wladimiro Falcone,gk,95,73|Danilo Veiga,df,2,73|Antonino Gallo,df,0,72|Lassana Coulibaly,mf,96,72|Youssef Maleh,mf,98,71|Willem Geubbels,st,1,71|Konan N’Dri,st,0,70
Monza|Gustavo Varela,st,5,75|Ricardo Mangas,df,98,72|Jay Robinson,st,7,72|Eddy Kouadio,df,6,71|Ebenezer Akinsanmiro,mf,4,70|Manga Foe Ondoa,mf,5,70|Demba Thiam,gk,98,69
Napoli|Scott McTominay,mf,96,85|Kevin De Bruyne,mf,91,84|Giovanni Di Lorenzo,df,93,84|Amir Rrahmani,df,94,84|Rasmus Højlund,st,3,84|Matteo Politano,wg,93,84|Vanja Milinković-Savić,gk,97,83
Parma|Enrico Del Prato,df,99,74|Mariano Troilo,df,3,74|Mandela Keita,mf,2,73|Simone Lontani,st,8,73|Giovanni Fabbian,mf,3,72|El Bilal Toure,wg,1,72|Edoardo Corvi,gk,1,71
Sassuolo|Armand Laurienté,st,98,76|Nemanja Matic,mf,88,75|Sebastiano Esposito,st,2,75|Kristian Thorstvedt,mf,99,74|Arijanet Muric,gk,98,73|Josh Doig,df,2,73|Jay Idzes,df,0,72
Torino|Ché Adams,st,96,77|Rolando Mandragora,mf,97,76|Giovanni Simeone,st,95,76|Gvidas Gineitis,mf,4,75|Pietro Comuzzo,df,5,74|Saúl Coco,df,99,74|Lucas Perri,gk,97,73
Udinese|Jurgen Ekkelenkamp,mf,0,77|Hassane Kamara,df,94,76|James Abankwah,df,4,75|Jesper Karlström,mf,95,75|Maduka Okoye,gk,99,74|Keinan Davis,wg,98,74|Bayo Youssouf,wg,97,73
Venezia|Antoine Hainaut,df,2,73|Akor Adams,st,0,72|Filip Stankovic,gk,2,71|Enrique Perez,mf,97,71|Simon Sohm,mf,1,70|John Yeboah,st,0,70|Juan Jesus,df,91,69
Union Berlin|Janik Haberer,mf,94,76|Michel Aebischer,mf,97,75|Frederik Ronnow,gk,92,74|Tom Rothe,df,4,74|Leopold Querfeld,df,3,74|Emmanuel Latte Lath,st,99,73|Livan Burcu,st,4,72
Bayer Leverkusen|Patrik Schick,st,96,84|Afonso Moreira,st,5,84|Ibrahim Maza,mf,5,83|Miguel Gutiérrez,df,1,82|Aleix García,mf,97,82|Jarell Quansah,df,3,81|Mark Flekken,gk,93,80
Bayern München|Michael Olise,wg,1,91|Harry Kane,st,93,91|Luis Díaz,wg,97,88|Joshua Kimmich,mf,95,88|Jamal Musiala,mf,3,88|Dayot Upamecano,df,98,87|Jonathan Tah,df,96,86|Lennart Karl,wg,8,84|Manuel Neuer,gk,86,83
Borussia Dortmund|Nico Schlotterbeck,df,99,86|Gregor Kobel,gk,97,86|Serhou Guirassy,st,96,85|Felix Nmecha,mf,0,84|Maximilian Beier,wg,2,84|Jobe Bellingham,mf,5,83|Kouakou Gadou,df,7,82
Borussia Mönchengladbach|Wael Mohya,mf,8,77|Joe Scally,df,2,76|Florian Neuhaus,mf,97,76|Kevin Diks,df,96,75|Shuto Machino,st,99,75|Isac Lidberg,st,98,74|Daniel Batz,gk,91,73
Eintracht Frankfurt|Younes Ebnoutalib,st,3,82|Jonathan Burkardt,st,0,81|Can Uzun,mf,5,80|Raphael Onyedika,mf,1,79|Noah Atubolu,gk,2,78|Robin Koch,df,96,78|Lilian Brassier,df,99,77
Augsburg|Fabian Rieder,mf,2,77|Michael Gregoritsch,st,94,76|Robin Fellhauer,mf,98,75|Hennes Behrens,df,5,74|Finn Dahmen,gk,98,73|Marius Wolf,df,95,73|Rodrigo Ribeiro,st,5,72
FC Köln|Said El Mala,mf,6,77|Linton Maina,mf,99,75|Mikey Moore,st,7,75|Marius Bulter,st,93,74|Jahmai Simpson-Pusey,df,5,73|Borna Sosa,df,98,73|Marvin Schwäbe,gk,95,72
Hamburger SV|Albert Grønbaek,mf,1,76|Daniel Heuer Fernandes,gk,92,75|David Møller Wolfe,df,2,74|Zakaria El Ouahdi,df,1,74|Martin Adeline,mf,3,73|Terem Moffi,st,99,73|Patson Daka,st,98,72
Mainz 05|Phillip Tietz,st,97,78|Anthony Caci,df,97,77|Sheraldo Becker,wg,95,76|Nadiem Amiri,mf,96,75|Stefan Posch,df,97,74|Kaishu Sano,mf,0,74|Robin Zentner,gk,94,73
RB Leipzig|Antonio Nusa,wg,5,84|Christopher Nkunku,st,97,84|Ezechiel Banzuzi,mf,5,83|Rômulo,st,2,83|Willi Orbán,df,92,81|David Raum,df,98,81|Maarten Vandevoordt,gk,2,80
SC Freiburg|Igor Matanovic,st,3,81|Yuito Suzuki,mf,1,80|Maximilian Eggestein,mf,96,79|Derry Scherhant,wg,2,78|Mio Backhaus,gk,4,77|Matthias Ginter,df,94,77|Philipp Lienhart,df,96,76
Paderborn|Stefano Marino,st,4,72|Santiago Castaneda,mf,4,71|Steffen Tigges,st,98,71|Jano Ter Horst,df,2,70|Nahuel Nicolas Noll,gk,3,69|Tjark Scheller,df,2,69|Raphael Obermair,mf,96,68
Elversberg|Francis-Ikechukwu Onyeka,mf,7,73|Lukas Petkov,wg,0,73|Felix Keidel,df,3,72|Maurice Krattenmacher,mf,5,72|Lasse Günther,df,3,70|David Mokwa,st,4,70|Nicolas Kristof,gk,99,69
Schalke 04|Adil Aouchiche,mf,2,75|Nikola Katic,df,96,74|Kenan Karaman,st,94,74|Loris Karius,gk,93,73|Hasan Kurucay,df,97,72|Soufian El-Faouzi,mf,2,72|Hwang Hee-Chan,st,96,72
Hoffenheim|Adam Daghim,st,5,80|Adam Hlozek,st,2,80|Vladimír Coufal,df,92,78|Leon Avdullahu,mf,4,78|Oliver Baumann,gk,90,77|Bambasé Conté,mf,3,77|Koki Machida,df,97,76
VfB Stuttgart|Ermedin Demirovic,st,98,82|Maximilian Mittelstädt,df,97,81|Chris Führich,mf,98,81|Bilal El Khannouss,mf,4,80|Jeff Chabot,df,98,79|Deniz Undav,wg,96,79|Dennis Seimen,gk,5,78
Werder Bremen|Niclas Füllkrug,st,93,79|Marco Grüll,wg,98,77|Ludovit Reis,mf,0,76|Chuki,mf,4,75|Karl Hein,gk,2,74|Marco Friedl,df,98,74|Amos Pieper,df,98,73
Auxerre|Cameron Archer,st,1,75|Romain Faivre,mf,98,73|Danny Namaso,st,0,73|Naouirou Ahamada,mf,2,72|Lamine Sy,df,2,71|Fredrik Oppegard,df,2,71|Paul Nardi,gk,94,70
AS Monaco|Matthis Abline,st,3,82|Vanderson,df,1,81|Názinho,df,3,80|Lamine Camara,mf,4,80|Lukas Hradecky,gk,89,79|Denis Zakaria,mf,96,79|Paris Brunner,st,6,79
Angers|Amine El Ouazzani,st,1,74|Branco van den Boomen,mf,95,72|Anthony Lopes,gk,90,71|Amine Sbaï,wg,0,71|Ousmane Camara,df,3,70|Yassin Belkhdim,mf,2,70|Joseph Kalulu Kyatengwa,df,4,69
Brest|Ludovic Ajorque,st,94,77|Kamory Doumbia,mf,3,76|Pathé Mboup,st,3,75|Joris Chotard,mf,1,74|Egil Selvik,gk,97,73|Gautier Lloris,df,95,73|Bradley Locko,df,2,72
Le Havre|Josh Maja,st,98,72|Mbwana Samatta,st,92,71|Ahmed Touba,df,98,70|Ayumu Seko,df,0,70|Amir Richardson,mf,2,69|Simon Ebonog,mf,4,69|Arnaud Bodart,gk,98,68
Le Mans|Louis Mafouta,st,94,70|Lucas Calodat,df,2,69|Lucas Bretelle,mf,2,68|Dame Guèye,st,95,68|Rayan Bamba,df,4,67|Jean Vercruysse,mf,0,67|Nicolas Kocik,gk,98,66
RC Lens|Florian Thauvin,wg,93,82|Matthieu Udol,df,96,80|Abdallah Sima,st,1,80|Robin Risser,gk,4,79|Ruben Aguilar,df,93,78|Michaël Cuisance,mf,99,78|Yassine Titraoui,mf,3,77
Lille|Nathan Ngoy,df,3,80|Hákon Haraldsson,mf,3,80|Nabil Bentaleb,mf,94,79|Olivier Giroud,st,86,79|Berke Özer,gk,0,78|Alexsandro,df,99,78|Ayase Ueda,st,98,78
Lorient|Jean-Victor Makengo,mf,98,76|Montassar Talbi,df,98,75|Dembo Sylla,df,2,74|Noah Cadiou,mf,98,74|Mamadou Koné,st,6,74|Yvon Mvogo,gk,94,73|Ibrahima Baldé,st,3,72
Olympique Lyon|Zachary Athekame,df,4,82|Corentin Tolisso,mf,94,81|Ernest Nuamah,st,3,81|Felix Bacher,df,0,80|Dominik Greif,gk,97,79|Tanner Tessmann,mf,1,79|Keito Nakamura,st,0,78
Olympique Marseille|Amine Gouiri,st,0,84|Amine Harit,mf,97,82|Igor Paixão,st,0,82|Himad Abdelli,mf,99,81|Jeffrey de Lange,gk,98,80|CJ Egan-Riley,df,3,80|Nayef Aguerd,df,96,79
Nice|Elye Wahi,st,3,79|Jonathan Clauss,df,92,78|Mohamed Amoura,st,0,77|Youssouf Ndayishimiye,mf,98,76|Sofiane Diop,mf,0,76|Yehvann Diouf,gk,99,75|Niels Nkounkou,df,0,74
Paris FC|Lassine Sinayoko,st,99,80|Maxime López,mf,97,77|Pablo Pagis,wg,2,77|Diego Coppola,df,3,76|Kevin Trapp,gk,90,75|Ilan Kebbal,mf,98,75|Hamari Traoré,df,92,74
Paris Saint-Germain|Vitinha,mf,0,91|Ousmane Dembélé,wg,97,91|Achraf Hakimi,df,98,90|Khvicha Kvaratskhelia,wg,1,90|Désiré Doué,wg,5,89|Nuno Mendes,df,2,89|Willian Pacho,df,1,88|João Neves,mf,4,88|Warren Zaïre-Emery,mf,6,86|Marquinhos,df,94,86|Ferran Torres,st,0,84|Matvei Safonov,gk,99,84
Stade Rennais|Esteban Lepaul,st,0,81|Boulaye Dia,st,96,79|Sebastian Szymanski,mf,99,78|Mahamadou Nagida,df,5,77|Adrien Thomasson,mf,93,77|Charlie Cresswell,df,2,76|Brice Samba,gk,94,75
Strasbourg|Gessime Yassine,st,5,80|Giovanni Reyna,mf,2,79|Conrad Harder,st,5,79|Filip Jørgensen,gk,2,78|Sebastian Nanasi,mf,2,78|Oso,df,3,77|Karim Coulibaly,df,7,76
Toulouse|Casper Tengstedt,st,0,78|Thomas Jørgensen,mf,5,77|Cristian Cásseres Jr.,mf,0,76|Jacen Russell-Rowe,st,2,75|Mark McKenzie,df,99,74|Christ Tapé,df,6,74|Guillaume Restes,gk,5,73
Troyes|Antoine Mille,mf,97,71|Mouhamed Diop,mf,0,70|Lucas Maronnier,df,0,69|Adrien Monfray,df,90,69|Kandet Diawara,wg,0,69|Renaud Ripart,st,93,68|Hillel Konaté,gk,94,67
Anderlecht|Mihajlo Cvetkovic,st,7,74|Ali Maamar,df,5,73|Colin Coosemans,gk,92,72|Léo Pétrot,df,97,72|Adriano Bertaccini,st,0,72|Lukás Ambros,mf,4,71|Mario Stroeykens,mf,4,70
Royal Antwerp|Michael Frey,st,94,72|Taishi Nozawa,gk,2,71|Modibo Fofana,mf,7,71|Snayder Porozo,mf,7,70|Ibrahim Salah,st,1,70|Rein Van Helden,df,2,69|Semm Renders,df,7,68
Cercle Brugge|Steve Ngoura,st,5,67|Gary Magnée,df,99,65|Babatunde Akinsola,st,3,65|Geoffrey Kondo,df,2,64|Gaëtan Coucke,gk,98,63|Lukas Mondele,mf,4,63|Luke Le Roux,mf,0,62
Club Brugge|Nicolo Tresoldi,st,4,81|Carlos Forbs,wg,4,79|Hans Vanaken,mf,92,78|Hugo Vetlesen,mf,0,78|Yann Sommer,gk,88,77|Joaquin Seys,df,5,76|Brandon Mechele,df,93,75
AA Gent|Tiago Araújo,df,1,73|Momodou Sonko,st,5,72|Davy Roef,gk,94,71|Siebe van der Heyden,df,98,71|Mathias Delorge-Knieper,mf,4,70|Ibrahima Cisse,st,7,70|Leo Da Silva Lopes,mf,98,69
KV Kortrijk|Goduine Koyalipou,st,0,63|Thierry Ambrose,st,97,63|James Willy Ndjeungoue,df,3,62|Brecht Dejaegere,mf,91,62|Harrison Murray-Campbell,df,6,61|Ken Masui,mf,1,61|Marko Ilic,gk,98,60
KV Mechelen|Myron van Brederode,st,3,69|Thérence Koudou,mf,4,68|Simion Michez,mf,2,68|José Marsà,df,2,67|Luc Marijnissen,df,3,66|Cedric Jan Van Meirvenne,st,0,66|Nacho Miras,gk,97,65
Westerlo|Norman Bassette,st,4,68|Shunsuke Saito,st,5,67|Cisse Sandra,mf,3,66|Andreas Jungdal,gk,2,65|Ibrahima Fofana,df,2,64|Cameron Congreve,mf,4,64|Lasse Flö,df,5,63
Lommel SK|Don-Angelo Konadu,st,6,64|Jason Van Duiven,df,5,62|Lucas Schoofs,mf,97,62|Stredair Appuah,wg,4,61|Matthias Pieklak,gk,6,60|Tom Reyners,mf,0,60|Timothy Eyoma,df,0,59
OH Leuven|Wouter George,mf,2,67|Davis Opoku,df,7,66|William Balikwisha,st,99,66|Siebe Schrijvers,mf,96,65|Robin Mirisola,st,6,65|Dani van den Heuvel,gk,3,64|Roggerio Nyakossi,df,4,63
La Louvière|Mustapha Ubandoma,st,4,64|Marcos Peano,gk,98,62|Elias Filet,st,2,62|Shaquil Delos,df,99,61|Marius Courcoul,df,7,60|Ismaila Coulibaly,mf,0,60|Mame Ndiaga Wade,mf,0,59
KRC Genk|Rafiu Durosinmi,st,3,75|Junya Ito,wg,93,74|Bryan Heynen,mf,97,73|Josué Ndenge,df,6,72|Joris Kayembe,df,94,71|Daan Heymans,mf,99,71|Lucca Kiaba Mounganga,gk,8,70
Charleroi|Aurelien Scheidler,st,98,69|Freddy Mbemba,st,2,68|Jakob Romsaas,mf,4,67|Kevin Guiton,df,96,66|Cheick Keita,df,3,65|Amine Boukamir,mf,6,65|Mohamed Koné,gk,2,64
Sint-Truiden|Ilias Sebaoui,st,1,70|Samed Bazdar,st,4,69|Ryan Merlen,mf,2,68|Robert-Jan Vanwesemael,df,2,67|Abdoulage Sissako,mf,98,67|Leo Brian Kokubo,gk,1,66|Visar Musliu,df,94,65
Standard Luik|Adnane Abid,mf,3,71|Dennis Dargahi,st,97,70|Salieu Drammeh,mf,3,69|Ibe Hautekiet,df,2,68|Matthieu Epolo,gk,5,67|Ibrahim Karamoko,df,1,67|Bernard Nguene,st,6,66
Union Saint-Gilloise|Besfort Zeneli,mf,2,78|Relebohile Mofokeng,st,4,78|Louis Patris,df,1,77|Guilherme Smith,mf,3,76|Raul Florucz,st,1,76|Hervé Koffi,gk,96,75|Massiré Sylla,df,5,74
KSK Beveren|Chris Lokesa,st,4,64|Jearl Margaritha,st,0,64|Christophe Janssens,df,98,62|Christian Brüls,mf,88,62|Johannes Schenk,gk,3,61|Sieben Dewaele,mf,99,61|Laurent Jans,df,92,60
Zulte Waregem|Anosike Ementa,wg,2,66|Tobias Hedl,st,3,65|Marley Aké,mf,1,64|Thomas Claes,mf,4,63|Yannick Cappelle,df,3,62|Jakob Kiilerich,df,0,62|Brent Gabriel,gk,99,61
ADO Den Haag|Evan Rottier,wg,2,62|Yannick Eduardo,st,6,62|Juho Kilo,mf,2,61|Kilian Nikiema,gk,3,60|Pascal Mulder,df,99,59|Milan Hokke,df,3,59|Jalen Hawkins,mf,1,58
AZ|Mexx Meerdink,st,3,75|Ro-Zangelo Daal,st,4,74|Mateo Chávez,df,4,73|Peer Koopmeiners,mf,0,72|Jari De Busser,gk,99,71|Dave Kwakman,mf,4,71|Elijah Dijkstra,df,6,70
Ajax|Julian Brandt,mf,96,79|Tolu Arokodare,st,0,78|Oscar Gloukh,mf,4,77|Youri Baas,df,3,76|Lucas Rosa,df,0,75|Steven Berghuis,wg,91,75|Marc-André ter Stegen,gk,92,74
Excelsior|Irakli Yegoian,mf,4,65|Aymen Sliti,st,6,64|Rick Meissen,df,2,62|Lennard Hartjes,mf,3,62|Stijn van Gassel,gk,96,61|Casper Widell,df,3,61|David Garden,st,4,61
FC Groningen|Thom Van Bergen,st,4,72|Brynjólfur Willumsson,st,0,71|Pelle Clement,mf,96,68|Tika De Jonge,mf,3,68|Etienne Vaessen,gk,95,67|Thijmen Blokzijl,df,5,67|Marco Rente,df,97,67
FC Twente|Wout Weghorst,st,92,75|Sondre Ørjasaeter,wg,3,74|Daouda Weidmann,mf,3,73|Ramiz Zerrouki,mf,98,72|Robin Pröpper,df,93,71|Bart van Rooij,df,1,71|Joel Drommel,gk,96,70
FC Utrecht|Yoann Cathline,st,2,73|Artem Stepanov,st,7,73|Dani de Wit,mf,98,72|Siebe Horemans,df,98,71|Arthur Zagre,df,1,70|Joris van Overeem,mf,94,70|Vasilios Barkas,gk,94,69
Feyenoord|Gjivai Zechiël,mf,4,80|Anis Hadj Moussa,st,2,79|Luciano Valente,mf,3,78|Nacho Ferri,st,4,78|Givairo Read,df,6,77|Mika Mármol,df,1,76|Tjark Ernst,gk,3,75
Fortuna Sittard|Mohamed Ihattaren,mf,2,66|Anthony Descotte,st,3,66|Shiloh ’t Zand,mf,3,65|Ivo Pinto,df,90,64|Justin Hubner,df,3,63|Lequincio Zeefuik,st,4,63|Mattijs Branderhorst,gk,93,62
Go Ahead Eagles|Sören Tengstedt,mf,0,69|Mathis Suray,wg,1,68|Victor Edvardsen,st,96,67|Alfons Sampsted,df,98,66|Joris Kramer,df,96,65|Melle Meulensteen,mf,99,65|Kjetil Haug,gk,98,64
sc Heerenveen|Jacob Trenskow,st,0,71|Dylan Vente,st,99,70|Ringo Meerveld,mf,2,69|Maxence Rivera,mf,2,69|Oliver Braude,df,4,67|Sam Kersten,df,98,67|Bernt Klaverboer,gk,5,66
NEC|Noé Lebreton,mf,4,71|Tjaronn Chery,mf,88,71|Bryan Linssen,st,90,71|Dušan Tadić,st,88,70|Gonzalo Crettaz,gk,0,69|Deveron Fonville,df,3,69|Ahmetcan Kaplan,df,3,68
PEC Zwolle|Dylan Mbayo,wg,1,66|Nick Viergever,df,89,65|Jasper Schendelaar,gk,0,64|Olivier Aertssen,df,4,64|Thijs Oosting,mf,0,64|Sydney van Hooijdonk,st,0,63|Tobias Sommer,mf,1,62
PSV|Guus Til,mf,97,82|Sven Mijnans,mf,0,81|Ruben Van Bommel,st,4,81|Ricardo Pepi,st,3,80|Sergiño Dest,df,0,79|Mauro Júnior,df,99,78|Matej Kovár,gk,0,77
SC Cambuur|Rafik El Arguioui,mf,5,64|Ilyes Hamache,st,3,63|Nicolas Binder,st,2,62|Morgan Costarelli,df,5,61|Ismaël Baouf,df,6,60|Nicky Souren,mf,99,60|Thijs Jansen,gk,1,59
Sparta Rotterdam|Milan Zonneveld,st,3,69|Bas Kuipers,df,94,67|Marvin Young,df,5,67|Isaac Babadi,mf,5,66|Shunsuke Mito,wg,2,66|Jens Toornstra,mf,89,65|Filip Bednarek,gk,92,64
Telstar|Patrick Brouwer,wg,1,64|Abdelnour Soualhia,df,1,63|Tyrone Owusu,mf,99,63|Ronald Koeman,gk,95,62|Marvin Peersman,df,91,61|Nils Rossen,mf,4,61|Rui Mendes,st,99,61
Willem II|Devin Haen,st,4,63|Hidde ter Avest,df,97,62|Nathan Tjoe-A-On,df,1,61|Uriel Van Aalst,mf,6,61|Calvin Twigt,mf,3,60|Jaden Slory,st,5,60|Maxime Delanghe,gk,1,59
Académico de Viseu|André Clóvis,st,97,64|Cihan Kahraman,mf,98,63|João Guilherme,mf,0,63|Anthony Correia,df,99,62|Ewerton,gk,98,61|Robinho,wg,97,61|Niklaos Michelis,df,1,60
Alverca|Chiquinho,wg,0,66|Figueiredo,st,1,65|Isaac James,df,4,64|Ian Luccas,mf,3,64|Matheus Mendes,gk,99,63|Davy Gui,mf,6,63|Diogo Spencer,df,4,62
Arouca|Barbero,st,98,69|Näis Djouahra,wg,99,67|José Fontán,df,0,66|Taichi Fukui,mf,4,66|Tiago Esgaio,df,95,65|Espen Van Ee,mf,3,65|Ignacio De Arruabarrena,gk,97,64
Benfica|Vangelis Pavlidis,st,98,84|Gianluca Prestianni,st,6,84|Alexander Bah,df,97,82|Clément Lenglet,df,95,81|Rafa Silva,mf,93,81|Georgiy Sudakov,mf,2,80|Samuel Soares,gk,2,79
SC Braga|Pau Víctor,st,1,79|Ricardo Horta,st,94,77|Bernardo,gk,2,76|João Moutinho,mf,86,76|Víctor Gómez,df,0,75|Gorby,mf,2,75|Gustaf Lagerbielke,df,0,74
Nacional|Miguel Baeza,mf,0,65|Zé Vitor,df,1,64|Renato Marin,gk,6,63|Markus Jensen,mf,5,63|William Kokolo,df,0,62|Pablo Ruan,st,3,62|Song Min-Kyu,st,99,61
Casa Pia|David Sousa,df,1,66|Henrique Araújo,wg,2,66|André Geraldes,df,91,65|Silvi Clua,mf,5,65|Lawrence Ofori,mf,98,64|Benjamin Pauwels,st,4,64|Patrick Sequeira,gk,99,63
Estoril|Yanis Begraoui,st,1,68|João Carvalho,mf,97,67|Ricard Sánchez,df,0,66|Jordan Holsgrove,mf,99,66|Ferro,df,97,65|André Lacximicant,wg,1,65|Joel Robles,gk,90,64
Estrela da Amadora|Leandro Antonetti,st,3,66|Ianis Stoica,st,2,66|Lovro Zvonarek,mf,5,65|Leo Linck,gk,1,64|Luan Patrick,df,2,63|Rafa Soares,df,95,63|Eddy Doué,mf,5,62
Famalicão|Georgios Koutsias,st,4,72|Sorriso,st,1,70|Rodrigo Pinheiro,df,2,69|Mathias De Amorim,mf,4,69|Lazar Carevic,gk,99,68|Pedro Bondo,df,4,68|Tom van de Looi,mf,99,67
FC Porto|Gabri Veiga,mf,2,84|Victor Froholdt,mf,6,83|Pepê,wg,97,82|Borja Sainz,st,1,82|Jakub Kiwior,df,0,80|Jan Bednarek,df,96,80|Diogo Costa,gk,99,79
Gil Vicente|Murilo,wg,94,70|Gil Martins,mf,6,69|Lucão,gk,1,68|Buatu,df,93,68|Hector Hernández,st,95,68|Ricardo Esgaio,df,93,67|Santi García,mf,1,66
Marítimo|Paulo Henrique,df,96,64|Martín Tejón,mf,4,64|Vladan Danilovic,mf,99,63|Adrián Butzke,st,99,63|Romain Correia,df,99,62|Simo,st,99,62|Alfonso Pastor,gk,0,61
Moreirense|Nile John,mf,3,69|Tiago Andrade,st,5,68|Leonardo Vonic,st,3,68|Manuel Mendonça,mf,5,67|André Ferreira,gk,96,66|Dinis Pinto,df,0,66|Gilberto Batista,df,3,65
Rio Ave|Diogo Bezerra,wg,2,68|Jalen Blesa,st,1,67|Francisco Petrasso,df,2,66|Andreas Ntoi,df,3,66|Ennio van der Gouw,gk,0,65|Georgios Liavas,mf,1,65|Diogo Nascimento,mf,2,64
Santa Clara|Gonçalo Paciência,st,94,70|Djé,mf,3,69|Vinícius Lopes,st,99,69|Pedro Pacheco,df,97,68|Guilherme Romão,df,97,67|Pedro Ferreira,mf,98,67|Lucas França,gk,96,66
Sporting CP|Rodrigo Zalazar,mf,99,84|Luis Suárez,st,97,84|Geny Catamo,mf,1,83|Iván Fresneda,df,4,82|Gonçalo Inácio,df,1,81|Flávio Gonçalves,st,7,81|Rui Silva,gk,94,80
Vitória Guimarães|Samu,mf,96,73|Gonçalo Nogueira,mf,3,72|Gustavo da Silva,st,99,72|Tony Strata,df,4,71|Oliwier Zych,gk,4,70|Oumar Camara,st,7,70|João Mendes,df,0,69
Alanyaspor|Florent Hadergjonaj,df,94,69|Gaïus Makouta,mf,97,69|Ruan,st,5,69|Nuno Lima,df,1,68|Paulo Victor,gk,87,67|Baran Gezek,mf,5,67|Arda Usluoglu,st,6,66
Amedspor|Gift Orban,st,2,69|Dia Saba,mf,92,67|Samuel Ballet,st,1,66|Rayan Raveloson,mf,97,65|Alban Lafont,gk,99,64|David Bates,df,96,64|Umut Meras,df,95,63
Beşiktaş|Dušan Vlahović,st,0,82|Leandro Trossard,wg,94,82|Orkun Kökçü,mf,0,78|Amir Murillo,df,96,77|Junior Olaitan,mf,2,76|Alexander Nübel,gk,96,75|Ridvan Yilmaz,df,1,74
Rizespor|Qazim Laçi,mf,96,70|Ali Sowe,st,94,70|Ibrahim Olawoyin,wg,97,69|Mithat Pala,mf,0,68|Yahia Fofana,gk,0,67|Zakaria Ariss,df,4,67|Modibo Sagnan,df,99,66
Erzurumspor|Eren Tozlu,st,90,65|Amar Gerxhaliu,df,2,64|Miguel Cardoso,mf,94,64|Guram Giorbelidze,df,96,63|Ertugrul Taskiran,gk,89,62|Brandon Baiye,mf,0,62|Ibrahim Diabate,st,99,61
Eyüpspor|Zak Jules,df,97,66|David Costa,mf,4,66|Charles-Andre Raux Yao,mf,1,65|Ahmed Abdullahi,st,4,65|Anil Yasar,df,2,64|Yusuf Barasi,st,3,64|Emre Bilgin,gk,4,63
Fenerbahçe|Mason Greenwood,st,1,83|Irfan Can Kahveci,mf,95,82|Milan Škriniar,df,95,81|Romelu Lukaku,wg,93,80|Ederson,gk,93,79|N'Golo Kanté,mf,91,78|Archie Brown,df,2,78
Galatasaray|Victor Osimhen,st,98,87|Rafael Leão,wg,99,85|Gabriel Sara,mf,99,84|Lucas Torreira,mf,96,83|Davinson Sánchez,df,96,82|Uğurcan Çakır,gk,96,81|Abdülkerim Bardakçi,df,94,80
Gaziantep|Deian Sorescu,df,97,68|Kacper Kozlowski,mf,3,67|Alexandru Maxim,gk,7,66|Myenty Abena,df,94,66|Victor Gidado,mf,4,65|Halil Dervisoglu,st,99,65|Serdar Dursun,st,91,64
Gençlerbirliği|Franco Tongya,mf,2,67|Ogulcan Ülgün,mf,98,66|Adama Traoré,wg,95,66|Irfan Can Egribayat,gk,98,65|Tiago Gouveia,st,1,65|Thalisson Kelven,df,98,64|Metehan Baltaci,df,2,63
Göztepe|Juan,st,2,73|André Henrique,st,1,72|Alexis Antunes,mf,0,71|Rhaldney,mf,98,70|Taha Altikardes,df,3,69|Malcom Bokele,df,0,69|Arda Ozcimen,gk,2,68
Başakşehir|Eldor Shomurodov,st,95,76|Andreas Skov Olsen,mf,99,74|Olivier Kemen,mf,96,73|Ivan Brnic,wg,1,73|Muhammed Sengezer,gk,97,72|Emin Bayram,df,3,72|Michal Karbownik,df,1,71
Kasımpaşa|Adrian Benedyczak,st,0,70|Cláudio Winck,df,94,68|Matei Ilie,df,2,67|Elson Mendes Da Silva,mf,5,67|Haris Hajradinovic,mf,94,67|Andreas Gianniotis,gk,92,66|Jesurun Rak-Sakyi,wg,2,65
Kocaelispor|Berkan Kutlu,mf,98,70|Gonçalo Santos Sousa,wg,6,68|Serhat Öztasdelen,gk,4,67|Anfernee Dijksteel,df,96,67|Makana Baku,mf,98,66|Florian Ayé,st,97,66|Ugur Kaan Yildiz,df,2,65
Konyaspor|Deniz Turuc,wg,93,70|Jackson Muleka,st,99,69|Arthur Masuaku,df,93,68|Melih Ibrahimoglu,mf,0,68|Bahadir Han Güngördü,gk,96,67|Rajmund Tóth,mf,4,67|Ugurcan Yazgili,df,99,66
Samsunspor|Logi Tomasson,df,0,73|Tanguy Coulibaly,st,1,73|Mohamed Bayo,st,98,72|Josafat Mendes,df,2,71|Antoine Sekongo,mf,4,71|Emre Kilinc,mf,94,70|Okan Kocuk,gk,95,69
Trabzonspor|Mohamed Salah,wg,92,85|Ernest Muçi,mf,1,77|Wagner Pina,df,2,76|Chibuike Nwaiwu,df,3,75|Ozan Tufan,mf,95,75|Paul Onuachu,st,94,74|André Onana,gk,96,73
Çorum FK|Jesús Ramírez,st,98,66|Alexandros Kyziridis,st,0,65|Andrei Borza,df,5,63|Mohammed Diomande,mf,1,63|Marcos Felipe,gk,96,62|Hrvoje Smolcic,df,0,62|Ylber Ramadani,mf,96,61
Abha|Donovan Léon,gk,92,62|Michy Batshuayi,st,93,62|Mohammad Al-Dawsari,df,99,61|Alimani Gory,st,96,61|Juriën Gaari,df,93,60|Feras Al Ghamdi,mf,99,60|Loreintz Rosier,mf,98,59
Al-Ahli|Ivan Toney,st,96,82|Francisco Trincão,st,99,82|Eduard Spertsyan,mf,0,80|Saad Balobaid,df,0,79|Valentin Atangana,mf,5,79|Roger Ibañez,df,98,78|Édouard Mendy,gk,92,77
Al-Diriyah|Darwin Núñez,st,99,81|Clayton Diandy,st,6,72|Idrissa Gueye,mf,89,71|Chancel Mbemba,df,94,70|Óscar Rodríguez,mf,98,70|Berat Djimsiti,df,93,69|Nikola Vasilj,gk,95,68
Al-Ettifaq|Bersant Celina,mf,96,73|Abdullah Khateeb,df,95,72|Álvaro Medrán,mf,94,72|Jack Hendry,df,95,71|Khalid Al-Ghannam,st,0,70|Moussa Dembélé,st,96,70|Marek Rodák,gk,96,69
Al-Faisaly|Alexandre Mendy,st,94,65|Andrei Girotto,df,92,63|Théo Bongonda,st,95,63|Abdoulaye Seck,df,92,62|Jaime Seoane,mf,97,61|Flávio,mf,96,61|Mohammed Al-Hasawi,gk,88,60
Al-Fateh|Lukás Haraslín,mf,96,67|Mourad Batna,wg,90,67|Wilfried Kanga,st,98,66|Mihai Lixandru,mf,1,65|Adrian Semper,gk,98,64|Kennedy Boateng,df,96,64|Abdulelah Al Khaibari,df,97,63
Al-Fayha|Hugo Moura,mf,98,67|Fashion Sakala,st,97,66|Lázaro,st,2,66|Alfa Semedo,mf,97,65|Orlando Mosquera,gk,94,64|Mohammed Al Baqawi,df,95,64|Ahmed Bamasud,df,95,63
Al-Hazem|Afimico Pululu,st,99,64|Aboubacar Bah,mf,5,63|Ahmed Al-Nakhli,df,2,62|Bonheur Mugisha,mf,0,62|Saud Al Rashed,df,98,61|Aboubacar Diakite,st,6,61|Jindrich Stanek,gk,96,60
Al-Hilal|Gabriel Martinelli,st,1,84|Ollie Watkins,st,95,83|Rúben Neves,mf,97,82|Sergej Milinković-Savić,mf,95,81|Mohammed Mahzari,df,2,81|Kalidou Koulibaly,df,91,80|Yassine Bounou,gk,91,79
Al-Ittihad|Youssef En-Nesyri,st,97,81|Steven Bergwijn,st,97,79|Houssem Aouar,mf,98,78|Abdi Faris,df,99,77|Predrag Rajkovic,gk,95,76|Danilo Pereira,df,91,76|Mukhtar Ali,mf,97,75
Al-Khaleej|Joshua King,st,92,68|Omar Mascarell,mf,93,67|Musa Barrow,st,98,67|Rebocho,df,95,66|Anthony Moris,gk,90,65|Mohammed Khubrani,df,93,65|Majed Kanabah,mf,93,64
Al-Kholood|Julien Domingues,st,95,68|Iker Kortajarena,mf,0,67|Coba da Costa,st,2,66|Shaquille Pinas,df,98,65|Hamed Al-Shanqiti,gk,5,64|Mansour Camara,df,7,64|John Buckley,mf,99,63
Al-Nassr|João Félix,wg,99,81|Samú Costa,mf,0,81|Cristiano Ronaldo,st,85,80|Bento,gk,99,79|Nawaf Boushal,df,99,79|Abdulelah Al-Amri,df,97,78|Abdullah Al-Khaibari,mf,96,77
Al-Qadsiah|Tijjani Reijnders,mf,98,84|Julián Quiñones,st,97,80|Mateo Retegui,st,99,79|Mohammed Abu Al-Shamat,mf,2,78|Gastón Álvarez,df,0,76|Nacho,df,90,76|Koen Casteels,gk,92,75
Al-Riyadh|Teddy Okou,st,98,65|Trézéguet,mf,94,64|Bernard Mensah,mf,94,64|Rodrigo Abascal,df,94,63|Milan Borjan,gk,87,62|Leandro Antunes,st,97,62|Mohammed Alkhaibari,df,2,61
Al-Shabab|Yannick Carrasco,mf,93,74|Josh Brownhill,mf,95,73|Roger Martínez,st,94,72|Ricardo Mathias,st,6,71|Mory Diaw,gk,93,70|Dhari Al Anazi,df,0,70|Mohammed Al Thani,df,97,69
Al-Taawoun|Abderrazak Hamdallah,st,90,70|Aschraf El Mahdioui,mf,96,69|Mailson,gk,96,68|Marin Petkov,wg,3,68|Zineddine Belaïd,df,99,67|Al Mufarrij,df,96,67|Nedim Bajrami,mf,99,66
Neom SC|Alexandre Lacazette,st,91,75|Saïd Benrahma,st,95,74|Abdulmalik Al Oyayari,df,3,72|Malang Sarr,df,99,72|Amadou Koné,mf,5,72|Marcin Bulka,gk,99,71|Valentin Vada,mf,96,70
Atlanta United|Alexey Miranchuk,mf,95,71|Miguel Almirón,wg,94,71|Tomás Jacob,df,4,70|Elías Baez,df,4,69|Lucas Hoyos,gk,89,68|Tristan Muyumba,mf,97,68|Breel Embolo,st,97,67
Austin FC|Facundo Torres,wg,0,70|Myrto Uzuni,st,95,70|Jon Gallagher,df,96,68|Joseph Rosales,mf,0,68|Brad Stuver,gk,91,67|Guilherme Biro,df,0,67|Ilie Sánchez,mf,90,66
CF Montréal|Prince Owusu,st,97,69|Matthew Longstaff,mf,0,67|Luca Petrasso,df,0,66|Victor Loturi,mf,1,66|Brayan Vera,df,99,65|Daniel Ríos,st,95,65|Thomas Gillier,gk,4,64
Charlotte FC|Pep Biel,mf,96,73|Idan Toklomati,st,4,72|Ashley Westwood,mf,90,71|Kristijan Kahlina,gk,92,70|Morrison Agyemang,df,4,69|Nathan Byrne,df,92,69|Allan Saint-Maximin,wg,97,69
Chicago Fire|Robert Lewandowski,st,88,80|Maren Haile-Selassie,mf,99,74|Philip Zinckernagel,wg,94,73|Anton Saletros,mf,96,71|Chris Brady,gk,4,70|Jack Elliott,df,95,70|Andrew Gutman,df,96,69
Colorado Rapids|Paxten Aaronson,mf,3,69|Wayne Frederick,mf,4,68|Darren Yapi,st,4,68|Rob Holding,df,95,67|Miguel Navarro,df,99,66|Georgi Minoungou,wg,2,66|Nico Hansen,gk,1,65
Columbus Crew|Taha Habroune,mf,6,73|Sean Zawadzki,mf,0,72|Patrick Schulte,gk,1,71|Steven Moreira,df,94,71|Malte Amundsen,df,98,70|Gonzalo Tapia,st,2,70|Anass Zaroury,st,0,69
D.C. United|Tai Baribo,st,98,69|Keisuke Kurokawa,df,97,67|Lucas Bartlett,df,97,66|João Peglow,wg,2,66|Sean Johnson,gk,89,65|Jackson Hopkins,mf,4,65|Brandon Servania,mf,99,64
FC Cincinnati|Evander,mf,98,75|Kévin Denkey,st,0,74|Pavel Bucha,mf,98,73|Tom Barlow,st,95,73|Roman Celentano,gk,0,71|Bryan Ramirez,df,0,71|Kyle Smith,df,4,70
FC Dallas|Petar Musa,st,98,71|Joaquín Valiente,mf,1,70|Kaick,mf,5,69|Logan Farrington,st,1,69|Shaq Moore,df,96,67|Osaze Urhoghide,df,0,67|Daniel,gk,94,66
Houston Dynamo|Guilherme Augusto,st,95,71|Mateusz Bogusz,mf,1,69|Jonathan Bond,gk,93,68|Lawrence Ennali,wg,2,68|Lucas Halter,df,0,67|Héctor Herrera,mf,90,67|Agustín Resch,df,2,66
Inter Miami|Lionel Messi,st,87,84|Rodrigo De Paul,mf,94,79|Casemiro,mf,92,78|Dayne St. Clair,gk,97,77|Luis Suárez,st,87,76|Ian Fray,df,2,76|Micael,df,0,74
LA Galaxy|Marco Reus,mf,89,75|Joseph Paintsil,st,98,72|Justin Haak,mf,1,71|Harbor Miller,df,7,70|João Klauss,st,97,70|JT Marcinkowski,gk,97,69|Jakob Glesnes,df,94,68
Los Angeles FC|Son Heung-Min,wg,92,80|Denis Bouanga,st,94,76|Hugo Lloris,gk,86,75|Mathieu Choinière,mf,99,74|Mark Delgado,mf,95,73|Ryan Porteous,df,99,72|Eddie Segura,df,97,71
Minnesota United|Kelvin Yeboah,st,0,73|Joaquín Pereyra,df,98,72|Anthony Markanich,df,99,71|Tomás Chancalay,st,99,70|Drake Callender,gk,97,69|Owen Gene,mf,3,69|Wil Trapp,mf,93,68
Nashville SC|Hany Mukhtar,mf,95,75|Sam Surridge,st,98,74|Cristian Espinoza,wg,95,73|Andy Nájar,df,93,72|Brian Schwake,gk,1,71|Maxwell Woledzi,df,1,71|Matthew Corcoran,mf,6,70
New England Revolution|Carles Gil,mf,92,71|Dor Turgeman,st,3,70|Peyton Miller,df,7,69|William Sands,df,0,68|Matt Turner,gk,94,67|Brooklyn Raines,mf,5,67|Luca Langoni,wg,2,67
New York City FC|Nicolás Fernández,mf,0,73|Agustin Ojeda,wg,4,71|Hannes Wolf,st,99,71|Matt Freese,gk,98,70|Tayvon Gray,df,2,69|Thiago Martins,df,95,69|Andrés Perea,mf,0,68
Orlando City|Antoine Griezmann,st,91,80|Martín Ojeda,mf,98,73|Iván Angulo,mf,99,71|Maxime Crépeau,gk,94,70|Justin Ellis,wg,7,70|David Brekalo,df,98,69|Griffin Dorsey,df,99,68
Philadelphia Union|Milan Iloski,st,99,74|Bruno Damiani,st,2,73|Indiana Vassilev,mf,1,72|Danley Jean Jacques,mf,0,71|Nathan Harriel,df,1,70|Frankie Westfield,df,5,70|Andre Blake,gk,90,69
Portland Timbers|David Da Costa,mf,1,71|Kristoffer Velde,st,99,71|Jimer Fory,mf,2,69|Ariel Lassiter,st,94,69|James Pantemis,gk,97,68|Finn Surman,df,3,68|Kamal Miller,df,97,67
Real Salt Lake|Sergi Solans,st,3,71|Noel Caliskan,mf,0,69|Morgan Guilavogui,wg,98,69|Juan Manuel Sanabria,mf,0,68|Rafael,gk,90,67|Philip Quinton,df,99,67|DeAndre Yedlin,df,93,66
Red Bull New York|Julian Hall,st,8,71|Ronald Donkor,mf,4,70|Cade Cowell,wg,3,70|Adri Mehmeti,mf,9,69|Ethan Horvath,gk,95,68|Dylan Nealis,df,98,68|Matthew Dos Santos,df,8,67
San Diego FC|Anders Dreyer,st,98,74|Marcus Ingvartsen,st,96,73|Onni Valakari,mf,99,72|Manu Duah,mf,5,71|Oscar Verhoeven,df,6,70|Christopher McVey,df,97,70|Duran Ferree,gk,6,69
San Jose Earthquakes|Preston Judd,st,99,71|Beau Leroux,mf,3,69|Ousseni Bouda,st,0,69|Daniel Munie,df,0,68|Niko Tsakiris,mf,5,68|Reid Roberts,df,3,67|Angus Gunn,gk,96,66
Seattle Sounders|Albert Rusnák,mf,94,74|Nouhou Tolo,df,97,73|Cristian Roldan,mf,95,73|Andy Thomas,gk,98,72|Jesús Ferreira,wg,0,71|Paul Rothrock,st,99,71|Jackson Ragen,df,98,70
Sporting Kansas City|Calvin Harris,wg,0,68|Taylor Calheira,st,2,67|Wyatt Meyer,df,1,66|Lasse Berg Johnsen,mf,99,66|Stefan Cleveland,gk,94,65|Jacob Davis,mf,2,65|Jacob Bartlett,df,5,64
St. Louis City|Simon Becher,st,99,69|Daniel Edelman,mf,3,68|Timo Baumgartl,df,96,67|Christopher Durkin,mf,0,67|Roman Bürki,gk,90,66|Tomas Totland,df,99,66|Jeong Sang-Bin,wg,2,66
Toronto FC|Dániel Sallói,st,96,69|Josh Sargent,st,0,69|Luka Gavran,gk,0,67|Richie Laryea,df,95,67|Alonso Coello,mf,99,66|Jonathan Osorio,mf,92,66|Walker Zimmerman,df,93,65
Vancouver Whitecaps|Thomas Müller,st,89,76|Brian White,st,96,75|Édier Ocampo,df,3,73|Mathías Laborda,df,99,72|Ryan Gauld,mf,95,72|Yohei Takaoka,gk,96,71|Andrés Cubas,mf,96,70
Athletico Paranaense|Kevin Viveros,st,0,75|Stiven Mendoza,st,92,73|Lucas Esquivel,df,1,72|Luiz Gustavo,mf,87,72|Arthur Dias,df,7,71|João Cruz,mf,6,71|Mycael,gk,4,70
Atlético Mineiro|Tomás Cuello,st,0,77|Renan Lodi,df,98,76|Bernard,mf,92,76|Victor Hugo,mf,4,75|Éverson,gk,90,74|Natanael,df,2,74|Mateo Casierra,st,97,73
Bahia|Luciano Juba,df,99,77|Jean Lucas,mf,98,76|Erick Pulga,st,0,76|David Duarte,df,95,75|Ronaldo,gk,96,74|Rodrigo Nestor,mf,0,74|Alejo Veliz,st,3,73
Botafogo|Alex Telles,df,92,78|Danilo Santos,mf,1,77|Vitinho,df,99,76|Arthur Cabral,st,98,76|Álvaro Montoro,mf,7,75|Matheus Martins,st,3,75|Gabriel Batista,gk,98,74
Chapecoense|Marcinho,st,95,68|Giovanni Augusto,mf,89,67|Eduardo Doma,df,98,66|Camilo,mf,99,66|Bruno Pacheco,df,91,65|Yannick Bolasie,wg,89,65|Anderson Paixão,gk,98,64
Corinthians|Memphis Depay,st,94,79|Rodrigo Garro,mf,98,77|Matheus Bidu,df,99,76|Gustavo Henrique,df,93,75|Hugo Souza,gk,99,74|Breno Bidon,mf,5,74|Vitinho,wg,93,73
Coritiba|Pedro Rocha,st,94,71|Josué Pesqueira,mf,90,70|Breno,st,96,70|Bruno Melo,df,92,69|Tiago,df,4,68|Sebastián Gómez,mf,96,68|Pedro Luccas,gk,4,67
Cruzeiro|Marquinhos,st,3,86|Matheus Pereira,mf,98,79|Kaio Jorge,st,2,79|Gerson,mf,97,77|Fabrício Bruno,df,96,76|Jonathan Jesus,df,4,76|Otávio Costa,gk,5,75
Flamengo|Samuel Lino,mf,99,83|Jorge Carrascal,mf,98,81|Pedro,st,97,80|Agustín Rossi,gk,95,80|Guillermo Varela,df,93,80|Léo Ortiz,df,96,79|Gonzalo Plata,st,0,78
Fluminense|Luciano Acosta,mf,94,77|Agustín Canobbio,st,98,76|Fábio,gk,80,75|Hércules,mf,0,75|Kevin Serna,st,97,75|René,df,92,74|Ignácio,df,96,73
Grêmio|Carlos Vinícius,st,95,75|Cristian Pavón,wg,96,74|Weverton,gk,87,73|Gustavo Martins,df,2,73|Marlon,df,97,72|Erick Noriega,mf,1,72|Mathías Villasanti,mf,97,71
Internacional|Vitinho,st,99,75|Alan Patrick,mf,91,74|Johan Carbonero,st,99,74|Bruno Gomes,mf,1,73|Alexander Bernabei,df,0,72|Matheus Bahia,df,99,72|Anthoni,gk,2,71
Mirassol|Igor Marques,df,99,73|Reinaldo,df,89,72|Walter,gk,87,71|Alesson,wg,99,71|Denilson,mf,1,70|Edson Carioca,st,97,70|Shaylon,mf,97,69
Palmeiras|Emiliano Martínez,mf,99,85|José Manuel López,st,0,82|Andreas Pereira,mf,96,81|Gustavo Gómez,df,93,80|Carlos Eduardo,gk,92,79|Murilo,df,97,79|Ramón Sosa,st,99,79
Red Bull Bragantino|Marquinhos,mf,4,86|Lucas Barbosa,mf,1,75|Juninho Capixaba,df,97,74|Isidro Pitta,st,99,73|Tiago Volpi,gk,90,72|Gustavo Marques,df,1,72|José Herrera,st,3,71
Remo|Jajá,mf,98,69|Marllon,df,92,68|Marcelo Rangel,gk,88,67|Marcelinho,df,98,67|Yago Pikachu,mf,92,66|Gabriel Taliari,st,97,66|Vitor Bueno,st,94,65
Santos|Neymar,st,92,79|Álvaro Barreal,mf,0,75|Gabriel Bontempo,mf,5,74|Luan Peres,df,94,73|Benjamín Rollheiser,st,0,73|Gonzalo Escobar,df,97,72|Gabriel Brazão,gk,0,71
São Paulo|Jonathan Calleri,st,93,77|Luciano,st,93,76|Rafael,gk,89,75|Damián Bobadilla,mf,1,75|Sabino,df,96,74|Danielzinho,mf,94,74|Wendell,df,93,73
Vasco da Gama|Thiago Mendes,mf,92,75|Andrés Gómez,st,2,74|Léo Jardim,gk,95,73|José Luis Rodríguez,df,97,73|Paulo Henrique,df,96,72|David,st,95,72|Tchê Tchê,mf,92,71
Vitória|Renê,st,3,72|Matheus,mf,97,71|Erick,wg,97,71|Lucas Arcanjo,gk,98,70|Diego Tarzia,df,3,69|Gabriel Baralhas,mf,98,69|Emanuel Britez,df,92,68
Aldosivi|Andrés Vombergar,st,94,65|Joaquin Pombo,df,1,64|Martín García,mf,5,63|Nicolás Gaitán,mf,88,63|Lucas Acosta,gk,95,62|Nicolás Cordero,st,99,62|Néstor Breitenbruch,df,95,61
Argentinos Juniors|Matías Giménez,st,99,72|Diego Porcel,st,5,71|Erik Godoy,df,93,70|Emiliano Viveros,mf,2,70|Mateo Mendoza,df,4,69|Facundo Gutiérrez,mf,97,69|Gonzalo Siri Payer,gk,3,68
Atlético Tucumán|Lautaro Godoy,mf,3,68|Ramiro Ruiz Rodriguez,st,0,67|Luis Ingolotti,gk,0,66|Luciano Vallejo,df,4,66|Gastón Suso,df,91,65|Renzo Tesuri,mf,96,65|Nicolás Laméndola,st,98,64
Banfield|Tomás Adoryan,mf,1,68|Lautaro Gómez,mf,3,67|Luis Abraham,df,98,66|Adrián Balboa,st,94,66|Diego Rodríguez,gk,89,65|Brandon Oviedo,df,5,65|Alexander Machado,st,2,64
Barracas Central|Dardo Miloc,mf,90,67|Gonzalo Maroni,mf,99,67|Nicolás Orsini,st,94,66|Norberto Briasco,st,96,66|Rodrigo Insúa,df,97,65|Fernando Tobio,df,89,65|Juan Espínola,gk,94,64
Belgrano|Alexis Maldonado,df,97,69|Ramiro Hernandes,mf,4,69|Nicolás Fernández,st,96,69|Lisandro López,df,89,68|Adrián Sánchez,mf,99,67|Lucas Passerini,st,94,67|Manuel Vincentini,gk,90,66
Boca Juniors|Agustín Marchesín,gk,88,76|Leandro Paredes,mf,94,76|Leandro Lozano,df,98,75|Miguel Merentiel,st,96,75|Lautaro Di Lollo,df,4,74|Camilo Rey,mf,6,74|Sebastián Villa,st,96,73
Central Córdoba|Matias Vera,gk,6,66|Fernando Martínez,df,0,66|Santiago Moyano,df,97,65|Horacio Tijanovich,wg,96,65|Federico Rodriguez,mf,8,64|Martín Francisco Cuitiño,st,0,64|Iván Ignacio Ávila Vega,mf,0,63
Defensa y Justicia|Valentín Loza,df,7,69|Éver Banega,mf,88,69|Máximo Rodríguez,mf,5,68|Alan Coria,st,7,68|Matias Borgogno,gk,98,67|Esteban Lucero,df,5,67|Leandro Miguel Fernandez,st,91,66
Deportivo Riestra|Cristian Paz,df,95,65|Milton Céliz,mf,92,65|Alexander Díaz,st,0,65|Ignacio Arce,gk,92,64|Nicolás Sansotre,df,93,63|Brian Sánchez,mf,93,63|Nicolás Benegas,st,96,62
Estudiantes|Tiago Palacios,mf,1,72|Joaquín Tobio Burgos,st,4,72|Eric Meza,df,99,71|Joaquín Correa,wg,94,71|Marcos Rojo,df,90,70|Miguel Monsalve,mf,4,70|Fernando Muslera,gk,86,69
Estudiantes Río Cuarto|Gabriel Alanís,mf,94,65|Ibrahim Hesar,mf,93,64|Sergio Ojeda,df,92,63|Gonzalo Maffini,df,93,63|Lucas Bruera,gk,97,62|Mauro Valiente,st,0,62|Yeison Murillo,st,97,61
Gimnasia Mendoza|Franco Saavedra,df,3,65|Luciano Cingolani,st,1,65|Imanol Gonzalez,df,98,64|Blas Armoa,st,0,64|César Rigamonti,gk,87,63|Facundo Lencioni,mf,1,63|Fermín Antonini,mf,97,62
Gimnasia La Plata|Ignacio Fernández,mf,90,70|Matías Melluso,df,98,69|Lucas Janson,wg,94,68|Enzo Martínez,df,98,67|Mateo Seoane,mf,4,66|Marcelo Torres,st,97,66|Nelson Insfran,gk,95,65
Huracán|Jordy Caicedo,st,97,71|Hernán Galíndez,gk,87,69|Hugo Nervo,df,91,68|Lucas Blondel,df,96,68|Facundo Waller,mf,97,67|Facundo Kalinger,mf,5,67|Bruno Barticciotto,st,1,66
Independiente|Maximiliano Meza,st,92,73|Sebastian Valdez,df,95,71|Josias Palais,mf,6,71|Santiago Montiel,st,0,70|Santiago Mele,gk,97,69|Nahuel Banegas,df,96,69|Iván Marcone,mf,90,68
Independiente Rivadavia|Luis Díaz,wg,4,88|Ezequiel Bonifacio,df,94,69|Ivan Villalba,df,95,68|Matías Fernández,mf,1,68|José Florentín,mf,96,67|Alex Arce,st,95,67|Nicolás Bolcato,gk,4,66
Instituto|Luca Rafaelli,st,8,69|Facundo Suárez,st,94,68|Alex Luna,mf,4,67|Jeremías Lázaro,mf,4,67|Marcos Ledesma,gk,96,66|Diego Sosa,df,97,66|Fernando Alarcón,df,94,65
Lanús|Ramiro Carrera,mf,93,73|Agustín Medina,mf,6,72|Nahuel Losada,gk,93,71|Carlos Izquierdoz,df,88,71|Tomás Guidara,df,96,70|Allan Wlk,st,3,70|Lucas Besozzi,st,3,69
Newell's Old Boys|Saúl Salcedo,df,97,68|Walter Mazzantti,st,96,68|Martín Luciano,df,3,67|Mateo García,mf,96,67|Josué Reinatti,gk,3,66|David Sotelo,mf,3,66|Matías Cóccaro,st,97,65
Platense|Guido Mainero,st,95,69|Franco Zapiola,mf,1,68|Juan Pablo Cozzani,gk,98,67|Víctor Cuesta,df,88,67|Tomas Silva,df,3,66|Bautista Merlini,st,95,66|Ivan Gomez,mf,97,65
Racing Club|Gonzalo Escudero,df,7,75|Lautaro Díaz,st,98,75|Leonel Pérez,mf,4,74|Gastón Lodico,mf,98,74|Matías Pérez,df,99,73|Elías Torres,st,1,73|Facundo Cambeses,gk,97,72
River Plate|Ángel Correa,st,95,81|Thiago Almada,mf,1,80|Tobías Andrada,wg,7,79|Gonzalo Montiel,df,97,77|Tomás Galván,mf,0,77|Marcos Acuña,df,91,76|Santiago Beltrán,gk,4,75
Rosario Central|Ángel Di María,mf,88,77|Jáminton Campaz,mf,0,75|Agustín Sández,df,1,73|Enzo Copetti,st,96,73|Emanuel Coronel,df,97,71|Marco Ruben,st,86,71|Damian Fernandez,gk,3,70
San Lorenzo|Danilo Arboleda,df,95,70|Alexis Cuello,st,0,70|Emiliano Amor,df,95,69|Ezequiel Cerutti,st,92,69|Juan Ignacio Álvarez,mf,97,68|Gonzalo Alassia,mf,4,68|José Devecchi,gk,95,67
Sarmiento|Junior Marabel,st,98,67|Lucas Suarez,df,95,65|Renzo Orihuela,df,1,64|Cristian Zabala,mf,98,64|Mauricio Martínez,mf,93,63|Jonathan Herrera,st,91,63|Thyago Ayala,gk,1,62
Talleres|Ezequiel Unsain,gk,95,71|Agustín Álvarez Martínez,st,1,71|Román Riquelme,df,2,70|Emiliano Chiavassa,wg,6,70|Federico Fattori,mf,92,69|Lautaro Ortiz,mf,8,69|Matías Catalán,df,92,68
Tigre|Felipe Zenobio,gk,0,68|Hector Garay,mf,99,68|Valentin Moreno,df,3,67|Santiago González,mf,3,67|Jerónimo Domina,st,5,67|Federico Álvarez,df,94,66|Mauro Méndez,st,99,65
Unión|Lucas Santiago,df,0,68|Joaquín Mosqueira,mf,4,68|Mauro Luna Diale,mf,99,67|Misael Aguirre,st,7,67|Bruno Pittón,df,93,66|Cristian Tarragona,st,91,66|Federico Gomes,gk,4,65
Vélez Sarsfield|Juan Policella,st,9,74|Ronaldo Martínez,st,96,73|Elias Gomez,df,94,72|Diego Valdés,mf,94,72|Tomás Marchiori,gk,95,71|Lisandro Magallán,df,93,71|Manuel Lanzini,mf,93,70`;
const PLAYERS_B = `Atlanta Hawks|Jalen Johnson,sf,1,93,21.9,10,7.5|Nickeil Alexander-Walker,sg,98,83,20.6,3.4,3.5|CJ McCollum,sg,91,82,18.7,3.3,3.9|Onyeka Okongwu,pf,0,80,15.2,7.7,3|Dyson Daniels,pg,3,79,11.2,7.3,5.9|Jock Landale,c,95,73,10.6,5.7,1.7|Kingston Flemings,pg,7,73,9.1,2.9,5.2|Aaron Wiggins,sg,99,72,10.6,3.1,1.8
Boston Celtics|Jayson Tatum,sf,98,94,25.6,8.1,6.3|Paul George,sf,90,82,17.8,5.1,3.6|Derrick White,pg,94,80,15.7,4.2,5.3|Payton Pritchard,pg,98,80,16.2,3.7,4.9|Neemias Queta,c,99,75,10.5,8.2,1.8|Devin Carter,sg,2,71,8.9,3.3,2.7|Sam Hauser,sf,97,71,8.9,3.5,1.4|Mitchell Robinson,c,98,70,5.5,8.1,0.9
Brooklyn Nets|Julius Randle,pf,94,88,21.5,6.7,4.8|Trey Murphy III,sf,0,84,20.3,5.4,3.5|Mikel Brown Jr.,sg,6,77,15,2.4,3.9|Day'Ron Sharpe,c,1,74,8.8,7.1,2.9|Jordan Poole,sg,99,73,12.2,1.8,2.7|Egor Dëmin,sg,6,73,10.6,2.8,3.2|Noah Clowney,pf,4,73,10.7,4,1.5|Danny Wolf,pf,4,72,8.8,5.2,2.2
Charlotte Hornets|Brandon Miller,sf,2,83,20.1,4.8,3.3|Kon Knueppel,sg,5,82,18.5,5.3,3.4|Coby White,sg,0,80,17.6,3.1,4.1|Naz Reid,c,99,79,14.7,6.9,2.3|Grayson Allen,sg,95,78,15.8,3.1,3.5|Dennis Schröder,pg,93,74,10.5,2.7,4.7|Moussa Diabaté,pf,2,74,8.4,9.1,2|Royce O'Neale,sf,93,72,8.8,4.4,2.3
Chicago Bulls|Josh Giddey,pg,2,85,14.7,7.7,9|Norman Powell,sg,93,83,21.6,3.2,2.4|Matas Buzelis,sf,4,79,16.1,5.5,2.1|Tre Jones,pg,0,77,13.6,2.9,5.1|Nic Claxton,c,99,75,11.1,6.6,3.1|Jalen Smith,sf,0,74,11,6.9,1.6|Isaac Okoro,sf,1,70,8.8,2.7,1.6|Buddy Hield,sg,92,70,8.7,2.6,1.6
Cleveland Cavaliers|Donovan Mitchell,pg,96,92,27.1,4.4,5.5|James Harden,pg,89,90,22.4,4.7,7.6|Evan Mobley,c,1,84,17.7,8.8,3.5|Jarrett Allen,c,98,79,14.6,8.5,1.8|Jaylon Tyson,sg,2,76,13.2,5.1,2.2|Peyton Watson,sg,2,75,13.4,4.7,2|Sam Merrill,sg,96,73,11.5,2.7,2.3|Meleek Thomas,sg,6,72,11.1,2.6,1.8
Dallas Mavericks|Cooper Flagg,pf,6,90,23,6.7,5.6|Kyrie Irving,pg,92,83,19.4,3.7,5|P.J. Washington,sf,98,77,14.1,6.9,1.6|Naji Marshall,sf,98,77,13.9,4.1,3.1|Santi Aldama,pf,1,75,11.9,5.7,2.4|Daniel Gafford,pf,98,73,9.9,6.7,1.4|Max Christie,sg,3,72,10.8,3,1.7|Zaccharie Risacher,sf,5,71,9.6,4,1.1
Denver Nuggets|Nikola Jokić,c,95,98,26.3,12,10.2|Jamal Murray,pg,97,92,25.7,4.4,6.7|DeMar DeRozan,sg,89,78,16.2,2.8,3.6|Christian Braun,sg,1,75,12.1,4.6,2.6|Cameron Johnson,sf,96,74,12.1,3.7,2.4|Rui Hachimura,sf,98,73,12.2,4.1,1|Derrick Jones Jr.,sf,97,72,10.3,3.9,1.2|Marvin Bagley III,pf,99,72,9,5.3,1.1
Detroit Pistons|Cade Cunningham,pg,1,94,23.9,5.5,9.9|Jalen Duren,c,3,86,19.5,10.5,2|Ausar Thompson,sg,3,75,10.3,6.5,3.9|John Collins,pf,97,75,13.1,5.3,1|Duncan Robinson,sf,94,74,12.9,2.5,2.1|Daniss Jenkins,sg,1,74,11,2.6,4.1|Isaiah Joe,sg,99,73,11.8,2.5,1.7|Kevin Huerter,sg,98,73,10.1,3.4,2.8
Golden State Warriors|Stephen Curry,pg,88,90,26.6,3.6,4.7|Jimmy Butler III,sf,89,85,20,5.6,4.9|Yaxel Lendeborg,pf,2,85,18.5,7.3,4.3|Kristaps Porziņģis,c,95,80,16.7,5.2,2.5|Brandin Podziemski,sg,3,79,14.7,5,3.8|Brandon Williams,sg,99,74,12.4,2.7,3.4|De'Anthony Melton,sg,98,74,11.5,3.4,2.8|Draymond Green,sf,90,73,7.3,5.2,5.6
Houston Rockets|Alperen Şengün,c,2,90,21.1,9,6.5|Kevin Durant,pf,88,89,24.7,5.3,4.5|Amen Thompson,pg,3,84,17.8,7.6,4.7|Jabari Smith Jr.,pf,3,79,15.6,6.7,1.9|Fred VanVleet,pg,94,76,12.1,2.6,5.6|Reed Sheppard,sg,4,74,12.3,2.6,3.1|Tari Eason,sf,1,74,10.6,6.1,1.5|Oscar Tshiebwe,c,99,71,7.8,6.6,1.2
Indiana Pacers|Pascal Siakam,sf,94,88,23.3,6.2,3.7|Andrew Nembhard,pg,0,81,15.5,2.8,7.6|Ivica Zubac,c,97,80,13.3,10.5,2.1|Aaron Nesmith,sg,99,75,13.7,3.9,2.1|Kelly Oubre Jr.,sg,95,75,13.8,4.5,1.4|Obi Toppin,pf,98,74,11.6,4.2,1.9|Jarace Walker,sf,3,73,10.1,4.9,2.3|T.J. McConnell,pg,92,73,9.4,2.2,5.1
LA Clippers|Brandon Ingram,sf,97,86,21.5,5.6,3.7|Darius Garland,pg,0,83,18.8,2.2,6.7|Aaron Gordon,sf,95,77,13.8,5.5,2.7|Keaton Wagler,sg,7,73,11.3,3.5,2.5|Max Strus,sg,96,73,9.3,4.8,2.5|Jordan Miller,sg,0,72,10,3,2.3|Brook Lopez,c,88,72,9.9,4,1.4|Isaiah Jackson,sf,2,70,6.9,5,1.1
Los Angeles Lakers|Luka Dončić,pg,99,98,34.2,7.4,8.1|Austin Reaves,pg,98,89,24.1,4.5,5.4|Walker Kessler,c,1,79,12.4,11.2,2.1|Quentin Grimes,sg,0,76,13.3,3.5,3.2|Collin Sexton,sg,99,75,13.8,2.1,3|Sandro Mamukelashvili,pf,99,73,10.2,4.6,1.8|Ziaire Williams,pf,1,71,9.7,2.5,1.2|Jake LaRavia,sf,1,70,7.9,4.1,1.8
Memphis Grizzlies|Ty Jerome,pg,97,84,19.7,2.8,5.7|Cedric Coward,sf,3,79,15,6.5,3|Jerami Grant,sf,94,77,16.2,3,2|Cam Spencer,pg,0,76,12.1,2.8,5.8|Scotty Pippen Jr.,pg,0,74,11.4,2.2,4.7|Zach Edey,c,2,74,10.3,8.2,1|GG Jackson,pf,4,74,12.5,4.3,1.5|Jaylen Wells,sf,3,73,11.7,3.3,1.5
Miami Heat|Giannis Antetokounmpo,pf,94,97,27.4,10.9,5.3|Bam Adebayo,c,97,87,19.9,9.6,3.3|Davion Mitchell,pg,98,76,11,2.6,7.1|Andrew Wiggins,sf,95,75,13.2,4.2,2.3|Bobby Portis,pf,95,74,11.6,6,1.4|Pelle Larsson,sg,1,74,11.3,3.4,3.2|Tim Hardaway Jr.,sg,92,74,13.5,2.6,1.4|Klay Thompson,sg,90,73,12.4,2,1.6
Milwaukee Bucks|Tyler Herro,sg,0,85,20.6,4.5,4.3|Ryan Rollins,pg,2,81,15.9,4.5,5.2|Jaime Jaquez Jr.,sf,1,80,15.2,5,4.3|Brayden Burries,sg,5,76,12.5,5.5,2.8|Kyle Kuzma,sf,95,76,13,4.7,2.6|Kel'el Ware,c,4,75,11.3,8.8,0.9|Cormac Ryan,sg,98,75,14.3,2.5,1.7|Myles Turner,c,96,74,11.9,5.3,1.5
Minnesota Timberwolves|Anthony Edwards,sg,1,93,28.8,5,3.7|LaMelo Ball,pg,1,86,19.8,4.7,6.9|Jaden McDaniels,pf,0,79,15.6,4.9,3|Ayo Dosunmu,sg,0,79,15.7,3.7,3.6|Rudy Gobert,c,92,77,10.6,11.2,1.8|Jonathan Kuminga,sf,2,76,13.2,5.6,2.4|Donte DiVincenzo,sg,97,75,12.2,4.1,3.8|Bones Hyland,sg,0,72,9.8,1.9,2.9
New Orleans Pelicans|Michael Porter Jr.,pf,98,87,22.4,7.1,2.6|Zion Williamson,sf,0,85,21.5,5.6,3.1|Bennedict Mathurin,sg,2,81,17.6,5.4,2.4|Saddiq Bey,sf,99,79,16.6,5.2,2.5|Jalen Green,sg,2,78,15.9,3.5,3|Julian Reese,pf,3,78,11.8,10.5,1.8|Jeremiah Fears,sg,6,78,14.5,3.9,3.9|Derik Queen,c,4,76,11.5,7,3.2
New York Knicks|Jalen Brunson,pg,96,91,26,3.2,6.6|Karl-Anthony Towns,c,95,89,20.4,12.3,3.3|OG Anunoby,sf,97,79,16.4,5.3,2.2|Josh Hart,pg,95,77,10.9,7.2,4.8|Mikal Bridges,sg,96,76,13.7,3.8,3.5|Miles McBride,sg,0,71,10.2,2.2,2|Landry Shamet,sg,97,71,10.1,2,1.6|Andre Drummond,c,93,70,5.6,8,1.2
Oklahoma City Thunder|Shai Gilgeous-Alexander,pg,98,97,31,4.2,6.2|Jalen Williams,pg,1,82,17.1,4.6,5.5|Chet Holmgren,c,2,82,17.1,8.9,1.7|Ajay Mitchell,sg,2,77,14.7,3.4,3.7|Aday Mara,c,5,76,11.8,7.7,2.2|Isaiah Hartenstein,c,98,76,8.9,10,3.5|Jared McCain,sg,4,72,10.9,2.4,1.5|Jaylin Williams,pf,2,71,7.2,5.5,2.4
Orlando Magic|Paolo Banchero,pf,2,90,22.2,8.4,5.2|Franz Wagner,pf,1,88,22.2,5.8,5.1|Kevin Porter Jr.,pg,0,85,17.4,5.2,7.4|Desmond Bane,sg,98,83,20,3.9,3.9|Jalen Suggs,pg,1,78,13.6,4.3,5.4|Anthony Black,sg,4,78,14.6,4.2,4.1|Nikola Vučević,c,90,77,12.1,7.3,2.8|Wendell Carter Jr.,c,99,76,11.8,7.7,1.9
Philadelphia 76ers|Jaylen Brown,pg,96,93,26.7,6.6,4.7|Tyrese Maxey,pg,0,92,27.2,3.9,6.1|Joel Embiid,c,94,91,24.3,8.1,4.1|LeBron James,pf,84,88,20.1,6.2,7|VJ Edgecombe,sg,5,80,15.2,5.6,4.3|Anfernee Simons,sg,99,73,12.6,2.1,2|Caleb Love,sg,1,72,10.4,2.3,2.5|Dominick Barlow,pf,3,70,7.7,4.8,1.2
Phoenix Suns|Devin Booker,pg,96,91,26.3,3.6,5.7|Dejounte Murray,pg,96,83,16.7,5.4,6.4|Dillon Brooks,sf,96,80,19.3,3.5,1.9|Miles Bridges,sf,98,80,16.5,6,3.1|Collin Gillespie,sg,99,76,12.1,3.9,4.5|Mark Williams,c,1,75,11.7,8,1|Jordan Goodwin,sg,98,72,8.5,4.7,2.3|Pat Spencer,sg,96,70,7.2,2.4,3.5
Portland Trail Blazers|Deni Avdija,sf,1,92,23.7,7.1,6.6|Ja Morant,pg,99,86,19.5,3.3,8.1|Shaedon Sharpe,sg,3,83,20.8,4.3,2.6|Jrue Holiday,pg,90,81,15.4,4.4,5.6|Donovan Clingan,c,4,79,11.9,11.4,2.1|Toumani Camara,sf,0,76,13.6,5,2.2|Scoot Henderson,sg,4,74,12.9,2.7,2.8|Robert Williams III,c,97,70,6.4,6.9,1
Sacramento Kings|Darius Acuff Jr.,pg,6,91,25,3.4,7.2|Domantas Sabonis,pf,96,84,15,12.2,4.4|Zach LaVine,sg,95,81,19.4,3.1,2.4|Keegan Murray,sf,0,76,14,5.7,1.7|Maxime Raynaud,c,3,76,12.5,7.5,1.4|De'Andre Hunter,sf,97,76,14,4.3,2|Precious Achiuwa,sf,99,73,10.1,6.5,1.3|Malik Monk,sg,98,73,11.1,1.7,3
San Antonio Spurs|Victor Wembanyama,pf,4,95,27.2,11.9,3|Stephon Castle,pg,4,84,17,5.2,7.2|De'Aaron Fox,pg,97,82,17.2,3.8,6.1|Dylan Harper,sg,6,77,13.8,3.8,4.1|Tobias Harris,sf,92,76,13.3,5.1,2.5|Devin Vassell,sg,0,75,13.3,4,2.6|Keldon Johnson,sf,99,74,12,5.3,1.6|Julian Champagnie,sf,1,74,10.9,5.5,1.6
Toronto Raptors|Kawhi Leonard,sf,91,93,27.9,6.4,3.6|Scottie Barnes,sf,1,88,20.1,7.4,5.9|RJ Barrett,sf,0,83,19.4,5.5,3.5|Immanuel Quickley,pg,99,82,16.8,4,6.2|Jakob Poeltl,c,95,74,10.6,7.1,1.9|Collin Murray-Boyles,sf,5,72,9.4,5.2,1.9|Malachi Smith,sg,99,71,8.3,3.4,3.3|Jamal Shead,pg,2,71,6.9,1.8,5.5
Utah Jazz|Lauri Markkanen,pf,97,90,26.7,6.9,2.1|Keyonte George,pg,3,88,22.4,3.7,6.6|Jaren Jackson Jr.,pf,99,82,19.4,5.7,2|Jusuf Nurkic,c,94,79,10.9,10.4,4.8|Darryn Peterson,sg,7,79,15.6,4,3.9|Ace Bailey,sg,6,76,14.1,4.6,1.8|Brice Sensabaugh,sf,3,75,13.9,3.3,1.8|Isaiah Collier,pg,4,75,10.2,2.6,6.3
Washington Wizards|Anthony Davis,pf,93,90,22.6,11.2,2.6|Trae Young,pg,98,84,17.6,2.5,8.7|AJ Dybantsa,pf,7,82,17.2,7,3.2|Kyshawn George,sf,3,80,15.9,5,4.4|Alex Sarr,c,5,78,14.1,6.9,2.2|Deandre Ayton,c,98,73,10.2,7,0.8|Bub Carrington,sg,5,72,9.2,2.9,3.9|Bilal Coulibaly,sg,4,72,9.7,4,2`;
if (typeof module !== "undefined") module.exports = { PLAYERS_F, PLAYERS_B };
