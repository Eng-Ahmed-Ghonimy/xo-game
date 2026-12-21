
const board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;

// Score tracking
const scores = {
    X: 0,
    O: 0,
    D: 0
};

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");

// Update scoreboard
function updateScore() {
    document.getElementById("score-x").textContent = scores.X;
    document.getElementById("score-o").textContent = scores.O;
    document.getElementById("score-d").textContent = scores.D;
}

// Create game board
function createBoard() {
    boardElement.innerHTML = "";

    for (let i = 0; i < 9; i++) {
        const cell = document.createElement("button");

        cell.className = "cell";
        cell.dataset.index = i;

        cell.addEventListener("click", handleClick);

        boardElement.appendChild(cell);
    }
}

// Handle player moves
function handleClick(event) {
    const index = Number(event.currentTarget.dataset.index);

    if (gameOver || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;
    event.currentTarget.textContent = currentPlayer;
    event.currentTarget.disabled = true;

    if (checkGameResult()) {
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusElement.textContent =
        `Player ${currentPlayer}'s turn`;
}

// Winning combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Check winner
function checkWinner() {
    for (const combination of winningCombinations) {
        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            return combination;
        }
    }

    return null;
}

// Check game result
function checkGameResult() {
    const winningLine = checkWinner();

    if (winningLine) {
        gameOver = true;

        const winner = board[winningLine[0]];

        statusElement.textContent =
            `Player ${winner} wins!`;

        winningLine.forEach(index => {
            boardElement.children[index].classList.add("winner");
        });

        scores[winner]++;
        updateScore();

        return true;
    }

    if (board.every(cell => cell !== "")) {
        gameOver = true;

        statusElement.textContent = "It's a draw!";

        scores.D++;
        updateScore();

        return true;
    }

    return false;
}

// Restart current game
function restartGame() {
    board.fill("");
    currentPlayer = "X";
    gameOver = false;

    statusElement.textContent = "Player X's turn";

    createBoard();
}

// Reset all scores
function resetScore() {
    scores.X = 0;
    scores.O = 0;
    scores.D = 0;

    updateScore();
    restartGame();
}

// Button events
document.getElementById("again")
    .addEventListener("click", restartGame);

document.getElementById("reset")
    .addEventListener("click", resetScore);

// Start game
createBoard();
restartGame();
