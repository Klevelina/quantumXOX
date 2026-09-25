import { applyTranslations } from "../i18n/i18n.js";

applyTranslations();

// API key injected from WordPress
var QXOX_API_KEY = "sdkfks34FSDFSDojk390jfmklsd@#Elkfs@#$@#RWEFFsdljiojfiosd";
/* =======================
   Helpers (ES5-safe)
======================= */
function hypot2(dx, dy) {
  return Math.sqrt(dx * dx + dy * dy);
}
function randInt(n) {
  return Math.floor(Math.random() * n);
}
function sleepStep(fn, delay) {
  setTimeout(fn, delay);
}

/* =======================
   Players
======================= */
var players = {
  X: { name: "Name1 (X)", color: "purple", move: 0 },
  O: { name: "Name2 (O)", color: "orange", move: 0 },
};
var currentPlayer = "X";

/* =======================
   State
======================= */
var selectedNodes = [];

savedThisGame = false;
hasMeaningfulMoves = false;
unfinishedCountedThisGame = false;
autoPlayUsedThisGame = false;
lastEndedBy = "human";
hasMeaningfulMoves = false;
unfinishedCountedThisGame = false;
var edgesBetween = {}; // canonKey -> count
var moveHistory = [];

var gameLocked = false;
var loopEdgeIds = [];

var MEASURE_STEP_MS = 450;
var END_CHECK_DELAY_MS = 60; // UI paint before end-check (ms)
var AUTOPLAY_STEP_MS = 250; // debug autoplay step interval (ms)   // ✅ measurement step delay (ms) for debugging   // ✅ requested: 0.5s per measurement step
var measurementRunning = false;

var gameOver = false;
var scoreX = 0;
var scoreO = 0;
var endingCheckRunning = false;
var finalScoreHtml = "";

/* =======================
   Save finished games (best-effort)
   - Never block gameplay
   - If offline / blocked (firewall/CORS), ignore silently
======================= */
var QXOX_VERSION = "2026May20-EN"; // update when you publish a new version
// If your PHP file is in the same folder on the server, this can stay relative:
var SAVE_FINISHED_URL = "qxox_save_finished.php"; // same-folder single-game save

var savedThisGame = false;
hasMeaningfulMoves = false;
unfinishedCountedThisGame = false;
var autoPlayUsedThisGame = false;
var lastEndedBy = "human"; // set at GAME OVER time
// prevent double-saves on the same game

function safeNowISO() {
  try {
    return new Date().toISOString();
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
  if (msg === "DRAW") return "DRAW";
  if (msg.indexOf("WINNER:") === 0) return msg;
  if (msg.indexOf("WINNERS:") === 0) return msg;
  return msg;
}

function translateMoveHistoryToEnglish(arr) {
  if (!arr || !arr.length) return arr;
  var out = [];
  for (var i = 0; i < arr.length; i++) {
    var s = String(arr[i]);
    s = s.replace(
      "LOOP detected (graph contains a cycle).",
      "LOOP detected (graph contains a cycle).",
    );
    s = s.replace(
      "No loops remain. Game unlocked.",
      "No loops remain. Game unlocked.",
    );
    s = s.replace(
      "Another loop remains. Measurement required again.",
      "Another loop remains. Measurement required again.",
    );
    s = s.replace("Measurement picks edge:", "Measurement picks edge");
    s = s.replace("collapsed to →", "collapsed to");
    s = s.replace("(zincirleme)", "(propagated)");
    s = s.replace("already classical", "already classical");
    s = s.replace("propagation skipped", "propagation skipped");
    s = s.replace("Scoring...", "Scoring...");
    s = s.replace("Forced classical move:", "Forced classical move:");
    out.push(s);
  }
  return out;
}

function buildFinishedGamePayload(msg) {
  // Keep it compact but replay-friendly.
  // NOTE: This is anonymous; do NOT add name/email/IP/etc.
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
      nodeMarks: deepCloneJSON(nodeMarks),
    },
  };
}

function sendFinishedGameBestEffort(payload) {
  // Do nothing if already saved
  if (savedThisGame) return;

  // If the page is opened from local file system, cross-origin POST is often blocked.
  // We still keep gameplay intact by skipping network calls.
  try {
    if (window.location && window.location.protocol === "file:") {
      console.log("Hello world!"); //return;
    }
  } catch (e) {}

  // If URL is not set, skip
  if (!SAVE_FINISHED_URL) return;

  // Mark as "attempted" to avoid spamming retries if something fails repeatedly
  try {
    var body = JSON.stringify(payload);

    // Prefer sendBeacon when available
    if (false && navigator && typeof navigator.sendBeacon === "function") {
      try {
        var blob = new Blob([body], { type: "application/json" });
        navigator.sendBeacon(SAVE_FINISHED_URL, blob);
        return;
      } catch (e2) {
        /* fall through to fetch */
      }
    }

    var fetchOpts = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-QXOX-KEY":
          "sdkfks34FSDFSDojk390jfmklsd@#Elkfs@#$@#RWEFFsdljiojfiosd",
      },
      body: body,
    };
    try {
      fetchOpts.keepalive = true;
    } catch (e3) {}

    if (typeof AbortController !== "undefined") {
      var ctrl = new AbortController();
      fetchOpts.signal = ctrl.signal;
      setTimeout(function () {
        try {
          ctrl.abort();
        } catch (e4) {}
      }, 1200);
    }

    fetch(SAVE_FINISHED_URL, fetchOpts).catch(function () {
      /* ignore */
    });
  } catch (e) {
    // ignore
  }
}

/* =======================
   Global graph (loop detection)
======================= */
var globalGraph = {}; // node -> [{to, edgeId},...]
var pairEdges = {}; // canonPair -> [edgeId,...]

/* =======================
   SVG & Nodes
======================= */
var svg = document.getElementById("board");

var miniBoardEl = document.getElementById("miniBoard");
var boardUnderEl = document.getElementById("boardUnder");
var boardFinalEl = document.getElementById("boardFinal");

// Move turn/status + measurement button under the mini board (keep IDs, just relocate)
(function relocateStatusAndMeasure() {
  var st = document.getElementById("status");
  var mb = document.getElementById("measureBtn");
  if (boardUnderEl) {
    if (st) boardUnderEl.appendChild(st);
    if (mb) boardUnderEl.appendChild(mb);
  }
})();
var miniCells = {}; // id -> div

var MINI_ORDER = ["A1", "B1", "C1", "A2", "B2", "C2", "A3", "B3", "C3"];

/* =======================
   Count unfinished games (best-effort)
   - We only send a small delta event (+1) when a started game is abandoned
   - Never blocks gameplay
======================= */
var SAVE_UNFINISHED_URL = "qxox_save_unfinished.php"; // same-folder unfinished save
var SERIES_START_URL = "qxox_series_api.php?a=start";
var SERIES_UPDATE_URL = "qxox_series_api.php?a=update";
var SERIES_FINISH_URL = "qxox_series_api.php?a=finish";

