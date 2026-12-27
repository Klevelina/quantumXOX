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
  function tSource(key, params = {}) {
    const text = lookup(key, BASE_LANGUAGE);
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

  // js/shared/quantum-game.js
  var config = {
    // Return false to keep the status line empty (e.g. before a tournament starts).
    isActive: function() {
      return true;
    },
    // Points each player receives when both players win at once (quantum draw).
    quantumDrawPoints: function() {
      return 2;
    },
    // Called after a game has ended and the final score is shown.
    // Receives the result type: "QUANTUM_DRAW", "WINNER" or "DRAW".
    onGameEnd: null,
    // Called after the UI has been re-translated.
    onLanguageChange: null
  };
  function escapeHtml(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function hypot2(dx, dy) {
    return Math.sqrt(dx * dx + dy * dy);
  }
  function randInt(n) {
    return Math.floor(Math.random() * n);
  }
  function sleepStep(fn, delay) {
    setTimeout(fn, delay);
  }
  var players = {
    X: { name: "X", color: "#56B4E9", move: 0 },
    O: { name: "O", color: "#E69F00", move: 0 }
  };
  function setCurrentPlayer(player) {
    currentPlayer = player;
  }
  var currentPlayer = "X";
  var selectedNodes = [];
  var savedThisGame = false;
  var hasMeaningfulMoves = false;
  var unfinishedCountedThisGame = false;
  var lastEndedBy = "human";
  var edgesBetween = {};
  var moveHistory = [];
  var gameLocked = false;
  var loopEdgeIds = [];
  var MEASURE_STEP_MS = 450;
  var END_CHECK_DELAY_MS = 60;
  var AUTOPLAY_STEP_MS = 250;
  var measurementRunning = false;
  var gameOver = false;
  var scoreX = 0;
  var scoreO = 0;
  var endingCheckRunning = false;
  var finalScoreHtml = "";
  var QXOX_VERSION = "2026DEC27-EN";
  var SAVE_FINISHED_URL = "";
  var savedThisGame = false;
  hasMeaningfulMoves = false;
  unfinishedCountedThisGame = false;
  var lastEndedBy = "human";
  function safeNowISO() {
    try {
      return (/* @__PURE__ */ new Date()).toISOString();
    } catch (e) {
      return "";
    }
  }
  function deepCloneJSON(obj) {
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (e) {
      return null;
    }
  }
  function toEnglishResultText(msg) {
    if (!msg) return "";
    if (msg === "BERABERE") return "DRAW";
    if (msg.indexOf("KAZANAN:") === 0)
      return "WINNER:" + msg.substring("KAZANAN:".length);
    if (msg.indexOf("KAZANANLAR:") === 0) {
      var rest = msg.substring("KAZANANLAR:".length).replace(" ve ", " and ");
      return "WINNERS:" + rest;
    }
    return msg;
  }
  function translateMoveHistoryToEnglish(arr) {
    if (!arr || !arr.length) return arr;
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var entry = arr[i];
      if (entry && typeof entry === "object" && entry.translationKey) {
        out.push(
          tSource(
            entry.translationKey,
            entry.englishParams || entry.params || {}
          )
        );
        continue;
      }
      var s = String(arr[i]);
      s = s.replace(
        "LOOP tespit edildi (graf bir d\xF6ng\xFC i\xE7eriyor).",
        "LOOP detected (graph contains a cycle)."
      );
      s = s.replace(
        "Loop kalmad\u0131. Oyun a\xE7\u0131ld\u0131.",
        "No loops remain. Game unlocked."
      );
      s = s.replace(
        "Ba\u015Fka bir loop kald\u0131. Tekrar \xF6l\xE7\xFCm gerekli.",
        "Another loop remains. Measurement required again."
      );
      s = s.replace("\xD6l\xE7\xFCm \u015Fu kenar\u0131 se\xE7ti:", "Measurement picks edge");
      s = s.replace("\xE7\xF6kt\xFC \u2192", "collapsed to");
      s = s.replace("(zincirleme)", "(propagated)");
      s = s.replace("zaten klasik", "already classical");
      s = s.replace("zincirleme atland\u0131", "propagation skipped");
      s = s.replace("Puanlama yap\u0131l\u0131yor...", "Scoring...");
      s = s.replace("Zorunlu klasik hamle:", "Forced classical move:");
      out.push(s);
    }
    return out;
  }
  function buildFinishedGamePayload(msg) {
    return {
      ts: safeNowISO(),
      version: QXOX_VERSION,
      endedBy: lastEndedBy,
      game: {
        resultText: toEnglishResultText(msg),
        score: { X: scoreX, O: scoreO },
        players: deepCloneJSON(players),
        moveHistory: translateMoveHistoryToEnglish(deepCloneJSON(moveHistory)),
        classicalValue: deepCloneJSON(classicalValue),
        // Snapshot of remaining edges/marks (if any)
        edgeStore: deepCloneJSON(edgeStore),
        nodeMarks: deepCloneJSON(nodeMarks)
      }
    };
  }
  function sendFinishedGameBestEffort(payload) {
    if (savedThisGame) return;
    try {
      if (window.location && window.location.protocol === "file:") {
        console.log("Hello world!");
      }
    } catch (e) {
    }
    if (!SAVE_FINISHED_URL) return;
    try {
      var body = JSON.stringify(payload);
      if (false) {
        try {
          var blob = new Blob([body], { type: "application/json" });
          navigator.sendBeacon(SAVE_FINISHED_URL, blob);
          return;
        } catch (e2) {
        }
      }
      var fetchOpts = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-QXOX-KEY": ""
        },
        body
      };
      try {
        fetchOpts.keepalive = true;
      } catch (e3) {
      }
      if (typeof AbortController !== "undefined") {
        var ctrl = new AbortController();
        fetchOpts.signal = ctrl.signal;
        setTimeout(function() {
          try {
            ctrl.abort();
          } catch (e4) {
          }
        }, 1200);
      }
      fetch(SAVE_FINISHED_URL, fetchOpts).catch(function() {
      });
    } catch (e) {
    }
  }
  var globalGraph = {};
  var pairEdges = {};
  var svg = document.getElementById("board");
  var miniBoardEl = document.getElementById("miniBoard");
  var boardFinalEl = document.getElementById("boardFinal");
  var miniCells = {};
  var MINI_ORDER = ["A1", "B1", "C1", "A2", "B2", "C2", "A3", "B3", "C3"];
  var SAVE_UNFINISHED_URL = "";
  var hasMeaningfulMoves = false;
  var unfinishedCountedThisGame = false;
  function getSessionId() {
    try {
      var k = "qxox_session_id";
      var v = localStorage.getItem(k);
      if (!v) {
        v = "s-" + Math.random().toString(16).slice(2) + "-" + (/* @__PURE__ */ new Date()).getTime();
        localStorage.setItem(k, v);
      }
      return v;
    } catch (e) {
      return null;
    }
  }
  function buildUnfinishedPayload(reason) {
    return {
      ts: safeNowISO(),
      version: QXOX_VERSION,
      delta: 1,
      reason,
      sessionId: getSessionId()
    };
  }
  function sendUnfinishedBestEffort(reason) {
    if (unfinishedCountedThisGame) return;
    if (!hasMeaningfulMoves) return;
    if (gameOver) return;
    if (!SAVE_UNFINISHED_URL) return;
    unfinishedCountedThisGame = true;
    try {
      if (window.location && window.location.protocol === "file:") return;
    } catch (e) {
    }
    try {
      var payload = buildUnfinishedPayload(reason);
      var body = JSON.stringify(payload);
      var fetchOpts = {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-QXOX-KEY": ""
        },
        body
      };
      try {
        fetchOpts.keepalive = true;
      } catch (e1) {
      }
      if (typeof AbortController !== "undefined") {
        var ctrl2 = new AbortController();
        fetchOpts.signal = ctrl2.signal;
        setTimeout(function() {
          try {
            ctrl2.abort();
          } catch (e2) {
          }
        }, 800);
      }
      fetch(SAVE_UNFINISHED_URL, fetchOpts).catch(function() {
      });
    } catch (e3) {
    }
  }
  function createMiniBoard() {
    if (!miniBoardEl) return;
    miniBoardEl.innerHTML = "";
    miniCells = {};
    for (var i = 0; i < MINI_ORDER.length; i++) {
      var id = MINI_ORDER[i];
      var d = document.createElement("div");
      d.className = "mbCell";
      d.setAttribute("data-id", id);
      var lbl = document.createElement("div");
      lbl.className = "mbIdx";
      lbl.textContent = id;
      d.appendChild(lbl);
      d.onclick = function(ev) {
        var nid = this.getAttribute("data-id");
        handleNodePick(nid);
      };
      miniBoardEl.appendChild(d);
      miniCells[id] = d;
    }
  }
  function resetMiniBoard() {
    for (var i = 0; i < MINI_ORDER.length; i++) {
      var id = MINI_ORDER[i];
      if (!miniCells[id]) continue;
      miniCells[id].classList.remove("selected");
      miniCells[id].classList.remove("disabled");
      miniCells[id].style.color = "";
      miniCells[id].innerHTML = "";
    }
  }
  function setMiniSelected(id, on) {
    if (!miniCells[id]) return;
    if (on) miniCells[id].classList.add("selected");
    else miniCells[id].classList.remove("selected");
  }
  function renderMiniCell(id) {
    if (!miniCells[id]) return;
    var cell = miniCells[id];
    var sym = classicalValue[id];
    if (sym !== null) cell.classList.add("disabled");
    else {
      cell.classList.remove("disabled");
      cell.classList.remove("hasClassic");
    }
    cell.innerHTML = "";
    var lbl = document.createElement("div");
    lbl.className = "mbIdx";
    lbl.textContent = id;
    cell.appendChild(lbl);
    if (sym !== null) {
      cell.classList.add("hasClassic");
      var big = document.createElement("div");
      big.className = "mbBig";
      big.style.color = sym === "X" ? players.X.color : players.O.color;
      big.textContent = sym;
      cell.appendChild(big);
      return;
    }
    var xs = [];
    var os = [];
    var arr = nodeMarks[id] || [];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].symbol === "X") xs.push(arr[i].label);
      else if (arr[i].symbol === "O") os.push(arr[i].label);
    }
    if (xs.length) {
      var boxX = document.createElement("div");
      boxX.className = "mbQuantumX";
      boxX.style.color = players.X.color;
      boxX.innerHTML = xs.join("<br>");
      cell.appendChild(boxX);
    }
    if (os.length) {
      var boxO = document.createElement("div");
      boxO.className = "mbQuantumO";
      boxO.style.color = players.O.color;
      boxO.innerHTML = os.join("<br>");
      cell.appendChild(boxO);
    }
  }
  function renderMiniBoardAll() {
    for (var i = 0; i < MINI_ORDER.length; i++) {
      renderMiniCell(MINI_ORDER[i]);
    }
  }
  function clearMiniWinHighlights() {
    if (!miniCells) return;
    for (var k in miniCells) {
      if (miniCells.hasOwnProperty(k)) miniCells[k].classList.remove("mbWin");
    }
  }
  function applyMiniWinHighlights(wins) {
    clearMiniWinHighlights();
    if (!wins) return;
    var mark = {};
    var addLine = function(line) {
      for (var i2 = 0; i2 < line.length; i2++) mark[line[i2]] = true;
    };
    for (var i = 0; i < wins.X.length; i++) addLine(wins.X[i]);
    for (var j = 0; j < wins.O.length; j++) addLine(wins.O[j]);
    for (var id in mark) {
      if (mark.hasOwnProperty(id) && miniCells[id])
        miniCells[id].classList.add("mbWin");
    }
  }
  var nodes = {};
  var winOverlayGroup = null;
  var edgeStore = {};
  var edgeGlowEl = {};
  var nodeMarks = {};
  var classicalValue = {};
  var classicalTextEl = {};
  var R = 80;
  var EDGE_CLEAR_PAD = 6;
  var EDGE_STROKE_WIDTH = 6;
  var EDGE_GLOW_WIDTH = 16;
  var SAMPLE_STEPS = 48;
  var MAX_TRIES = 40;
  var MARGIN = 140;
  var STEP = 310;
  function generatePositions() {
    var X = [MARGIN, MARGIN + STEP, MARGIN + 2 * STEP];
    var Y = [MARGIN, MARGIN + STEP, MARGIN + 2 * STEP];
    return {
      A1: [X[0], Y[0]],
      A2: [X[0], Y[1]],
      A3: [X[0], Y[2]],
      B1: [X[1], Y[0]],
      B2: [X[1], Y[1]],
      B3: [X[1], Y[2]],
      C1: [X[2], Y[0]],
      C2: [X[2], Y[1]],
      C3: [X[2], Y[2]]
    };
  }
  var positions = generatePositions();
  function updateStatus() {
    updateTurnFeedback();
    if (!config.isActive()) {
      var statusElement = document.getElementById("status");
      if (statusElement) statusElement.textContent = "";
      return;
    }
    var txt;
    if (gameOver) {
      txt = t("quantum.statusGameOver");
    } else if (endingCheckRunning) {
      txt = t("quantum.statusEvaluating");
    } else {
      txt = t("quantum.statusTurn", {
        player: players[currentPlayer].name
      });
      if (gameLocked) {
        txt += " " + t("quantum.statusLocked");
      }
      if (measurementRunning) {
        txt += " " + t("quantum.statusMeasuring");
      }
    }
    document.getElementById("status").innerHTML = txt;
    document.getElementById("status").setAttribute("data-player", gameOver ? "" : currentPlayer);
  }
  function updateTurnFeedback() {
    var body = document.body;
    var nameX = document.getElementById("turnNameX");
    var nameO = document.getElementById("turnNameO");
    if (nameX) nameX.textContent = players.X.name;
    if (nameO) nameO.textContent = players.O.name;
    if (!config.isActive()) {
      body.setAttribute("data-phase", "idle");
      body.setAttribute("data-turn", "");
      body.removeAttribute("data-result");
      return;
    }
    if (gameOver) {
      var wins = getWinningLines();
      var hasX = wins.X.length > 0;
      var hasO = wins.O.length > 0;
      var result = hasX && hasO ? "both" : hasX ? "X" : hasO ? "O" : "draw";
      body.setAttribute("data-phase", "over");
      body.setAttribute("data-result", result);
      body.setAttribute(
        "data-turn",
        result === "X" || result === "O" ? result : ""
      );
      return;
    }
    body.setAttribute("data-phase", gameLocked ? "measure" : "play");
    body.removeAttribute("data-result");
    body.setAttribute("data-turn", currentPlayer);
  }
  function addMoveLog(key, params, englishParams) {
    params = params || {};
    moveHistory.push({
      translationKey: key,
      params,
      englishParams: englishParams || params
    });
  }
  function getMoveLogText(entry) {
    if (typeof entry === "string") {
      return entry;
    }
    if (entry && entry.translationKey) {
      return t(entry.translationKey, translateParams(entry.params));
    }
    return String(entry);
  }
  function translateParams(params) {
    var out = {};
    for (var name in params || {}) {
      var value = params[name];
      out[name] = value && typeof value === "object" && value.translationKey ? t(value.translationKey, value.params || {}) : value;
    }
    return out;
  }
  function updateMoveLog() {
    var logEl = document.getElementById("moveLog");
    logEl.textContent = "";
    var heading = document.createElement("b");
    heading.textContent = t("quantum.movesHeading") + ":";
    logEl.appendChild(heading);
    logEl.appendChild(document.createElement("br"));
    for (var i = 0; i < moveHistory.length; i++) {
      logEl.appendChild(
        document.createTextNode(i + 1 + ". " + getMoveLogText(moveHistory[i]))
      );
      logEl.appendChild(document.createElement("br"));
    }
    if (boardFinalEl) {
      boardFinalEl.innerHTML = gameOver && finalScoreHtml ? finalScoreHtml : "";
    }
    logEl.scrollTop = logEl.scrollHeight;
    renderMeasureSteps();
  }
  var measureStepEntries = [];
  var collapsedHighlightId = null;
  function clearMeasureSteps() {
    measureStepEntries = [];
    setCollapsedHighlight(null);
    renderMeasureSteps();
  }
  function addMeasureStep(key, params, symbol, collapsedCell) {
    measureStepEntries.push({ key, params, symbol });
    setCollapsedHighlight(collapsedCell || null);
    renderMeasureSteps();
  }
  function renderMeasureSteps() {
    var list = document.getElementById("measureSteps");
    if (!list) return;
    list.textContent = "";
    for (var i = 0; i < measureStepEntries.length; i++) {
      var entry = measureStepEntries[i];
      var li = document.createElement("li");
      var badge = document.createElement("span");
      badge.className = "stepBadge " + (entry.symbol === "O" ? "o" : "x");
      badge.textContent = String(i + 1);
      var text = document.createElement("span");
      text.className = "stepText";
      text.textContent = t(entry.key, translateParams(entry.params));
      li.appendChild(badge);
      li.appendChild(text);
      list.appendChild(li);
    }
    var box = list.parentElement;
    if (box) box.scrollTop = box.scrollHeight;
  }
  function setCollapsedHighlight(id) {
    if (collapsedHighlightId && nodes[collapsedHighlightId]) {
      nodes[collapsedHighlightId].circle.classList.remove("justCollapsed");
    }
    collapsedHighlightId = id;
    if (id && nodes[id]) {
      nodes[id].circle.classList.add("justCollapsed");
    }
  }
  function showMeasureButton(show) {
    var btn = document.getElementById("measureBtn");
    if (!btn) return;
    btn.style.display = show ? "inline-block" : "none";
    btn.disabled = !show;
  }
  var WIN_LINES = [
    ["A1", "A2", "A3"],
    ["B1", "B2", "B3"],
    ["C1", "C2", "C3"],
    ["A1", "B1", "C1"],
    ["A2", "B2", "C2"],
    ["A3", "B3", "C3"],
    ["A1", "B2", "C3"],
    ["A3", "B2", "C1"]
  ];
  function getWinningLines() {
    var wins = { X: [], O: [] };
    for (var i = 0; i < WIN_LINES.length; i++) {
      var a = WIN_LINES[i][0], b = WIN_LINES[i][1], c = WIN_LINES[i][2];
      var va = classicalValue[a], vb = classicalValue[b], vc = classicalValue[c];
      if (va && va === vb && va === vc) {
        wins[va].push([a, b, c]);
      }
    }
    return wins;
  }
  function clearWinningHighlights() {
    for (var nid in nodes) {
      if (nodes[nid] && nodes[nid].circle)
        nodes[nid].circle.classList.remove("win");
    }
    if (!winOverlayGroup) return;
    while (winOverlayGroup.firstChild)
      winOverlayGroup.removeChild(winOverlayGroup.firstChild);
  }
  function showWinningHighlights(lines) {
    if (!winOverlayGroup) {
      winOverlayGroup = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "g"
      );
      winOverlayGroup.setAttribute("id", "winOverlay");
      svg.insertBefore(winOverlayGroup, svg.firstChild);
    }
    clearWinningHighlights();
    for (var wi = 0; wi < lines.length; wi++) {
      for (var wj = 0; wj < lines[wi].length; wj++) {
        var wid = lines[wi][wj];
        if (nodes[wid] && nodes[wid].circle)
          nodes[wid].circle.classList.add("win");
      }
    }
    function drawSegment(fromId, toId) {
      var pA = positions[fromId], pB = positions[toId];
      if (!pA || !pB) return;
      var x1 = pA[0], y1 = pA[1], x2 = pB[0], y2 = pB[1];
      var dx = x2 - x1, dy = y2 - y1;
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var ux = dx / len, uy = dy / len;
      var shrink = R + 14;
      x1 += ux * shrink;
      y1 += uy * shrink;
      x2 -= ux * shrink;
      y2 -= uy * shrink;
      var line = document.createElementNS("http://www.w3.org/2000/svg", "line");
      line.setAttribute("x1", x1);
      line.setAttribute("y1", y1);
      line.setAttribute("x2", x2);
      line.setAttribute("y2", y2);
      line.setAttribute("stroke", "#35d07f");
      line.setAttribute("stroke-width", "14");
      line.setAttribute("stroke-linecap", "round");
      line.setAttribute("opacity", "0.95");
      line.setAttribute("pointer-events", "none");
      winOverlayGroup.appendChild(line);
    }
    for (var i = 0; i < lines.length; i++) {
      var ids = lines[i];
      if (ids[1] === "B2") {
        drawSegment(ids[0], ids[1]);
        drawSegment(ids[1], ids[2]);
      } else {
        drawSegment(ids[0], ids[2]);
      }
    }
  }
  function isBoardFullClassic() {
    for (var id in positions) {
      if (classicalValue[id] === null) return false;
    }
    return true;
  }
  function countEmptyClassic() {
    var n = 0;
    for (var id in positions) {
      if (classicalValue[id] === null) n++;
    }
    return n;
  }
  function getOnlyEmptyNode() {
    var only = null;
    for (var id in positions) {
      if (classicalValue[id] === null) {
        if (only) return null;
        only = id;
      }
    }
    return only;
  }
  function hasWinningChance(sym) {
    var opp = sym === "X" ? "O" : "X";
    for (var i = 0; i < WIN_LINES.length; i++) {
      var a = WIN_LINES[i][0], b = WIN_LINES[i][1], c = WIN_LINES[i][2];
      var va = classicalValue[a], vb = classicalValue[b], vc = classicalValue[c];
      if (va === opp || vb === opp || vc === opp) continue;
      if (va === null || vb === null || vc === null) return true;
    }
    return false;
  }
  function endGameWithScore(resultKey, resultParams, canonicalResult, resultType) {
    showFinalScore(resultKey, resultParams, canonicalResult);
    if (config.onGameEnd) config.onGameEnd(resultType);
  }
  function showFinalScore(resultKey, resultParams, canonicalResult) {
    var msg = t(resultKey, resultParams);
    gameOver = true;
    endingCheckRunning = false;
    if (selectedNodes && selectedNodes.length) {
      for (var si = 0; si < selectedNodes.length; si++) {
        var sid = selectedNodes[si];
        if (nodes[sid] && nodes[sid].circle) {
          nodes[sid].circle.classList.remove("selected");
        }
        setMiniSelected(sid, false);
      }
      selectedNodes = [];
    }
    gameLocked = true;
    measurementRunning = false;
    showMeasureButton(false);
    finalScoreHtml = "<div class='finalResult'>" + escapeHtml(msg) + "</div><div class='finalPoints'>" + escapeHtml(
      t("quantum.scorePlayerX", {
        player: players.X.name,
        score: scoreX
      })
    ) + " &nbsp;|&nbsp; " + escapeHtml(
      t("quantum.scorePlayerO", {
        player: players.O.name,
        score: scoreO
      })
    ) + "</div>";
    var sp = document.getElementById("scorePanel");
    if (sp) {
      sp.innerHTML = finalScoreHtml;
      sp.style.display = "block";
    }
    addMoveLog(
      "quantum.logGameFinished",
      {
        result: { translationKey: resultKey, params: resultParams },
        scoreX,
        scoreO
      },
      {
        result: canonicalResult,
        scoreX,
        scoreO
      }
    );
    updateMoveLog();
    updateStatus();
    lastEndedBy = autoPlayRunning ? "autoplay" : "human";
    try {
      setTimeout(function() {
        try {
          var payload = buildFinishedGamePayload(canonicalResult);
          sendFinishedGameBestEffort(payload);
        } catch (e) {
        }
      }, 0);
    } catch (e) {
    }
  }
  function checkGameEndAfterNoLoops() {
    var wins = getWinningLines();
    var hasX = wins.X.length > 0;
    var hasO = wins.O.length > 0;
    if (hasX || hasO) {
      var all = [];
      for (var i = 0; i < wins.X.length; i++) all.push(wins.X[i]);
      for (var j = 0; j < wins.O.length; j++) all.push(wins.O[j]);
      showWinningHighlights(all);
      applyMiniWinHighlights(wins);
      if (hasX && hasO) {
        var drawPoints = config.quantumDrawPoints();
        scoreX += drawPoints;
        scoreO += drawPoints;
        endGameWithScore(
          "quantum.resultWinners",
          {
            playerX: players.X.name,
            playerO: players.O.name
          },
          "WINNERS: " + players.X.name + " and " + players.O.name,
          "QUANTUM_DRAW"
        );
        return true;
      } else if (hasX) {
        scoreX += 3;
        endGameWithScore(
          "quantum.resultWinner",
          { player: players.X.name },
          "WINNER: " + players.X.name,
          "WINNER"
        );
        return true;
      } else {
        scoreO += 3;
        endGameWithScore(
          "quantum.resultWinner",
          { player: players.O.name },
          "WINNER: " + players.O.name,
          "WINNER"
        );
        return true;
      }
    }
    var chanceX = hasWinningChance("X");
    var chanceO = hasWinningChance("O");
    if (!chanceX && !chanceO) {
      scoreX += 1;
      scoreO += 1;
      clearWinningHighlights();
      clearMiniWinHighlights();
      endGameWithScore("quantum.resultDraw", {}, "DRAW", "DRAW");
      return true;
    }
    if (isBoardFullClassic()) {
      scoreX += 1;
      scoreO += 1;
      clearWinningHighlights();
      clearMiniWinHighlights();
      endGameWithScore("quantum.resultDraw", {}, "DRAW", "DRAW");
      return true;
    }
    return false;
  }
  function resetAll() {
    gameSessionId++;
    autoPlayRunning = false;
    svg.innerHTML = "";
    svg.classList.remove("loopWaiting");
    winOverlayGroup = null;
    nodes = {};
    edgesBetween = {};
    moveHistory = [];
    selectedNodes = [];
    hasMeaningfulMoves = false;
    unfinishedCountedThisGame = false;
    gameOver = false;
    endingCheckRunning = false;
    finalScoreHtml = "";
    var sp = document.getElementById("scorePanel");
    if (sp) {
      sp.innerHTML = "";
      sp.style.display = "none";
    }
    scoreX = 0;
    scoreO = 0;
    if (typeof boardFinalEl !== "undefined" && boardFinalEl) {
      boardFinalEl.innerHTML = "";
    }
    edgeStore = {};
    edgeGlowEl = {};
    measureStepEntries = [];
    collapsedHighlightId = null;
    renderMeasureSteps();
    nodeMarks = {};
    classicalValue = {};
    classicalTextEl = {};
    globalGraph = {};
    pairEdges = {};
    gameLocked = false;
    loopEdgeIds = [];
    showMeasureButton(false);
    players.X.move = 0;
    players.O.move = 0;
    currentPlayer = "X";
    measurementRunning = false;
    positions = generatePositions();
    for (var id in positions) {
      nodeMarks[id] = [];
      classicalValue[id] = null;
      classicalTextEl[id] = null;
    }
    resetMiniBoard();
  }
  function createNodes() {
    for (var id in positions) {
      var p = positions[id];
      var c = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      c.setAttribute("x", p[0] - R);
      c.setAttribute("y", p[1] - R);
      c.setAttribute("width", 2 * R);
      c.setAttribute("height", 2 * R);
      c.setAttribute("rx", 10);
      c.setAttribute("class", "node");
      c.setAttribute("data-id", id);
      c.onclick = onNodeClick;
      svg.appendChild(c);
      var lbl = document.createElementNS("http://www.w3.org/2000/svg", "text");
      lbl.setAttribute("x", p[0] - R + 12);
      lbl.setAttribute("y", p[1] - R + 28);
      lbl.setAttribute("class", "nodeLabel");
      lbl.textContent = id;
      svg.appendChild(lbl);
      nodes[id] = { circle: c, label: lbl };
    }
  }
  function startGame() {
    try {
      sendUnfinishedBestEffort("new_game_started");
    } catch (e) {
    }
    resetAll();
    createNodes();
    clearMiniWinHighlights();
    renderMiniBoardAll();
    updateMoveLog();
    updateStatus();
  }
  function handleNodePick(id) {
    if (gameOver) return;
    if (gameLocked) return;
    if (measurementRunning) return;
    if (classicalValue[id] !== null) return;
    if (selectedNodes.length === 2) return;
    var empties = countEmptyClassic();
    if (empties === 1) {
      var only = getOnlyEmptyNode();
      if (only && id === only) {
        setClassical(id, currentPlayer);
        addMoveLog("quantum.logForcedClassicalMove", {
          player: players[currentPlayer].name,
          cell: id,
          symbol: currentPlayer
        });
        selectedNodes = [];
        updateMoveLog();
        if (!checkGameEndAfterNoLoops()) {
          switchPlayer();
        }
      }
      return;
    }
    if (selectedNodes.length === 1 && selectedNodes[0] === id) {
      nodes[id].circle.classList.remove("selected");
      setMiniSelected(id, false);
      selectedNodes = [];
      updateStatus();
      return;
    }
    selectedNodes.push(id);
    nodes[id].circle.classList.add("selected");
    setMiniSelected(id, true);
    if (selectedNodes.length === 2) {
      makeMove();
    }
  }
  function onNodeClick(e) {
    var id = e.target.getAttribute("data-id");
    handleNodePick(id);
  }
  document.addEventListener("keydown", function(e) {
    if (gameOver) return;
    if (gameLocked) return;
    if (measurementRunning) return;
    if (e.keyCode === 27 && selectedNodes.length === 1) {
      var id = selectedNodes[0];
      nodes[id].circle.classList.remove("selected");
      setMiniSelected(id, false);
      selectedNodes = [];
    }
  });
  function makeMove() {
    if (gameOver) return;
    if (gameLocked) return;
    if (measurementRunning) return;
    var a = selectedNodes[0];
    var b = selectedNodes[1];
    players[currentPlayer].move++;
    var label = currentPlayer + players[currentPlayer].move;
    hasMeaningfulMoves = true;
    addMoveLog("quantum.logMove", {
      player: players[currentPlayer].name,
      label,
      from: a,
      to: b
    });
    var edgeInfo = drawEdge(a, b, label);
    placeQuantumMark(
      a,
      edgeInfo.s1,
      edgeInfo.t1,
      label,
      edgeInfo.idx,
      edgeInfo.edgeId
    );
    placeQuantumMark(
      b,
      edgeInfo.s2,
      edgeInfo.t2,
      label,
      edgeInfo.idx,
      edgeInfo.edgeId
    );
    nodes[a].circle.classList.remove("selected");
    nodes[b].circle.classList.remove("selected");
    setMiniSelected(a, false);
    setMiniSelected(b, false);
    selectedNodes = [];
    addEdgeToGlobalGraph(a, b, edgeInfo.edgeId);
    var cycle = detectAnyCycleGlobal();
    if (cycle && cycle.edgeIds && cycle.edgeIds.length > 0) {
      highlightLoopEdges(cycle.edgeIds);
      addMoveLog("quantum.logLoopDetected");
      updateMoveLog();
      gameLocked = true;
      showMeasureButton(true);
      updateStatus();
      return;
    }
    updateMoveLog();
    switchPlayer();
  }
  function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateStatus();
  }
  function placeQuantumMark(nodeId, sPoint, tDir, label, idx, edgeId) {
    var center = positions[nodeId];
    var dx = center[0] - sPoint[0];
    var dy = center[1] - sPoint[1];
    var len = hypot2(dx, dy) || 1;
    var inward = [dx / len, dy / len];
    var inwardShift = 10;
    var tangentialShift = idx % 2 === 0 ? 10 : 0;
    var x = sPoint[0] + inward[0] * inwardShift + tDir[0] * tangentialShift;
    var y = sPoint[1] + inward[1] * inwardShift + tDir[1] * tangentialShift;
    var t2 = document.createElementNS("http://www.w3.org/2000/svg", "text");
    t2.setAttribute("x", x);
    t2.setAttribute("y", y + 4);
    t2.setAttribute("fill", players[currentPlayer].color);
    t2.setAttribute("class", "nodeMark");
    t2.setAttribute("text-anchor", "middle");
    t2.textContent = label;
    svg.appendChild(t2);
    nodeMarks[nodeId].push({
      edgeId,
      symbol: label.charAt(0),
      label,
      textEl: t2
    });
    renderMiniCell(nodeId);
  }
  function removeQuantumMarkObj(nodeId, markObj) {
    try {
      if (markObj.textEl && markObj.textEl.parentNode) {
        markObj.textEl.parentNode.removeChild(markObj.textEl);
      }
    } catch (err) {
    }
    var arr = nodeMarks[nodeId];
    for (var i = 0; i < arr.length; i++) {
      if (arr[i] === markObj) {
        arr.splice(i, 1);
        renderMiniCell(nodeId);
        return;
      }
    }
    renderMiniCell(nodeId);
  }
  function removeMarksByEdge(nodeId, edgeId) {
    var arr = nodeMarks[nodeId];
    if (!arr) return;
    for (var i = arr.length - 1; i >= 0; i--) {
      if (arr[i].edgeId === edgeId) {
        removeQuantumMarkObj(nodeId, arr[i]);
      }
    }
  }
  function setClassical(nodeId, symbol) {
    if (classicalValue[nodeId] === symbol) return;
    classicalValue[nodeId] = symbol;
    if (classicalTextEl[nodeId] && classicalTextEl[nodeId].parentNode) {
      classicalTextEl[nodeId].parentNode.removeChild(classicalTextEl[nodeId]);
      classicalTextEl[nodeId] = null;
    }
    if (nodes[nodeId] && nodes[nodeId].circle) {
      nodes[nodeId].circle.classList.remove("selected");
    }
    var p = positions[nodeId];
    var t2 = document.createElementNS("http://www.w3.org/2000/svg", "text");
    t2.setAttribute("x", p[0]);
    t2.setAttribute("y", p[1] + 22);
    t2.setAttribute("text-anchor", "middle");
    t2.setAttribute("class", "classicalMark");
    t2.setAttribute("fill", symbol === "X" ? players.X.color : players.O.color);
    t2.textContent = symbol;
    svg.appendChild(t2);
    classicalTextEl[nodeId] = t2;
    renderMiniCell(nodeId);
  }
  function norm(v) {
    var l = hypot2(v[0], v[1]) || 1;
    return [v[0] / l, v[1] / l];
  }
  function add(a, b) {
    return [a[0] + b[0], a[1] + b[1]];
  }
  function sub(a, b) {
    return [a[0] - b[0], a[1] - b[1]];
  }
  function mul(a, s) {
    return [a[0] * s, a[1] * s];
  }
  function dot(a, b) {
    return a[0] * b[0] + a[1] * b[1];
  }
  function dist(a, b) {
    return hypot2(a[0] - b[0], a[1] - b[1]);
  }
  function mid(a, b) {
    return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  }
  function perp(v) {
    return [v[1], -v[0]];
  }
  function canonKey(a, b) {
    return a < b ? a + "-" + b : b + "-" + a;
  }
  function parseId(id) {
    return { c: id.charCodeAt(0) - 65, r: parseInt(id[1], 10) - 1 };
  }
  function isNeighborOrDiag(a, b) {
    var A = parseId(a), B = parseId(b);
    return Math.abs(A.c - B.c) <= 1 && Math.abs(A.r - B.r) <= 1 && !(A.c === B.c && A.r === B.r);
  }
  function isDiagonalThroughCenter(a, b) {
    var k = canonKey(a, b);
    return k === "A1-C3" || k === "A3-C1";
  }
  var OUTWARD_RULES = {
    "A1-A3": [-1, 0],
    // outside = left
    "A1-C1": [0, -1],
    // outside = up
    "C1-C3": [1, 0],
    // outside = right
    "A3-C3": [0, 1]
    // outside = down
  };
  function quadPoint(p0, p1, p2, t2) {
    var u = 1 - t2;
    return [
      u * u * p0[0] + 2 * u * t2 * p1[0] + t2 * t2 * p2[0],
      u * u * p0[1] + 2 * u * t2 * p1[1] + t2 * t2 * p2[1]
    ];
  }
  function curveTouchesNode(p0, pc, p2, excludeA, excludeB) {
    var minDist = R + EDGE_CLEAR_PAD + EDGE_STROKE_WIDTH / 2;
    for (var id in positions) {
      if (id === excludeA || id === excludeB) continue;
      var c = positions[id];
      for (var i = 0; i <= SAMPLE_STEPS; i++) {
        var tt = i / SAMPLE_STEPS;
        var q = quadPoint(p0, pc, p2, tt);
        if (dist(q, c) < minDist) return true;
      }
    }
    return false;
  }
  function drawEdge(a, b, label) {
    var key = canonKey(a, b);
    if (!edgesBetween[key]) edgesBetween[key] = 0;
    edgesBetween[key]++;
    var idx = edgesBetween[key];
    var aCan = a < b ? a : b;
    var bCan = a < b ? b : a;
    var reversed = a !== aCan;
    var pA = positions[aCan];
    var pB = positions[bCan];
    var v = sub(pB, pA);
    var n = norm(perp(v));
    var mode = "general";
    if (OUTWARD_RULES[key]) mode = "outward";
    else if (isNeighborOrDiag(aCan, bCan)) mode = "neighbor";
    else if (isDiagonalThroughCenter(aCan, bCan)) mode = "diagCenter";
    if (mode === "outward") {
      var forced = OUTWARD_RULES[key];
      if (dot(n, forced) < 0) n = mul(n, -1);
    }
    var baseCurve = 60;
    var stepCurve = 22;
    var side = 1;
    var mag = baseCurve;
    if (mode === "outward") {
      var level = Math.ceil(idx / 2);
      mag = baseCurve + (level - 1) * stepCurve;
      side = idx % 2 === 1 ? 1 : -1;
    } else if (mode === "neighbor" || mode === "diagCenter") {
      var pairLevel = Math.ceil(idx / 2);
      mag = baseCurve + (pairLevel - 1) * stepCurve;
      side = idx % 2 === 1 ? 1 : -1;
    } else {
      side = idx % 2 === 1 ? 1 : -1;
      mag = baseCurve + Math.floor((idx - 1) / 2) * stepCurve;
    }
    var m = mid(pA, pB);
    var pc = add(m, mul(n, mag * side));
    var uA = norm(sub(pc, pA));
    var uB = norm(sub(pc, pB));
    var sA = add(pA, mul(uA, R - 2));
    var sB = add(pB, mul(uB, R - 2));
    var tries = 0;
    while (curveTouchesNode(sA, pc, sB, aCan, bCan) && tries < MAX_TRIES) {
      mag += 12;
      pc = add(m, mul(n, mag * side));
      uA = norm(sub(pc, pA));
      uB = norm(sub(pc, pB));
      sA = add(pA, mul(uA, R - 2));
      sB = add(pB, mul(uB, R - 2));
      tries++;
    }
    var tA = norm(sub(pc, sA));
    var tB = norm(sub(sB, pc));
    var s1, s2, t1, t2;
    if (!reversed) {
      s1 = sA;
      s2 = sB;
      t1 = tA;
      t2 = tB;
    } else {
      s1 = sB;
      s2 = sA;
      t1 = mul(tB, -1);
      t2 = mul(tA, -1);
    }
    var d = "M " + s1[0] + " " + s1[1] + " Q " + pc[0] + " " + pc[1] + " " + s2[0] + " " + s2[1];
    var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", players[currentPlayer].color);
    path.setAttribute("stroke-width", EDGE_STROKE_WIDTH);
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("class", "edge");
    svg.insertBefore(path, svg.firstChild);
    var glow = document.createElementNS("http://www.w3.org/2000/svg", "path");
    glow.setAttribute("d", d);
    glow.setAttribute("fill", "none");
    glow.setAttribute("stroke", players[currentPlayer].color);
    glow.setAttribute("stroke-width", EDGE_GLOW_WIDTH);
    glow.setAttribute("stroke-linecap", "round");
    glow.setAttribute("class", "edgeGlow");
    svg.insertBefore(glow, path);
    var midP = quadPoint(s1, pc, s2, 0.5);
    var tt = document.createElementNS("http://www.w3.org/2000/svg", "text");
    tt.setAttribute("x", midP[0]);
    tt.setAttribute("y", midP[1] - 6);
    tt.setAttribute("fill", players[currentPlayer].color);
    tt.setAttribute("class", "edgeLabel");
    tt.setAttribute("text-anchor", "middle");
    tt.textContent = label;
    svg.appendChild(tt);
    var edgeId = key + "#" + idx + "#" + currentPlayer;
    edgeGlowEl[edgeId] = glow;
    edgeStore[edgeId] = {
      pathEl: path,
      labelEl: tt,
      a,
      b,
      player: currentPlayer,
      symbol: label.charAt(0),
      label
    };
    return { s1, s2, t1, t2, idx, edgeId };
  }
  function initGraphNodeIfNeeded(id) {
    if (!globalGraph[id]) globalGraph[id] = [];
  }
  function addEdgeToGlobalGraph(a, b, edgeId) {
    initGraphNodeIfNeeded(a);
    initGraphNodeIfNeeded(b);
    globalGraph[a].push({ to: b, edgeId });
    globalGraph[b].push({ to: a, edgeId });
    var pk = canonKey(a, b);
    if (!pairEdges[pk]) pairEdges[pk] = [];
    pairEdges[pk].push(edgeId);
  }
  function removeEdgeFromAdj(nodeId, edgeId) {
    var arr = globalGraph[nodeId];
    if (!arr) return;
    for (var i = arr.length - 1; i >= 0; i--) {
      if (arr[i].edgeId === edgeId) {
        arr.splice(i, 1);
      }
    }
    if (arr.length === 0) delete globalGraph[nodeId];
  }
  function removeEdgeEverywhere(edgeId) {
    var e = edgeStore[edgeId];
    if (!e) return;
    try {
      if (e.pathEl && e.pathEl.parentNode)
        e.pathEl.parentNode.removeChild(e.pathEl);
    } catch (err) {
    }
    try {
      if (e.labelEl && e.labelEl.parentNode)
        e.labelEl.parentNode.removeChild(e.labelEl);
    } catch (err) {
    }
    try {
      var glowEl = edgeGlowEl[edgeId];
      if (glowEl && glowEl.parentNode) glowEl.parentNode.removeChild(glowEl);
    } catch (err) {
    }
    delete edgeGlowEl[edgeId];
    removeMarksByEdge(e.a, edgeId);
    removeMarksByEdge(e.b, edgeId);
    removeEdgeFromAdj(e.a, edgeId);
    removeEdgeFromAdj(e.b, edgeId);
    var pk = canonKey(e.a, e.b);
    if (pairEdges[pk]) {
      var arr = pairEdges[pk];
      for (var i = arr.length - 1; i >= 0; i--) {
        if (arr[i] === edgeId) arr.splice(i, 1);
      }
      if (arr.length === 0) delete pairEdges[pk];
    }
    delete edgeStore[edgeId];
  }
  function detectAnyCycleGlobal() {
    for (var pk in pairEdges) {
      if (pairEdges[pk] && pairEdges[pk].length >= 2) {
        return { edgeIds: [pairEdges[pk][0], pairEdges[pk][1]] };
      }
    }
    var visited = {};
    var parentNode = {};
    var parentEdge = {};
    function reconstructCycle(u2, v2, backEdgeId) {
      var pathU = {};
      var cur = u2;
      while (cur !== void 0 && cur !== null) {
        pathU[cur] = true;
        cur = parentNode[cur];
      }
      var cycleEdges = [];
      cur = v2;
      while (!pathU[cur] && cur !== void 0 && cur !== null) {
        cycleEdges.push(parentEdge[cur]);
        cur = parentNode[cur];
      }
      var lca = cur;
      cur = u2;
      while (cur !== lca && cur !== void 0 && cur !== null) {
        cycleEdges.push(parentEdge[cur]);
        cur = parentNode[cur];
      }
      cycleEdges.push(backEdgeId);
      var out = [];
      for (var i = 0; i < cycleEdges.length; i++) {
        if (cycleEdges[i]) out.push(cycleEdges[i]);
      }
      return out;
    }
    for (var start in globalGraph) {
      if (visited[start]) continue;
      var stack = [];
      stack.push({ node: start, iterIndex: 0 });
      parentNode[start] = null;
      parentEdge[start] = null;
      while (stack.length > 0) {
        var top = stack[stack.length - 1];
        var u = top.node;
        if (!visited[u]) visited[u] = true;
        var neigh = globalGraph[u] || [];
        if (top.iterIndex >= neigh.length) {
          stack.pop();
          continue;
        }
        var item = neigh[top.iterIndex++];
        var v = item.to;
        var eId = item.edgeId;
        if (!visited[v]) {
          parentNode[v] = u;
          parentEdge[v] = eId;
          stack.push({ node: v, iterIndex: 0 });
        } else {
          if (parentNode[u] !== v) {
            var cyc = reconstructCycle(u, v, eId);
            if (cyc && cyc.length > 0) return { edgeIds: cyc };
          }
        }
      }
    }
    return null;
  }
  function highlightLoopEdges(edgeIds) {
    clearLoopHighlight();
    loopEdgeIds = edgeIds.slice(0);
    for (var i = 0; i < loopEdgeIds.length; i++) {
      var obj = edgeStore[loopEdgeIds[i]];
      if (obj && obj.pathEl) {
        obj.pathEl.classList.add("loop");
        if (obj.labelEl) obj.labelEl.classList.add("loop");
        if (edgeGlowEl[loopEdgeIds[i]])
          edgeGlowEl[loopEdgeIds[i]].classList.add("loop");
        if (nodes[obj.a]) nodes[obj.a].circle.classList.add("loopCell");
        if (nodes[obj.b]) nodes[obj.b].circle.classList.add("loopCell");
      }
    }
    svg.classList.add("loopWaiting");
  }
  function clearLoopHighlight() {
    for (var i = 0; i < loopEdgeIds.length; i++) {
      var obj = edgeStore[loopEdgeIds[i]];
      if (obj && obj.pathEl) {
        obj.pathEl.classList.remove("loop");
        if (obj.labelEl) obj.labelEl.classList.remove("loop");
      }
      if (edgeGlowEl[loopEdgeIds[i]])
        edgeGlowEl[loopEdgeIds[i]].classList.remove("loop");
    }
    for (var nid in nodes) {
      if (nodes[nid] && nodes[nid].circle)
        nodes[nid].circle.classList.remove("loopCell");
    }
    svg.classList.remove("loopWaiting");
    loopEdgeIds = [];
  }
  function performMeasurementAnimated() {
    if (gameOver) return;
    if (!gameLocked) return;
    if (measurementRunning) return;
    measurementRunning = true;
    document.getElementById("measureBtn").disabled = true;
    clearMeasureSteps();
    updateStatus();
    if (loopEdgeIds.length === 0) {
      var cyc = detectAnyCycleGlobal();
      if (cyc && cyc.edgeIds && cyc.edgeIds.length > 0) {
        highlightLoopEdges(cyc.edgeIds);
      } else {
        measurementRunning = false;
        gameLocked = false;
        showMeasureButton(false);
        updateStatus();
        return;
      }
    }
    var chosenEdgeId = null;
    var collapseNode = null;
    var nodeQueue = [];
    var currentNode = null;
    var currentMark = null;
    function finishMeasurementPass() {
      setCollapsedHighlight(null);
      clearLoopHighlight();
      var cycle = detectAnyCycleGlobal();
      if (cycle && cycle.edgeIds && cycle.edgeIds.length > 0) {
        highlightLoopEdges(cycle.edgeIds);
        addMoveLog("quantum.logAnotherLoopRemains");
        updateMoveLog();
        gameLocked = true;
        showMeasureButton(true);
        measurementRunning = false;
        document.getElementById("measureBtn").disabled = false;
        updateStatus();
        return;
      }
      addMoveLog("quantum.logNoLoopsRemain");
      updateMoveLog();
      showMeasureButton(false);
      endingCheckRunning = true;
      updateStatus();
      setTimeout(function() {
        try {
          addMoveLog("quantum.logScoring");
          updateMoveLog();
          if (checkGameEndAfterNoLoops()) {
            return;
          }
          gameLocked = false;
          measurementRunning = false;
          endingCheckRunning = false;
          updateStatus();
          switchPlayer();
        } catch (e) {
          endingCheckRunning = false;
          gameLocked = false;
          measurementRunning = false;
          showMeasureButton(false);
          addMoveLog("quantum.logEndCheckError", {
            error: e && e.message ? e.message : e
          });
          updateMoveLog();
          updateStatus();
        }
      }, END_CHECK_DELAY_MS);
    }
    function cascadeStep() {
      if (nodeQueue.length === 0) {
        finishMeasurementPass();
        return;
      }
      currentNode = nodeQueue[0];
      if (classicalValue[currentNode] === null) {
        nodeQueue.shift();
        sleepStep(cascadeStep, 0);
        return;
      }
      if (nodeMarks[currentNode].length === 0) {
        nodeQueue.shift();
        sleepStep(cascadeStep, 0);
        return;
      }
      currentMark = nodeMarks[currentNode][0];
      var eId = currentMark.edgeId;
      var sym2 = currentMark.symbol;
      var eObj = edgeStore[eId];
      if (!eObj) {
        removeQuantumMarkObj(currentNode, currentMark);
        sleepStep(cascadeStep, 0);
        return;
      }
      var u = eObj.a === currentNode ? eObj.b : eObj.a;
      removeEdgeEverywhere(eId);
      if (classicalValue[u] === null) {
        setClassical(u, sym2);
        addMoveLog("quantum.logCollapsedPropagated", {
          cell: u,
          symbol: sym2
        });
        addMeasureStep(
          "quantum.logCollapsedPropagated",
          { cell: u, symbol: sym2 },
          sym2,
          u
        );
        updateMoveLog();
        nodeQueue.push(u);
      } else {
        addMoveLog("quantum.logAlreadyClassical", {
          cell: u,
          symbol: classicalValue[u]
        });
        addMeasureStep(
          "quantum.logAlreadyClassical",
          { cell: u, symbol: classicalValue[u] },
          classicalValue[u],
          null
        );
        updateMoveLog();
      }
      sleepStep(cascadeStep, MEASURE_STEP_MS);
    }
    function initialCollapseStep() {
      chosenEdgeId = loopEdgeIds[randInt(loopEdgeIds.length)];
      var edge = edgeStore[chosenEdgeId];
      if (!edge) {
        clearLoopHighlight();
        var cyc2 = detectAnyCycleGlobal();
        if (cyc2 && cyc2.edgeIds && cyc2.edgeIds.length > 0) {
          highlightLoopEdges(cyc2.edgeIds);
          sleepStep(initialCollapseStep, MEASURE_STEP_MS);
          return;
        }
        finishMeasurementPass();
        return;
      }
      var symbol = edge.symbol;
      collapseNode = Math.random() < 0.5 ? edge.a : edge.b;
      addMoveLog("quantum.logMeasurementPicksEdge", {
        label: edge.label,
        from: edge.a,
        to: edge.b,
        symbol
      });
      addMeasureStep(
        "quantum.logMeasurementPicksEdge",
        { label: edge.label, from: edge.a, to: edge.b, symbol },
        symbol,
        null
      );
      updateMoveLog();
      sleepStep(function() {
        setClassical(collapseNode, symbol);
        addMoveLog("quantum.logCollapsed", {
          cell: collapseNode,
          symbol
        });
        addMeasureStep(
          "quantum.logCollapsed",
          { cell: collapseNode, symbol },
          symbol,
          collapseNode
        );
        updateMoveLog();
        removeEdgeEverywhere(chosenEdgeId);
        nodeQueue = [collapseNode];
        sleepStep(cascadeStep, MEASURE_STEP_MS);
      }, MEASURE_STEP_MS);
    }
    initialCollapseStep();
  }
  document.getElementById("measureBtn").onclick = function() {
    performMeasurementAnimated();
  };
  function initGame(options) {
    Object.assign(config, options);
    applyTranslations();
    createMiniBoard();
    wireDebugButtons();
    updateMoveLog();
    updateStatus();
    document.addEventListener("qxox:languagechange", function() {
      updateStatus();
      updateMoveLog();
      if (config.onLanguageChange) config.onLanguageChange();
    });
  }
  function pickTwoRandomAvailable() {
    var avail = [];
    for (var id in positions) {
      if (classicalValue[id] !== null) continue;
      avail.push(id);
    }
    if (avail.length < 2) return null;
    var a = avail[randInt(avail.length)];
    var b = a;
    var guard = 0;
    while (b === a && guard++ < 80) {
      b = avail[randInt(avail.length)];
    }
    if (a === b) return null;
    return [a, b];
  }
  function simulateMove(a, b, done) {
    var runId = gameSessionId;
    if (gameOver) {
      if (done) done(false);
      return;
    }
    if (gameLocked) {
      if (done) done(false);
      return;
    }
    if (measurementRunning) {
      if (done) done(false);
      return;
    }
    if (classicalValue[a] !== null || classicalValue[b] !== null) {
      if (done) done(false);
      return;
    }
    if (a === b) {
      if (done) done(false);
      return;
    }
    handleNodePick(a);
    setTimeout(function() {
      if (runId !== gameSessionId) return;
      handleNodePick(b);
      if (done) done(true);
    }, AUTOPLAY_STEP_MS);
  }
  function pressMeasurementButton() {
    var btn = document.getElementById("measureBtn");
    if (btn && btn.style.display !== "none" && !btn.disabled) {
      btn.click();
      return true;
    }
    return false;
  }
  function dbgCenterStar() {
    if (gameOver) return;
    var targets = ["A1", "A2", "A3", "B1", "B3", "C1", "C2", "C3"];
    var i = 0;
    function step() {
      if (gameOver) return;
      if (gameLocked || measurementRunning) return;
      if (i >= targets.length) return;
      var t2 = targets[i++];
      if (classicalValue["B2"] !== null || classicalValue[t2] !== null) {
        setTimeout(step, AUTOPLAY_STEP_MS);
        return;
      }
      simulateMove("B2", t2, function() {
        setTimeout(step, AUTOPLAY_STEP_MS);
      });
    }
    step();
  }
  function dbgFiveRandomMoves() {
    var count = 0;
    function step() {
      if (gameOver) return;
      if (gameLocked || measurementRunning) return;
      if (count >= 5) return;
      var pair = pickTwoRandomAvailable();
      if (!pair) return;
      simulateMove(pair[0], pair[1], function(ok) {
        if (ok) count++;
        setTimeout(step, AUTOPLAY_STEP_MS);
      });
    }
    step();
  }
  var autoPlayRunning = false;
  var gameSessionId = 0;
  function dbgAutoPlayToEnd() {
    if (autoPlayRunning) return;
    autoPlayRunning = true;
    var runId = gameSessionId;
    function tick() {
      if (runId !== gameSessionId || !autoPlayRunning) {
        return;
      }
      if (measurementRunning) {
        setTimeout(tick, AUTOPLAY_STEP_MS);
        return;
      }
      if (gameLocked) {
        pressMeasurementButton();
        setTimeout(tick, AUTOPLAY_STEP_MS);
        return;
      }
      var pair = pickTwoRandomAvailable();
      if (!pair) {
        setTimeout(tick, AUTOPLAY_STEP_MS);
        return;
      }
      simulateMove(pair[0], pair[1], function() {
        var runId2 = gameSessionId;
        setTimeout(tick, AUTOPLAY_STEP_MS);
      });
    }
    tick();
  }
  function dbgSetupEightClassicOneEmpty() {
    if (gameOver) return;
    if (!nodes || !nodes["B2"]) {
      startGame();
    }
    var allOuter = ["A1", "A2", "A3", "B1", "B3", "C1", "C2", "C3"];
    var lastEmpty = allOuter[Math.floor(Math.random() * allOuter.length)];
    var starTargets = [];
    for (var k = 0; k < allOuter.length; k++) {
      if (allOuter[k] !== lastEmpty) starTargets.push(allOuter[k]);
    }
    for (var s = starTargets.length - 1; s > 0; s--) {
      var j = Math.floor(Math.random() * (s + 1));
      var tmp = starTargets[s];
      starTargets[s] = starTargets[j];
      starTargets[j] = tmp;
    }
    var loopA = starTargets[Math.floor(Math.random() * starTargets.length)];
    var loopB = loopA;
    while (loopB === loopA) {
      loopB = starTargets[Math.floor(Math.random() * starTargets.length)];
    }
    addMoveLog("quantum.debugSetupEmptyCell", { cell: lastEmpty });
    addMoveLog("quantum.debugSetupStarLoop", { from: loopA, to: loopB });
    updateMoveLog();
    var phase = 0;
    var i = 0;
    function step() {
      if (gameOver) return;
      var measureBtn = document.getElementById("measureBtn");
      if (gameLocked && measureBtn && measureBtn.style.display !== "none") {
        pressMeasurementButton();
        setTimeout(step, AUTOPLAY_STEP_MS);
        return;
      }
      if (gameLocked) {
        setTimeout(step, AUTOPLAY_STEP_MS);
        return;
      }
      if (phase === 0) {
        if (i >= starTargets.length) {
          phase = 1;
          setTimeout(step, AUTOPLAY_STEP_MS);
          return;
        }
        var t2 = starTargets[i++];
        if (classicalValue["B2"] !== null || classicalValue[t2] !== null) {
          setTimeout(step, AUTOPLAY_STEP_MS);
          return;
        }
        simulateMove("B2", t2, function() {
          setTimeout(step, AUTOPLAY_STEP_MS);
        });
        return;
      }
      if (phase === 1) {
        if (classicalValue[loopA] !== null || classicalValue[loopB] !== null) {
          addMoveLog("quantum.debugLoopEdgeSkipped", {
            cell: lastEmpty
          });
          updateMoveLog();
          return;
        }
        simulateMove(loopA, loopB, function() {
          phase = 2;
          setTimeout(step, AUTOPLAY_STEP_MS);
        });
        return;
      }
      if (phase === 2) {
        if (!gameLocked) {
          addMoveLog("quantum.debugSetupComplete", {
            cell: lastEmpty
          });
          updateMoveLog();
          return;
        }
        setTimeout(step, AUTOPLAY_STEP_MS);
        return;
      }
    }
    step();
  }
  function wireDebugButtons() {
    var b1 = document.getElementById("dbgCenterStarBtn");
    var b2 = document.getElementById("dbgFiveMovesBtn");
    var b3 = document.getElementById("dbgAutoPlayBtn");
    var b4 = document.getElementById("dbgAlmostFullBtn");
    if (b1) b1.onclick = dbgCenterStar;
    if (b2) b2.onclick = dbgFiveRandomMoves;
    if (b3) b3.onclick = dbgAutoPlayToEnd;
    if (b4) b4.onclick = dbgSetupEightClassicOneEmpty;
  }
  try {
    window.addEventListener("pagehide", function() {
      try {
        sendUnfinishedBestEffort("page_close");
      } catch (e) {
      }
    });
    window.addEventListener("beforeunload", function() {
      try {
        sendUnfinishedBestEffort("page_close");
      } catch (e) {
      }
    });
  } catch (e) {
  }

  // js/tournament/main.js
  var TOURNAMENT_MAX_ROUNDS = 4;
  var QUANTUM_DRAW_POINTS = 2;
  var REPEATED_QUANTUM_DRAW_POINTS = 1;
  var tournamentStarted = false;
  var tournamentRound = 0;
  var tournamentTotalX = 0;
  var tournamentTotalO = 0;
  var tournamentResultCounted = false;
  var tournamentMessageKey = null;
  var previousGameWasQuantumDraw = false;
  var quantumDrawPenaltyApplied = false;
  var nextRoundBtn = document.getElementById("nextRoundBtn");
  var tournamentPanelEl = document.getElementById("tournamentPanel");
  var nameXInput = document.getElementById("nameX");
  var nameOInput = document.getElementById("nameO");
  var nameForm = document.getElementById("nameForm");
  function cleanName(value) {
    var name = String(value || "").trim();
    if (name.length > 30) {
      name = name.substring(0, 30);
    }
    return name;
  }
  function applyTypedNames() {
    players.X.name = (cleanName(nameXInput && nameXInput.value) || t("tournament.player1Placeholder")) + " (X)";
    players.O.name = (cleanName(nameOInput && nameOInput.value) || t("tournament.player2Placeholder")) + " (O)";
  }
  function setNamePlaceholders() {
    if (nameXInput) nameXInput.placeholder = t("tournament.player1Placeholder");
    if (nameOInput) nameOInput.placeholder = t("tournament.player2Placeholder");
  }
  function setNextRoundVisible(visible) {
    if (!nextRoundBtn) return;
    nextRoundBtn.style.display = visible ? "inline-block" : "none";
  }
  function buildSeriesScoreRow(nameX, totalX, nameO, totalO) {
    var row = document.createElement("div");
    row.className = "scoreRow";
    function addBox(playerClass, name, total) {
      var box = document.createElement("div");
      box.className = "scoreBox " + playerClass;
      var label = document.createElement("span");
      label.className = "lbl";
      label.textContent = name;
      var value = document.createElement("span");
      value.className = "val";
      value.textContent = String(total);
      box.appendChild(label);
      box.appendChild(value);
      row.appendChild(box);
    }
    addBox("x", nameX, totalX);
    addBox("o", nameO, totalO);
    return row;
  }
  function updateTournamentPanel() {
    if (!tournamentPanelEl) return;
    if (!tournamentStarted) {
      tournamentPanelEl.style.display = "none";
      tournamentPanelEl.textContent = "";
      return;
    }
    tournamentPanelEl.style.display = "block";
    tournamentPanelEl.textContent = "";
    function addLine(text) {
      tournamentPanelEl.appendChild(document.createTextNode(text));
      tournamentPanelEl.appendChild(document.createElement("br"));
    }
    var firstPlayer = tournamentRound % 2 === 1 ? players.X.name : players.O.name;
    var heading = document.createElement("strong");
    heading.textContent = t("tournament.seriesTitle", {
      count: TOURNAMENT_MAX_ROUNDS
    });
    tournamentPanelEl.appendChild(heading);
    tournamentPanelEl.appendChild(document.createElement("br"));
    addLine(
      t("tournament.gameNumber", {
        current: tournamentRound,
        total: TOURNAMENT_MAX_ROUNDS
      })
    );
    addLine(t("tournament.firstPlayer", { player: firstPlayer }));
    tournamentPanelEl.appendChild(document.createElement("hr"));
    tournamentPanelEl.appendChild(
      document.createTextNode(t("tournament.seriesScore"))
    );
    tournamentPanelEl.appendChild(
      buildSeriesScoreRow(
        players.X.name,
        tournamentTotalX,
        players.O.name,
        tournamentTotalO
      )
    );
    if (tournamentMessageKey) {
      tournamentPanelEl.appendChild(document.createElement("hr"));
      if (quantumDrawPenaltyApplied) {
        addLine(
          t("tournament.repeatedQuantumDraw", {
            points: REPEATED_QUANTUM_DRAW_POINTS
          })
        );
      }
      addLine(t(tournamentMessageKey));
    }
  }
  function beginTournamentRound(roundNumber) {
    resetAll();
    createNodes();
    clearMiniWinHighlights();
    renderMiniBoardAll();
    tournamentRound = roundNumber;
    setCurrentPlayer(roundNumber % 2 === 1 ? "X" : "O");
    tournamentResultCounted = false;
    tournamentMessageKey = null;
    quantumDrawPenaltyApplied = false;
    setNextRoundVisible(false);
    var autoplayButton = document.getElementById("dbgAutoPlayBtn");
    if (autoplayButton) {
      autoplayButton.disabled = false;
      autoplayButton.style.opacity = "1";
    }
    updateMoveLog();
    updateStatus();
    updateTournamentPanel();
  }
  function tournamentStart() {
    if (tournamentStarted) return;
    applyTypedNames();
    tournamentStarted = true;
    tournamentTotalX = 0;
    tournamentTotalO = 0;
    previousGameWasQuantumDraw = false;
    var startButton = document.getElementById("startBtn");
    if (startButton) {
      startButton.style.display = "none";
    }
    beginTournamentRound(1);
  }
  function onTournamentGameEnd(resultType) {
    if (!tournamentStarted || !gameOver || tournamentResultCounted) {
      return;
    }
    tournamentResultCounted = true;
    tournamentTotalX += scoreX;
    tournamentTotalO += scoreO;
    var isQuantumDraw = resultType === "QUANTUM_DRAW";
    quantumDrawPenaltyApplied = isQuantumDraw && previousGameWasQuantumDraw;
    previousGameWasQuantumDraw = isQuantumDraw;
    if (tournamentRound < TOURNAMENT_MAX_ROUNDS) {
      setNextRoundVisible(true);
      tournamentMessageKey = "tournament.gameFinished";
    } else {
      setNextRoundVisible(false);
      tournamentMessageKey = "tournament.tournamentCompleted";
    }
    updateTournamentPanel();
  }
  if (nextRoundBtn) {
    nextRoundBtn.onclick = function() {
      if (!tournamentStarted) return;
      if (!gameOver) return;
      if (tournamentRound >= TOURNAMENT_MAX_ROUNDS) return;
      beginTournamentRound(tournamentRound + 1);
    };
  }
  initGame({
    isActive: function() {
      return tournamentStarted;
    },
    quantumDrawPoints: function() {
      return tournamentStarted && previousGameWasQuantumDraw ? REPEATED_QUANTUM_DRAW_POINTS : QUANTUM_DRAW_POINTS;
    },
    onGameEnd: onTournamentGameEnd,
    onLanguageChange: function() {
      setNamePlaceholders();
      if (!tournamentStarted) {
        applyTypedNames();
        updateStatus();
      }
      updateTournamentPanel();
    }
  });
  if (nameForm) {
    nameForm.onsubmit = function(e) {
      e.preventDefault();
      tournamentStart();
    };
  }
  function onNameTyped() {
    if (tournamentStarted) return;
    applyTypedNames();
    updateStatus();
  }
  if (nameXInput) nameXInput.oninput = onNameTyped;
  if (nameOInput) nameOInput.oninput = onNameTyped;
  setNamePlaceholders();
  applyTypedNames();
  updateStatus();
  updateTournamentPanel();
})();
