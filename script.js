const board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");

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

function handleClick(event) {
    const index = Number(event.currentTarget.dataset.index);

    if (gameOver || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;
    event.currentTarget.textContent = currentPlayer;
    event.currentTarget.disabled = true;

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusElement.textContent =
        `Player ${currentPlayer}'s turn`;
}

createBoard();