var hasMeaningfulMoves = false; // becomes true after first real move
var unfinishedCountedThisGame = false; // prevent double-counting for the same game

function getSessionId() {
  try {
    var k = "qxox_session_id";
    var v = localStorage.getItem(k);
    if (!v) {
      v =
        "s-" + Math.random().toString(16).slice(2) + "-" + new Date().getTime();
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
    reason: reason,
    sessionId: getSessionId(),
  };
}

function sendUnfinishedBestEffort(reason) {
  if (unfinishedCountedThisGame) return;
  if (!hasMeaningfulMoves) return;
  if (gameOver) return;
  if (!SAVE_UNFINISHED_URL) return;

  // mark immediately to avoid double-count even if network fails
  unfinishedCountedThisGame = true;

  try {
    if (window.location && window.location.protocol === "file:") return;
  } catch (e) {}

  try {
    var payload = buildUnfinishedPayload(reason);
    var body = JSON.stringify(payload);

    var fetchOpts = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-QXOX-KEY":
          "sdkfks34FSDFSDojk390jfmklsd@#Elkfs@#$@#RWEFFsdljiojfiosd",
      },
      body: body,
    };
    try {
      fetchOpts.keepalive = true;
    } catch (e1) {}

    if (typeof AbortController !== "undefined") {
      var ctrl2 = new AbortController();
      fetchOpts.signal = ctrl2.signal;
      setTimeout(function () {
        try {
          ctrl2.abort();
        } catch (e2) {}
      }, 800);
    }

    fetch(SAVE_UNFINISHED_URL, fetchOpts).catch(function () {
      /* ignore */
    });
  } catch (e3) {
    // ignore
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
    d.onclick = function (ev) {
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

  // selection class preserved externally (we do not touch it here)
  var sym = classicalValue[id];

  // disabled styling if classical
  if (sym !== null) cell.classList.add("disabled");
  else {
    cell.classList.remove("disabled");
    cell.classList.remove("hasClassic");
  }

  // Clear cell content
  cell.innerHTML = "";

  // Index label (center; moves to bottom when classical)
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

  // Quantum marks (superposition): show X* in top-left, O* in top-right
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
  var addLine = function (line) {
    for (var i = 0; i < line.length; i++) mark[line[i]] = true;
  };
  for (var i = 0; i < wins.X.length; i++) addLine(wins.X[i]);
  for (var j = 0; j < wins.O.length; j++) addLine(wins.O[j]);
  for (var id in mark) {
    if (mark.hasOwnProperty(id) && miniCells[id])
      miniCells[id].classList.add("mbWin");
  }
}
function setMiniClassical(id, symbol) {
  // Keep for backwards compatibility: use main state then render.
  classicalValue[id] = symbol;
  renderMiniCell(id);
}

var nodes = {};
var winOverlayGroup = null; // created on-demand for winning line highlights
var edgeStore = {}; // edgeId -> {pathEl,labelEl,a,b,player,symbol,label}
var nodeMarks = {}; // nodeId -> array of {edgeId,symbol,label,textEl}
var classicalValue = {}; // nodeId -> "X"/"O"/null
var classicalTextEl = {}; // nodeId -> big text element

var R = 80;
var EDGE_CLEAR_PAD = 6;
var EDGE_STROKE_WIDTH = 4;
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
    C3: [X[2], Y[2]],
  };
}
var positions = generatePositions();

/* =======================
   UI
======================= */
function updateStatus() {
  if (typeof tournamentStarted !== "undefined" && !tournamentStarted) {
    try {
      var s = document.getElementById("status");
      if (s) s.innerHTML = "";
    } catch (e) {}
    return;
  }

  var txt = "Turn: " + players[currentPlayer].name;

  if (gameOver) {
    txt = "GAME OVER";
  } else if (endingCheckRunning) {
    txt = "Checking end-game conditions...";
  } else {
    if (gameLocked) txt += " (LOCKED: measurement required)";
    if (measurementRunning) txt += " (MEASUREMENT IN PROGRESS...)";
  }

  document.getElementById("status").innerHTML = txt;
}
function updateMoveLog() {
  var html = "<b>Moves:</b><br>";
  for (var i = 0; i < moveHistory.length; i++) {
    html += i + 1 + ". " + moveHistory[i] + "<br>";
  }
  var logEl = document.getElementById("moveLog");
  logEl.innerHTML = html;
  // Final score is shown under the mini board (not inside the scrolling log)
  if (boardFinalEl) {
    boardFinalEl.innerHTML = gameOver && finalScoreHtml ? finalScoreHtml : "";
  }

  // Keep the newest entry visible when the log overflows
  logEl.scrollTop = logEl.scrollHeight;
}

function showMeasureButton(show) {
  var btn = document.getElementById("measureBtn");
  btn.style.display = show ? "inline-block" : "none";
  btn.disabled = !show;
}

/* =======================
   Game end (classic-only)
======================= */
var WIN_LINES = [
  ["A1", "A2", "A3"],
  ["B1", "B2", "B3"],
  ["C1", "C2", "C3"],
  ["A1", "B1", "C1"],
  ["A2", "B2", "C2"],
  ["A3", "B3", "C3"],
  ["A1", "B2", "C3"],
  ["A3", "B2", "C1"],
];

function getWinningLines() {
  var wins = { X: [], O: [] };
  for (var i = 0; i < WIN_LINES.length; i++) {
    var a = WIN_LINES[i][0],
      b = WIN_LINES[i][1],
      c = WIN_LINES[i][2];
    var va = classicalValue[a],
      vb = classicalValue[b],
      vc = classicalValue[c];
    if (va && va === vb && va === vc) {
      wins[va].push([a, b, c]);
    }
  }
  return wins; // {X:[[...]], O:[[...]]}
}

function clearWinningHighlights() {
  if (!winOverlayGroup) return;
  while (winOverlayGroup.firstChild)
    winOverlayGroup.removeChild(winOverlayGroup.firstChild);
}

