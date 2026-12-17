import { applyTranslations, t } from "../i18n/i18n.js";

/* Classic Tic-Tac-Toe (XOX) — X vs O */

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
  ["A3", "B2", "C1"],
];

var game = {
  current: "X",
  over: false,
  board: {},
  scoreX: 0,
  scoreO: 0,
  scoreD: 0,
  moveNo: 0,
};

var miniBoardEl = document.getElementById("miniBoard");
var statusEl = document.getElementById("status");
var logEl = document.getElementById("moveLog");
var scoreXEl = document.getElementById("scoreX");
var scoreOEl = document.getElementById("scoreO");
var scoreDEl = document.getElementById("scoreD");

var miniCells = {};

// Log entries keep their translation key, so the whole log can be
// re-rendered in another language when the language changes.
var logEntries = [];

function logLine(key, params) {
  logEntries.push({ key: key, params: params || {} });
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

// Drawing only: tells the CSS whose turn it is and what state the game is in
// (same attributes as the quantum pages: data-turn, data-phase, data-result).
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
  // lets the CSS colour the status by whose turn it is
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
    var a = WIN_LINES[i][0],
      b = WIN_LINES[i][1],
      c = WIN_LINES[i][2];
    var va = game.board[a],
      vb = game.board[b],
      vc = game.board[c];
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
    (function () {
      var id = MINI_ORDER[i];
      var d = document.createElement("div");
      d.className = "mbCell";
      d.onclick = function () {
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

document.addEventListener("qxox:languagechange", function () {
  setStatus();
  setScoreLabels();
  renderMoveLog();
});
