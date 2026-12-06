import { initGame, startGame } from "../shared/quantum-game.js";

initGame();

document.getElementById("startBtn").onclick = startGame;

// Auto-start on page load (NEW GAME)
setTimeout(function () {
  try {
    document.getElementById("startBtn").click();
  } catch (e) {}
}, 0);
