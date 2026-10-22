export const sourceStrings = {
  common: {
    newGame: "New Game",
    returnMenu: "Return to menu",
    reset: "Reset",
    resetScore: "Reset Score",
    vs: "vs",
    language: "Language",
    credit:
      "© 2026 Abuzer Yakaryilmaz<br />(University of Latvia; Latvian Quantum Initiative)<br />with AI-assisted support (ChatGPT, OpenAI).",
  },

  menu: {
    title: "Quantum Tic-Tac-Toe",
    chooseGame: "Choose a game",
    classic: "Classic Tic-Tac-Toe",
    quantum: "Quantum Tic-Tac-Toe",
    tournament: "Quantum Tic-Tac-Toe Tournament",
  },

  classic: {
    documentTitle: "Classic Tic-Tac-Toe (XOX)",
    title: "Classic Tic-Tac-Toe",
    playersLabel: "Players:",
    scorePlayerWins: "{player} wins",
    scoreDraws: "Draws",

    gameOver: "GAME OVER",
    turn: "Turn: {player}",
    newGameStarted: "New game started",
    move: "{number}. {player} -> {cell}",
    winner: "Winner: {player}",
    draw: "Draw",
    scoreReset: "Score reset",

    dataNote:
      "This page presents the classic Tic-Tac-Toe (XOX) game. It does not send data to the server; the entire game runs in the browser.",
  },

  quantum: {
    title: "Quantum Tic-Tac-Toe",
    dataNote:
      "Anonymous gameplay data generated in this game may be stored in a way that cannot be linked to individual players, and may be analyzed in aggregate across different contexts. The goal is to better understand the game experience and learning processes.",
    measure: "Measure",
    autoplay: "Autoplay (random + measurement)",

    statusTurn: "Turn {player}",
    statusGameOver: "GAME OVER",
    statusEvaluating: "Evaluating end-game conditions...",
    statusLocked: "(LOCKED: measurement required)",
    statusMeasuring: "(MEASURING...)",

    movesHeading: "Moves",
    logMove: "{player} : {label} ({from} -> {to})",
    logForcedClassicalMove: "⚡ Forced classical move: {player} {cell} = {symbol} made",
    logLoopDetected: "⚠ LOOP detected (graph contains a cycle).",
    logAnotherLoopRemains: "⚠ Another loop remains. Measurement required again.",
    logNoLoopsRemain: "✅ No loops remain. Game unlocked.",
    logScoring: "🧮 Scoring...",
    logEndCheckError: "❌ End-check error: {error}",
    logCollapsedPropagated: "✅ {cell} collapsed to {symbol} (propagated)",
    logAlreadyClassical: "{cell} is already classical ({symbol}), propogation skipped",
    logMeasurementPicksEdge: "🎲 Measurement picks edge: {label} ({from}-{to}), symbol={symbol}",
    logCollapsed: "✅ {cell} collapsed to {symbol}",
    logGameFinished: "🏁 {result} | X={scoreX} / O={scoreO}",

    resultWinners: "WINNERS: {playerX} and {playerO}",
    resultWinner: "WINNER: {player}",
    resultDraw: "DRAW",
    scorePlayerX: "{player} (X): {score}",
    scorePlayerO: "{player} (O): {score}",

    debugSetupEmptyCell: "🧪 Debug setup: leaving one empty cell = {cell}.",
    debugSetupStarLoop: "🧪 Setting up a 7-edge star from B2, then adding a loop edge: {from}-{to}.",
    debugLoopEdgeSkipped: "🧪 Loop edge skipped (endpoints already classical). Click the empty cell: {cell}.",
    debugSetupComplete: "🧪 Debug setup complete. If the game is still active, click the last empty cell: {cell}",
  },

  tournament: {
    title: "Quantum Tic-Tac-Toe",
    startTournament: "Play 4 games",
    nextRound: "Go to next game",
    autoplay: "Autoplay (random + measurement)",
    measure: "Measure",

    playerXPrompt: "Player 1 name (X):",
    playerOPrompt: "Player 2 name (O):",

    seriesTitle: "{count}-game series",
    gameNumber: "Game: {current}/{total}",
    firstPlayer: "First player this game: {player}",
    seriesScore: "Series score:",

    gameFinished:
    "Game finished. Press Go to next game to continue.",
    tournamentCompleted:
    "Tournament completed! Reload the page to start again.",

    dataNote:
    "Anonymous game data generated in this game may be saved in a way that cannot be linked to individual players and may later be analyzed in aggregate across different contexts. The purpose is to better understand the game experience and learning processes."
  },
};