function showWinningHighlights(lines) {
  // lines: array of [id1,id2,id3]
  if (!winOverlayGroup) {
    winOverlayGroup = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "g",
    );
    winOverlayGroup.setAttribute("id", "winOverlay");
    // Put highlights UNDER nodes/text so classical marks remain readable.
    // Insert at the very bottom of the SVG stack.
    svg.insertBefore(winOverlayGroup, svg.firstChild);
  }
  clearWinningHighlights();

  function drawSegment(fromId, toId) {
    var pA = positions[fromId],
      pB = positions[toId];
    if (!pA || !pB) return;
    var x1 = pA[0],
      y1 = pA[1],
      x2 = pB[0],
      y2 = pB[1];
    var dx = x2 - x1,
      dy = y2 - y1;
    var len = Math.sqrt(dx * dx + dy * dy) || 1;
    var ux = dx / len,
      uy = dy / len;

    // Start/end just outside node circles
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
    line.setAttribute("stroke", "#35d07f"); // green
    line.setAttribute("stroke-width", "14");
    line.setAttribute("stroke-linecap", "round");
    line.setAttribute("opacity", "0.95");
    line.setAttribute("pointer-events", "none");
    winOverlayGroup.appendChild(line);
  }

  for (var i = 0; i < lines.length; i++) {
    var ids = lines[i];
    // If the winning line passes through the center (B2), draw TWO segments
    // leaving a gap over B2 so its classical mark stays readable.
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
  // "Chance" = there exists a 3-cell line with no opponent classical mark
  // and at least one empty cell remaining in that line.
  var opp = sym === "X" ? "O" : "X";
  for (var i = 0; i < WIN_LINES.length; i++) {
    var a = WIN_LINES[i][0],
      b = WIN_LINES[i][1],
      c = WIN_LINES[i][2];
    var va = classicalValue[a],
      vb = classicalValue[b],
      vc = classicalValue[c];
    if (va === opp || vb === opp || vc === opp) continue; // blocked
    if (va === null || vb === null || vc === null) return true;
  }
  return false;
}
function endGameWithScore(msg) {
  gameOver = true;
  endingCheckRunning = false;
  // Keep mini board readable: clear any pending (1st-click) selection on both graph and mini board.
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

  finalScoreHtml =
    "<div style='margin-top:14px; padding:16px; border:3px solid #ffd54a; background:#000; color:#ffd54a; " +
    "font-size:24px; font-weight:900; text-align:center; line-height:1.3;'>" +
    msg +
    "<br>" +
    "<span style='font-size:24px;'>" +
    players.X.name +
    ": " +
    scoreX +
    " &nbsp;|&nbsp; " +
    players.O.name +
    ": " +
    scoreO +
    "</span>" +
    "</div>";

  var sp = document.getElementById("scorePanel");
  if (sp) {
    sp.innerHTML = finalScoreHtml;
    sp.style.display = "block";
  }
  moveHistory.push("🏁 " + msg + " | X=" + scoreX + " / O=" + scoreO);
  updateMoveLog();
  updateStatus();

  // Best-effort save (never blocks gameplay)
  // Decide who ended the game at GAME OVER time
  lastEndedBy = autoPlayRunning ? "autoplay" : "human";
  try {
    setTimeout(function () {
      try {
        var payload = buildFinishedGamePayload(msg);
        sendFinishedGameBestEffort(payload);
      } catch (e) {
        /* ignore */
      }
    }, 0);
  } catch (e) {
    /* ignore */
  }
}

function checkGameEndAfterNoLoops() {
  // Called when the board is about to be unlocked after measurement.
  // We also use this moment to decide if the game is over.

  // Multi-winner possible: check ALL winning lines for X and O.
  var wins = getWinningLines();
  var hasX = wins.X.length > 0;
  var hasO = wins.O.length > 0;

  if (hasX || hasO) {
    // highlight all winning lines (both players if applicable)
    var all = [];
    for (var i = 0; i < wins.X.length; i++) all.push(wins.X[i]);
    for (var j = 0; j < wins.O.length; j++) all.push(wins.O[j]);
    showWinningHighlights(all);
    applyMiniWinHighlights(wins);

    if (hasX && hasO) {
      // Two winners: 2 points each
      scoreX += 2;
      scoreO += 2;
      endGameWithScore("WINNERS: " + players.X.name + " and " + players.O.name);
      return true;
    } else if (hasX) {
      // Single winner X: 3 points
      scoreX += 3;
      endGameWithScore("WINNER: " + players.X.name);
      return true;
    } else {
      // Single winner O: 3 points
      scoreO += 3;
      endGameWithScore("WINNER: " + players.O.name);
      return true;
    }
  }

  // No winners: if nobody can possibly complete a 3-in-a-row anymore,
  // end the game as DRAW (even if some nodes are still non-classical).
  var chanceX = hasWinningChance("X");
  var chanceO = hasWinningChance("O");
  if (!chanceX && !chanceO) {
    scoreX += 1;
    scoreO += 1;
    clearWinningHighlights();
    clearMiniWinHighlights();
    endGameWithScore("DRAW");
    return true;
  }

  // Otherwise, only declare DRAW when everything is classical.
  if (isBoardFullClassic()) {
    scoreX += 1;
    scoreO += 1;
    clearWinningHighlights();
    clearMiniWinHighlights();
    endGameWithScore("DRAW");
    return true;
  }

  return false;
}

/* =======================
   Setup
======================= */
function resetAll() {
  svg.innerHTML = "";
  winOverlayGroup = null;
  nodes = {};
  edgesBetween = {};
  moveHistory = [];
  selectedNodes = [];
  // Reset unfinished-game tracking flags
  hasMeaningfulMoves = false;
  unfinishedCountedThisGame = false;
  // Reset game meta state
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
    var c = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    c.setAttribute("cx", p[0]);
    c.setAttribute("cy", p[1]);
    c.setAttribute("r", R);
    c.setAttribute("class", "node");
    c.setAttribute("data-id", id);
    c.onclick = onNodeClick;
    svg.appendChild(c);
    nodes[id] = { circle: c };
  }
}

function startGame() {
  try {
    sendUnfinishedBestEffort("new_game_started");
  } catch (e) {}
  resetAll();
  createNodes();
  clearMiniWinHighlights();
  renderMiniBoardAll();
  updateMoveLog();
  updateStatus();
}

