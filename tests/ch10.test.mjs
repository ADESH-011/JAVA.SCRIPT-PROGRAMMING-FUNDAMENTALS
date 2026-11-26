import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { TicTacToeGame } = require("../CH-10-PROJECT-1/game-engine.js");
const { chooseBestMove } = require("../CH-10-PROJECT-1/ai-player.js");

test("TicTacToeGame detects horizontal victory and updates scores", () => {
    const g = new TicTacToeGame();
    g.makeMove(0); // X
    g.makeMove(3); // O
    g.makeMove(1); // X
    g.makeMove(4); // O
    g.makeMove(2); // X wins top row
    assert.equal(g.winner, "X");
    assert.deepEqual(g.winningLine, [0, 1, 2]);
    assert.equal(g.scores.X, 1);
});

test("TicTacToeGame detects draw games and supports board reset", () => {
    const g = new TicTacToeGame();
    [0, 1, 2, 4, 3, 5, 7, 6, 8].forEach((m) => g.makeMove(m));
    assert.equal(g.isDraw, true);
    assert.equal(g.scores.draws, 1);
    g.resetBoard();
    assert.equal(g.isDraw, false);
    assert.equal(g.board.every((x) => x === null), true);
});

test("chooseBestMove takes immediate win or blocks opponent threat", () => {
    const boardThreat = ["X", "X", null, null, "O", null, null, null, null];
    assert.equal(chooseBestMove(boardThreat, "O", "X"), 2);
});
