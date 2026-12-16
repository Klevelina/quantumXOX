import { t } from "../i18n/i18n.js";
import {
  initGame,
  resetAll,
  createNodes,
  clearMiniWinHighlights,
  renderMiniBoardAll,
  updateMoveLog,
  updateStatus,
  setCurrentPlayer,
  players,
  gameOver,
  scoreX,
  scoreO,
} from "../shared/quantum-game.js";

/* =======================
 *   Tournament controller
 * ======================= */

var TOURNAMENT_MAX_ROUNDS = 4;
// Anti-collusion rule: a quantum draw (both players win) is worth
// 2 points each, but a quantum draw directly after another one is
// only worth 1 point each.
var QUANTUM_DRAW_POINTS = 2;
var REPEATED_QUANTUM_DRAW_POINTS = 1;
var tournamentStarted = false;
var tournamentRound = 0;
var tournamentTotalX = 0;
var tournamentTotalO = 0;
var tournamentResultCounted = false;
// Message shown at the bottom of the panel (e.g. "Game finished..."),
// kept here so it survives redraws such as a language change.
var tournamentMessageKey = null;
// Whether the previous game of the series ended in a quantum draw.
var previousGameWasQuantumDraw = false;
// Set when the current game's quantum draw was scored with reduced points.
var quantumDrawPenaltyApplied = false;

var nextRoundBtn = document.getElementById("nextRoundBtn");
var tournamentPanelEl = document.getElementById("tournamentPanel");

function safePromptName(message) {
  var name = window.prompt(message, "");

  if (name === null) return null;

  name = String(name).trim();

  if (name.length > 30) {
    name = name.substring(0, 30);
  }

  return name;
}

function setNextRoundVisible(visible) {
  if (!nextRoundBtn) return;

  nextRoundBtn.style.display = visible ? "inline-block" : "none";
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

  var firstPlayer =
    tournamentRound % 2 === 1 ? players.X.name : players.O.name;

  var heading = document.createElement("strong");
  heading.textContent = t("tournament.seriesTitle", {
    count: TOURNAMENT_MAX_ROUNDS,
  });

  tournamentPanelEl.appendChild(heading);
  tournamentPanelEl.appendChild(document.createElement("br"));

  addLine(
    t("tournament.gameNumber", {
      current: tournamentRound,
      total: TOURNAMENT_MAX_ROUNDS,
    })
  );

  addLine(t("tournament.firstPlayer", { player: firstPlayer }));

  tournamentPanelEl.appendChild(document.createElement("hr"));

  addLine(t("tournament.seriesScore"));
  addLine(players.X.name + ": " + tournamentTotalX);
  addLine(players.O.name + ": " + tournamentTotalO);

  if (tournamentMessageKey) {
    tournamentPanelEl.appendChild(document.createElement("hr"));
    if (quantumDrawPenaltyApplied) {
      addLine(
        t("tournament.repeatedQuantumDraw", {
          points: REPEATED_QUANTUM_DRAW_POINTS,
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

  var nameX = safePromptName(t("tournament.playerXPrompt"));
  if (nameX === null) return;

  var nameO = safePromptName(t("tournament.playerOPrompt"));
  if (nameO === null) return;

  players.X.name = (nameX || "Player 1") + " (X)";
  players.O.name = (nameO || "Player 2") + " (O)";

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

/* Accumulate each finished game's score into the series. */
function onTournamentGameEnd(resultType) {
  // Only update tournament state for an active tournament.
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

/* Next-game button */
if (nextRoundBtn) {
  nextRoundBtn.onclick = function () {
    if (!tournamentStarted) return;
    if (!gameOver) return;
    if (tournamentRound >= TOURNAMENT_MAX_ROUNDS) return;

    beginTournamentRound(tournamentRound + 1);
  };
}

/* =======================
 *   INIT
 * ======================= */
initGame({
  isActive: function () {
    return tournamentStarted;
  },
  quantumDrawPoints: function () {
    return tournamentStarted && previousGameWasQuantumDraw
      ? REPEATED_QUANTUM_DRAW_POINTS
      : QUANTUM_DRAW_POINTS;
  },
  onGameEnd: onTournamentGameEnd,
  onLanguageChange: function () {
    updateTournamentPanel();
  },
});

document.getElementById("startBtn").onclick = tournamentStart;

updateTournamentPanel();
