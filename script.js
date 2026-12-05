// ----- 1. Button messages -----
document.getElementById("playBtn").onclick = function () {
  alert("Starting a new game... Good luck!");
};

document.getElementById("loginBtn").onclick = function () {
  alert("Login page coming soon!");
};

document.getElementById("signupBtn").onclick = function () {
  alert("Sign up page coming soon!");
};

document.getElementById("ctaBtn").onclick = function () {
  alert("Welcome! Account creation is coming soon.");
};

// ----- 2. Interactive chessboard -----
var board = document.getElementById("board");

// Starting position: 64 squares, "" means empty
// Uppercase = white pieces, lowercase = black pieces
var startPosition = [
  "r","n","b","q","k","b","n","r",
  "p","p","p","p","p","p","p","p",
  "","","","","","","","",
  "","","","","","","","",
  "","","","","","","","",
  "","","","","","","","",
  "P","P","P","P","P","P","P","P",
  "R","N","B","Q","K","B","N","R"
];

var symbols = {
  k: "♚", q: "♛", r: "♜", b: "♝", n: "♞", p: "♟"
};

var pieces = startPosition.slice(); // copy of the starting position
var selectedSquare = null;          // remembers the first click

function drawBoard() {
  board.innerHTML = "";

  for (var i = 0; i < 64; i++) {
    var square = document.createElement("div");
    square.className = "square";

    // Work out the colour of the square
    var row = Math.floor(i / 8);
    var col = i % 8;
    if ((row + col) % 2 === 0) {
      square.classList.add("light");
    } else {
      square.classList.add("dark-sq");
    }

    // Highlight the selected square
    if (i === selectedSquare) {
      square.classList.add("selected");
    }

    // Put the piece on the square
    var piece = pieces[i];
    if (piece !== "") {
      square.textContent = symbols[piece.toLowerCase()];
      if (piece === piece.toUpperCase()) {
        square.classList.add("white-piece");
      } else {
        square.classList.add("black-piece");
      }
    }

    square.onclick = makeClickHandler(i);
    board.appendChild(square);
  }
}

function makeClickHandler(index) {
  return function () {
    if (selectedSquare === null) {
      // First click: choose a piece
      if (pieces[index] !== "") {
        selectedSquare = index;
      }
    } else {
      // Second click: move the piece here
      pieces[index] = pieces[selectedSquare];
      pieces[selectedSquare] = "";
      selectedSquare = null;
    }
    drawBoard();
  };
}

document.getElementById("resetBtn").onclick = function () {
  pieces = startPosition.slice();
  selectedSquare = null;
  drawBoard();
  alert("Board has been reset!");
};

drawBoard();