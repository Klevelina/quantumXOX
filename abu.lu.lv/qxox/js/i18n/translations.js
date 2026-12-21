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
    menu: ["Menu", "Izvēlne", "Menü"],
    score: ["Score", "Rezultāts", "Skor"],
    board: ["Board", "Laukums", "Tahta"],
    // Turn switch above the board
    yourTurn: ["Your turn", "Jūsu gājiens", "Sizin sıranız"],
    wait: ["Wait", "Gaidiet", "Bekleyin"],
    won: ["Won", "Uzvarēja", "Kazandı"],
    lost: ["Lost", "Zaudēja", "Kaybetti"],
    bothWon: ["Both won", "Abi uzvarēja", "İkisi de kazandı"],
    draw: ["Draw", "Neizšķirts", "Berabere"],
    loopHint: [
      "Measuring picks one mark in the loop at random and fixes it in one of its two squares. Every mark linked to it then gets pushed to its other square.",
      "Mērījums nejauši izvēlas vienu cilpas atzīmi un nostiprina to vienā no tās divām rūtiņām. Katra ar to saistītā atzīme tad tiek pārvietota uz savu otru rūtiņu.",
      "Ölçüm, döngüdeki bir işareti rastgele seçer ve onu iki karesinden birine sabitler. Ona bağlı her işaret ardından kendi diğer karesine itilir.",
    ],
    reset: ["Reset", "Atiestatīt", "Sıfırla"],
    resetScore: ["Reset Score", "Atiestatīt rezultātu", "Skoru sıfırla"],
    vs: ["vs", "pret", "vs"],
    language: ["Language", "Valoda", "Dil"],
    credit: [
      "© 2026 Abuzer Yakaryilmaz, Evelīna Šadurska, Klints Legranžs\n(University of Latvia; Latvian Quantum Initiative)\nwith AI-assisted support (ChatGPT, OpenAI) and (Claude, Anthropic).",
      "© 2026 Abuzer Yakaryılmaz, Evelīna Šadurska, Klints Legranžs\n(Latvijas Universitāte; Latvian Quantum Initiative)\nIzstrāde ar mākslīgā intelekta atbalstu: ChatGPT (OpenAI) un Claude (Anthropic).",
      "© 2026 Abuzer Yakaryılmaz, Evelīna Šadurska, Klints Legranžs\n(Letonya Üniversitesi; Latvian Quantum Initiative)\nYapay destekli geliştirme: ChatGPT (OpenAI) ve Claude (Anthropic).",
    ],
  },

  menu: {
    title: [
      "Quantum Tic-Tac-Toe",
      "Kvantiskais Tic-Tac-Toe",
      "Kuantum Tic-Tac-Toe",
    ],
    chooseGame: ["Choose a game", "Izvēlieties spēli", "Bir oyun seçin"],
    classicDesc: [
      "The game you know from paper. Each turn you put down one X or one O.",
      "Spēle, ko pazīstat no papīra. Katrā gājienā jūs ieliekat vienu X vai vienu O.",
      "Kâğıttan bildiğiniz oyun. Her turda bir X ya da bir O koyarsınız.",
    ],
    quantumDesc: [
      "Your mark goes into two squares at once. When the links close a loop, you measure to see where the marks really land.",
      "Jūsu atzīme nonāk divās rūtiņās vienlaikus. Kad saites noslēdz cilpu, jūs veicat mērījumu, lai redzētu, kur atzīmes patiesībā nonāk.",
      "İşaretiniz aynı anda iki kareye girer. Bağlantılar bir döngü oluşturduğunda, işaretlerin gerçekte nereye düştüğünü görmek için ölçüm yaparsınız.",
    ],
    tournamentDesc: [
      "Enter both names and play 4 games in a row. The points add up across the whole series.",
      "Ievadiet abus vārdus un izspēlējiet 4 spēles pēc kārtas. Punkti tiek saskaitīti visas sērijas garumā.",
      "İki ismi de girin ve art arda 4 oyun oynayın. Puanlar tüm seri boyunca toplanır.",
    ],
    classic: [
      "Classic Tic-Tac-Toe",
      "Klasiskais Tic-Tac-Toe",
      "Klasik Tic-Tac-Toe",
    ],
    quantum: [
      "Quantum Tic-Tac-Toe",
      "Kvantiskais Tic-Tac-Toe",
      "Kuantum Tic-Tac-Toe",
    ],
    tournament: [
      "Quantum Tic-Tac-Toe Tournament",
      "Kvantiskā Tic-Tac-Toe turnīrs",
      "Kuantum Tic-Tac-Toe Turnuvası",
    ],
  },

  classic: {
    documentTitle: [
      "Classic Tic-Tac-Toe (XOX)",
      "Klasiskais Tic-Tac-Toe (XOX)",
      "Klasik Tic-Tac-Toe (XOX)",
    ],
    title: [
      "Classic Tic-Tac-Toe",
      "Klasiskais Tic-Tac-Toe",
      "Klasik Tic-Tac-Toe",
    ],
    playersLabel: ["Players:", "Spēlētāji:", "Oyuncular:"],
    scorePlayerWins: ["{player} wins", "{player} uzvarēja", "{player} kazandı"],
    scoreDraws: ["Draws", "Neizšķirti", "Berabere"],

    gameOver: ["GAME OVER", "SPĒLE BEIGUSIES", "OYUN BİTTİ"],
    turn: ["Turn: {player}", "Gājiens: {player}", "Sıra: {player}"],
    newGameStarted: [
      "New game started",
      "Sākta jauna spēle",
      "Yeni oyun başladı",
    ],
    move: [
      "{number}. {player} -> {cell}",
      "{number}. {player} -> {cell}",
      "{number}. {player} -> {cell}",
    ],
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
    title: [
      "Quantum Tic-Tac-Toe",
      "Kvantiskais Tic-Tac-Toe",
      "Kuantum Tic-Tac-Toe",
    ],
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
    statusMeasuring: [
      "(MEASURING...)",
      "(TIEK VEIKTS MĒRĪJUMS...)",
      "(ÖLÇÜM YAPILIYOR...)",
    ],

    movesHeading: ["Moves", "Gājieni", "Hamleler"],
    logMove: [
      "{player} : {label} ({from} -> {to})",
      "{player} : {label} ({from} -> {to})",
      "{player} : {label} ({from} -> {to})",
    ],
    logForcedClassicalMove: [
      "⚡ Forced classical move: {player} {cell} = {symbol} made",
      "⚡ Piespiedu klasiskais gājiens: {player} {cell} = {symbol}",
      "⚡ Zorunlu klasik hamle: {player} {cell} = {symbol} yaptı",
    ],
    logLoopDetected: [
      "⚠ LOOP detected (graph contains a cycle).",
      "⚠ Atrasta cilpa (grafā ir cikls).",
      "⚠ DÖNGÜ tespit edildi (graf bir döngü içeriyor).",
    ],
    logAnotherLoopRemains: [
      "⚠ Another loop remains. Measurement required again.",
      "⚠ Joprojām ir vēl viena cilpa. Atkal nepieciešams mērījums.",
      "⚠ Başka bir döngü kaldı. Tekrar ölçüm gerekli.",
    ],
    logNoLoopsRemain: [
      "✅ No loops remain. Game unlocked.",
      "✅ Vairāk cilpu nav. Spēle atbloķēta.",
      "✅ Döngü kalmadı. Oyun açıldı.",
    ],
    logScoring: [
      "🧮 Scoring...",
      "🧮 Tiek aprēķināts rezultāts...",
      "🧮 Puanlama yapılıyor...",
    ],
    logEndCheckError: [
      "❌ End-check error: {error}",
      "❌ Kļūda, pārbaudot spēles beigas: {error}",
      "❌ Oyun sonu kontrol hatası: {error}",
    ],
    logCollapsedPropagated: [
      "✅ {cell} collapsed to {symbol} (propagated)",
      "✅ {cell} sabruka uz {symbol} (ķēdes reakcija)",
      "✅ {cell} çöktü → {symbol} (zincirleme)",
    ],
    logAlreadyClassical: [
      "{cell} is already classical ({symbol}), propagation skipped",
      "ℹ {cell} jau ir klasisks ({symbol}), ķēdes reakcija izlaista",
      "ℹ {cell} zaten klasik ({symbol}), zincirleme atlandı",
    ],
    logMeasurementPicksEdge: [
      "🎲 Measurement picks edge: {label} ({from}-{to}), symbol={symbol}",
      "🎲 Mērījums izvēlas malu: {label} ({from}-{to}), simbols={symbol}",
      "🎲 Ölçüm şu kenarı seçti: {label} ({from}-{to}), sembol={symbol}",
    ],
    logCollapsed: [
      "✅ {cell} collapsed to {symbol}",
      "✅ {cell} sabruka uz {symbol}",
      "✅ {cell} çöktü → {symbol}",
    ],
    logGameFinished: [
      "🏁 {result} | X={scoreX} / O={scoreO}",
      "🏁 {result} | X={scoreX} / O={scoreO}",
      "🏁 {result} | X={scoreX} / O={scoreO}",
    ],

    resultWinners: [
      "WINNERS: {playerX} and {playerO}",
      "UZVARĒTĀJI: {playerX} un {playerO}",
      "KAZANANLAR: {playerX} ve {playerO}",
    ],
    resultWinner: [
      "WINNER: {player}",
      "Uzvarētājs: {player}",
      "Kazanan: {player}",
    ],
    resultDraw: ["DRAW", "NEIZŠĶIRTS", "BERABERE"],
    scorePlayerX: [
      "{player}: {score}",
      "{player}: {score}",
      "{player}: {score}",
    ],
    scorePlayerO: [
      "{player}: {score}",
      "{player}: {score}",
      "{player}: {score}",
    ],

    debugSetupEmptyCell: [
      "🧪 Debug setup: leaving one empty cell = {cell}.",
      "🧪 Atkļūdošanas iestatījums: viena šūna paliek tukša = {cell}.",
      "🧪 Debug kurulumu: bir boş kare bırakılıyor = {cell}.",
    ],
    debugSetupStarLoop: [
      "🧪 Setting up a 7-edge star from B2, then adding a loop edge: {from}-{to}.",
      "🧪 Tiek veidota 7 malu zvaigzne no B2, pēc tam pievienota cilpas mala: {from}-{to}.",
      "🧪 B2’den 7 kareye rastgele yıldız kuruluyor, ardından döngü kenarı ekleniyor: {from}-{to}.",
    ],
    debugLoopEdgeSkipped: [
      "🧪 Loop edge skipped (endpoints already classical). Click the empty cell: {cell}.",
      "🧪 Cilpas mala izlaista (gala punkti jau klasiski). Noklikšķini uz tukšās šūnas: {cell}.",
      "🧪 Döngü kenarı atlandı (uçlar zaten klasik). Boş kareye tıkla: {cell}.",
    ],
    debugSetupComplete: [
      "🧪 Debug setup complete. If the game is still active, click the last empty cell: {cell}",
      "🧪 Atkļūdošanas iestatīšana pabeigta. Ja spēle vēl turpinās, noklikšķini uz pēdējās tukšās šūnas: {cell}.",
      "🧪 Debug kurulumu tamam. Oyun hâlâ aktifse son boş kareye tıkla: {cell}.",
    ],
  },

  tournament: {
    title: [
      "Quantum Tic-Tac-Toe",
      "Kvantiskais Tic-Tac-Toe turnīrs",
      "Kuantum Tic-Tac-Toe Turnuvası",
    ],
    startTournament: ["Play 4 games", "Spēlēt 4 spēles", "4 oyun oyna"],
    nextRound: ["Go to next game", "Nākamā spēle", "Sonraki oyun"],
    autoplay: [
      "Autoplay (random + measurement)",
      "Automātiskā spēle (nejauši gājieni un mērījumi)",
      "Otomatik oyun (rastgele hamleler ve ölçüm)",
    ],
    measure: ["Measure", "Mērīt", "Ölç"],

    playerXPrompt: [
      "Player 1 name (X):",
      "1. spēlētāja vārds (X):",
      "1. oyuncunun adı (X):",
    ],
    playerOPrompt: [
      "Player 2 name (O):",
      "2. spēlētāja vārds (O):",
      "2. oyuncunun adı (O):",
    ],
    setupIntro: [
      "Type both names, then play 4 games. Who starts switches every game. A win is worth 3 points, a quantum draw 2 each and a normal draw 1 each.",
      "Ierakstiet abus vārdus un izspēlējiet 4 spēles. Katrā spēlē mainās, kurš sāk. Uzvara dod 3 punktus, kvantiskais neizšķirts – 2 punktus katram, parasts neizšķirts – 1 punktu katram.",
      "İki ismi de yazın, ardından 4 oyun oynayın. Her oyunda başlayan oyuncu değişir. Galibiyet 3 puan, kuantum beraberlik her oyuncuya 2 puan, normal beraberlik her oyuncuya 1 puan değerindedir.",
    ],
    player1Placeholder: ["Player 1", "1. spēlētājs", "1. Oyuncu"],
    player2Placeholder: ["Player 2", "2. spēlētājs", "2. Oyuncu"],

    seriesTitle: [
      "{count}-game series",
      "{count} spēļu sērija",
      "{count} oyunluk seri",
    ],
    gameNumber: [
      "Game: {current}/{total}",
      "Spēle: {current}/{total}",
      "Oyun: {current}/{total}",
    ],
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
    repeatedQuantumDraw: [
      "Quantum draw twice in a row: only {points} point each this game.",
      "Kvantiskais neizšķirts divreiz pēc kārtas: šajā spēlē tikai {points} punkts katram.",
      "Üst üste ikinci kuantum beraberlik: bu oyunda her oyuncuya yalnızca {points} puan.",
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
