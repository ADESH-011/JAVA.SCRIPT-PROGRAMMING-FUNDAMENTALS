// Smart CPU Move Selector (Win, Block, Center, Corner)

const { WIN_PATTERNS } = typeof require !== "undefined" ? require("./game-engine.js") : { WIN_PATTERNS: [] };

function findWinningMove(board, mark) {
    for (const [a, b, c] of WIN_PATTERNS) {
        const line = [board[a], board[b], board[c]];
        const marks = line.filter((x) => x === mark).length;
        const nulls = line.filter((x) => x === null).length;
        if (marks === 2 && nulls === 1) {
            if (board[a] === null) return a;
            if (board[b] === null) return b;
            return c;
        }
    }
    return null;
}

function chooseBestMove(board, cpuMark = "O", humanMark = "X") {
    const winMove = findWinningMove(board, cpuMark);
    if (winMove !== null) return winMove;

    const blockMove = findWinningMove(board, humanMark);
    if (blockMove !== null) return blockMove;

    if (board[4] === null) return 4;
    for (const idx of [0, 2, 6, 8, 1, 3, 5, 7]) {
        if (board[idx] === null) return idx;
    }
    return -1;
}

if (typeof module !== "undefined") {
    module.exports = { findWinningMove, chooseBestMove };
}
