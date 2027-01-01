// Fonte unica dei giochi di GamesHTML.it — aggiornare SOLO qui quando si aggiunge/rimuove un gioco.
// live:true  = il gioco esiste ed è giocabile (o "in riparazione" se broken:true)
// live:false = gioco pianificato ma non ancora costruito ("in programmazione")
// broken:true = il file esiste ma è segnalato come da sistemare
const GAMES = [
  { id:'snake', img:'assets/img/thumbs/snake.jpg',         name:'Snake',            emoji:'🐍', genre:'arcade',   diff:'Facile',    live:true,  desc:'Il classico senza tempo, grafica neon essenziale. Mangia, cresci, sopravvivi.' },
  { id:'tetris', img:'assets/img/thumbs/tetris.jpg',        name:'Tetris',           emoji:'🟦', genre:'puzzle',   diff:'Medio',     live:true,  desc:'Blocchi, righe e adrenalina pura.' },
  { id:'solitario', img:'assets/img/thumbs/solitario.jpg',     name:'Solitario',        emoji:'🃏',  genre:'cards',    diff:'Medio',     live:true,  desc:'Klondike classico — carte, strategia e pazienza.' },
  { id:'sudoku', img:'assets/img/thumbs/sudoku.jpg',        name:'Sudoku',           emoji:'🔢', genre:'puzzle',   diff:'Vario',     live:true,  desc:'4 difficoltà, matita, hint. Il puzzle per eccellenza.' },
  { id:'spaceinvaders', img:'assets/img/thumbs/spaceinvaders.jpg', name:'Space Invaders',   emoji:'👾', genre:'arcade',   diff:'Medio',     live:true, desc:'Gli alieni scendono. Tu spara.' },
  { id:'ningiaslash', img:'assets/img/thumbs/ningiaslash.jpg', 	name:'Ninja Slash',   	 emoji:'🍉', genre:'arcade',   diff:'Medio',     live:true, desc:'Taglia la frutta. Attento alle bombe' },
  { id:'breakout', img:'assets/img/thumbs/breakout.jpg',      name:'Breakout',         emoji:'🧱', genre:'arcade',   diff:'Facile',    live:true, desc:'Paletta, pallina, mattoni. Rompi tutto.' },
  { id:'sudoku-chatgpt',name:'Sudoku ChatGPT',   emoji:'📋', genre:'puzzle',   diff:'Facile',    live:true, broken:true, desc:'La versione classica e immediata del Sudoku. Creato con ChatGPT!' },
  { id:'pac-man', img:'assets/img/thumbs/pac-man.jpg',       name:'Pac-Man',          emoji:'🟡', genre:'arcade',   diff:'Medio',     live:true, desc:'Mangia tutto, evita i fantasmi. Classico eterno.' },
  { id:'flappybird', img:'assets/img/thumbs/flappybird.jpg',    name:'Flappy Bird',      emoji:'🐦', genre:'runner',   diff:'Difficile', live:true, desc:'Un click alla volta. Quanto reggi?' },
  { id:'2048', img:'assets/img/thumbs/2048.jpg',          name:'2048',             emoji:'🔲', genre:'puzzle',   diff:'Medio',     live:true, desc:'Unisci i numeri, raggiungi 2048.' },
  { id:'memorymatch', img:'assets/img/thumbs/memorymatch.jpg',   name:'Memory Match',     emoji:'🎴', genre:'cards',    diff:'Facile',    live:true, desc:'Trova le coppie. Allena la memoria.' },
  { id:'minesweeper', img:'assets/img/thumbs/minesweeper.jpg',   name:'Minesweeper',      emoji:'💣', genre:'puzzle',   diff:'Vario',     live:true, desc:'Logica pura. Un click sbagliato e boom.' },
  { id:'pong', img:'assets/img/thumbs/pong.jpg',          name:'Pong',             emoji:'🏓', genre:'sport',    diff:'Facile',    live:true, desc:'Il primo videogioco della storia. Ancora epico.' },
  { id:'asteroids', img:'assets/img/thumbs/asteroids.jpg',     name:'Asteroids',        emoji:'☄️', genre:'arcade',   diff:'Medio',     live:true, desc:'Rocce nello spazio. Ruota e spara.' },
  { id:'frogger', img:'assets/img/thumbs/frogger.jpg',       name:'Frogger',          emoji:'🐸', genre:'arcade',   diff:'Medio',     live:true, desc:'Attraversa la strada. Evita tutto.' },
  { id:'dinorunner', img:'assets/img/thumbs/dinorunner.jpg',    name:'Dino Runner',      emoji:'🦕', genre:'runner',   diff:'Facile',    live:true, desc:'Il dinosauro che conosci. Salta e sopravvivi.' },
  { id:'whack-a-mole', img:'assets/img/thumbs/whack-a-mole.jpg',  name:'Whack-a-Mole',     emoji:'🔨', genre:'arcade',   diff:'Facile',    live:true, desc:'Colpisci le talpe. Più veloce che puoi.' },
  { id:'simonsays', img:'assets/img/thumbs/simonsays.jpg',     name:'Simon Says',       emoji:'🔴', genre:'puzzle',   diff:'Medio',     live:true,  desc:'Ripeti la sequenza di colori. Fino a quando puoi.' },
  { id:'slotmachine', img:'assets/img/thumbs/slotmachine.jpg',   name:'Slot Machine',     emoji:'🎰', genre:'arcade',   diff:'Facile',    live:true,  desc:'Gira i rulli, tenta la fortuna. Classico da bar.' },
  { id:'tiroalbersaglio', img:'assets/img/thumbs/tiroalbersaglio.jpg',name:'Tiro al Bersaglio',emoji:'🎯', genre:'arcade',   diff:'Medio',     live:true,  desc:'Mira, spara, centra il bersaglio. Quanto sei preciso?' },
  { id:'blackjack', img:'assets/img/thumbs/blackjack.jpg',     name:'Blackjack',        emoji:'🃏', genre:'cards',    diff:'Medio',     live:true,  desc:'21. Non di più, non di meno. Batti il banco.' },
  { id:'bubbleshooter', img:'assets/img/thumbs/bubbleshooter.jpg', name:'Bubble Shooter',   emoji:'🫧', genre:'puzzle',   diff:'Medio',     live:true, desc:'Mira, spara, abbina. Crea gruppi di almeno 3.' },
  { id:'connectfour', img:'assets/img/thumbs/connectfour.jpg',   name:'Connect Four',     emoji:'🔵', genre:'strategy', diff:'Medio',     live:true, desc:"4 in fila. Batti l'AI o il tuo avversario." },
  { id:'geometrydash',  name:'Geometry Dash',    emoji:'⬛', genre:'runner',   diff:'Difficile', live:false, desc:'Ritmo, riflessi, ostacoli. Preparati a riprovare.' },
  { id:'towerdefense', img:'assets/img/thumbs/towerdefense.jpg',  name:'Tower Defense',    emoji:'🏰', genre:'strategy', diff:'Alto',      live:true, desc:'Costruisci le torri. Ferma le ondate.' },
  { id:'mahjongsolitaire', img:'assets/img/thumbs/mahjongsolitaire.jpg', name:'Mahjong Solitaire',emoji:'🀄', genre:'puzzle',   diff:'Medio',     live:true, desc:'Tessere eleganti, puzzle antico.' },
  { id:'arkanoid',      name:'Arkanoid Plus',    emoji:'🚀', genre:'arcade',   diff:'Medio',     live:false, desc:'Breakout potenziato. Power-up, multi-ball, laser.' },
  { id:'helix',           name:'Helix Jump',     emoji:'🌀', genre:'runner',   diff:'Medio',       live:false, desc:'Cadi attraverso i buchi. Semplice, ipnotico.' },
  { id:'scacchi', img:'assets/img/thumbs/scacchi.jpg',         name:'Scacchi',        emoji:'♟️', genre:'strategy', diff:'Alto',        live:true,  desc:"Il gioco più antico del mondo. Batti l'AI se ci riesci." },
  { id:'dama', img:'assets/img/thumbs/dama.jpg',               name:'Dama',           emoji:'⚪', genre:'strategy', diff:'4 livelli',   live:true,  desc:'La dama italiana contro il computer. 4 difficoltà e sfida giornaliera!' },
  { id:'impiccato', img:'assets/img/thumbs/impiccato.jpg',       name:'Impiccato',      emoji:'🪢', genre:'puzzle',   diff:'Vario',       live:true,  desc:'Indovina la parola lettera per lettera. Classico italiano.' },
  // picchia-duro-v3 (Scontro Finale, originale): l'8/12/2026 era stato ritirato per errore al
  // posto di picchia-duro-v3-2. Corretto il 9/12/2026 su decisione di Nico: resta online questa
  // voce (Scontro Finale 1.0); Scontro Finale 2.0 (v3-2) è ritirato, con redirect permanente
  // /giochi/picchia-duro-v3-2 -> /giochi/picchia-duro-v3 in _redirects.
  // Nota: "Picchia Duro 2.0" (id picchia-duro-2-0) è un gioco diverso, non c'entra con questa coppia.
  { id:'picchia-duro-v3', img:'assets/img/thumbs/picchia-duro-v3.jpg', name:'Scontro Finale', emoji:'🥊', genre:'arcade',   diff:'Progressivo', live:true,  desc:'Combattimento 1vs1 stile Tekken. 10 livelli sempre più difficili.' },
  { id:'nicoilcuoco', img:'assets/img/thumbs/nicoilcuoco.jpg',     name:'Nico il Cuoco',  emoji:'👨‍🍳', genre:'platform', diff:'Progressivo', live:true,  desc:'30 livelli, zone segrete, boss giganti. Il platform più epico di GamesHTML.it!' },
{ id:'brain-training', img:'assets/img/thumbs/brain-training.jpg',    name:'Brain Training', emoji:'🧠', genre:'puzzle', diff:'Progressivo', live:true,  desc:'Allena memoria, riflessi e logica in 10 sfide!' },
{ id:'test-qi', img:'assets/img/thumbs/test-qi.jpg',           name:'Test del QI',    emoji:'🎯', genre:'puzzle', diff:'Progressivo', live:true,  desc:'Scopri il tuo QI in 20 domande!' },
{ id:'number-match', img:'assets/img/thumbs/number-match.jpg',      name:'Number Match',   emoji:'🔢', genre:'puzzle', diff:'Progressivo', live:true,  desc:'Accoppia i numeri e passa al nuovo livello!' },
{ id:'sushi-counter', img:'assets/img/thumbs/sushi-counter.jpg',     name:'Sushi Counter',  emoji:'🍣', genre:'platform', diff:'Progressivo', live:true,  desc:'Conta quanto sushi mangi all you can eat!' },
{ id:'ballsort', img:'assets/img/thumbs/ballsort.jpg',          name:'Ball Sort',      emoji:'🧪', genre:'puzzle', diff:'Progressivo', live:true,  desc:'Smista le palline per colore in oltre 500 livelli!' },
{ id:'shikaku', img:'assets/img/thumbs/shikaku.jpg',          name:'Shikaku',        emoji:'🟧', genre:'puzzle', diff:'Vario', live:true,  desc:'Dividi la griglia in rettangoli. 200 livelli, sfida giornaliera e classifica!' },
{ id:'re', img:'assets/img/thumbs/re.jpg',                name:'Re',             emoji:'👑', genre:'puzzle', diff:'Progressivo', live:true,  desc:'Una corona per riga, colonna e regione. 100 livelli e sfida giornaliera!' },

  { id:'pong-2', img:'assets/img/thumbs/pong-2.jpg',       name:'Pong 2.0',         emoji:'🏓', genre:'sport',    diff:'Facile',    live:true, desc:'La versione evoluta di Pong, con classifica globale online.' },
  { id:'tetris-2', img:'assets/img/thumbs/tetris-2.jpg',   name:'Tetris 2.0',       emoji:'🟦', genre:'puzzle',   diff:'Medio',     live:true, desc:'La versione evoluta di Tetris, con classifica globale online.' },
  { id:'picchia-duro-2-0', img:'assets/img/thumbs/picchia-duro-2-0.jpg', name:'Picchia Duro 2.0', emoji:'🥊', genre:'arcade', diff:'Progressivo', live:true, desc:'Grafica nuova, 4 guerrieri, 10 avversari e il boss Nemesi. Combo, parate, mosse speciali e classifica globale.' },

  // --- 22 giochi "-2" ancora senza un vero motore 2.0 (file quasi identico al classico) ---
  // Nascosti dal sito su richiesta di Nico il 21/11/2026: NON cancellati, solo tolti da GAMES
  // così non compaiono più da nessuna parte (Ultimi Aggiunti, Più Giocati, generi, classifiche,
  // correlati, ricerca). Le pagine /giochi/<id>-2.html e /play/<id>-2.html restano sul sito,
  // solo non più linkate. Da riattivare uno alla volta quando avranno un vero contenuto 2.0:
  // basta rimettere la riga nell'array GAMES qui sotto.
  // { id:'asteroids-2', img:'assets/img/thumbs/asteroids-2.jpg', name:'Asteroids 2.0', emoji:'☄️', genre:'arcade', diff:'Medio', live:true, desc:'La versione aggiornata di Asteroids, con classifica globale online.' },
  // { id:'blackjack-2', img:'assets/img/thumbs/blackjack-2.jpg', name:'Blackjack 2.0', emoji:'🃏', genre:'cards', diff:'Medio', live:true, desc:'La versione aggiornata di Blackjack, con classifica globale online.' },
  // { id:'brain-training-2', img:'assets/img/thumbs/brain-training-2.jpg', name:'Brain Training 2.0', emoji:'🧠', genre:'puzzle', diff:'Progressivo', live:true, desc:'La versione aggiornata di Brain Training, con classifica globale online.' },
  // { id:'dinorunner-2', img:'assets/img/thumbs/dinorunner-2.jpg', name:'Dino Runner 2.0', emoji:'🦕', genre:'runner', diff:'Facile', live:true, desc:'La versione aggiornata di Dino Runner, con classifica globale online.' },
  // { id:'frogger-2', img:'assets/img/thumbs/frogger-2.jpg', name:'Frogger 2.0', emoji:'🐸', genre:'arcade', diff:'Medio', live:true, desc:'La versione aggiornata di Frogger, con classifica globale online.' },
  // { id:'ningiaslash-2', img:'assets/img/thumbs/ningiaslash-2.jpg', name:'Ninja Slash 2.0', emoji:'🍉', genre:'arcade', diff:'Medio', live:true, desc:'La versione aggiornata di Ninja Slash, con classifica globale online.' },
  { id:'pac-man-2', img:'assets/img/thumbs/pac-man-2.jpg', name:'Pizzetta 2.0', emoji:'🍕', genre:'arcade', diff:'Crescente', live:true, desc:"Il Pac-Man della cucina: 100 livelli, 10 mondi e 10 boss. Scappa dagli spiritelli di vapore e batti il Gran Fornaio." },
  // { id:'spaceinvaders-2', img:'assets/img/thumbs/spaceinvaders-2.jpg', name:'Space Invaders 2.0', emoji:'👾', genre:'arcade', diff:'Medio', live:true, desc:'La versione aggiornata di Space Invaders, con classifica globale online.' },
  // { id:'test-qi-2', img:'assets/img/thumbs/test-qi-2.jpg', name:'Test del QI 2.0', emoji:'🎯', genre:'puzzle', diff:'Progressivo', live:true, desc:'La versione aggiornata di Test del QI, con classifica globale online.' },
  // { id:'tiroalbersaglio-2', img:'assets/img/thumbs/tiroalbersaglio-2.jpg', name:'Tiro al Bersaglio 2.0', emoji:'🎯', genre:'arcade', diff:'Medio', live:true, desc:'La versione aggiornata di Tiro al Bersaglio, con classifica globale online.' },
  // { id:'towerdefense-2', img:'assets/img/thumbs/towerdefense-2.jpg', name:'Tower Defense 2.0', emoji:'🏰', genre:'strategy', diff:'Alto', live:true, desc:'La versione aggiornata di Tower Defense, con classifica globale online.' },
  // { id:'2048-2', img:'assets/img/thumbs/2048-2.jpg', name:'2048 2.0', emoji:'🔲', genre:'puzzle', diff:'Medio', live:true, desc:'La versione aggiornata di 2048, con classifica globale online.' },
  // { id:'ballsort-2', img:'assets/img/thumbs/ballsort-2.jpg', name:'Ball Sort 2.0', emoji:'🧪', genre:'puzzle', diff:'Progressivo', live:true, desc:'La versione aggiornata di Ball Sort, con classifica globale online.' },
  // { id:'connectfour-2', img:'assets/img/thumbs/connectfour-2.jpg', name:'Connect Four 2.0', emoji:'🔵', genre:'strategy', diff:'Medio', live:true, desc:'La versione aggiornata di Connect Four, con classifica globale online.' },
  // { id:'impiccato-2', img:'assets/img/thumbs/impiccato-2.jpg', name:'Impiccato 2.0', emoji:'🪢', genre:'puzzle', diff:'Vario', live:true, desc:'La versione aggiornata di Impiccato, con classifica globale online.' },
  // { id:'mahjongsolitaire-2', img:'assets/img/thumbs/mahjongsolitaire-2.jpg', name:'Mahjong Solitaire 2.0', emoji:'🀄', genre:'puzzle', diff:'Medio', live:true, desc:'La versione aggiornata di Mahjong Solitaire, con classifica globale online.' },
  // { id:'memorymatch-2', img:'assets/img/thumbs/memorymatch-2.jpg', name:'Memory Match 2.0', emoji:'🎴', genre:'cards', diff:'Facile', live:true, desc:'La versione aggiornata di Memory Match, con classifica globale online.' },
  // { id:'minesweeper-2', img:'assets/img/thumbs/minesweeper-2.jpg', name:'Minesweeper 2.0', emoji:'💣', genre:'puzzle', diff:'Vario', live:true, desc:'La versione aggiornata di Minesweeper, con classifica globale online.' },
  // { id:'re-2', img:'assets/img/thumbs/re-2.jpg', name:'Re 2.0', emoji:'👑', genre:'puzzle', diff:'Progressivo', live:true, desc:'La versione aggiornata di Re, con classifica globale online.' },
  // { id:'shikaku-2', img:'assets/img/thumbs/shikaku-2.jpg', name:'Shikaku 2.0', emoji:'🟧', genre:'puzzle', diff:'Vario', live:true, desc:'La versione aggiornata di Shikaku, con classifica globale online.' },
  // { id:'sudoku-2', img:'assets/img/thumbs/sudoku-2.jpg', name:'Sudoku 2.0', emoji:'🔢', genre:'puzzle', diff:'Vario', live:true, desc:'La versione aggiornata di Sudoku, con classifica globale online.' },

  // --- giochi "-2" con motore 2.0 reale (campagna a livelli, sfida giornaliera, classifica) ---
  { id:'number-match-2', img:'assets/img/thumbs/number-match-2.jpg', name:'Number Match 2.0', emoji:'🔢', genre:'puzzle', diff:'Progressivo', live:true, desc:'La versione aggiornata di Number Match, con classifica globale online.' },
  // picchia-duro-v3-2 (Scontro Finale 2.0): ritirato il 9/12/2026 su decisione di Nico — resta
  // online solo l'originale picchia-duro-v3. Redirect permanente v3-2 -> v3 in _redirects.
  // { id:'picchia-duro-v3-2', img:'assets/img/thumbs/picchia-duro-v3-2.jpg', name:'Scontro Finale 2.0', emoji:'🥊', genre:'arcade', diff:'Progressivo', live:true, desc:'La versione aggiornata di Scontro Finale, con classifica globale online.' },
  { id:'simonsays-2', img:'assets/img/thumbs/simonsays-2.jpg', name:'Simon Says 2.0', emoji:'🔴', genre:'puzzle', diff:'Medio', live:true, desc:'La versione aggiornata di Simon Says, con classifica globale online.' },
  { id:'solitario-2', img:'assets/img/thumbs/solitario-2.jpg', name:'Solitario 2.0', emoji:'🃏', genre:'cards', diff:'Medio', live:true, desc:'La versione aggiornata di Solitario, con classifica globale online.' },
  { id:'whack-a-mole-2', img:'assets/img/thumbs/whack-a-mole-2.jpg', name:'Whack-a-Mole 2.0', emoji:'🔨', genre:'arcade', diff:'Facile', live:true, desc:'La versione aggiornata di Whack-a-Mole, con classifica globale online.' },
  { id:'breakout-2', img:'assets/img/thumbs/breakout-2.jpg', name:'Breakout 2.0', emoji:'🧱', genre:'arcade', diff:'Facile', live:true, desc:'La versione aggiornata di Breakout, con classifica globale online.' },
  { id:'flappybird-2', img:'assets/img/thumbs/flappybird-2.jpg', name:'Flappy Bird 2.0', emoji:'🐦', genre:'runner', diff:'Difficile', live:true, desc:'La versione aggiornata di Flappy Bird, con classifica globale online.' },
  { id:'scacchi-2', img:'assets/img/thumbs/scacchi-2.jpg', name:'Scacchi 2.0', emoji:'♟️', genre:'strategy', diff:'Alto', live:true, desc:'La versione aggiornata di Scacchi, con classifica globale online.' },
  { id:'snake-2', img:'assets/img/thumbs/snake-2.jpg', name:'Snake 2.0', emoji:'🐍', genre:'arcade', diff:'Facile', live:true, desc:'100 livelli a campagna, mele dorate e sfida giornaliera: la versione evoluta di Snake, con classifica globale.' },

  { id:'pizza-rush', img:'assets/img/thumbs/pizza-rush.jpg', name:'Pizza Rush', emoji:'🍕', genre:'arcade', diff:'Progressivo', live:true, desc:'Corsa 3D in scooter per consegnare la pizza ancora calda: 5 città, bivio con scorciatoia, rivale, polizia, salti e classifica.' },
  { id:'bubbleshooter-2', img:'assets/img/thumbs/bubbleshooter-2.jpg', name:'Bubble Shooter 2.0', emoji:'🫧', genre:'puzzle', diff:'Progressivo', live:true, desc:'100 livelli a figure, livelli infiniti, sfida giornaliera e classifica globale.' },
  { id:'riviera-run', img:'assets/img/thumbs/riviera-run.jpg', name:'Riviera Run', emoji:'🏎️', genre:'runner', diff:'Medio', live:true, desc:'Corsa arcade sulla riviera: 5 tappe, bivi tra costa e colline, sfida giornaliera e classifica globale.' },
  { id:'nicoilcuoco-2', img:'assets/img/thumbs/nicoilcuoco-2.jpg', name:'Nico il Cuoco 2.0', emoji:'👨‍🍳', genre:'platform', diff:'Progressivo', live:true, desc:'Grafica tutta nuova: 30 livelli, 10 mondi, blocchi a sorpresa, monete, zone segrete e boss giganti. Più punti se salti in alto sulla bandiera!' },

  // --- gioco di punta del sito: resta l'ultima voce dell'array così appare per primo
  // in "Ultimi Aggiunti" (che mostra l'ultima voce live per prima) ---
  { id:'rissa-ditalia', img:'assets/img/thumbs/rissa-ditalia.jpg', name:"Rissa d'Italia", emoji:'🥊', genre:'arcade', diff:'Progressivo', live:true, desc:'Il gioco di punta di GamesHTML.it. Picchia duro da Milano a Rimini, 10 livelli, 3 lottatori, classifica globale.' },
  { id:'bubble-chef', img:'assets/img/thumbs/bubble-chef.jpg', name:'Bubble Chef', emoji:'🫧', genre:'platform', diff:'Progressivo', live:true, desc:'Imprigiona gli ingredienti ribelli nelle bolle e scoppiali. 50 livelli, 5 boss, super poteri e classifica globale.' },
  { id:'rally-di-romagna', img:'assets/img/thumbs/rally-di-romagna.jpg', name:'Rally di Romagna', emoji:'🏁', genre:'runner', diff:'Vario', live:true, desc:'Rally arcade anni 90 tra Romagna e San Marino: 4 prove, 3 auto, campionato, 3 difficoltà e classifica globale.' },
  { id:'trattoria-del-nonno', img:'assets/img/thumbs/trattoria-del-nonno.jpg', name:'La Trattoria del Nonno', emoji:'🍝', genre:'puzzle', diff:'Progressiva', live:true, desc:'Escape room in una trattoria abbandonata: 4 livelli di enigmi per scoprire la ricetta del ragù. Sfida del giorno e classifica globale.' },
  { id:'lotteria-dei-rigori', img:'assets/img/thumbs/lotteria-dei-rigori.jpg', name:'Lotteria dei Rigori', emoji:'⚽', genre:'sport', diff:'Crescente', live:true, desc:'Il torneo leggendario a rigori in stile anime: 8 nazionali, quarti, semifinale e finale, tira e para, classifica globale.' },
  { id:'parola-del-giorno', img:'assets/img/thumbs/parola-del-giorno.jpg', name:'Parola del Giorno', emoji:'🔤', genre:'puzzle', diff:'Progressiva', live:true, desc:"Indovina ogni giorno 4 parole italiane con la definizione da cruciverba. Medaglie, aiuti, calendario del mese e classifica globale." },
  { id:'asso-del-cuoco', img:'assets/img/thumbs/asso-del-cuoco.jpg', name:"L'Asso del Cuoco", emoji:'♠️', genre:'cards', diff:'Crescente', live:true, desc:"Poker Texas Hold'em a 9 giocatori: tornei, personaggi da sbloccare, negozio, sfida del giorno e classifica globale." },
  { id:'fionda-romagna', img:'assets/img/thumbs/fionda-romagna.jpg', name:'La Fionda di Romagna', emoji:'🏎️', genre:'runner', diff:'Progressiva', live:true, desc:"Lanciati con la fionda gigante e corri in 3: rampe, salti, speronamenti, 4 mondi, 12 livelli, sfida del giorno e classifica globale." },
  { id:'pistolero-romagna', img:'assets/img/thumbs/pistolero-romagna.jpg', name:'Pistolero di Romagna', emoji:'🤠', genre:'arcade', diff:'Progressiva', live:true, desc:"Sparatutto western visto da dietro: 5 livelli, boss, storia illustrata e classifica. Spara ai banditi e ripara dietro botti e muretti." },
  { id:'cuoco-talpa', img:'assets/img/thumbs/cuoco-talpa.jpg', name:'Il Cuoco Talpa', emoji:'🍅', genre:'arcade', diff:'Crescente', live:true, desc:"Scava tunnel nel vigneto, gonfia i pomodori ribelli con la pompa e sconfiggi il Re Pomodoro. 10 livelli, 5 mondi e classifica." },
];

