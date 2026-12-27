(() => {
  // js/i18n/source.js
  var languages = [
    { code: "en", name: "English" },
    { code: "lv", name: "Latvie\u0161u" },
    { code: "tr", name: "T\xFCrk\xE7e" }
  ];
  var BASE_LANGUAGE = languages[0].code;

  // js/i18n/translations.js
  var translations = {
    common: {
      newGame: ["New Game", "Jauna sp\u0113le", "Yeni Oyun"],
      returnMenu: ["Return to menu", "Atgriezties izv\u0113ln\u0113", "Men\xFCye d\xF6n"],
      menu: ["Menu", "Izv\u0113lne", "Men\xFC"],
      score: ["Score", "Rezult\u0101ts", "Skor"],
      board: ["Board", "Laukums", "Tahta"],
      // Turn switch above the board
      yourTurn: ["Your turn", "J\u016Bsu g\u0101jiens", "Sizin s\u0131ran\u0131z"],
      wait: ["Wait", "Gaidiet", "Bekleyin"],
      won: ["Won", "Uzvar\u0113ja", "Kazand\u0131"],
      lost: ["Lost", "Zaud\u0113ja", "Kaybetti"],
      bothWon: ["Both won", "Abi uzvar\u0113ja", "\u0130kisi de kazand\u0131"],
      draw: ["Draw", "Neiz\u0161\u0137irts", "Berabere"],
      loopHint: [
        "Measuring picks one mark in the loop at random and fixes it in one of its two squares. Every mark linked to it then gets pushed to its other square.",
        "M\u0113r\u012Bjums nejau\u0161i izv\u0113las vienu cilpas atz\u012Bmi un nostiprina to vien\u0101 no t\u0101s div\u0101m r\u016Bti\u0146\u0101m. Katra ar to saist\u012Bt\u0101 atz\u012Bme tad tiek p\u0101rvietota uz savu otru r\u016Bti\u0146u.",
        "\xD6l\xE7\xFCm, d\xF6ng\xFCdeki bir i\u015Fareti rastgele se\xE7er ve onu iki karesinden birine sabitler. Ona ba\u011Fl\u0131 her i\u015Faret ard\u0131ndan kendi di\u011Fer karesine itilir."
      ],
      reset: ["Reset", "Atiestat\u012Bt", "S\u0131f\u0131rla"],
      resetScore: ["Reset Score", "Atiestat\u012Bt rezult\u0101tu", "Skoru s\u0131f\u0131rla"],
      vs: ["vs", "pret", "vs"],
      language: ["Language", "Valoda", "Dil"],
      credit: [
        "\xA9 2026 Abuzer Yakaryilmaz, Evel\u012Bna \u0160adurska, Klints Legran\u017Es\n(University of Latvia; Latvian Quantum Initiative)\nwith AI-assisted support (ChatGPT, OpenAI) and (Claude, Anthropic).",
        "\xA9 2026 Abuzer Yakary\u0131lmaz, Evel\u012Bna \u0160adurska, Klints Legran\u017Es\n(Latvijas Universit\u0101te; Latvian Quantum Initiative)\nIzstr\u0101de ar m\u0101ksl\u012Bg\u0101 intelekta atbalstu: ChatGPT (OpenAI) un Claude (Anthropic).",
        "\xA9 2026 Abuzer Yakary\u0131lmaz, Evel\u012Bna \u0160adurska, Klints Legran\u017Es\n(Letonya \xDCniversitesi; Latvian Quantum Initiative)\nYapay destekli geli\u015Ftirme: ChatGPT (OpenAI) ve Claude (Anthropic)."
      ]
    },
    menu: {
      title: [
        "Quantum Tic-Tac-Toe",
        "Kvantiskais Tic-Tac-Toe",
        "Kuantum Tic-Tac-Toe"
      ],
      chooseGame: ["Choose a game", "Izv\u0113lieties sp\u0113li", "Bir oyun se\xE7in"],
      classicDesc: [
        "The game you know from paper. Each turn you put down one X or one O.",
        "Sp\u0113le, ko paz\u012Bstat no pap\u012Bra. Katr\u0101 g\u0101jien\u0101 j\u016Bs ieliekat vienu X vai vienu O.",
        "K\xE2\u011F\u0131ttan bildi\u011Finiz oyun. Her turda bir X ya da bir O koyars\u0131n\u0131z."
      ],
      quantumDesc: [
        "Your mark goes into two squares at once. When the links close a loop, you measure to see where the marks really land.",
        "J\u016Bsu atz\u012Bme non\u0101k div\u0101s r\u016Bti\u0146\u0101s vienlaikus. Kad saites nosl\u0113dz cilpu, j\u016Bs veicat m\u0113r\u012Bjumu, lai redz\u0113tu, kur atz\u012Bmes paties\u012Bb\u0101 non\u0101k.",
        "\u0130\u015Faretiniz ayn\u0131 anda iki kareye girer. Ba\u011Flant\u0131lar bir d\xF6ng\xFC olu\u015Fturdu\u011Funda, i\u015Faretlerin ger\xE7ekte nereye d\xFC\u015Ft\xFC\u011F\xFCn\xFC g\xF6rmek i\xE7in \xF6l\xE7\xFCm yapars\u0131n\u0131z."
      ],
      tournamentDesc: [
        "Enter both names and play 4 games in a row. The points add up across the whole series.",
        "Ievadiet abus v\u0101rdus un izsp\u0113l\u0113jiet 4 sp\u0113les p\u0113c k\u0101rtas. Punkti tiek saskait\u012Bti visas s\u0113rijas garum\u0101.",
        "\u0130ki ismi de girin ve art arda 4 oyun oynay\u0131n. Puanlar t\xFCm seri boyunca toplan\u0131r."
      ],
      classic: [
        "Classic Tic-Tac-Toe",
        "Klasiskais Tic-Tac-Toe",
        "Klasik Tic-Tac-Toe"
      ],
      quantum: [
        "Quantum Tic-Tac-Toe",
        "Kvantiskais Tic-Tac-Toe",
        "Kuantum Tic-Tac-Toe"
      ],
      tournament: [
        "Quantum Tic-Tac-Toe Tournament",
        "Kvantisk\u0101 Tic-Tac-Toe turn\u012Brs",
        "Kuantum Tic-Tac-Toe Turnuvas\u0131"
      ]
    },
    classic: {
      documentTitle: [
        "Classic Tic-Tac-Toe (XOX)",
        "Klasiskais Tic-Tac-Toe (XOX)",
        "Klasik Tic-Tac-Toe (XOX)"
      ],
      title: [
        "Classic Tic-Tac-Toe",
        "Klasiskais Tic-Tac-Toe",
        "Klasik Tic-Tac-Toe"
      ],
      playersLabel: ["Players:", "Sp\u0113l\u0113t\u0101ji:", "Oyuncular:"],
      scorePlayerWins: ["{player} wins", "{player} uzvar\u0113ja", "{player} kazand\u0131"],
      scoreDraws: ["Draws", "Neiz\u0161\u0137irti", "Berabere"],
      gameOver: ["GAME OVER", "SP\u0112LE BEIGUSIES", "OYUN B\u0130TT\u0130"],
      turn: ["Turn: {player}", "G\u0101jiens: {player}", "S\u0131ra: {player}"],
      newGameStarted: [
        "New game started",
        "S\u0101kta jauna sp\u0113le",
        "Yeni oyun ba\u015Flad\u0131"
      ],
      move: [
        "{number}. {player} -> {cell}",
        "{number}. {player} -> {cell}",
        "{number}. {player} -> {cell}"
      ],
      winner: ["Winner: {player}", "Uzvar\u0113t\u0101js: {player}", "Kazanan: {player}"],
      draw: ["Draw", "Neiz\u0161\u0137irts", "Berabere"],
      scoreReset: ["Score reset", "Rezult\u0101ts atiestat\u012Bts", "Skor s\u0131f\u0131rland\u0131"],
      dataNote: [
        "This page presents the classic Tic-Tac-Toe (XOX) game. It does not send data to the server; the entire game runs in the browser.",
        "\u0160\u012B lapa pied\u0101v\u0101 klasisko Tic-Tac-Toe (XOX) sp\u0113li. Dati netiek nos\u016Bt\u012Bti uz serveri; visa sp\u0113les norise darbojas p\u0101rl\u016Bkprogramm\u0101.",
        "Bu sayfa, klasik Tic-Tac-Toe (XOX) oyununu sunar. Sunucuya veri g\xF6ndermez; t\xFCm oyun ak\u0131\u015F\u0131 taray\u0131c\u0131 i\xE7inde \xE7al\u0131\u015F\u0131r."
      ]
    },
    quantum: {
      title: [
        "Quantum Tic-Tac-Toe",
        "Kvantiskais Tic-Tac-Toe",
        "Kuantum Tic-Tac-Toe"
      ],
      dataNote: [
        "Anonymous gameplay data generated in this game may be stored in a way that cannot be linked to individual players, and may be analyzed in aggregate across different contexts. The goal is to better understand the game experience and learning processes.",
        "\u0160aj\u0101 sp\u0113l\u0113 ieg\u016Btie anon\u012Bmie sp\u0113les dati var tikt saglab\u0101ti t\u0101d\u0101 veid\u0101, ka tos nevar saist\u012Bt ar atsevi\u0161\u0137iem sp\u0113l\u0113t\u0101jiem, un tie var tikt analiz\u0113ti apkopot\u0101 veid\u0101 da\u017E\u0101dos kontekstos. M\u0113r\u0137is ir lab\u0101k izprast sp\u0113les pieredzi un m\u0101c\u012B\u0161an\u0101s procesus.",
        "Bu oyunda \xFCretilen anonim oyun verileri, bireysel oyuncularla ili\u015Fkilendirilemeyecek \u015Fekilde kaydedilebilir ve farkl\u0131 ba\u011Flamlarda toplu olarak de\u011Ferlendirilebilir. Ama\xE7, oyun deneyimini ve \xF6\u011Frenme s\xFCre\xE7lerini daha iyi anlamakt\u0131r."
      ],
      measure: ["Measure", "M\u0113r\u012Bt", "\xD6l\xE7"],
      autoplay: [
        "Autoplay (random + measurement)",
        "Autom\u0101tisk\u0101 sp\u0113le (nejau\u0161i g\u0101jieni un m\u0113r\u012Bjumi)",
        "Otomatik oyun (rastgele hamleler ve \xF6l\xE7\xFCm)"
      ],
      statusTurn: ["Turn {player}", "G\u0101jiens: {player}", "S\u0131ra: {player}"],
      statusGameOver: ["GAME OVER", "SP\u0112LE BEIGUSIES", "OYUN B\u0130TT\u0130"],
      statusEvaluating: [
        "Evaluating end-game conditions...",
        "Tiek izv\u0113rt\u0113ts sp\u0113les nosl\u0113gums...",
        "Oyun sonucu de\u011Ferlendiriliyor..."
      ],
      statusLocked: [
        "(LOCKED: measurement required)",
        "(BLO\u0136\u0112TS: nepiecie\u0161ams m\u0113r\u012Bjums)",
        "(K\u0130L\u0130TL\u0130: \xF6l\xE7\xFCm gerekli)"
      ],
      statusMeasuring: [
        "(MEASURING...)",
        "(TIEK VEIKTS M\u0112R\u012AJUMS...)",
        "(\xD6L\xC7\xDCM YAPILIYOR...)"
      ],
      movesHeading: ["Moves", "G\u0101jieni", "Hamleler"],
      logMove: [
        "{player} : {label} ({from} -> {to})",
        "{player} : {label} ({from} -> {to})",
        "{player} : {label} ({from} -> {to})"
      ],
      logForcedClassicalMove: [
        "\u26A1 Forced classical move: {player} {cell} = {symbol} made",
        "\u26A1 Piespiedu klasiskais g\u0101jiens: {player} {cell} = {symbol}",
        "\u26A1 Zorunlu klasik hamle: {player} {cell} = {symbol} yapt\u0131"
      ],
      logLoopDetected: [
        "\u26A0 LOOP detected (graph contains a cycle).",
        "\u26A0 Atrasta cilpa (graf\u0101 ir cikls).",
        "\u26A0 D\xD6NG\xDC tespit edildi (graf bir d\xF6ng\xFC i\xE7eriyor)."
      ],
      logAnotherLoopRemains: [
        "\u26A0 Another loop remains. Measurement required again.",
        "\u26A0 Joproj\u0101m ir v\u0113l viena cilpa. Atkal nepiecie\u0161ams m\u0113r\u012Bjums.",
        "\u26A0 Ba\u015Fka bir d\xF6ng\xFC kald\u0131. Tekrar \xF6l\xE7\xFCm gerekli."
      ],
      logNoLoopsRemain: [
        "\u2705 No loops remain. Game unlocked.",
        "\u2705 Vair\u0101k cilpu nav. Sp\u0113le atblo\u0137\u0113ta.",
        "\u2705 D\xF6ng\xFC kalmad\u0131. Oyun a\xE7\u0131ld\u0131."
      ],
      logScoring: [
        "\u{1F9EE} Scoring...",
        "\u{1F9EE} Tiek apr\u0113\u0137in\u0101ts rezult\u0101ts...",
        "\u{1F9EE} Puanlama yap\u0131l\u0131yor..."
      ],
      logEndCheckError: [
        "\u274C End-check error: {error}",
        "\u274C K\u013C\u016Bda, p\u0101rbaudot sp\u0113les beigas: {error}",
        "\u274C Oyun sonu kontrol hatas\u0131: {error}"
      ],
      logCollapsedPropagated: [
        "\u2705 {cell} collapsed to {symbol} (propagated)",
        "\u2705 {cell} sabruka uz {symbol} (\u0137\u0113des reakcija)",
        "\u2705 {cell} \xE7\xF6kt\xFC \u2192 {symbol} (zincirleme)"
      ],
      logAlreadyClassical: [
        "{cell} is already classical ({symbol}), propagation skipped",
        "\u2139 {cell} jau ir klasisks ({symbol}), \u0137\u0113des reakcija izlaista",
        "\u2139 {cell} zaten klasik ({symbol}), zincirleme atland\u0131"
      ],
      logMeasurementPicksEdge: [
        "\u{1F3B2} Measurement picks edge: {label} ({from}-{to}), symbol={symbol}",
        "\u{1F3B2} M\u0113r\u012Bjums izv\u0113las malu: {label} ({from}-{to}), simbols={symbol}",
        "\u{1F3B2} \xD6l\xE7\xFCm \u015Fu kenar\u0131 se\xE7ti: {label} ({from}-{to}), sembol={symbol}"
      ],
      logCollapsed: [
        "\u2705 {cell} collapsed to {symbol}",
        "\u2705 {cell} sabruka uz {symbol}",
        "\u2705 {cell} \xE7\xF6kt\xFC \u2192 {symbol}"
      ],
      logGameFinished: [
        "\u{1F3C1} {result} | X={scoreX} / O={scoreO}",
        "\u{1F3C1} {result} | X={scoreX} / O={scoreO}",
        "\u{1F3C1} {result} | X={scoreX} / O={scoreO}"
      ],
      resultWinners: [
        "WINNERS: {playerX} and {playerO}",
        "UZVAR\u0112T\u0100JI: {playerX} un {playerO}",
        "KAZANANLAR: {playerX} ve {playerO}"
      ],
      resultWinner: [
        "WINNER: {player}",
        "Uzvar\u0113t\u0101js: {player}",
        "Kazanan: {player}"
      ],
      resultDraw: ["DRAW", "NEIZ\u0160\u0136IRTS", "BERABERE"],
      scorePlayerX: [
        "{player}: {score}",
        "{player}: {score}",
        "{player}: {score}"
      ],
      scorePlayerO: [
        "{player}: {score}",
        "{player}: {score}",
        "{player}: {score}"
      ],
      debugSetupEmptyCell: [
        "\u{1F9EA} Debug setup: leaving one empty cell = {cell}.",
        "\u{1F9EA} Atk\u013C\u016Bdo\u0161anas iestat\u012Bjums: viena \u0161\u016Bna paliek tuk\u0161a = {cell}.",
        "\u{1F9EA} Debug kurulumu: bir bo\u015F kare b\u0131rak\u0131l\u0131yor = {cell}."
      ],
      debugSetupStarLoop: [
        "\u{1F9EA} Setting up a 7-edge star from B2, then adding a loop edge: {from}-{to}.",
        "\u{1F9EA} Tiek veidota 7 malu zvaigzne no B2, p\u0113c tam pievienota cilpas mala: {from}-{to}.",
        "\u{1F9EA} B2\u2019den 7 kareye rastgele y\u0131ld\u0131z kuruluyor, ard\u0131ndan d\xF6ng\xFC kenar\u0131 ekleniyor: {from}-{to}."
      ],
      debugLoopEdgeSkipped: [
        "\u{1F9EA} Loop edge skipped (endpoints already classical). Click the empty cell: {cell}.",
        "\u{1F9EA} Cilpas mala izlaista (gala punkti jau klasiski). Noklik\u0161\u0137ini uz tuk\u0161\u0101s \u0161\u016Bnas: {cell}.",
        "\u{1F9EA} D\xF6ng\xFC kenar\u0131 atland\u0131 (u\xE7lar zaten klasik). Bo\u015F kareye t\u0131kla: {cell}."
      ],
      debugSetupComplete: [
        "\u{1F9EA} Debug setup complete. If the game is still active, click the last empty cell: {cell}",
        "\u{1F9EA} Atk\u013C\u016Bdo\u0161anas iestat\u012B\u0161ana pabeigta. Ja sp\u0113le v\u0113l turpin\u0101s, noklik\u0161\u0137ini uz p\u0113d\u0113j\u0101s tuk\u0161\u0101s \u0161\u016Bnas: {cell}.",
        "\u{1F9EA} Debug kurulumu tamam. Oyun h\xE2l\xE2 aktifse son bo\u015F kareye t\u0131kla: {cell}."
      ]
    },
    tournament: {
      title: [
        "Quantum Tic-Tac-Toe",
        "Kvantiskais Tic-Tac-Toe turn\u012Brs",
        "Kuantum Tic-Tac-Toe Turnuvas\u0131"
      ],
      startTournament: ["Play 4 games", "Sp\u0113l\u0113t 4 sp\u0113les", "4 oyun oyna"],
      nextRound: ["Go to next game", "N\u0101kam\u0101 sp\u0113le", "Sonraki oyun"],
      autoplay: [
        "Autoplay (random + measurement)",
        "Autom\u0101tisk\u0101 sp\u0113le (nejau\u0161i g\u0101jieni un m\u0113r\u012Bjumi)",
        "Otomatik oyun (rastgele hamleler ve \xF6l\xE7\xFCm)"
      ],
      measure: ["Measure", "M\u0113r\u012Bt", "\xD6l\xE7"],
      playerXPrompt: [
        "Player 1 name (X):",
        "1. sp\u0113l\u0113t\u0101ja v\u0101rds (X):",
        "1. oyuncunun ad\u0131 (X):"
      ],
      playerOPrompt: [
        "Player 2 name (O):",
        "2. sp\u0113l\u0113t\u0101ja v\u0101rds (O):",
        "2. oyuncunun ad\u0131 (O):"
      ],
      setupIntro: [
        "Type both names, then play 4 games. Who starts switches every game. A win is worth 3 points, a quantum draw 2 each and a normal draw 1 each.",
        "Ierakstiet abus v\u0101rdus un izsp\u0113l\u0113jiet 4 sp\u0113les. Katr\u0101 sp\u0113l\u0113 main\u0101s, kur\u0161 s\u0101k. Uzvara dod 3 punktus, kvantiskais neiz\u0161\u0137irts \u2013 2 punktus katram, parasts neiz\u0161\u0137irts \u2013 1 punktu katram.",
        "\u0130ki ismi de yaz\u0131n, ard\u0131ndan 4 oyun oynay\u0131n. Her oyunda ba\u015Flayan oyuncu de\u011Fi\u015Fir. Galibiyet 3 puan, kuantum beraberlik her oyuncuya 2 puan, normal beraberlik her oyuncuya 1 puan de\u011Ferindedir."
      ],
      player1Placeholder: ["Player 1", "1. sp\u0113l\u0113t\u0101js", "1. Oyuncu"],
      player2Placeholder: ["Player 2", "2. sp\u0113l\u0113t\u0101js", "2. Oyuncu"],
      seriesTitle: [
        "{count}-game series",
        "{count} sp\u0113\u013Cu s\u0113rija",
        "{count} oyunluk seri"
      ],
      gameNumber: [
        "Game: {current}/{total}",
        "Sp\u0113le: {current}/{total}",
        "Oyun: {current}/{total}"
      ],
      firstPlayer: [
        "First player this game: {player}",
        "Pirmais sp\u0113l\u0113t\u0101js \u0161aj\u0101 sp\u0113l\u0113: {player}",
        "Bu oyuna ilk ba\u015Flayan: {player}"
      ],
      seriesScore: ["Series score:", "S\u0113rijas rezult\u0101ts:", "Seri skoru:"],
      gameFinished: [
        "Game finished. Press Go to next game to continue.",
        "Sp\u0113le beigusies. Lai turpin\u0101tu, nospiediet \u201CN\u0101kam\u0101 sp\u0113le\u201D.",
        "Oyun bitti. Devam etmek i\xE7in \u201CSonraki oyun\u201D d\xFC\u011Fmesine bas\u0131n."
      ],
      repeatedQuantumDraw: [
        "Quantum draw twice in a row: only {points} point each this game.",
        "Kvantiskais neiz\u0161\u0137irts divreiz p\u0113c k\u0101rtas: \u0161aj\u0101 sp\u0113l\u0113 tikai {points} punkts katram.",
        "\xDCst \xFCste ikinci kuantum beraberlik: bu oyunda her oyuncuya yaln\u0131zca {points} puan."
      ],
      tournamentCompleted: [
        "Tournament completed! Reload the page to start again.",
        "Turn\u012Brs pabeigts! P\u0101rl\u0101d\u0113jiet lapu, lai s\u0101ktu no jauna.",
        "Turnuva tamamland\u0131! Yeniden ba\u015Flamak i\xE7in sayfay\u0131 yenileyin."
      ],
      dataNote: [
        "Anonymous game data generated in this game may be saved in a way that cannot be linked to individual players and may later be analyzed in aggregate across different contexts. The purpose is to better understand the game experience and learning processes.",
        "\u0160aj\u0101 sp\u0113l\u0113 rad\u012Btie anon\u012Bmie sp\u0113les dati var tikt saglab\u0101ti t\u0101, lai tos nevar\u0113tu sasaist\u012Bt ar konkr\u0113tiem sp\u0113l\u0113t\u0101jiem, un v\u0113l\u0101k apkopoti analiz\u0113ti da\u017E\u0101dos kontekstos. M\u0113r\u0137is ir lab\u0101k izprast sp\u0113les pieredzi un m\u0101c\u012B\u0161an\u0101s procesus.",
        "Bu oyunda \xFCretilen anonim oyun verileri, bireysel oyuncularla ili\u015Fkilendirilemeyecek \u015Fekilde kaydedilebilir ve farkl\u0131 ba\u011Flamlarda toplu olarak de\u011Ferlendirilebilir. Ama\xE7, oyun deneyimini ve \xF6\u011Frenme s\xFCre\xE7lerini daha iyi anlamakt\u0131r."
      ]
    }
  };

  // js/i18n/i18n.js
  var LANGUAGE_KEY = "qxox_language";
  var LANGUAGE_CODES = languages.map((language) => language.code);
  function isSupported(language) {
    return LANGUAGE_CODES.includes(language);
  }
  function loadLanguage() {
    try {
      const saved = localStorage.getItem(LANGUAGE_KEY);
      return isSupported(saved) ? saved : BASE_LANGUAGE;
    } catch (error) {
      return BASE_LANGUAGE;
    }
  }
  var currentLanguage = loadLanguage();
  function getEntry(key) {
    const entry = key.split(".").reduce((value, part) => value?.[part], translations);
    return Array.isArray(entry) ? entry : void 0;
  }
  function lookup(key, language) {
    const entry = getEntry(key);
    if (!entry) {
      console.warn(`Missing translation key: ${key}`);
      return void 0;
    }
    const text = entry[LANGUAGE_CODES.indexOf(language)];
    return typeof text === "string" && text !== "" ? text : entry[0];
  }
  function formatText(text, params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
    return text;
  }
  function setText(element, text) {
    const lines = text.split("\n");
    element.textContent = lines[0];
    for (const line of lines.slice(1)) {
      element.append(document.createElement("br"), line);
    }
  }
  function setLanguage(language) {
    currentLanguage = isSupported(language) ? language : BASE_LANGUAGE;
    try {
      localStorage.setItem(LANGUAGE_KEY, currentLanguage);
    } catch (error) {
    }
    applyTranslations();
    document.dispatchEvent(new Event("qxox:languagechange"));
  }
  function t(key, params = {}) {
    const text = lookup(key, currentLanguage);
    return text === void 0 ? key : formatText(text, params);
  }
  function setupLanguageSelect() {
    const selector = document.getElementById("languageSelect");
    if (!selector) {
      return;
    }
    selector.replaceChildren(
      ...languages.map(({ code, name }) => new Option(name, code))
    );
    selector.value = currentLanguage;
    selector.onchange = () => setLanguage(selector.value);
  }
  function applyTranslations() {
    document.documentElement.lang = currentLanguage;
    setupLanguageSelect();
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      setText(element, t(element.dataset.i18n));
    });
  }

  // js/classic/main.js
  var X_NAME = "X";
  var O_NAME = "O";
  var X_COLOR = "#56B4E9";
  var O_COLOR = "#E69F00";
  var MINI_ORDER = ["A1", "B1", "C1", "A2", "B2", "C2", "A3", "B3", "C3"];
  var WIN_LINES = [
    ["A1", "B1", "C1"],
    ["A2", "B2", "C2"],
    ["A3", "B3", "C3"],
    ["A1", "A2", "A3"],
    ["B1", "B2", "B3"],
    ["C1", "C2", "C3"],
    ["A1", "B2", "C3"],
    ["A3", "B2", "C1"]
  ];
  var game = {
    current: "X",
    over: false,
    board: {},
    scoreX: 0,
    scoreO: 0,
    scoreD: 0,
    moveNo: 0
  };
  var miniBoardEl = document.getElementById("miniBoard");
  var statusEl = document.getElementById("status");
  var logEl = document.getElementById("moveLog");
  var scoreXEl = document.getElementById("scoreX");
  var scoreOEl = document.getElementById("scoreO");
  var scoreDEl = document.getElementById("scoreD");
  var miniCells = {};
  var logEntries = [];
  function logLine(key, params) {
    logEntries.push({ key, params: params || {} });
    renderMoveLog();
  }
  function renderMoveLog() {
    logEl.textContent = "";
    for (var i = 0; i < logEntries.length; i++) {
      var line = document.createElement("div");
      line.textContent = t(logEntries[i].key, logEntries[i].params);
      logEl.appendChild(line);
    }
    logEl.scrollTop = logEl.scrollHeight;
  }
  function setScoreLabels() {
    document.getElementById("scoreXLabel").textContent = t("classic.scorePlayerWins", { player: X_NAME });
    document.getElementById("scoreOLabel").textContent = t("classic.scorePlayerWins", { player: O_NAME });
  }
  function currentName() {
    return game.current === "X" ? X_NAME : O_NAME;
  }
  function setTurnFeedback() {
    var body = document.body;
    var nameX = document.getElementById("turnNameX");
    var nameO = document.getElementById("turnNameO");
    if (nameX) nameX.textContent = X_NAME;
    if (nameO) nameO.textContent = O_NAME;
    if (game.over) {
      var res = checkWinner();
      var result = res && (res.winner === "X" || res.winner === "O") ? res.winner : "draw";
      body.setAttribute("data-phase", "over");
      body.setAttribute("data-result", result);
      body.setAttribute("data-turn", result === "draw" ? "" : result);
      return;
    }
    body.setAttribute("data-phase", "play");
    body.removeAttribute("data-result");
    body.setAttribute("data-turn", game.current);
  }
  function setStatus() {
    setTurnFeedback();
    statusEl.setAttribute("data-player", game.over ? "" : game.current);
    if (game.over) {
      statusEl.textContent = t("classic.gameOver");
      return;
    }
    statusEl.textContent = t("classic.turn", {
      player: currentName()
    });
  }
  function resetBoardState() {
    game.over = false;
    game.current = "X";
    game.moveNo = 0;
    for (var i = 0; i < MINI_ORDER.length; i++) {
      game.board[MINI_ORDER[i]] = null;
    }
  }
  function clearWinHighlights() {
    for (var id in miniCells) {
      miniCells[id].classList.remove("mbWin");
    }
  }
  function applyWinHighlights(line) {
    clearWinHighlights();
    if (!line) return;
    for (var i = 0; i < line.length; i++) {
      miniCells[line[i]].classList.add("mbWin");
    }
  }
  function checkWinner() {
    for (var i = 0; i < WIN_LINES.length; i++) {
      var a = WIN_LINES[i][0], b = WIN_LINES[i][1], c = WIN_LINES[i][2];
      var va = game.board[a], vb = game.board[b], vc = game.board[c];
      if (va && va === vb && va === vc) {
        return { winner: va, line: WIN_LINES[i] };
      }
    }
    for (var j = 0; j < MINI_ORDER.length; j++) {
      if (game.board[MINI_ORDER[j]] === null) return null;
    }
    return { winner: "D", line: null };
  }
  function renderMiniCell(id) {
    var cell = miniCells[id];
    var sym = game.board[id];
    cell.classList.remove("disabled");
    cell.classList.remove("hasClassic");
    cell.innerHTML = "";
    var lbl = document.createElement("div");
    lbl.className = "mbIdx";
    lbl.textContent = id;
    cell.appendChild(lbl);
    if (sym) {
      cell.classList.add("disabled");
      cell.classList.add("hasClassic");
      var big = document.createElement("div");
      big.className = "mbBig";
      big.style.color = sym === "X" ? X_COLOR : O_COLOR;
      big.textContent = sym;
      cell.appendChild(big);
    }
  }
  function renderAll() {
    for (var i = 0; i < MINI_ORDER.length; i++) {
      renderMiniCell(MINI_ORDER[i]);
    }
    setStatus();
    scoreXEl.textContent = game.scoreX;
    scoreOEl.textContent = game.scoreO;
    scoreDEl.textContent = game.scoreD;
  }
  function onCellClick(id) {
    if (game.over) return;
    if (game.board[id] !== null) return;
    game.board[id] = game.current;
    game.moveNo++;
    logLine("classic.move", {
      number: game.moveNo,
      player: currentName(),
      cell: id
    });
    var res = checkWinner();
    if (res) {
      game.over = true;
      if (res.winner === "X") {
        game.scoreX++;
        applyWinHighlights(res.line);
        logLine("classic.winner", { player: X_NAME });
      } else if (res.winner === "O") {
        game.scoreO++;
        applyWinHighlights(res.line);
        logLine("classic.winner", { player: O_NAME });
      } else {
        game.scoreD++;
        clearWinHighlights();
        logLine("classic.draw");
      }
      renderAll();
      return;
    }
    game.current = game.current === "X" ? "O" : "X";
    renderAll();
  }
  function createMiniBoard() {
    miniBoardEl.innerHTML = "";
    for (var i = 0; i < MINI_ORDER.length; i++) {
      (function() {
        var id = MINI_ORDER[i];
        var d = document.createElement("div");
        d.className = "mbCell";
        d.onclick = function() {
          onCellClick(id);
        };
        miniBoardEl.appendChild(d);
        miniCells[id] = d;
      })();
    }
  }
  function newGame() {
    clearWinHighlights();
    resetBoardState();
    logEntries = [];
    logLine("classic.newGameStarted");
    renderAll();
  }
  function resetScore() {
    game.scoreX = 0;
    game.scoreO = 0;
    game.scoreD = 0;
    logLine("classic.scoreReset");
    renderAll();
  }
  document.getElementById("startBtn").onclick = newGame;
  document.getElementById("resetScoreBtn").onclick = resetScore;
  applyTranslations();
  setScoreLabels();
  createMiniBoard();
  newGame();
  document.addEventListener("qxox:languagechange", function() {
    setStatus();
    setScoreLabels();
    renderMoveLog();
  });
})();