/* =======================
   Input
======================= */
function handleNodePick(id) {
  if (gameOver) return;
  if (gameLocked) return;
  if (measurementRunning) return;

  // classical node can't be selected
  if (classicalValue[id] !== null) return;

  if (selectedNodes.length === 2) return;

  // If only ONE empty node remains, we cannot create superposition.
  // A single click assigns it immediately as a classical move.
  var empties = countEmptyClassic();
  if (empties === 1) {
    var only = getOnlyEmptyNode();
    if (only && id === only) {
      setClassical(id, currentPlayer);
      moveHistory.push(
        "⚡ Forced classical move: " +
          players[currentPlayer].name +
          " played " +
          id +
          " = " +
          currentPlayer,
      );
      selectedNodes = [];
      updateMoveLog();
      // After this forced move, check game end immediately.
      if (!checkGameEndAfterNoLoops()) {
        // If game somehow continues (shouldn't with 9 classical), keep turn logic consistent.
        switchPlayer();
      }
    }
    return;
  }

  // toggle selection if already selected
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

document.addEventListener("keydown", function (e) {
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

/* =======================
   Move
======================= */
function makeMove() {
  if (gameOver) return;
  if (gameLocked) return;
  if (measurementRunning) return;

  var a = selectedNodes[0];
  var b = selectedNodes[1];

  players[currentPlayer].move++;
  var label = currentPlayer + players[currentPlayer].move; // X1, O3...

  // First real move has happened
  hasMeaningfulMoves = true;

  moveHistory.push(
    players[currentPlayer].name + " : " + label + " (" + a + " → " + b + ")",
  );

  var edgeInfo = drawEdge(a, b, label);

  placeQuantumMark(
    a,
    edgeInfo.s1,
    edgeInfo.t1,
    label,
    edgeInfo.idx,
    edgeInfo.edgeId,
  );
  placeQuantumMark(
    b,
    edgeInfo.s2,
    edgeInfo.t2,
    label,
    edgeInfo.idx,
    edgeInfo.edgeId,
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
    moveHistory.push("⚠ LOOP detected (graph contains a cycle).");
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

/* =======================
   Quantum mark storage
======================= */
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

  var t = document.createElementNS("http://www.w3.org/2000/svg", "text");
  t.setAttribute("x", x);
  t.setAttribute("y", y + 4);
  t.setAttribute("fill", players[currentPlayer].color);
  t.setAttribute("class", "nodeMark");
  t.setAttribute("text-anchor", "middle");
  t.textContent = label;
  svg.appendChild(t);

  nodeMarks[nodeId].push({
    edgeId: edgeId,
    symbol: label.charAt(0),
    label: label,
    textEl: t,
  });
  renderMiniCell(nodeId);
}

function removeQuantumMarkObj(nodeId, markObj) {
  try {
    if (markObj.textEl && markObj.textEl.parentNode) {
      markObj.textEl.parentNode.removeChild(markObj.textEl);
    }
  } catch (err) {}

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

/* =======================
   Classical mark
======================= */
function setClassical(nodeId, symbol) {
  if (classicalValue[nodeId] === symbol) return;

  classicalValue[nodeId] = symbol;

  // remove old big
  if (classicalTextEl[nodeId] && classicalTextEl[nodeId].parentNode) {
    classicalTextEl[nodeId].parentNode.removeChild(classicalTextEl[nodeId]);
    classicalTextEl[nodeId] = null;
  }

  // also clear any selection ring (in case)
  if (nodes[nodeId] && nodes[nodeId].circle) {
    nodes[nodeId].circle.classList.remove("selected");
  }

  var p = positions[nodeId];
  var t = document.createElementNS("http://www.w3.org/2000/svg", "text");
  t.setAttribute("x", p[0]);
  t.setAttribute("y", p[1] + 22);
  t.setAttribute("text-anchor", "middle");
  t.setAttribute("class", "classicalMark");
  t.setAttribute("fill", symbol === "X" ? players.X.color : players.O.color);
  t.textContent = symbol;

  svg.appendChild(t);
  classicalTextEl[nodeId] = t;
  renderMiniCell(nodeId);
}

/* =======================
   Geometry helpers
======================= */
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
  var A = parseId(a),
    B = parseId(b);
  return (
    Math.abs(A.c - B.c) <= 1 &&
    Math.abs(A.r - B.r) <= 1 &&
    !(A.c === B.c && A.r === B.r)
  );
}
function isDiagonalThroughCenter(a, b) {
  var k = canonKey(a, b);
  return k === "A1-C3" || k === "A3-C1";
}

function quadPoint(p0, p1, p2, t) {
  var u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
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

/* =======================
   Edge drawing
   outward pairs: 1 outside, 2 inside...
======================= */
var OUTWARD_RULES = {
  "A1-A3": [-1, 0], // outside = left
  "A1-C1": [0, -1], // outside = up
  "C1-C3": [1, 0], // outside = right
  "A3-C3": [0, 1], // outside = down
};

function drawEdge(a, b, label) {
  var key = canonKey(a, b);
  if (!edgesBetween[key]) edgesBetween[key] = 0;
  edgesBetween[key]++;
  var idx = edgesBetween[key];

  // canonical geometry orientation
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

  // map back to actual order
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

  var d =
    "M " +
    s1[0] +
    " " +
    s1[1] +
    " Q " +
    pc[0] +
    " " +
    pc[1] +
    " " +
    s2[0] +
    " " +
    s2[1];

  var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", players[currentPlayer].color);
  path.setAttribute("stroke-width", EDGE_STROKE_WIDTH);
  path.setAttribute("stroke-linecap", "round");
  svg.insertBefore(path, svg.firstChild);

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

  edgeStore[edgeId] = {
    pathEl: path,
    labelEl: tt,
    a: a,
    b: b,
    player: currentPlayer,
    symbol: label.charAt(0),
    label: label,
  };

  return { s1: s1, s2: s2, t1: t1, t2: t2, idx: idx, edgeId: edgeId };
}

/* =======================
   Graph update for loop detection
======================= */
function initGraphNodeIfNeeded(id) {
  if (!globalGraph[id]) globalGraph[id] = [];
}

function addEdgeToGlobalGraph(a, b, edgeId) {
  initGraphNodeIfNeeded(a);
  initGraphNodeIfNeeded(b);
  globalGraph[a].push({ to: b, edgeId: edgeId });
  globalGraph[b].push({ to: a, edgeId: edgeId });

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

  // remove SVG
  try {
    if (e.pathEl && e.pathEl.parentNode)
      e.pathEl.parentNode.removeChild(e.pathEl);
  } catch (err) {}
  try {
    if (e.labelEl && e.labelEl.parentNode)
      e.labelEl.parentNode.removeChild(e.labelEl);
  } catch (err) {}

  // remove marks from both endpoints
  removeMarksByEdge(e.a, edgeId);
  removeMarksByEdge(e.b, edgeId);

  // remove from graph adjacency
  removeEdgeFromAdj(e.a, edgeId);
  removeEdgeFromAdj(e.b, edgeId);

  // remove from pairEdges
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

/* =======================
   Loop detection
======================= */
function detectAnyCycleGlobal() {
  // 2-edge cycle (parallel edges)
  for (var pk in pairEdges) {
    if (pairEdges[pk] && pairEdges[pk].length >= 2) {
      return { edgeIds: [pairEdges[pk][0], pairEdges[pk][1]] };
    }
  }

  var visited = {};
  var parentNode = {};
  var parentEdge = {};

  function reconstructCycle(u, v, backEdgeId) {
    var pathU = {};
    var cur = u;
    while (cur !== undefined && cur !== null) {
      pathU[cur] = true;
      cur = parentNode[cur];
    }

    var cycleEdges = [];
    cur = v;
    while (!pathU[cur] && cur !== undefined && cur !== null) {
      cycleEdges.push(parentEdge[cur]);
      cur = parentNode[cur];
    }
    var lca = cur;

    cur = u;
    while (cur !== lca && cur !== undefined && cur !== null) {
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

/* =======================
   Highlight / Clear
======================= */
function highlightLoopEdges(edgeIds) {
  clearLoopHighlight();
  loopEdgeIds = edgeIds.slice(0);

  for (var i = 0; i < loopEdgeIds.length; i++) {
    var id = loopEdgeIds[i];
    var obj = edgeStore[id];
    if (obj && obj.pathEl) {
      obj.pathEl.classList.add("loopEdge");
    }
  }
}

function clearLoopHighlight() {
  for (var i = 0; i < loopEdgeIds.length; i++) {
    var id = loopEdgeIds[i];
    var obj = edgeStore[id];
    if (obj && obj.pathEl) {
      obj.pathEl.classList.remove("loopEdge");
    }
  }
  loopEdgeIds = [];
}

/* =======================
   Measurement (animated)
   - 0.5s per step
======================= */
function performMeasurementAnimated() {
  if (gameOver) return;
  if (!gameLocked) return;
  if (measurementRunning) return;

  measurementRunning = true;
  document.getElementById("measureBtn").disabled = true;
  updateStatus();

  // Ensure we have loop edges
  if (loopEdgeIds.length === 0) {
    var cyc = detectAnyCycleGlobal();
    if (cyc && cyc.edgeIds && cyc.edgeIds.length > 0) {
      highlightLoopEdges(cyc.edgeIds);
    } else {
      // no loop => unlock
      measurementRunning = false;
      gameLocked = false;
      showMeasureButton(false);
      updateStatus();
      return;
    }
  }

  // Step machine state
  var chosenEdgeId = null;
  var collapseNode = null;

  // Queue for cascade: nodes that are classical and need to purge their remaining quantum marks
  var nodeQueue = [];
  var currentNode = null;
  var currentMark = null;

  function finishMeasurementPass() {
    // After cascade, check if loop remains
    clearLoopHighlight();
    var cycle = detectAnyCycleGlobal();
    if (cycle && cycle.edgeIds && cycle.edgeIds.length > 0) {
      highlightLoopEdges(cycle.edgeIds);
      moveHistory.push("⚠ Another loop remains. Measurement required again.");
      updateMoveLog();

      gameLocked = true;
      showMeasureButton(true);
      measurementRunning = false;
      document.getElementById("measureBtn").disabled = false;
      updateStatus();
      return;
    }

    moveHistory.push("✅ No loops remain. Game unlocked.");
    updateMoveLog();

    // Measurement UI should disappear once resolved
    showMeasureButton(false);

    // Let the UI show the message before checking end conditions
    endingCheckRunning = true;
    updateStatus();

    setTimeout(function () {
      try {
        // Show a short scoring line in the log so it's visible before the game may end.
        moveHistory.push("🧮 Scoring...");
        updateMoveLog();

        // Start end-game evaluation at this point (classical nodes + no-winning-chance)
        if (checkGameEndAfterNoLoops()) {
          // endGameWithScore handles UI + locks
          return;
        }

        // Continue game
        gameLocked = false;
        measurementRunning = false;
        endingCheckRunning = false;
        updateStatus();
        switchPlayer();
      } catch (e) {
        // Never freeze the UI on an exception: unlock and report.
        endingCheckRunning = false;
        gameLocked = false;
        measurementRunning = false;
        showMeasureButton(false);
        moveHistory.push(
          "❌ End-check error: " + (e && e.message ? e.message : e),
        );
        updateMoveLog();
        updateStatus();
      }
    }, END_CHECK_DELAY_MS);
  }

  // One cascade step: remove ONE mark-edge from ONE classical node
  function cascadeStep() {
    if (nodeQueue.length === 0) {
      finishMeasurementPass();
      return;
    }

    currentNode = nodeQueue[0];

    // If node isn't classical anymore (shouldn't happen), pop and continue
    if (classicalValue[currentNode] === null) {
      nodeQueue.shift();
      sleepStep(cascadeStep, MEASURE_STEP_MS);
      return;
    }

    // If no marks, pop and continue
    if (nodeMarks[currentNode].length === 0) {
      nodeQueue.shift();
      sleepStep(cascadeStep, MEASURE_STEP_MS);
      return;
    }

    // Take first mark
    currentMark = nodeMarks[currentNode][0];
    var eId = currentMark.edgeId;
    var sym2 = currentMark.symbol;
    var eObj = edgeStore[eId];

    // If edge already gone, just remove mark and continue
    if (!eObj) {
      removeQuantumMarkObj(currentNode, currentMark);
      sleepStep(cascadeStep, MEASURE_STEP_MS);
      return;
    }

    // Determine other endpoint
    var u = eObj.a === currentNode ? eObj.b : eObj.a;

    // Remove edge everywhere (also removes counterpart mark)
    removeEdgeEverywhere(eId);

    // Propagate collapse to u if u not classical
    if (classicalValue[u] === null) {
      setClassical(u, sym2);
      moveHistory.push("✅ " + u + " collapsed to → " + sym2 + " (propagated)");
      updateMoveLog();

      // add u to queue
      nodeQueue.push(u);
    } else {
      moveHistory.push(
        "ℹ " +
          u +
          " already classical (" +
          classicalValue[u] +
          "), propagation skipped",
      );
      updateMoveLog();
    }

    // keep currentNode in queue until its marks are gone
    sleepStep(cascadeStep, MEASURE_STEP_MS);
  }

  function initialCollapseStep() {
    // choose random edge in loop
    chosenEdgeId = loopEdgeIds[randInt(loopEdgeIds.length)];
    var edge = edgeStore[chosenEdgeId];

    // If edge vanished, recompute and retry quickly
    if (!edge) {
      clearLoopHighlight();
      var cyc2 = detectAnyCycleGlobal();
      if (cyc2 && cyc2.edgeIds && cyc2.edgeIds.length > 0) {
        highlightLoopEdges(cyc2.edgeIds);
        sleepStep(initialCollapseStep, MEASURE_STEP_MS);
        return;
      }
      // no loop
      finishMeasurementPass();
      return;
    }

    var symbol = edge.symbol;

    // pick random endpoint
    collapseNode = Math.random() < 0.5 ? edge.a : edge.b;

    moveHistory.push(
      "🎲 Measurement picks edge: " +
        edge.label +
        " (" +
        edge.a +
        "–" +
        edge.b +
        "), symbol=" +
        symbol,
    );
    updateMoveLog();

    // Wait 0.5s then do the collapse
    sleepStep(function () {
      setClassical(collapseNode, symbol);
      moveHistory.push("✅ " + collapseNode + " collapsed to → " + symbol);
      updateMoveLog();

      // remove chosen edge
      removeEdgeEverywhere(chosenEdgeId);

      // start cascade from collapseNode
      nodeQueue = [collapseNode];

      // next step
      sleepStep(cascadeStep, MEASURE_STEP_MS);
    }, MEASURE_STEP_MS);
  }

  initialCollapseStep();
}

/* Measurement button */
document.getElementById("measureBtn").onclick = function () {
  performMeasurementAnimated();
};

/* =======================
   Edge label midpoint (for drawing)
======================= */
function quadPoint(p0, p1, p2, t) {
  var u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
  ];
}

/* =======================
   Edge drawing helpers
======================= */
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

/* outward pairs: 1 outside, 2 inside... */
var OUTWARD_RULES = {
  "A1-A3": [-1, 0],
  "A1-C1": [0, -1],
  "C1-C3": [1, 0],
  "A3-C3": [0, 1],
};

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

  var d =
    "M " +
    s1[0] +
    " " +
    s1[1] +
    " Q " +
    pc[0] +
    " " +
    pc[1] +
    " " +
    s2[0] +
    " " +
    s2[1];

  var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", players[currentPlayer].color);
  path.setAttribute("stroke-width", EDGE_STROKE_WIDTH);
  path.setAttribute("stroke-linecap", "round");
  svg.insertBefore(path, svg.firstChild);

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

  edgeStore[edgeId] = {
    pathEl: path,
    labelEl: tt,
    a: a,
    b: b,
    player: currentPlayer,
    symbol: label.charAt(0),
    label: label,
  };

  return { s1: s1, s2: s2, t1: t1, t2: t2, idx: idx, edgeId: edgeId };
}

/* =======================
   Highlight / Clear
======================= */
function highlightLoopEdges(edgeIds) {
  clearLoopHighlight();
  loopEdgeIds = edgeIds.slice(0);

  for (var i = 0; i < loopEdgeIds.length; i++) {
    var id = loopEdgeIds[i];
    var obj = edgeStore[id];
    if (obj && obj.pathEl) {
      obj.pathEl.classList.add("loopEdge");
    }
  }
}
function clearLoopHighlight() {
  for (var i = 0; i < loopEdgeIds.length; i++) {
    var id = loopEdgeIds[i];
    var obj = edgeStore[id];
    if (obj && obj.pathEl) {
      obj.pathEl.classList.remove("loopEdge");
    }
  }
  loopEdgeIds = [];
}

/* =======================
   INIT
======================= */
createMiniBoard();
document.getElementById("startBtn").onclick = tournamentStart;
// Auto-start on page load (NEW GAME)
// tournament mode: no auto-start
wireDebugButtons();
updateMoveLog();
updateStatus();

/* =======================
   Debug helpers
======================= */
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
  // Perform exactly like a human: pick first node, then second node.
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
  setTimeout(function () {
    handleNodePick(b);
    if (done) done(true);
  }, AUTOPLAY_STEP_MS);
}

function pressMeasurementButton() {
  var btn = document.getElementById("measureBtn");
  // mimic user pressing the UI button
  if (btn && btn.style.display !== "none" && !btn.disabled) {
    btn.click();
    return true;
  }
  return false;
}

function dbgCenterStar() {
  // Connect center B2 to all other nodes with successive NORMAL moves until loop/lock
  if (gameOver) return;
  var targets = ["A1", "A2", "A3", "B1", "B3", "C1", "C2", "C3"];
  var i = 0;

  function step() {
    if (gameOver) return;
    if (gameLocked || measurementRunning) return;
    if (i >= targets.length) return;

    var t = targets[i++];
    if (classicalValue["B2"] !== null || classicalValue[t] !== null) {
      setTimeout(step, AUTOPLAY_STEP_MS);
      return;
    }

    simulateMove("B2", t, function () {
      setTimeout(step, AUTOPLAY_STEP_MS);
    });
  }
  step();
}

function dbgFiveRandomMoves() {
  var count = 0;
  function step() {
    if (gameOver) return;
    if (gameLocked || measurementRunning) return; // stop if measurement needed
    if (count >= 5) return;

    var pair = pickTwoRandomAvailable();
    if (!pair) return;

    simulateMove(pair[0], pair[1], function (ok) {
      if (ok) count++;
      setTimeout(step, AUTOPLAY_STEP_MS);
    });
  }
  step();
}

var autoPlayRunning = false;
var autoPlayUsedThisGame = false;
function dbgAutoPlayToEnd() {
  if (autoPlayRunning) return;
  autoPlayRunning = true;

  function tick() {
    if (gameOver) {
      autoPlayRunning = false;
      return;
    }

    if (measurementRunning) {
      setTimeout(tick, AUTOPLAY_STEP_MS);
      return;
    }

    if (gameLocked) {
      // behave like user: press measurement button
      pressMeasurementButton();
      setTimeout(tick, AUTOPLAY_STEP_MS);
      return;
    }

    var pair = pickTwoRandomAvailable();
    if (!pair) {
      setTimeout(tick, AUTOPLAY_STEP_MS);
      return;
    }

    simulateMove(pair[0], pair[1], function () {
      setTimeout(tick, AUTOPLAY_STEP_MS);
    });
  }

  tick();
}

function dbgSetupEightClassicOneEmpty() {
  // Goal: create a connected component of 8 nodes that will collapse,
  // leaving exactly one node totally untouched (empty) so the user can play the last move.
  // Randomized: the untouched node and the order of star edges are random.
  if (gameOver) return;

  // Ensure game is started (nodes exist)
  if (!nodes || !nodes["B2"]) {
    startGame();
  }

  // Pick 1 random non-center node to remain completely untouched
  var allOuter = ["A1", "A2", "A3", "B1", "B3", "C1", "C2", "C3"];
  var lastEmpty = allOuter[Math.floor(Math.random() * allOuter.length)];

  // starTargets = remaining 7 nodes, shuffled
  var starTargets = [];
  for (var k = 0; k < allOuter.length; k++) {
    if (allOuter[k] !== lastEmpty) starTargets.push(allOuter[k]);
  }
  // Fisher–Yates shuffle (ES5)
  for (var s = starTargets.length - 1; s > 0; s--) {
    var j = Math.floor(Math.random() * (s + 1));
    var tmp = starTargets[s];
    starTargets[s] = starTargets[j];
    starTargets[j] = tmp;
  }

  // We'll create a guaranteed loop by connecting 2 random targets (not B2) among the 7.
  // This edge is not present yet (because the star only connects B2<->target), so it creates a cycle.
  var loopA = starTargets[Math.floor(Math.random() * starTargets.length)];
  var loopB = loopA;
  while (loopB === loopA) {
    loopB = starTargets[Math.floor(Math.random() * starTargets.length)];
  }

  moveHistory.push(
    "🧪 Debug setup: one empty cell remains = " + lastEmpty + ".",
  );
  moveHistory.push(
    "🧪 A random star is built from B2 to 7 cells, then a loop edge is added: " +
      loopA +
      "–" +
      loopB +
      ".",
  );
  updateMoveLog();

  var phase = 0; // 0 build star, 1 add loop edge, 2 wait for measurement/collapse to finish
  var i = 0;

  function step() {
    if (gameOver) return;

    // If measurement is available, press it (human-like)
    if (gameLocked && measureBtn && measureBtn.style.display !== "none") {
      pressMeasurementButton();
      setTimeout(step, AUTOPLAY_STEP_MS);
      return;
    }

    // Wait until unlocked after measurement
    if (gameLocked) {
      setTimeout(step, AUTOPLAY_STEP_MS);
      return;
    }

    // phase 0: build star edges B2->targets (7 moves)
    if (phase === 0) {
      if (i >= starTargets.length) {
        phase = 1;
        setTimeout(step, AUTOPLAY_STEP_MS);
        return;
      }
      var t = starTargets[i++];
      // If either endpoint already became classical (measurement happened unexpectedly), just continue.
      if (classicalValue["B2"] !== null || classicalValue[t] !== null) {
        setTimeout(step, AUTOPLAY_STEP_MS);
        return;
      }
      simulateMove("B2", t, function () {
        setTimeout(step, AUTOPLAY_STEP_MS);
      });
      return;
    }

    // phase 1: add one extra edge between two random star targets to create a loop
    if (phase === 1) {
      if (classicalValue[loopA] !== null || classicalValue[loopB] !== null) {
        // if classical already, just stop; user can still test last move logic
        moveHistory.push(
          "🧪 Loop edge skipped (both endpoints are already classical). Click the empty cell: " +
            lastEmpty +
            ".",
        );
        updateMoveLog();
        return;
      }
      simulateMove(loopA, loopB, function () {
        phase = 2;
        setTimeout(step, AUTOPLAY_STEP_MS);
      });
      return;
    }

    // phase 2: after loop triggers, measurement will be required and pressed above.
    // We stop once the game is unlocked again so the user can play the last move.
    if (phase === 2) {
      if (!gameLocked) {
        moveHistory.push(
          "🧪 Debug setup complete. If the game is still active, click the last empty cell: " +
            lastEmpty +
            ".",
        );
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

// Count unfinished game if the page is closed/refreshed mid-game (best-effort)
try {
  window.addEventListener("pagehide", function () {
    try {
      sendUnfinishedBestEffort("page_close");
    } catch (e) {}
  });
  window.addEventListener("beforeunload", function () {
    try {
      sendUnfinishedBestEffort("page_close");
    } catch (e) {}
  });
} catch (e) {}

/* =======================
   Tournament mode (4 rounds)
   - Asks player names once
   - Alternates first player each round
   - Keeps cumulative score (sum of per-game points)
   - Locks after 4 rounds (refresh to restart)
   - Debug autoplay still available; each press plays ONLY the current round
======================= */

var TOURNAMENT_MAX_ROUNDS = 4; // set by PHP (trN)
var TOURNAMENT_AUTOPLAY_ENABLED = 0; // set by PHP (trNauto)
var tournamentStarted = false;
var tournamentRound = 0; // 1..4
var tournamentTotalX = 0;
var tournamentTotalO = 0;

// Series DB tracking
var seriesId = null;
var seriesFirstPlayers = {}; // match_no -> 'X'/'O'
var seriesSaveEnabled = true;

var autoUsedThisRound = false; // autoplay can be used once per round

var nextRoundBtn = document.getElementById("nextRoundBtn");
var tournamentPanelEl = document.getElementById("tournamentPanel");

function safePromptName(msg, fallback) {
  var v = null;
  try {
    v = prompt(msg, fallback || "");
  } catch (e) {
    v = null;
  }
  if (v === null) return null; // cancelled
  v = String(v).replace(/^\s+|\s+$/g, "");
  if (!v) v = fallback || "";
  if (v.length > 30) v = v.substring(0, 30);
  return v;
}

function uuidv4() {
  // RFC4122 v4 UUID, best-effort
  try {
    if (window.crypto && crypto.getRandomValues) {
      var buf = new Uint8Array(16);
      crypto.getRandomValues(buf);
      buf[6] = (buf[6] & 0x0f) | 0x40;
      buf[8] = (buf[8] & 0x3f) | 0x80;
      var b = Array.from(buf).map(function (x) {
        return ("00" + x.toString(16)).slice(-2);
      });
      return (
        b.slice(0, 4).join("") +
        "-" +
        b.slice(4, 6).join("") +
        "-" +
        b.slice(6, 8).join("") +
        "-" +
        b.slice(8, 10).join("") +
        "-" +
        b.slice(10, 16).join("")
      );
    }
  } catch (e) {}
  // Fallback (not cryptographically strong)
  var s = "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    var r = (Math.random() * 16) | 0,
      v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
  return s;
}

function postJSONBestEffort(url, obj) {
  if (!url) return;
  try {
    if (obj && typeof obj === "object" && !("api_key" in obj)) {
      obj.api_key = typeof QXOX_API_KEY !== "undefined" ? QXOX_API_KEY : "";
    }
  } catch (e) {}
  try {
    // local file guard
    if (location && location.protocol === "file:") return;
  } catch (e) {}
  try {
    fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-QXOX-KEY": typeof QXOX_API_KEY !== "undefined" ? QXOX_API_KEY : "",
      },
      body: JSON.stringify(obj),
      keepalive: true,
    }).catch(function (_e) {});
  } catch (e) {}
}

// Anonymize any saved payload: keep only X/O identities (no names).
function anonymizeFinishedPayload(payload) {
  try {
    var p = deepCloneJSON(payload);
    if (!p || !p.game) return payload;

    // Force players to X/O
    if (!p.game.players) p.game.players = {};
    if (!p.game.players.X) p.game.players.X = {};
    if (!p.game.players.O) p.game.players.O = {};

    // UI names may exist; store for replacement
    var uiX = p.game.players.X.name ? String(p.game.players.X.name) : "";
    var uiO = p.game.players.O.name ? String(p.game.players.O.name) : "";

    p.game.players.X.name = "X";
    p.game.players.O.name = "O";

    // Normalize resultText using score if possible
    try {
      var sx =
        p.game.score && typeof p.game.score.X === "number"
          ? p.game.score.X
          : null;
      var so =
        p.game.score && typeof p.game.score.O === "number"
          ? p.game.score.O
          : null;
      if (sx !== null && so !== null) {
        if (sx > so) p.game.resultText = "WINNER: X";
        else if (so > sx) p.game.resultText = "WINNER: O";
        else p.game.resultText = "DRAW";
      }
    } catch (e) {}

    // Replace any names inside moveHistory lines (best-effort)
    if (Array.isArray(p.game.moveHistory)) {
      p.game.moveHistory = p.game.moveHistory.map(function (line) {
        if (line === null || line === undefined) return line;
        var s = String(line);
        // Replace UI names if present
        if (uiX) s = s.split(uiX).join("X");
        if (uiO) s = s.split(uiO).join("O");
        // Also common defaults
        s = s
          .split("Xio")
          .join("X")
          .split("Oni")
          .join("O")
          .split("XIO")
          .join("X")
          .split("ONI")
          .join("O");
        return s;
      });
    }
    return p;
  } catch (e) {
    return payload;
  }
}

function updateTournamentPanel(extraLine) {
  if (!tournamentPanelEl) return;
  if (!tournamentStarted) {
    tournamentPanelEl.style.display = "none";
    tournamentPanelEl.innerHTML = "";
    return;
  }
  tournamentPanelEl.style.display = "block";

  var first = tournamentRound % 2 === 1 ? players.X.name : players.O.name;

  var html = "";
  html += "<b>" + TOURNAMENT_MAX_ROUNDS + " game series</b><br>";
  html +=
    "Game: <b>" + tournamentRound + "/" + TOURNAMENT_MAX_ROUNDS + "</b><br>";
  html += "First player this round: <b>" + first + "</b><br>";
  html += "<hr style='border:0;border-top:1px solid #333;margin:8px 0;'>";
  html += "Series score:<br>";
  html += "<b>" + players.X.name + "</b>: <b>" + tournamentTotalX + "</b><br>";
  html += "<b>" + players.O.name + "</b>: <b>" + tournamentTotalO + "</b><br>";
  if (extraLine) {
    html += "<hr style='border:0;border-top:1px solid #333;margin:8px 0;'>";
    html += extraLine;
  }
  tournamentPanelEl.innerHTML = html;
}

function setStartButtonHidden() {
  var sb = document.getElementById("startBtn");
  if (sb) sb.style.display = "none";
}
function setNextRoundVisible(on) {
  if (!nextRoundBtn) return;
  nextRoundBtn.style.display = on ? "inline-block" : "none";
}

function beginRound(roundNo) {
  resetAll();
  createNodes();
  clearMiniWinHighlights();
  renderMiniBoardAll();

  currentPlayer = roundNo % 2 === 1 ? "X" : "O";
  seriesFirstPlayers[roundNo] = currentPlayer;

  updateMoveLog();
  updateStatus();

  setNextRoundVisible(false);
  autoUsedThisRound = false;
  try {
    var b = document.getElementById("dbgAutoPlayBtn");
    if (b) {
      b.disabled = false;
      b.style.opacity = "1";
    }
  } catch (e) {}
  updateTournamentPanel();
}

function tournamentStart() {
  if (tournamentStarted) return;

  var n1 = safePromptName("Player 1 name (X):", "");
  if (n1 === null) return;
  var n2 = safePromptName("Player 2 name (O):", "");
  if (n2 === null) return;

  // Consistent display everywhere: Name (X) / Name (O)
  var disp1 = n1 && n1.length ? n1 : "Name1";
  var disp2 = n2 && n2.length ? n2 : "Name2";
  players.X.name = disp1 + " (X)";
  try {
    document.getElementById("p1Label").textContent = players.X.name;
  } catch (e) {}
  players.O.name = disp2 + " (O)";
  try {
    document.getElementById("p2Label").textContent = players.O.name;
  } catch (e) {}

  tournamentStarted = true;
  tournamentRound = 1;
  tournamentTotalX = 0;
  tournamentTotalO = 0;

  // Create a new series record (single DB row)
  seriesId = uuidv4();
  if (seriesSaveEnabled) {
    postJSONBestEffort(SERIES_START_URL, {
      series_id: seriesId,
      version: QXOX_VERSION,
      mode:
        typeof token !== "undefined"
          ? token
          : "en" +
            TOURNAMENT_MAX_ROUNDS +
            (TOURNAMENT_AUTOPLAY_ENABLED ? "auto" : ""),
      rounds_planned: TOURNAMENT_MAX_ROUNDS,
    });
  }

  setStartButtonHidden();
  updateTournamentPanel();

  beginRound(tournamentRound);
}

if (nextRoundBtn) {
  nextRoundBtn.onclick = function () {
    if (!tournamentStarted) return;
    if (!gameOver) return;
    if (tournamentRound >= TOURNAMENT_MAX_ROUNDS) return;

    tournamentRound++;
    beginRound(tournamentRound);
  };
}

var __orig_endGameWithScore = endGameWithScore;
endGameWithScore = function (msg) {
  __orig_endGameWithScore(msg);

  if (!tournamentStarted) return;

  try {
    tournamentTotalX += scoreX;
    tournamentTotalO += scoreO;

    // Persist this finished match into the single series row (best-effort, anonymous)
    try {
      if (seriesSaveEnabled && seriesId) {
        var finished = buildFinishedGamePayload(msg);
        finished = anonymizeFinishedPayload(finished);

        postJSONBestEffort(SERIES_UPDATE_URL, {
          series_id: seriesId,
          match_no: tournamentRound,
          first_player: seriesFirstPlayers[tournamentRound] || "X",
          ended_by: lastEndedBy,
          game_json: finished.game, // store game details only
          meta: {
            ts: finished.ts,
            version: finished.version,
          },
          // running totals (optional but handy)
          running_totals: { X: tournamentTotalX, O: tournamentTotalO },
        });
      }
    } catch (e) {}
  } catch (e) {}

  if (tournamentRound < TOURNAMENT_MAX_ROUNDS) {
    updateTournamentPanel(
      "<b>Game finished.</b> To continue, press <b>Go to next game</b>.",
    );
    setNextRoundVisible(true);
  } else {
    setNextRoundVisible(false);
    updateTournamentPanel(
      "<b>Series completed.</b> Reload the page to start with new players.",
    );
    // Close series row (best-effort)
    try {
      if (seriesSaveEnabled && seriesId) {
        postJSONBestEffort(SERIES_FINISH_URL, {
          series_id: seriesId,
          rounds_completed: TOURNAMENT_MAX_ROUNDS,
          totals: { X: tournamentTotalX, O: tournamentTotalO },
        });
      }
    } catch (e) {}

    try {
      gameLocked = true;
    } catch (e) {}
  }
};

(function wrapAutoPlayBtn() {
  var btn = document.getElementById("dbgAutoPlayBtn");
  if (!btn) return;

  // Hide autoplay button unless trNauto is used
  if (!TOURNAMENT_AUTOPLAY_ENABLED) {
    try {
      btn.style.display = "none";
    } catch (e) {}
    try {
      var holder0 = document.getElementById("autoPlayHolder");
      if (holder0) holder0.style.display = "none";
    } catch (e) {}
    return;
  }

  // Visible but inactive before the tournament starts
  try {
    btn.style.display = "inline-block";
  } catch (e) {}
  try {
    btn.disabled = true;
    btn.style.opacity = "0.6";
  } catch (e) {}

  // Move above the log
  try {
    var holder = document.getElementById("autoPlayHolder");
    if (holder) {
      holder.style.display = "block";
      if (btn.parentNode !== holder) holder.appendChild(btn);
    }
  } catch (e) {}

  btn.onclick = function () {
    if (!tournamentStarted) {
      try {
        alert(
          "To start the tournament, first press '" +
            TOURNAMENT_MAX_ROUNDS +
            " game series' and enter the player names.",
        );
      } catch (e) {}
      return;
    }
    if (gameOver) {
      try {
        alert("This game is over. Press 'Go to next game'.");
      } catch (e) {}
      return;
    }
    if (autoUsedThisRound) {
      try {
        alert(
          "Autoplay has already been used in this round. It will be available again in the next round.",
        );
      } catch (e) {}
      return;
    }

    autoUsedThisRound = true;
    try {
      btn.disabled = true;
      btn.style.opacity = "0.6";
    } catch (e) {}

    try {
      if (typeof dbgAutoPlayToEnd === "function") dbgAutoPlayToEnd();
    } catch (e) {}
  };
})();

// Initial UI: hide status/score until names entered
try {
  var s = document.getElementById("status");
  if (s) s.innerHTML = "";
} catch (e) {}
try {
  var sp = document.getElementById("scorePanel");
  if (sp) sp.style.display = "none";
} catch (e) {}