// Conteggi derivati, pronti all'uso in qualsiasi pagina del sito (basta includere questo file).
window.GAMES_DATA = GAMES;
window.GAMES_LIVE_COUNT = GAMES.filter(function(g){ return g.live && !g.broken; }).length;   // giocabili adesso
window.GAMES_TOTAL_COUNT = GAMES.filter(function(g){ return g.live; }).length;                // live, inclusi quelli in riparazione
window.GAMES_COMING_COUNT = GAMES.filter(function(g){ return !g.live; }).length;              // in programmazione

// Pulsante "Condividi" aggiunto automaticamente su ogni pagina di gioco (dentro .play-cta).
// Non serve toccare i singoli file giochi/<id>.html: basta che includano già questo script
// (lo fanno tutti). Nelle pagine senza .play-cta (home, elenco giochi, classifiche...) non fa nulla.
// Su mobile apre il menu di condivisione nativo (Web Share API); su desktop copia il link.
(function(){
  var cta = document.querySelector('.play-cta');
  if (!cta) return;

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'btn-alt';
  btn.id = 'share-btn';
  btn.innerHTML = '&#x1F517; Condividi';
  cta.appendChild(btn);

  function getShareData(){
    var link = document.querySelector('link[rel="canonical"]');
    var url = (link && link.href) || location.href;
    var h1 = document.querySelector('h1');
    var title = (h1 && h1.textContent.trim()) || document.title;
    return { title: title, text: 'Guarda questo gioco su GamesHTML.it: ' + title, url: url };
  }

  function showFeedback(html){
    var original = btn.innerHTML;
    btn.innerHTML = html;
    setTimeout(function(){ btn.innerHTML = original; }, 2000);
  }

  function copyFallback(url){
    try {
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus(); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showFeedback('&#x2705; Link copiato!');
    } catch(e){
      showFeedback('&#x1F517; ' + url);
    }
  }

  btn.addEventListener('click', function(){
    var data = getShareData();
    if (navigator.share) {
      navigator.share(data).catch(function(){ /* annullato dall'utente: nessuna azione */ });
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(data.url).then(function(){
        showFeedback('&#x2705; Link copiato!');
      }).catch(function(){ copyFallback(data.url); });
    } else {
      copyFallback(data.url);
    }
  });
})();

