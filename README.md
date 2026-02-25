# 🎮 Tic Tac Toe

A sleek, dark-mode Tic Tac Toe game built with vanilla HTML, CSS, and JavaScript — featuring a minimax-powered AI opponent with adjustable difficulty.

## ✨ Features

- **Two Game Modes** — Play against a friend locally or challenge the computer
- **AI Difficulty (1–5)** — From random moves (Easy) to unbeatable minimax (Hard)
- **Neon Aesthetics** — Dark gradient background with glassmorphism card, cyan X and magenta O
- **Colored Cells** — X squares glow cyan, O squares glow magenta
- **Score Tracking** — Keeps track of X wins, O wins, and draws across rounds
- **Smooth Animations** — Pop-in marks, pulsing winning cells, hover effects
- **Settings Panel** — Gear icon opens a modal to switch modes and difficulty
- **Responsive** — Works on desktop and mobile

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Edge, Firefox, Safari)
- _(Optional)_ Python 3 or any static file server for localhost

### Run Locally

**Option 1 — Open directly:**

Simply double-click `index.html` to open it in your default browser.

**Option 2 — Local server (recommended):**

```bash
# Clone the repository
git clone https://github.com/pratz0906/TicTacToeSimple.git
cd TicTacToeSimple

# Start a local server (Python 3)
python -m http.server 3000
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

## 🕹️ How to Play

1. Click any empty cell to place your mark
2. Players alternate between **X** (cyan) and **O** (magenta)
3. Get three in a row (horizontally, vertically, or diagonally) to win
4. Click **Restart** to clear the board (scores persist)
5. Click **Reset Scores** to start fresh

### ⚙️ Settings

Click the **gear icon** (⚙️) in the top-right corner to:

- **Switch game mode** — Toggle between 👥 Two Player and 🤖 vs Computer
- **Set AI difficulty** (1–5):
  | Level | Behavior |
  |-------|----------|
  | 1 | Random moves |
  | 2 | 25% smart, 75% random |
  | 3 | 50/50 smart and random |
  | 4 | 75% smart, 25% random |
  | 5 | Unbeatable (minimax) |

Click **Save & Restart** to apply changes.

## 📁 Project Structure

```
TicTacToeSimple/
├── index.html   # Page structure & settings modal
├── index.css    # Dark theme, glassmorphism, animations
├── script.js    # Game logic, AI (minimax), settings
└── README.md
```

## 🛠️ Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — Custom properties, gradients, backdrop-filter, keyframe animations
- **JavaScript (ES6+)** — Vanilla JS, no frameworks or dependencies
- **Google Fonts** — [Outfit](https://fonts.google.com/specimen/Outfit)
