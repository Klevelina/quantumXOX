// All UI strings, one array per key.
//
// Array order follows the `languages` list in source.js:
//   [English (base), Latviešu, Türkçe]
//
// Entries with only the English string have not been translated yet and
// fall back to English. Use {name} for placeholders and \n for line breaks.
export const translations = {
  common: {
    newGame: ["New Game", "Jauna spēle", "Yeni Oyun"],
    returnMenu: ["Return to menu", "Atgriezties izvēlnē", "Menüye dön"],
    reset: ["Reset", "Atiestatīt", "Sıfırla"],
    resetScore: ["Reset Score", "Atiestatīt rezultātu", "Skoru sıfırla"],
    vs: ["vs"],
    language: ["Language", "Valoda", "Dil"],
    credit: [
      "© 2026 Abuzer Yakaryilmaz\n(University of Latvia; Latvian Quantum Initiative)\nwith AI-assisted support (ChatGPT, OpenAI).",
      "© 2026 Abuzer Yakaryılmaz\n(Latvijas Universitāte; Latvian Quantum Initiative)\nIzstrāde ar mākslīgā intelekta atbalstu: ChatGPT (OpenAI).",
      "© 2026 Abuzer Yakaryılmaz\n(Letonya Üniversitesi; Latvian Quantum Initiative)\nYapay destekli geliştirme: ChatGPT (OpenAI).",
    ],
  },

  menu: {
    title: ["Quantum Tic-Tac-Toe", "Kvantiskais Tic-Tac-Toe", "Kuantum Tic-Tac-Toe"],
    chooseGame: ["Choose a game", "Izvēlieties spēli", "Bir oyun seçin"],
    classic: ["Classic Tic-Tac-Toe", "Klasiskais Tic-Tac-Toe", "Klasik Tic-Tac-Toe"],
    quantum: ["Quantum Tic-Tac-Toe", "Kvantiskais Tic-Tac-Toe", "Kuantum Tic-Tac-Toe"],
    tournament: [
      "Quantum Tic-Tac-Toe Tournament",
      "Kvantiskā Tic-Tac-Toe turnīrs",
      "Kuantum Tic-Tac-Toe Turnuvası",
    ],
  },

  classic: {
    documentTitle: ["Classic Tic-Tac-Toe (XOX)"],
    title: ["Classic Tic-Tac-Toe", "Klasiskais Tic-Tac-Toe", "Klasik Tic-Tac-Toe"],
    playersLabel: ["Players:"],
    scorePlayerWins: ["{player} wins"],
    scoreDraws: ["Draws"],

    gameOver: ["GAME OVER", "SPĒLE BEIGUSIES", "OYUN BİTTİ"],
    turn: ["Turn: {player}", "Gājiens: {player}", "Sıra: {player}"],
    newGameStarted: ["New game started", "Sākta jauna spēle", "Yeni oyun başladı"],
    move: ["{number}. {player} -> {cell}"],
    winner: ["Winner: {player}", "Uzvarētājs: {player}", "Kazanan: {player}"],
    draw: ["Draw", "Neizšķirts", "Berabere"],
    scoreReset: ["Score reset", "Rezultāts atiestatīts", "Skor sıfırlandı"],

    dataNote: [
      "This page presents the classic Tic-Tac-Toe (XOX) game. It does not send data to the server; the entire game runs in the browser.",
      "Šī lapa piedāvā klasisko Tic-Tac-Toe (XOX) spēli. Dati netiek nosūtīti uz serveri; visa spēles norise darbojas pārlūkprogrammā.",
      "Bu sayfa, klasik Tic-Tac-Toe (XOX) oyununu sunar. Sunucuya veri göndermez; tüm oyun akışı tarayıcı içinde çalışır.",
    ],
  },

  quantum: {
    title: ["Quantum Tic-Tac-Toe", "Kvantiskais Tic-Tac-Toe", "Kuantum Tic-Tac-Toe"],
    dataNote: [
      "Anonymous gameplay data generated in this game may be stored in a way that cannot be linked to individual players, and may be analyzed in aggregate across different contexts. The goal is to better understand the game experience and learning processes.",
      "Šajā spēlē iegūtie anonīmie spēles dati var tikt saglabāti tādā veidā, ka tos nevar saistīt ar atsevišķiem spēlētājiem, un tie var tikt analizēti apkopotā veidā dažādos kontekstos. Mērķis ir labāk izprast spēles pieredzi un mācīšanās procesus.",
      "Bu oyunda üretilen anonim oyun verileri, bireysel oyuncularla ilişkilendirilemeyecek şekilde kaydedilebilir ve farklı bağlamlarda toplu olarak değerlendirilebilir. Amaç, oyun deneyimini ve öğrenme süreçlerini daha iyi anlamaktır.",
    ],
    measure: ["Measure", "Mērīt", "Ölç"],
    autoplay: [
      "Autoplay (random + measurement)",
      "Automātiskā spēle (nejauši gājieni un mērījumi)",
      "Otomatik oyun (rastgele hamleler ve ölçüm)",
    ],

    statusTurn: ["Turn {player}", "Gājiens: {player}", "Sıra: {player}"],
    statusGameOver: ["GAME OVER", "SPĒLE BEIGUSIES", "OYUN BİTTİ"],
    statusEvaluating: [
      "Evaluating end-game conditions...",
      "Tiek izvērtēts spēles noslēgums...",
      "Oyun sonucu değerlendiriliyor...",
    ],
    statusLocked: [
      "(LOCKED: measurement required)",
      "(BLOĶĒTS: nepieciešams mērījums)",
      "(KİLİTLİ: ölçüm gerekli)",
    ],
    statusMeasuring: ["(MEASURING...)", "(TIEK VEIKTS MĒRĪJUMS...)", "(ÖLÇÜM YAPILIYOR...)"],

    movesHeading: ["Moves", "Gājieni", "Hamleler"],
    logMove: ["{player} : {label} ({from} -> {to})"],
    logForcedClassicalMove: ["⚡ Forced classical move: {player} {cell} = {symbol} made"],
    logLoopDetected: ["⚠ LOOP detected (graph contains a cycle)."],
    logAnotherLoopRemains: ["⚠ Another loop remains. Measurement required again."],
    logNoLoopsRemain: ["✅ No loops remain. Game unlocked."],
    logScoring: ["🧮 Scoring..."],
    logEndCheckError: ["❌ End-check error: {error}"],
    logCollapsedPropagated: ["✅ {cell} collapsed to {symbol} (propagated)"],
    logAlreadyClassical: ["{cell} is already classical ({symbol}), propogation skipped"],
    logMeasurementPicksEdge: ["🎲 Measurement picks edge: {label} ({from}-{to}), symbol={symbol}"],
    logCollapsed: ["✅ {cell} collapsed to {symbol}"],
    logGameFinished: ["🏁 {result} | X={scoreX} / O={scoreO}"],

    resultWinners: ["WINNERS: {playerX} and {playerO}"],
    resultWinner: ["WINNER: {player}", "Uzvarētājs: {player}", "Kazanan: {player}"],
    resultDraw: ["DRAW", "NEIZŠĶIRTS", "BERABERE"],
    scorePlayerX: ["{player} (X): {score}"],
    scorePlayerO: ["{player} (O): {score}"],

    debugSetupEmptyCell: ["🧪 Debug setup: leaving one empty cell = {cell}."],
    debugSetupStarLoop: ["🧪 Setting up a 7-edge star from B2, then adding a loop edge: {from}-{to}."],
    debugLoopEdgeSkipped: ["🧪 Loop edge skipped (endpoints already classical). Click the empty cell: {cell}."],
    debugSetupComplete: ["🧪 Debug setup complete. If the game is still active, click the last empty cell: {cell}"],
  },

  tournament: {
    title: ["Quantum Tic-Tac-Toe", "Kvantiskais Tic-Tac-Toe turnīrs", "Kuantum Tic-Tac-Toe Turnuvası"],
    startTournament: ["Play 4 games", "Spēlēt 4 spēles", "4 oyun oyna"],
    nextRound: ["Go to next game", "Nākamā spēle", "Sonraki oyun"],
    autoplay: [
      "Autoplay (random + measurement)",
      "Automātiskā spēle (nejauši gājieni un mērījumi)",
      "Otomatik oyun (rastgele hamleler ve ölçüm)",
    ],
    measure: ["Measure", "Mērīt", "Ölç"],

    playerXPrompt: ["Player 1 name (X):", "1. spēlētāja vārds (X):", "1. oyuncunun adı (X):"],
    playerOPrompt: ["Player 2 name (O):", "2. spēlētāja vārds (O):", "2. oyuncunun adı (O):"],

    seriesTitle: ["{count}-game series", "{count} spēļu sērija", "{count} oyunluk seri"],
    gameNumber: ["Game: {current}/{total}", "Spēle: {current}/{total}", "Oyun: {current}/{total}"],
    firstPlayer: [
      "First player this game: {player}",
      "Pirmais spēlētājs šajā spēlē: {player}",
      "Bu oyuna ilk başlayan: {player}",
    ],
    seriesScore: ["Series score:", "Sērijas rezultāts:", "Seri skoru:"],

    gameFinished: [
      "Game finished. Press Go to next game to continue.",
      "Spēle beigusies. Lai turpinātu, nospiediet “Nākamā spēle”.",
      "Oyun bitti. Devam etmek için “Sonraki oyun” düğmesine basın.",
    ],
    tournamentCompleted: [
      "Tournament completed! Reload the page to start again.",
      "Turnīrs pabeigts! Pārlādējiet lapu, lai sāktu no jauna.",
      "Turnuva tamamlandı! Yeniden başlamak için sayfayı yenileyin.",
    ],

    dataNote: [
      "Anonymous game data generated in this game may be saved in a way that cannot be linked to individual players and may later be analyzed in aggregate across different contexts. The purpose is to better understand the game experience and learning processes.",
      "Šajā spēlē radītie anonīmie spēles dati var tikt saglabāti tā, lai tos nevarētu sasaistīt ar konkrētiem spēlētājiem, un vēlāk apkopoti analizēti dažādos kontekstos. Mērķis ir labāk izprast spēles pieredzi un mācīšanās procesus.",
      "Bu oyunda üretilen anonim oyun verileri, bireysel oyuncularla ilişkilendirilemeyecek şekilde kaydedilebilir ve farklı bağlamlarda toplu olarak değerlendirilebilir. Amaç, oyun deneyimini ve öğrenme süreçlerini daha iyi anlamaktır.",
    ],
  },
};