// Menu hamburger per le pagine che non ce l'hanno ancora (23/11/2026).
// index.html, giochi.html, classifiche.html, blog.html, storia.html, privacy.html, cookie.html e 404.html
// hanno già il proprio hamburger scritto a mano (hanno un elemento con classe "hamburger"): su quelle pagine
// questo script non fa nulla. Sulle pagine /giochi/<id>.html (e su contatti.html) il menu in alto andava in
// due righe e si sovrapponeva al logo su schermi stretti: qui sotto 640px nascondiamo i link in linea e li
// mettiamo in un menu a tendina, copiando i link che la pagina ha già in .nav-links (nessun link hardcoded).
(function(){
  if (document.querySelector('.hamburger, #mnav-toggle')) return;
  var nav = document.querySelector('nav');
  var links = nav && nav.querySelector('.nav-links');
  if (!nav || !links) return;

  var style = document.createElement('style');
  style.textContent =
    '#mnav-toggle{display:none;background:none;border:none;cursor:pointer;padding:4px;flex-direction:column;gap:5px}' +
    '#mnav-toggle span{display:block;width:22px;height:2px;background:var(--text,#E8E8F0);border-radius:2px;transition:all .25s}' +
    '#mnav-toggle.open span:nth-child(1){transform:translateY(7px) rotate(45deg)}' +
    '#mnav-toggle.open span:nth-child(2){opacity:0}' +
    '#mnav-toggle.open span:nth-child(3){transform:translateY(-7px) rotate(-45deg)}' +
    '#mnav-dropdown{display:none;flex-direction:column;background:rgba(18,18,26,.98);border-bottom:1px solid var(--border,#2A2A3E);padding:8px 0;position:fixed;top:60px;left:0;right:0;z-index:200;backdrop-filter:blur(12px);box-shadow:0 8px 32px rgba(0,0,0,.4);max-height:calc(100vh - 60px);overflow-y:auto}' +
    '#mnav-dropdown.open{display:flex}' +
    '#mnav-dropdown a{color:var(--muted,#8A8AA8);text-decoration:none;font-size:15px;font-weight:500;padding:12px 24px;border-left:3px solid transparent}' +
    '#mnav-dropdown a:hover{color:var(--accent,#00FF88);border-left-color:var(--accent,#00FF88);background:rgba(0,255,136,.05)}' +
    '#mnav-overlay{display:none;position:fixed;inset:0;top:60px;z-index:199}' +
    '#mnav-overlay.show{display:block}' +
    '@media(max-width:640px){nav .nav-links{display:none!important}#mnav-toggle{display:flex!important}}';
  document.head.appendChild(style);

  var toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.id = 'mnav-toggle';
  toggle.setAttribute('aria-label', 'Menu');
  toggle.innerHTML = '<span></span><span></span><span></span>';
  nav.appendChild(toggle);

  var dropdown = document.createElement('div');
  dropdown.id = 'mnav-dropdown';
  var html = '';
  links.querySelectorAll('a').forEach(function(a){
    html += '<a href="' + a.getAttribute('href') + '">' + a.innerHTML + '</a>';
  });
  dropdown.innerHTML = html;
  nav.parentNode.insertBefore(dropdown, nav.nextSibling);

  var overlay = document.createElement('div');
  overlay.id = 'mnav-overlay';
  document.body.appendChild(overlay);

  function closeMenu(){
    toggle.classList.remove('open');
    dropdown.classList.remove('open');
    overlay.classList.remove('show');
  }
  toggle.addEventListener('click', function(){
    toggle.classList.toggle('open');
    dropdown.classList.toggle('open');
    overlay.classList.toggle('show');
  });
  dropdown.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', closeMenu); });
  overlay.addEventListener('click', closeMenu);
})();

