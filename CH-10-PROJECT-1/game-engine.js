// Pure State Engine for Tic-Tac-Toe (Zero DOM dependency for testability)

const WIN_PATTERNS = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

class TicTacToeGame {
    constructor() {
        this.scores = { X: 0, O: 0, draws: 0 };
        this.resetBoard();
    }

    resetBoard() {
        this.board = Array(9).fill(null);
        this.currentPlayer = "X";
        this.winner = null;
        this.isDraw = false;
        this.winningLine = null;
    }

    makeMove(index) {
        if (index < 0 || index > 8 || this.board[index] !== null || this.winner || this.isDraw) {
            return false;
        }
        this.board[index] = this.currentPlayer;
        const win = this.checkWinner();
        if (win) {
            this.winner = this.currentPlayer;
            this.winningLine = win;
            this.scores[this.winner] += 1;
        } else if (this.board.every((cell) => cell !== null)) {
            this.isDraw = true;
            this.scores.draws += 1;
        } else {
            this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
        }
        return true;
    }

    checkWinner() {
        for (const pattern of WIN_PATTERNS) {
            const [a, b, c] = pattern;
            if (this.board[a] && this.board[a] === this.board[b] && this.board[a] === this.board[c]) {
                return pattern;
            }
        }
        return null;
    }
}

if (typeof module !== "undefined") {
    module.exports = { TicTacToeGame, WIN_PATTERNS };
}
