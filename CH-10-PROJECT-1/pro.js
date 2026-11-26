//^                                                    CHAPTER 10: PROJECT 1 — TIC-TAC-TOE CONTROLLER                                                      //

if (typeof document !== "undefined" && typeof TicTacToeGame !== "undefined") {
    const game = new TicTacToeGame();
    const cells = document.querySelectorAll(".cell");
    const statusEl = document.getElementById("game-status");
    const resetBtn = document.getElementById("reset-btn");

    function render() {
        cells.forEach((cell, idx) => {
            cell.textContent = game.board[idx] || "";
            cell.disabled = Boolean(game.board[idx] || game.winner || game.isDraw);
        });
        if (!statusEl) return;
        if (game.winner) {
            statusEl.textContent = `Winner: Player ${game.winner}!`;
        } else if (game.isDraw) {
            statusEl.textContent = "Round ended in a Draw!";
        } else {
            statusEl.textContent = `Turn: Player ${game.currentPlayer}`;
        }
    }

    cells.forEach((cell) => {
        cell.addEventListener("click", () => {
            const idx = Number(cell.dataset.index);
            if (game.makeMove(idx)) render();
        });
    });

    resetBtn?.addEventListener("click", () => {
        game.resetBoard();
        render();
    });

    render();
}