// Sezione "Record" aggiornata in automatico su ogni pagina di gioco (4/12/2026).
// Si inserisce da sola subito sotto il gioco (.stage) su ogni /giochi/<id>.html,
// senza toccare le singole pagine: legge il gioco corrente dallo stesso related-box
// già usato per "Prova anche questi giochi" (data-self), poi usa le stesse funzioni
// di assets/js/classifica-globale.js già usate dentro il gioco per leggere i punteggi.
(function(){
  var REFRESH_MS = 15000;

  var box = document.getElementById('related-box');
  if (!box || !box.dataset.self) return; // non siamo in una pagina /giochi/<id>.html

  var stage = document.querySelector('.stage');
  if (!stage || document.getElementById('live-records')) return;

  var gameId = box.dataset.self;
  var game = (window.GAMES_DATA || (typeof GAMES !== 'undefined' ? GAMES : [])).filter(function(g){ return g.id === gameId; })[0];
  var gameName = game ? game.name : gameId;

  var style = document.createElement('style');
  style.textContent =
    '.live-records{background:var(--dark,#161a2e);border:1px solid var(--border,#2a2f4a);border-radius:14px;padding:18px 20px 16px;margin:18px 0}' +
    '.live-records h2{font-size:19px;margin:0 0 4px;display:flex;align-items:center;gap:8px}' +
    '.lr-live-dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--accent,#00ff88);box-shadow:0 0 0 0 rgba(0,255,136,.6);animation:lrPulse 1.6s infinite}' +
    '@keyframes lrPulse{0%{box-shadow:0 0 0 0 rgba(0,255,136,.5)}70%{box-shadow:0 0 0 8px rgba(0,255,136,0)}100%{box-shadow:0 0 0 0 rgba(0,255,136,0)}}' +
    '.lr-list{margin-top:10px;display:flex;flex-direction:column;gap:6px}' +
    '.lr-row{display:flex;align-items:center;gap:12px;padding:8px 10px;border-radius:8px;background:rgba(255,255,255,.03)}' +
    '.lr-row:first-child{background:rgba(255,215,0,.08)}' +
    '.lr-rank{width:28px;text-align:center;font-size:15px;font-weight:700;color:var(--muted,#8E97C4)}' +
    '.lr-name{flex:1;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.lr-score{font-weight:700;color:var(--accent,#00ff88)}' +
    '.lr-empty{color:var(--muted,#8E97C4);font-size:14px;padding:8px 0;margin:0}' +
    '.lr-updated{font-size:11px;color:var(--muted,#8E97C4);margin:10px 0 0;text-align:right}';
  document.head.appendChild(style);

  var section = document.createElement('section');
  section.className = 'card live-records';
  section.id = 'live-records';
  section.innerHTML =
    '<h2><span class="lr-live-dot"></span> Record di ' + gameName + '</h2>' +
    '<div class="lr-list" id="lr-list"><p class="lr-empty">Carico la classifica…</p></div>' +
    '<p class="lr-updated" id="lr-updated"></p>';
  stage.insertAdjacentElement('afterend', section);

  function escapeHtml(s){
    return String(s).replace(/[&<>"]/g, function(c){
      return ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c];
    });
  }

  function render(rows){
    var list = document.getElementById('lr-list');
    if (!list) return;
    if (!rows || !rows.length){
      list.innerHTML = '<p class="lr-empty">Ancora nessun punteggio per questo gioco. Gioca tu e sii il primo! 🏆</p>';
    } else {
      var medals = ['🥇','🥈','🥉'];
      list.innerHTML = rows.map(function(r, i){
        var rank = medals[i] || ('#' + (i + 1));
        return '<div class="lr-row"><div class="lr-rank">' + rank + '</div><div class="lr-name">' + escapeHtml(r.player_name) + '</div><div class="lr-score">' + r.score + '</div></div>';
      }).join('');
    }
    var updated = document.getElementById('lr-updated');
    if (updated) {
      var now = new Date();
      updated.textContent = 'Aggiornato alle ' + now.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
  }

  function fetchAndRender(){
    if (document.hidden || !window.ClassificaGlobale) return;
    window.ClassificaGlobale.top(gameId, 10).then(render);
  }

  function loadScriptOnce(src, cb){
    var s = document.createElement('script');
    s.src = src;
    s.async = false;
    s.onload = cb;
    s.onerror = function(){ console.warn('[live-records] impossibile caricare', src); };
    document.head.appendChild(s);
  }

  function start(){
    fetchAndRender();
    setInterval(fetchAndRender, REFRESH_MS);
    document.addEventListener('visibilitychange', function(){ if (!document.hidden) fetchAndRender(); });
  }

  if (window.ClassificaGlobale) {
    start();
  } else {
    loadScriptOnce('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js', function(){
      loadScriptOnce('/assets/js/classifica-globale.js', start);
    });
  }
})();

