# Chapter 10: Project 1 — Interactive Tic-Tac-Toe Studio

> **Overview**  
> Combining DOM manipulation, CSS Grid layout, Event Listeners, and decoupled pure-JavaScript game state management into a testable web application.

---

## Architecture
- `game-engine.js`: Pure state machine (`TicTacToeGame`) independent of browser APIs.
- `ai-player.js`: Heuristic single-player opponent with tactical win/block checks.
- `pro.js`: Thin DOM controller syncing UI cells and status banners.

---

## Win Pattern Evaluation
The 3×3 board checks 8 fixed index triples (`[0,1,2]`, `[3,4,5]`, `[6,7,8]`, `[0,3,6]`, `[1,4,7]`, `[2,5,8]`, `[0,4,8]`, `[2,4,6]`). Keeping rules separated from DOM nodes enables 100% automated Node unit testing.
