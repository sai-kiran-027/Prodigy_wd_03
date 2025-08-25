const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const strikeElement = document.getElementById("strike");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

// Winning combinations with strike positions
const winningConditions = [
  { combo: [0, 1, 2], strike: { x: 0, y: 50, width: 310, rotate: 0 } },   // Row 1
  { combo: [3, 4, 5], strike: { x: 0, y: 155, width: 310, rotate: 0 } },  // Row 2
  { combo: [6, 7, 8], strike: { x: 0, y: 260, width: 310, rotate: 0 } },  // Row 3

  { combo: [0, 3, 6], strike: { x: 50, y: 0, width: 310, rotate: 90 } },  // Col 1
  { combo: [1, 4, 7], strike: { x: 155, y: 0, width: 310, rotate: 90 } }, // Col 2
  { combo: [2, 5, 8], strike: { x: 260, y: 0, width: 310, rotate: 90 } }, // Col 3

  { combo: [0, 4, 8], strike: { x: 0, y: 0, width: 440, rotate: 45 } },   // Diagonal \
  { combo: [2, 4, 6], strike: { x: 0, y: 300, width: 440, rotate: -45 } } // Diagonal /
];

// Create cells
function createBoard() {
  boardElement.innerHTML = "";
  board.forEach((cell, index) => {
    const cellElement = document.createElement("div");
    cellElement.classList.add("cell");
    cellElement.dataset.index = index;
    cellElement.innerText = cell;
    cellElement.addEventListener("click", handleClick);
    boardElement.appendChild(cellElement);
  });
  strikeElement.style.display = "none";
}

// Handle user click
function handleClick(event) {
  const index = event.target.dataset.index;
  if (board[index] !== "" || !gameActive) return;
  board[index] = currentPlayer;
  event.target.innerText = currentPlayer;
  checkWinner();
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  if (gameActive) {
    statusElement.innerText = `Player ${currentPlayer}'s turn`;
  }
}

// Check winner
function checkWinner() {
  for (let condition of winningConditions) {
    const [a, b, c] = condition.combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      statusElement.innerText = `🎉🍾 Player ${currentPlayer} Wins!`;
      gameActive = false;
      showStrike(condition.strike);
      return;
    }
  }
  if (!board.includes("")) {
    statusElement.innerText = "It's a Draw!";
    gameActive = false;
  }
}

// Show strike line
function showStrike({ x, y, width, rotate }) {
  strikeElement.style.display = "block";
  strikeElement.style.width = `${width}px`;
  strikeElement.style.top = `${y}px`;
  strikeElement.style.left = `${x}px`;
  strikeElement.style.transform = `rotate(${rotate}deg)`;
}

// Reset game
function resetGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusElement.innerText = "Player X's turn";
  strikeElement.style.display = "none";
  createBoard();
}

createBoard();