// ============================================================
// PWA: sito installabile come app su Android e iPhone (01/01/2027)
// Aggiunto qui, in coda, invece che in ogni singolo file .html:
// questo script è già incluso su quasi tutte le pagine del sito,
// stesso identico approccio già usato per hamburger e "Condividi".
// ============================================================
(function () {
  function addLink(rel, href, extra) {
    if (document.querySelector('link[rel="' + rel + '"][href="' + href + '"]')) return;
    var l = document.createElement('link');
    l.rel = rel;
    l.href = href;
    if (extra) {
      for (var k in extra) { l.setAttribute(k, extra[k]); }
    }
    document.head.appendChild(l);
  }
  function addMeta(name, content) {
    if (document.querySelector('meta[name="' + name + '"]')) return;
    var m = document.createElement('meta');
    m.name = name;
    m.content = content;
    document.head.appendChild(m);
  }

  addLink('manifest', '/manifest.webmanifest');
  addLink('apple-touch-icon', '/assets/img/apple-touch-icon-180.png', { sizes: '180x180' });
  addMeta('theme-color', '#0A0A0F');
  addMeta('apple-mobile-web-app-capable', 'yes');
  addMeta('apple-mobile-web-app-status-bar-style', 'black-translucent');
  addMeta('apple-mobile-web-app-title', 'GamesHTML');
  addMeta('mobile-web-app-capable', 'yes');

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {
        // se fallisce il sito funziona comunque normalmente, solo senza PWA
      });
    });
  }
})();
