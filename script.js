// Query Selector for the setup
const setup = document.querySelector(".setup");
const startBtn = setup.querySelector(".start-btn");

const gameSetup = document.querySelector(".game");

const player1Input = document.querySelector("#player1");
const player2Input = document.querySelector("#player2");
const symbolRadios = document.querySelectorAll('input[name="symbol"]');
const player2SymbolSpan = document.querySelector("#player2-symbol");

// Keep Player 2's "auto assigned" symbol label in sync
symbolRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
        const p1Symbol = document.querySelector('input[name="symbol"]:checked').value;
        player2SymbolSpan.textContent = p1Symbol === "X" ? "O" : "X";
    });
});

startBtn.addEventListener("click", () => {
    const p1Symbol = document.querySelector('input[name="symbol"]:checked').value;
    const p2Symbol = p1Symbol === "X" ? "O" : "X";
    const p1Name = player1Input.value.trim() || "Player 1";
    const p2Name = player2Input.value.trim() || "Player 2";

    game.start(p1Name, p1Symbol, p2Name, p2Symbol);

    setup.style.display = "none";
    gameSetup.style.display = "initial";

    renderBoard();
    updateStatus();
});

// Query Selector for the game
const guiBoard = document.querySelector(".board");
const cellBtns = guiBoard.querySelectorAll(".cell");
const restartGame = document.querySelector(".restart");
const statusEl = document.querySelector("#status");

// All possible comb to win the game
const winning_combinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

// Draw the X or O
cellBtns.forEach((cell) => {
    cell.addEventListener("click", () => {
        const index = Number(cell.dataset.index);
        game.playRound(index);
        renderBoard();
        updateStatus();
    });
});

// Restart Button Working
restartGame.addEventListener("click", () => {
    window.location.reload();
});

// Renders the gameboard array onto the actual DOM cells
function renderBoard() {
    const board = game.getBoard();
    cellBtns.forEach((cell, i) => {
        cell.textContent = board[i];
        cell.disabled = board[i] !== "" || game.isGameOver();
    });
}

// Updates the status paragraph with turn/win/draw info
function updateStatus() {
    if (game.isGameOver()) {
        const winner = game.getWinner();
        statusEl.textContent = winner ? `${winner.name} wins!` : "It's a draw!";
    } else {
        const current = game.getCurrentPlayer();
        statusEl.textContent = `${current.name}'s Turn (${current.marker})`;
    }
}

// GameBoard
function Gameboard() {
    const board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;
    const placeMark = (index, playerMark) => {
        if (board[index] === "") {
            board[index] = playerMark;
            return true;
        }
        return false;
    };
    const reset = () => {
        board.fill("");
    };
    return { getBoard, placeMark, reset };
}

function Player(name, marker) {
    return {
        name,
        marker,
    };
}

function GameController() {
    // Game board
    const gameboard = Gameboard();

    // Players
    let player1 = Player("What", "X");
    let player2 = Player("Why", "O");

    // Game state
    let currentPlayer = player1;
    let gameOver = false;
    let winner = null;

    // Called from the setup screen to configure players and reset state
    const start = (name1, marker1, name2, marker2) => {
        gameboard.reset();
        player1 = Player(name1, marker1);
        player2 = Player(name2, marker2);
        currentPlayer = player1;
        gameOver = false;
        winner = null;
    };

    const switchPlayers = () => {
        if (currentPlayer === player1) {
            currentPlayer = player2;
        } else {
            currentPlayer = player1;
        }
    };

    const playRound = (index) => {
        if (gameOver) {
            console.log("Game is over!");
            return;
        }

        // Try to place the current player's mark
        const validMove = gameboard.placeMark(index, currentPlayer.marker);

        if (!validMove) {
            console.log("Cell already occupied!");
            return;
        }

        if (checkWinner()) {
            gameOver = true;
            winner = currentPlayer;
            console.log("Winner is", currentPlayer.name);
            return;
        }

        if (checkDraw()) {
            gameOver = true;
            winner = null;
            console.log("It's a draw!");
            return;
        }

        switchPlayers();

        // For now, just print the board
        console.log(gameboard.getBoard());
    };

    const checkWinner = () => {
        const board = gameboard.getBoard();
        for (let i = 0; i < winning_combinations.length; i++) {
            const [a, b, c] = winning_combinations[i];
            if (
                board[a] === currentPlayer.marker &&
                board[b] === currentPlayer.marker &&
                board[c] === currentPlayer.marker
            ) {
                return true;
            }
        }
        return false;
    };

    const checkDraw = () => {
        const board = gameboard.getBoard();

        // If there are no empty cells, it's a draw
        if (!board.includes("")) {
            return true;
        }

        return false;
    };

    return {
        start,
        playRound,
        getBoard: gameboard.getBoard,
        getCurrentPlayer: () => currentPlayer,
        isGameOver: () => gameOver,
        getWinner: () => winner,
    };
}

const game = GameController();