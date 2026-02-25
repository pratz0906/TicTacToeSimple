/* ==========================================================================
   Tic Tac Toe — Game Logic + AI Opponent
   ========================================================================== */

(() => {
  "use strict";

  // ── Constants ──────────────────────────────────────────────────────────
  const WINNING_COMBOS = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columns
    [0, 4, 8],
    [2, 4, 6], // diagonals
  ];

  // ── State ──────────────────────────────────────────────────────────────
  let board = Array(9).fill("");
  let currentPlayer = "X";
  let gameActive = true;
  let scores = { X: 0, O: 0, Draw: 0 };

  // Settings
  let gameMode = "pvp"; // "pvp" or "pvc"
  let difficulty = 3; // 1–5

  // ── DOM refs ───────────────────────────────────────────────────────────
  const cells = document.querySelectorAll(".cell");
  const statusEl = document.getElementById("status");
  const scoreX = document.getElementById("score-x");
  const scoreO = document.getElementById("score-o");
  const scoreDraw = document.getElementById("score-draw");
  const btnRestart = document.getElementById("btn-restart");
  const btnReset = document.getElementById("btn-reset");

  // Settings modal
  const btnSettings = document.getElementById("btn-settings");
  const overlay = document.getElementById("settings-overlay");
  const modeToggle = document.getElementById("mode-toggle");
  const diffGroup = document.getElementById("difficulty-group");
  const diffSlider = document.getElementById("difficulty-slider");
  const diffValue = document.getElementById("diff-value");
  const btnSave = document.getElementById("btn-save-settings");

  // ── Helpers ────────────────────────────────────────────────────────────
  function setStatus(html) {
    statusEl.innerHTML = html;
  }

  function playerSpan(player) {
    const cls = player === "X" ? "x-color" : "o-color";
    return `<span class="${cls}">${player}</span>`;
  }

  function updateScoreboard() {
    scoreX.textContent = scores.X;
    scoreO.textContent = scores.O;
    scoreDraw.textContent = scores.Draw;
  }

  // ── Win / draw detection ──────────────────────────────────────────────
  function getWinningCombo(b = board) {
    for (const combo of WINNING_COMBOS) {
      const [a, bc, c] = combo;
      if (b[a] && b[a] === b[bc] && b[a] === b[c]) {
        return combo;
      }
    }
    return null;
  }

  function isBoardFull(b = board) {
    return b.every((cell) => cell !== "");
  }

  // ── Highlight winning cells ───────────────────────────────────────────
  function highlightWin(combo) {
    combo.forEach((i) => cells[i].classList.add("win"));
  }

  // ── Place a mark on the board (shared by human & AI) ──────────────────
  function placeMark(index, player) {
    board[index] = player;
    const cell = cells[index];
    cell.textContent = player;
    cell.classList.add("taken", player === "X" ? "x-mark" : "o-mark");
  }

  function checkOutcome() {
    const winCombo = getWinningCombo();
    if (winCombo) {
      gameActive = false;
      highlightWin(winCombo);
      scores[currentPlayer]++;
      updateScoreboard();
      setStatus(`${playerSpan(currentPlayer)} wins! 🎉`);
      return true;
    }
    if (isBoardFull()) {
      gameActive = false;
      scores.Draw++;
      updateScoreboard();
      setStatus("It's a draw! 🤝");
      return true;
    }
    return false;
  }

  // ── Cell click handler ────────────────────────────────────────────────
  function handleCellClick(e) {
    const index = Number(e.target.dataset.index);
    if (board[index] !== "" || !gameActive) return;

    // In PvC mode, ignore clicks when it's the computer's turn (O)
    if (gameMode === "pvc" && currentPlayer === "O") return;

    placeMark(index, currentPlayer);

    if (checkOutcome()) return;

    // Switch turn
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    setStatus(`Player ${playerSpan(currentPlayer)}'s turn`);

    // If vs computer and it's now O's turn, trigger AI
    if (gameMode === "pvc" && currentPlayer === "O" && gameActive) {
      // Small delay so the human move renders first
      setTimeout(computerMove, 350);
    }
  }

  // =====================================================================
  //  AI — MINIMAX WITH DIFFICULTY SCALING
  // =====================================================================

  function getEmptyCells(b = board) {
    return b.reduce((acc, val, idx) => {
      if (val === "") acc.push(idx);
      return acc;
    }, []);
  }

  // Minimax (returns { score, index })
  function minimax(b, isMaximizing, depth = 0) {
    // Terminal checks
    const winner = getWinningCombo(b);
    if (winner) {
      // The side that just moved won
      return { score: isMaximizing ? -10 + depth : 10 - depth };
    }
    if (isBoardFull(b)) return { score: 0 };

    const empty = getEmptyCells(b);

    if (isMaximizing) {
      // O is maximizing
      let best = { score: -Infinity };
      for (const idx of empty) {
        b[idx] = "O";
        const result = minimax(b, false, depth + 1);
        b[idx] = "";
        if (result.score > best.score) {
          best = { score: result.score, index: idx };
        }
      }
      return best;
    } else {
      // X is minimizing
      let best = { score: Infinity };
      for (const idx of empty) {
        b[idx] = "X";
        const result = minimax(b, true, depth + 1);
        b[idx] = "";
        if (result.score < best.score) {
          best = { score: result.score, index: idx };
        }
      }
      return best;
    }
  }

  function getBestMove() {
    const b = [...board];
    const result = minimax(b, true);
    return result.index;
  }

  function getRandomMove() {
    const empty = getEmptyCells();
    return empty[Math.floor(Math.random() * empty.length)];
  }

  /**
   * Difficulty 1 = always random
   * Difficulty 5 = always best (minimax)
   * In between = probability blend
   */
  function computerMove() {
    if (!gameActive) return;

    let move;
    // Probability of choosing the best move: 0%, 25%, 50%, 75%, 100%
    const bestProb = (difficulty - 1) / 4;
    if (Math.random() < bestProb) {
      move = getBestMove();
    } else {
      move = getRandomMove();
    }

    placeMark(move, "O");

    if (checkOutcome()) return;

    currentPlayer = "X";
    setStatus(`Player ${playerSpan("X")}'s turn`);
  }

  // ── Restart / Reset ───────────────────────────────────────────────────
  function restartGame() {
    board = Array(9).fill("");
    currentPlayer = "X";
    gameActive = true;

    cells.forEach((cell) => {
      cell.textContent = "";
      cell.className = "cell";
    });

    setStatus(`Player ${playerSpan("X")}'s turn`);
  }

  function resetScores() {
    scores = { X: 0, O: 0, Draw: 0 };
    updateScoreboard();
    restartGame();
  }

  // ── Settings Modal ────────────────────────────────────────────────────
  let tempMode = gameMode;

  function openSettings() {
    tempMode = gameMode;
    // Sync UI with current state
    modeToggle.querySelectorAll(".toggle-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === gameMode);
    });
    diffSlider.value = difficulty;
    diffValue.textContent = difficulty;
    diffGroup.style.display = tempMode === "pvc" ? "" : "none";
    overlay.classList.remove("hidden");
  }

  function closeSettings() {
    overlay.classList.add("hidden");
  }

  modeToggle.addEventListener("click", (e) => {
    const btn = e.target.closest(".toggle-btn");
    if (!btn) return;
    tempMode = btn.dataset.mode;
    modeToggle.querySelectorAll(".toggle-btn").forEach((b) => {
      b.classList.toggle("active", b === btn);
    });
    diffGroup.style.display = tempMode === "pvc" ? "" : "none";
  });

  diffSlider.addEventListener("input", () => {
    diffValue.textContent = diffSlider.value;
  });

  btnSave.addEventListener("click", () => {
    gameMode = tempMode;
    difficulty = Number(diffSlider.value);
    closeSettings();
    resetScores();
  });

  // Close modal when clicking outside of it
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeSettings();
  });

  btnSettings.addEventListener("click", openSettings);

  // ── Event listeners ───────────────────────────────────────────────────
  cells.forEach((cell) => cell.addEventListener("click", handleCellClick));
  btnRestart.addEventListener("click", restartGame);
  btnReset.addEventListener("click", resetScores);

  // ── Initial render ────────────────────────────────────────────────────
  updateScoreboard();
})();
